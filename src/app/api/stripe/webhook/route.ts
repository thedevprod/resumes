import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ message: 'Stripe webhook retired. Payments now processed via PayPal.' });
}
