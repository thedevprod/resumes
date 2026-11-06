import { NextRequest } from 'next/server';
import { POST as paypalCheckout } from '@/app/api/paypal/checkout/route';

// Forwarding /api/stripe/checkout to /api/paypal/checkout for backwards compatibility
export async function POST(req: NextRequest) {
  return paypalCheckout(req);
}
