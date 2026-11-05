import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
import { eq, desc } from 'drizzle-orm';
import { sampleResumes, defaultCustomization } from '@/lib/data/sampleResumes';
import { ResumeLanguage } from '@/lib/types/resume';

export async function GET(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = getDb();
  // Enforce user row isolation
  const userResumes = await db
    .select()
    .from(resumes)
    .where(eq(resumes.userId, session.user.id))
    .orderBy(desc(resumes.updatedAt));

  return NextResponse.json({ resumes: userResumes });
}

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Guests cannot create persistent resumes in D1
  if (session.user.isGuest || session.user.id === 'guest') {
    return NextResponse.json(
      { error: 'Guests cannot save resumes. Please sign in with Google.', isGuest: true },
      { status: 403 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const language: ResumeLanguage = body.language || 'en';
    const templateId = body.templateId || 'modern';
    const title = body.title || (language === 'ar' ? 'سيرة ذاتية جديدة' : language === 'fr' ? 'Nouveau CV' : 'Untitled Resume');

    // Use sample data matching language as starter content
    const sample = sampleResumes[language] || sampleResumes.en;

    const newResumeId = crypto.randomUUID();
    const now = new Date();

    const db = getDb();
    await db.insert(resumes).values({
      id: newResumeId,
      userId: session.user.id,
      title,
      language,
      templateId,
      contentJson: JSON.stringify(sample.content),
      customizationJson: JSON.stringify({
        ...defaultCustomization,
        style: {
          ...defaultCustomization.style,
          fontFamily: language === 'ar' ? 'cairo' : 'inter',
        },
      }),
      createdAt: now,
      updatedAt: now,
    });

    const [created] = await db
      .select()
      .from(resumes)
      .where(eq(resumes.id, newResumeId));

    return NextResponse.json({ resume: created }, { status: 201 });
  } catch (err: any) {
    console.error('Error creating resume:', err);
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
  }
}

