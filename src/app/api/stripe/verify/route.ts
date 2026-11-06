import { NextRequest } from 'next/server';
import { POST as paypalVerify } from '@/app/api/paypal/verify/route';

// Forwarding /api/stripe/verify to /api/paypal/verify for backwards compatibility
export async function POST(req: NextRequest) {
  return paypalVerify(req);
}
