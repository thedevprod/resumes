import { NextRequest, NextResponse } from 'next/server';
import { signSessionToken, COOKIE_NAME } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const token = await signSessionToken({
    id: 'guest',
    email: 'guest@preview.local',
    name: 'Guest User',
    avatarUrl: null,
    isGuest: true,
  });

  const response = NextResponse.json({
    success: true,
    user: { id: 'guest', email: 'guest@preview.local', name: 'Guest User', isGuest: true },
  });

  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 24 * 60 * 60, // 24 hours
  });

  return response;
}
