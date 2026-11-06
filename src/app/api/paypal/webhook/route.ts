import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: NextRequest) {
  try {
    const event = await req.json();

    if (event.event_type === 'PAYMENT.CAPTURE.COMPLETED') {
      const resource = event.resource;
      const customId = resource?.custom_id;

      if (customId) {
        try {
          const { userId, plan } = JSON.parse(customId);
          if (userId && (plan === 'plus' || plan === 'full')) {
            const db = getDb();
            await db
              .update(users)
              .set({
                plan,
                stripeCustomerId: resource.id,
                subscriptionStatus: 'lifetime',
              })
              .where(eq(users.id, userId));
            console.log(`[PayPal Webhook] User ${userId} upgraded to ${plan}`);
          }
        } catch (e) {
          console.error('[PayPal Webhook] Failed to parse custom_id:', e);
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error('PayPal webhook error:', err);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

