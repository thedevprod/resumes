import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { createPayPalOrder, PLAN_CONFIGS, PlanType } from '@/lib/paypal';

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Please sign in to upgrade.' }, { status: 401 });
  }

  if (session.user.isGuest || session.user.id === 'guest') {
    return NextResponse.json(
      { error: 'Guests cannot purchase upgrades. Please sign in with Google first.' },
      { status: 403 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const plan: PlanType = body.plan;

    if (plan !== 'plus' && plan !== 'full') {
      return NextResponse.json(
        { error: 'Invalid plan selected. Only Plus and Full one-time purchases are available.' },
        { status: 400 }
      );
    }

    const config = PLAN_CONFIGS[plan];
    if (!config.priceOneTime) {
      return NextResponse.json({ error: 'Invalid plan pricing.' }, { status: 400 });
    }

    // Strictly validate origin to prevent Open Redirects or session token leakage
    const rawOrigin = req.headers.get('origin') || '';
    const allowedOrigins = [
      'https://cvlyom.online',
      'https://www.cvlyom.online',
      'https://multilingual-resume-builder.thedevmoses.workers.dev',
      'http://localhost:3000',
      'http://127.0.0.1:3000',
    ];
    const origin = allowedOrigins.includes(rawOrigin)
      ? rawOrigin
      : (process.env.NEXT_PUBLIC_APP_URL || 'https://cvlyom.online');

    const returnUrl = `${origin}/dashboard?upgrade=success`;
    const cancelUrl = `${origin}/dashboard?upgrade=cancelled`;

    const { id, approveUrl } = await createPayPalOrder({
      plan,
      userId: session.user.id,
      userEmail: session.user.email,
      returnUrl,
      cancelUrl,
    });

    return NextResponse.json({ url: approveUrl, orderId: id });
  } catch (err: any) {
    console.error('PayPal checkout error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to initiate PayPal checkout session.' },
      { status: 500 }
    );
  }
}

