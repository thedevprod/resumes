import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { signSessionToken, COOKIE_NAME } from '@/lib/auth';
import { eq } from 'drizzle-orm';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const error = url.searchParams.get('error');

  if (error || !code) {
    return NextResponse.redirect(new URL('/?error=oauth_cancelled', req.url));
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = `${url.origin}/api/auth/callback/google`;

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(new URL('/?error=missing_credentials', req.url));
  }

  try {
    // 1. Exchange code for token
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok) {
      console.error('Google token exchange error:', tokenData);
      return NextResponse.redirect(new URL('/?error=token_exchange_failed', req.url));
    }

    // 2. Fetch user profile
    const profileResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await profileResponse.json();

    const db = getDb();
    const existingUsers = await db.select().from(users).where(eq(users.email, profile.email));

    let userId: string;
    if (existingUsers.length > 0) {
      userId = existingUsers[0].id;
      await db.update(users).set({
        name: profile.name,
        avatarUrl: profile.picture,
      }).where(eq(users.id, userId));
    } else {
      userId = crypto.randomUUID();
      await db.insert(users).values({
        id: userId,
        email: profile.email,
        name: profile.name,
        avatarUrl: profile.picture,
        createdAt: new Date(),
      });
    }

    // 3. Create session JWT
    const token = await signSessionToken({
      id: userId,
      email: profile.email,
      name: profile.name,
      avatarUrl: profile.picture,
    });

    const redirectResponse = NextResponse.redirect(new URL('/dashboard', req.url));
    redirectResponse.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return redirectResponse;
  } catch (err: any) {
    console.error('OAuth callback error:', err);
    return NextResponse.redirect(new URL('/?error=server_error', req.url));
  }
}

