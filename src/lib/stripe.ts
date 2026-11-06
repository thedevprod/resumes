import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || 'sk_test_51UXh982flS5H9QpVBeSYROP48JFK1nN4o3eNa67CAdOuAtRxnARsP78L5AUnZX5xjZpxuy8nYo1szWBASryYM2Nc00EiYo7YHl';

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: '2025-02-24.acacia' as any,
  typescript: true,
});

export const PLAN_CONFIGS = {
  free: {
    id: 'free',
    name: 'Free',
    maxResumes: 1,
    priceMonthly: 0,
    priceYearly: 0,
  },
  plus: {
    id: 'plus',
    name: 'Plus',
    maxResumes: 3,
    priceMonthly: 499, // $4.99 in cents
    priceYearly: 3900, // $39.00 in cents
  },
  full: {
    id: 'full',
    name: 'Full Unlimited',
    maxResumes: Infinity,
    priceMonthly: 999, // $9.99 in cents
    priceYearly: 7900, // $79.00 in cents
  },
} as const;

export type PlanType = 'free' | 'plus' | 'full';

