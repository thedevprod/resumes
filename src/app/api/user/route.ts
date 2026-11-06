import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession, COOKIE_NAME } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { users, resumes } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

/**
 * GET /api/user
 * Returns the currently authenticated user's profile and data minimization summary.
 */
export async function GET(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (session.user.isGuest) {
    return NextResponse.json({
      user: {
        id: 'guest',
        name: 'Guest User',
        email: 'guest@cvlyom.online',
        plan: 'free',
        isGuest: true,
      },
      dataMinimizationNotice: 'Guest sessions are ephemeral and stored locally in browser storage.',
    });
  }

  const db = getDb();
  const userRows = await db.select().from(users).where(eq(users.id, session.user.id));
  if (userRows.length === 0) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const user = userRows[0];
  const userResumes = await db.select({ id: resumes.id }).from(resumes).where(eq(resumes.userId, user.id));

  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      avatarUrl: user.avatarUrl,
      plan: user.plan,
      createdAt: user.createdAt,
      totalResumes: userResumes.length,
    },
    privacy: {
      dataCollected: ['Account ID', 'Email', 'Full Name', 'Profile Avatar', 'User-Created Resumes'],
      dataRetentionPolicy: 'Data is strictly retained only while your account remains active. No third-party data broker sharing.',
      algerianLaw1807Compliance: true,
      gdprCompliance: true,
    },
  });
}

/**
 * DELETE /api/user
 * "Delete on Request" / Right to be Forgotten:
 * Permanently deletes user account, all resumes, and session credentials.
 */
export async function DELETE(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (session.user.isGuest) {
    return NextResponse.json(
      { error: 'Guest accounts do not store remote data. Clear your browser cookies and storage to reset.' },
      { status: 400 }
    );
  }

  const db = getDb();
  const userId = session.user.id;

  try {
    // 1. Delete all resumes owned by this user
    await db.delete(resumes).where(eq(resumes.userId, userId));

    // 2. Delete user account record
    await db.delete(users).where(eq(users.id, userId));

    // 3. Invalidate and clear auth cookie
    const response = NextResponse.json({
      success: true,
      message: 'Account, personal data, and all resumes have been permanently deleted in accordance with GDPR and Algerian Law 18-07.',
    });

    response.cookies.set(COOKIE_NAME, '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });

    return response;
  } catch (err: any) {
    console.error('Failed to delete user account:', err);
    return NextResponse.json(
      { error: 'Failed to complete data deletion request. Please contact support at thedevmoses@gmail.com' },
      { status: 500 }
    );
  }
}

