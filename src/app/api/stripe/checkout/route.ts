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
      { error: 'Guests cannot purchase subscriptions. Please sign in with Google first.' },
      { status: 403 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const plan: PlanType = body.plan;
    const billingPeriod: 'month' | 'year' = body.billingPeriod === 'year' ? 'year' : 'month';

    if (plan !== 'plus' && plan !== 'full') {
      return NextResponse.json({ error: 'Invalid plan selected.' }, { status: 400 });
    }

    const config = PLAN_CONFIGS[plan];
    const unitAmount = billingPeriod === 'year' ? config.priceYearly : config.priceMonthly;
    const interval = billingPeriod === 'year' ? 'year' : 'month';

    const origin = req.headers.get('origin') || 'https://multilingual-resume-builder.thedevmoses.workers.dev';

    const checkoutSession = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer_email: session.user.email,
      client_reference_id: session.user.id,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: unitAmount,
            recurring: {
              interval,
            },
            product_data: {
              name: `EdgeCV Studio ${config.name} Plan (${billingPeriod === 'year' ? 'Yearly' : 'Monthly'})`,
              description:
                plan === 'plus'
                  ? 'Manage up to 3 resumes with unlimited vector PDF downloads and premium templates.'
                  : 'Unlimited resume management, priority rendering, and all current & future templates.',
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        userId: session.user.id,
        plan,
        billingPeriod,
      },
      subscription_data: {
        metadata: {
          userId: session.user.id,
          plan,
        },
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
