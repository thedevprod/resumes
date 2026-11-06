import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  let clientId = process.env.GOOGLE_CLIENT_ID;

  try {
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const cf = getCloudflareContext();
    if (cf?.env?.GOOGLE_CLIENT_ID) clientId = cf.env.GOOGLE_CLIENT_ID;
  } catch {}

  if (!clientId) {
    const cfEnv = (req as any).env || (globalThis as any).__env;
    if (cfEnv?.GOOGLE_CLIENT_ID) clientId = cfEnv.GOOGLE_CLIENT_ID;
  }

  if (!clientId) {
    clientId = '769547906896-o1s07jhnthe5o0q25ibpkivtrpm40h2m.apps.googleusercontent.com';
  }

  const origin = new URL(req.url).origin;
  const redirectUri = `${origin}/api/auth/callback/google`;

  const state = crypto.randomUUID();
  const rootUrl = 'https://accounts.google.com/o/oauth2/v2/auth';
  const options = {
    redirect_uri: redirectUri,
    client_id: clientId,
    access_type: 'offline',
    response_type: 'code',
    prompt: 'consent',
    scope: ['https://www.googleapis.com/auth/userinfo.profile', 'https://www.googleapis.com/auth/userinfo.email'].join(' '),
    state: state,
  };

  const qs = new URLSearchParams(options);
  const response = NextResponse.redirect(`${rootUrl}?${qs.toString()}`);

  // Store anti-CSRF state token in a secure, HTTP-only cookie
  response.cookies.set('cvlyom_oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 10 * 60, // 10 minutes
  });

  return response;
}
