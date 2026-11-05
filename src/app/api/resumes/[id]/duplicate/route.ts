import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = getDb();
  const existing = await db
    .select()
    .from(resumes)
    .where(and(eq(resumes.id, id), eq(resumes.userId, session.user.id)));

  if (existing.length === 0) {
    return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
  }

  const original = existing[0];
  const newId = crypto.randomUUID();
  const now = new Date();

  await db.insert(resumes).values({
    id: newId,
    userId: session.user.id,
    title: `${original.title} (Copy)`,
    language: original.language,
    templateId: original.templateId,
    contentJson: original.contentJson,
    customizationJson: original.customizationJson,
    createdAt: now,
    updatedAt: now,
  });

  const [duplicated] = await db.select().from(resumes).where(eq(resumes.id, newId));
  return NextResponse.json({ resume: duplicated }, { status: 201 });
}

