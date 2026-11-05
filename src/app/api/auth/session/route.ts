import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const session = await getRequestSession(req);
  return NextResponse.json({ session });
}

