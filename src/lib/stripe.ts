import Stripe from 'stripe';

const stripeSecretKey =
  process.env.STRIPE_SECRET_KEY ||
  'sk_test_51UXh982flS5H9QpVBeSYROP48JFK1nN4o3eNa67CAdOuAtRxnARsP78L5AUnZX5xjZpxuy8nYo1szWBASryYM2Nc00EiYo7YHl';

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: '2025-02-24.acacia' as any,
  typescript: true,
});

export const PLAN_CONFIGS = {
  free: {
    id: 'free',
    name: 'Free',
    maxResumes: 1,
    priceOneTime: 0,
    priceDisplay: '$0',
    billingType: 'free' as const,
    description: 'Create & export 1 professional resume for free.',
  },
  plus: {
    id: 'plus',
    name: 'Plus',
    maxResumes: 3,
    priceOneTime: 900, // $9.00 USD one-time
    priceDisplay: '$9',
    billingType: 'one-time' as const,
    description: 'Target multiple roles with up to 3 specialized resumes. One-time payment, lifetime access.',
  },
  full: {
    id: 'full',
    name: 'Full Unlimited',
    maxResumes: Infinity,
    priceOneTime: 1900, // $19.00 USD one-time
    priceDisplay: '$19',
    billingType: 'one-time' as const,
    description: 'Unlimited resumes, priority rendering, and all current & future models. One-time payment, lifetime access.',
  },
} as const;

export type PlanType = 'free' | 'plus' | 'full';
