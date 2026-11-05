import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { users, resumes } from '@/lib/db/schema';
import { signSessionToken, COOKIE_NAME } from '@/lib/auth';
import { eq } from 'drizzle-orm';
import { sampleResumes } from '@/lib/data/sampleResumes';

export async function POST(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const demoUserType = url.searchParams.get('user') || 'demo';

    let userId = 'user_demo_primary';
    let email = 'demo@example.com';
    let name = 'Alex Demo User';
    let avatarUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face';

    if (demoUserType === 'bob') {
      userId = 'user_demo_bob';
      email = 'bob@example.com';
      name = 'Bob Tester (Isolation Test)';
      avatarUrl = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face';
    }

    const db = getDb();

    // Check if user exists
    const existingUsers = await db.select().from(users).where(eq(users.id, userId));
    if (existingUsers.length === 0) {
      await db.insert(users).values({
        id: userId,
        email,
        name,
        avatarUrl,
        createdAt: new Date(),
      });

      // Seed starter resumes for this user
      if (demoUserType === 'bob') {
        // Bob gets 1 French resume
        const frSample = sampleResumes.fr;
        await db.insert(resumes).values({
          id: crypto.randomUUID(),
          userId,
          title: frSample.title,
          language: 'fr',
          templateId: 'modern',
          contentJson: JSON.stringify(frSample.content),
          customizationJson: JSON.stringify(frSample.customization),
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      } else {
        // Primary demo user gets English and Arabic sample resumes
        const enSample = sampleResumes.en;
        const arSample = sampleResumes.ar;

        await db.insert(resumes).values({
          id: crypto.randomUUID(),
          userId,
          title: enSample.title,
          language: 'en',
          templateId: 'modern',
          contentJson: JSON.stringify(enSample.content),
          customizationJson: JSON.stringify(enSample.customization),
          createdAt: new Date(Date.now() - 3600000),
          updatedAt: new Date(),
        });

        await db.insert(resumes).values({
          id: crypto.randomUUID(),
          userId,
          title: arSample.title,
          language: 'ar',
          templateId: 'classic',
          contentJson: JSON.stringify(arSample.content),
          customizationJson: JSON.stringify(arSample.customization),
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
    }

    const token = await signSessionToken({
      id: userId,
      email,
      name,
      avatarUrl,
    });

    const response = NextResponse.json({
      success: true,
      user: { id: userId, email, name, avatarUrl },
    });

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error('Demo auth error:', error);
    return NextResponse.json({ error: error.message || 'Authentication failed' }, { status: 500 });
  }
}

