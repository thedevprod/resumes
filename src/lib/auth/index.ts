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

const COOKIE_NAME = 'edge_cv_session';
const SECRET_KEY = process.env.JWT_SECRET || 'dev-jwt-edge-secret-key-super-secure';
const encodedSecret = new TextEncoder().encode(SECRET_KEY);

/**
 * Sign an edge-compatible JWT session token
 */
export async function signSessionToken(user: SessionUser): Promise<string> {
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
    .sign(encodedSecret);
}

/**
 * Verify JWT session token
 */
export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, encodedSecret);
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
