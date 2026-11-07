import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';
import { sampleResumes, getSamplePersona, defaultCustomization } from '@/lib/data/sampleResumes';

function getInternalSecret(): string {
  let secret = process.env.INTERNAL_SECRET;
  try {
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const cf = getCloudflareContext();
    if (cf?.env?.INTERNAL_SECRET) secret = cf.env.INTERNAL_SECRET;
  } catch {}
  if (!secret) {
    const cfEnv = (globalThis as any).__env;
    if (cfEnv?.INTERNAL_SECRET) secret = cfEnv.INTERNAL_SECRET;
  }
  return secret || 'dev-secret-cf-render-token-98765';
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const token = req.nextUrl.searchParams.get('token');
  const internalSecret = getInternalSecret();
  const isInternalService = Boolean(token && token === internalSecret);

  const session = await getRequestSession(req);
  if (!session && !isInternalService) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Handle in-memory guest resume
  if (id === 'guest' || session?.user?.isGuest) {
    const lang = req.nextUrl.searchParams.get('lang') || 'en';
    const sample = getSamplePersona(lang as 'ar' | 'en' | 'fr', 'female');
    return NextResponse.json({
      resume: {
        id: 'guest',
        userId: 'guest',
        title: sample.title,
        language: lang,
        templateId: 'modern',
        contentJson: JSON.stringify(sample.content),
        customizationJson: JSON.stringify(sample.customization),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }

  const db = getDb();
  let queryResult;

  if (isInternalService) {
    queryResult = await db.select().from(resumes).where(eq(resumes.id, id));
  } else {
    // Strict user row isolation: user_id == session.user.id
    queryResult = await db
      .select()
      .from(resumes)
      .where(and(eq(resumes.id, id), eq(resumes.userId, session!.user.id)));
  }

  if (queryResult.length === 0) {
    return NextResponse.json({ error: 'Resume not found or access denied' }, { status: 404 });
  }

  return NextResponse.json({ resume: queryResult[0] });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Guests cannot mutate database
  if (session.user.isGuest || session.user.id === 'guest' || id === 'guest') {
    return NextResponse.json(
      { error: 'Guests cannot save. Please sign in with Google to save your resume.', isGuest: true },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const db = getDb();

    // Verify ownership before mutation
    const existing = await db
      .select()
      .from(resumes)
      .where(and(eq(resumes.id, id), eq(resumes.userId, session.user.id)));

    if (existing.length === 0) {
      return NextResponse.json({ error: 'Resume not found or access denied' }, { status: 404 });
    }

    const updateData: any = {
      updatedAt: new Date(),
    };

    if (body.title !== undefined) updateData.title = body.title;
    if (body.language !== undefined) updateData.language = body.language;
    if (body.templateId !== undefined) updateData.templateId = body.templateId;
    if (body.contentJson !== undefined) {
      updateData.contentJson = typeof body.contentJson === 'string' ? body.contentJson : JSON.stringify(body.contentJson);
    }
    if (body.customizationJson !== undefined) {
      updateData.customizationJson = typeof body.customizationJson === 'string' ? body.customizationJson : JSON.stringify(body.customizationJson);
    }

    await db.update(resumes).set(updateData).where(and(eq(resumes.id, id), eq(resumes.userId, session.user.id)));

    const [updated] = await db.select().from(resumes).where(eq(resumes.id, id));
    return NextResponse.json({ resume: updated });
  } catch (err: any) {
    console.error('Error saving resume:', err);
    return NextResponse.json({ error: err.message || 'Failed to save' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (session.user.isGuest || session.user.id === 'guest') {
    return NextResponse.json({ error: 'Guests cannot delete records' }, { status: 403 });
  }

  const db = getDb();
  const existing = await db
    .select()
    .from(resumes)
    .where(and(eq(resumes.id, id), eq(resumes.userId, session.user.id)));

  if (existing.length === 0) {
    return NextResponse.json({ error: 'Resume not found or access denied' }, { status: 404 });
  }

  await db.delete(resumes).where(and(eq(resumes.id, id), eq(resumes.userId, session.user.id)));
  return NextResponse.json({ success: true });
}
