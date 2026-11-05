import { NextRequest, NextResponse } from 'next/server';
import { signSessionToken, COOKIE_NAME } from '@/lib/auth';

async function handleGuest(req: NextRequest) {
  const token = await signSessionToken({
    id: 'guest',
    email: 'guest@preview.local',
    name: 'Guest User',
    avatarUrl: null,
    isGuest: true,
  });

  const isHtml = req.headers.get('accept')?.includes('text/html') || req.method === 'GET';
  const response = isHtml
    ? NextResponse.redirect(new URL('/editor/guest', req.url))
    : NextResponse.json({
        success: true,
        user: { id: 'guest', email: 'guest@preview.local', name: 'Guest User', isGuest: true },
        redirectUrl: '/editor/guest',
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

export async function GET(req: NextRequest) {
  return handleGuest(req);
}

export async function POST(req: NextRequest) {
  return handleGuest(req);
}
