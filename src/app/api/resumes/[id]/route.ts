import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';

const INTERNAL_SECRET = process.env.INTERNAL_SECRET || 'dev-secret-cf-render-token-98765';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const token = req.nextUrl.searchParams.get('token');

  // Check if authorized via internal secret (for Cloudflare Browser Rendering Puppeteer export)
  const isInternalService = token && token === INTERNAL_SECRET;

  const session = await getRequestSession(req);
  if (!session && !isInternalService) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = getDb();
  let queryResult;

  if (isInternalService) {
    queryResult = await db.select().from(resumes).where(eq(resumes.id, id));
  } else {
    // Enforce user row isolation: user_id == session.user.id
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

  const db = getDb();
  // Enforce user row isolation on delete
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

