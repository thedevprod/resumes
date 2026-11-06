import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { planPurchases, resumes, users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { capturePayPalOrder } from '@/lib/paypal';

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { orderId } = await req.json();
    if (!orderId || typeof orderId !== 'string') {
      return NextResponse.json({ error: 'Missing orderId' }, { status: 400 });
    }

    const capture = await capturePayPalOrder(orderId);

    // Verify payment was completed
    if (capture.status !== 'COMPLETED' && capture.status !== 'APPROVED') {
      return NextResponse.json(
        { error: `Payment not completed. Status: ${capture.status}` },
        { status: 400 }
      );
    }

    if (capture.userId && capture.userId !== session.user.id) {
      return NextResponse.json({ error: 'Session user mismatch' }, { status: 403 });
    }

    if (!capture.captureId) {
      return NextResponse.json({ error: 'Payment capture ID was not returned by PayPal.' }, { status: 502 });
    }

    const plan = capture.plan || 'plus';
    const db = getDb();
    const capturedAt = new Date();

    const existingPurchase = await db
      .select({ id: planPurchases.id })
      .from(planPurchases)
      .where(eq(planPurchases.providerOrderId, capture.id));

    if (existingPurchase.length === 0) {
      const baselineResumes: Array<{ id: string }> = await db
        .select({ id: resumes.id })
        .from(resumes)
        .where(eq(resumes.userId, session.user.id));

      await db.insert(planPurchases).values({
        id: crypto.randomUUID(),
        userId: session.user.id,
        plan,
        providerOrderId: capture.id,
        providerCaptureId: capture.captureId,
        amountCents: plan === 'full' ? 1900 : 900,
        currency: 'USD',
        capturedAt,
        baselineResumeIdsJson: JSON.stringify(baselineResumes.map((resume) => resume.id)),
        status: 'active',
        createdAt: capturedAt,
      });
    }

    await db
      .update(users)
      .set({
        plan,
        stripeCustomerId: capture.payerId || capture.id,
        subscriptionStatus: 'lifetime',
      })
      .where(eq(users.id, session.user.id));

    return NextResponse.json({
      success: true,
      plan,
      subscriptionStatus: 'lifetime',
    });
  } catch (err: any) {
    console.error('Error verifying PayPal order:', err);
    return NextResponse.json({ error: err.message || 'Verification failed' }, { status: 500 });
  }
}

