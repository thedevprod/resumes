import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

export interface SessionUser {
  id: string;
  email: string;
  name?: string | null;
  avatarUrl?: string | null;
  plan?: string | null;
  isGuest?: boolean;
}

export interface Session {
  user: SessionUser;
  expires: string;
}

const COOKIE_NAME = 'cvlyom_session';

function getJwtSecret(): Uint8Array {
  let secret = process.env.JWT_SECRET;
  try {
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const cf = getCloudflareContext();
    if (cf?.env?.JWT_SECRET) secret = cf.env.JWT_SECRET;
  } catch {}
  if (!secret) {
    const cfEnv = (globalThis as any).__env;
    if (cfEnv?.JWT_SECRET) secret = cfEnv.JWT_SECRET;
  }
  return new TextEncoder().encode(secret || 'dev-jwt-edge-secret-key-super-secure');
}

/**
 * Sign an edge-compatible JWT session token
 */
export async function signSessionToken(user: SessionUser): Promise<string> {
  const secretKey = getJwtSecret();
  return new SignJWT({
    id: user.id,
    email: user.email,
    name: user.name || '',
    avatarUrl: user.avatarUrl || '',
    isGuest: Boolean(user.isGuest),
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secretKey);
}

/**
 * Verify JWT session token
 */
export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const secretKey = getJwtSecret();
    const { payload } = await jwtVerify(token, secretKey);
    return {
      id: payload.id as string,
      email: payload.email as string,
      name: (payload.name as string) || null,
      avatarUrl: (payload.avatarUrl as string) || null,
      isGuest: Boolean(payload.isGuest),
    };
  } catch {
    return null;
  }
}

/**
 * Get current session from Next.js server cookies
 */
export async function getServerSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const user = await verifySessionToken(token);
  if (!user) return null;

  return {
    user,
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  };
}

/**
 * Get session from NextRequest (for middleware and edge API routes)
 */
export async function getRequestSession(req: NextRequest): Promise<Session | null> {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const user = await verifySessionToken(token);
  if (!user) return null;

  return {
    user,
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  };
}

export { COOKIE_NAME };
