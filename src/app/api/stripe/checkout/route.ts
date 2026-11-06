import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { stripe, PLAN_CONFIGS, PlanType } from '@/lib/stripe';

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
        { error: 'Invalid plan selected. Only Plus and Full one-time purchases are available via checkout.' },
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

    // Strict One-Time Purchase Checkout Session (No recurring subscription)
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: session.user.email,
      client_reference_id: session.user.id,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: config.priceOneTime,
            product_data: {
              name: `cvlyom ${config.name} (One-Time Lifetime Access)`,
              description:
                plan === 'plus'
                  ? 'One-time payment for lifetime access: manage up to 3 resumes with unlimited vector PDF exports.'
                  : 'One-time payment for lifetime access: unlimited resumes, all models, priority rendering, and future updates.',
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        userId: session.user.id,
        plan,
        purchaseType: 'one-time-lifetime',
      },
      success_url: `${origin}/dashboard?session_id={CHECKOUT_SESSION_ID}&upgrade=success`,
      cancel_url: `${origin}/dashboard?upgrade=cancelled`,
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (err: any) {
    console.error('Stripe checkout error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to initiate Stripe Checkout session.' },
      { status: 500 }
    );
  }
}
