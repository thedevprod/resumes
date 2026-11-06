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

  if (webhookSecret) {
    if (!signature) {
      return NextResponse.json({ error: 'Missing Stripe signature header' }, { status: 400 });
    }
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
    }
  } else {
    // In production, unsigned webhooks are strictly forbidden to prevent fraudulent upgrades
    if (process.env.NODE_ENV === 'production') {
      console.error('CRITICAL: STRIPE_WEBHOOK_SECRET is not configured in production. Rejecting unverified webhook.');
      return NextResponse.json({ error: 'Webhook secret is not configured' }, { status: 500 });
    }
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
        const customerId = typeof session.customer === 'string' ? session.customer : session.customer?.id;

        if (userId) {
          await db
            .update(users)
            .set({
              plan,
              stripeCustomerId: customerId || null,
              subscriptionStatus: 'lifetime',
            })
            .where(eq(users.id, userId));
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
