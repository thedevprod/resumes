import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { stripe } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { sessionId } = await req.json();
    if (!sessionId || typeof sessionId !== 'string') {
      return NextResponse.json({ error: 'Missing sessionId' }, { status: 400 });
    }

    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId);

    // Verify session completion and paid status for one-time payment
    if (checkoutSession.status !== 'complete' || checkoutSession.payment_status !== 'paid') {
      return NextResponse.json({ error: 'Checkout session not paid or completed' }, { status: 400 });
    }

    const targetUserId = checkoutSession.client_reference_id || checkoutSession.metadata?.userId;
    if (targetUserId !== session.user.id) {
      return NextResponse.json({ error: 'Session mismatch' }, { status: 403 });
    }

    const plan = checkoutSession.metadata?.plan || 'plus';
    const customerId =
      typeof checkoutSession.customer === 'string'
        ? checkoutSession.customer
        : checkoutSession.customer?.id;

    const db = getDb();
    await db
      .update(users)
      .set({
        plan,
        stripeCustomerId: customerId || null,
        subscriptionStatus: 'lifetime',
      })
      .where(eq(users.id, session.user.id));

    return NextResponse.json({
      success: true,
      plan,
      subscriptionStatus: 'lifetime',
    });
  } catch (err: any) {
    console.error('Error verifying Stripe checkout session:', err);
    return NextResponse.json({ error: err.message || 'Verification failed' }, { status: 500 });
  }
}
