import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getDb } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event: any;

  if (webhookSecret && signature) {
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
    }
  } else {
    try {
      event = JSON.parse(body);
    } catch (err) {
      return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
    }
  }

  const db = getDb();

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const userId = session.client_reference_id || session.metadata?.userId;
        const plan = session.metadata?.plan || 'plus';
        const customerId = session.customer;
        const subscriptionId = session.subscription;

        if (userId) {
          await db
            .update(users)
            .set({
              plan,
              stripeCustomerId: customerId || null,
              stripeSubscriptionId: subscriptionId || null,
              subscriptionStatus: 'active',
            })
            .where(eq(users.id, userId));
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        const customerId = subscription.customer;

        if (customerId) {
          await db
            .update(users)
            .set({
              plan: 'free',
              subscriptionStatus: 'canceled',
            })
            .where(eq(users.stripeCustomerId, customerId));
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        const customerId = subscription.customer;
        const status = subscription.status;

        if (customerId) {
          const plan = status === 'active' ? subscription.metadata?.plan || 'plus' : 'free';
          await db
            .update(users)
            .set({
              plan,
              subscriptionStatus: status,
            })
            .where(eq(users.stripeCustomerId, customerId));
        }
        break;
      }

      default:
        // Ignore unhandled event types
        break;
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error('Error handling Stripe webhook event:', err);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}

