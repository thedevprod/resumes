import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  let clientId = process.env.GOOGLE_CLIENT_ID;

  try {
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const cf = getCloudflareContext();
    if (cf?.env?.GOOGLE_CLIENT_ID) clientId = cf.env.GOOGLE_CLIENT_ID;
  } catch {}

  const redirectUri = `${new URL(req.url).origin}/api/auth/callback/google`;

  if (!clientId) {
    return NextResponse.redirect(new URL('/?oauth_notice=not_configured', req.url));
  }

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
  return NextResponse.redirect(`${rootUrl}?${qs.toString()}`);
}
