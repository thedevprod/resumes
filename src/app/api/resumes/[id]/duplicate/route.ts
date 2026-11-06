import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes, users } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';
import { PLAN_CONFIGS, PlanType } from '@/lib/stripe';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Guests cannot create or duplicate persistent resumes
  if (session.user.isGuest || session.user.id === 'guest') {
    return NextResponse.json(
      { error: 'Guests cannot duplicate resumes. Please sign in with Google.', isGuest: true },
      { status: 403 }
    );
  }

  const db = getDb();

  // 1. Enforce strict plan quota check on duplication
  const [userRecord] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.user.id));

  const userPlan = (userRecord?.plan || 'free') as PlanType;
  const planConfig = PLAN_CONFIGS[userPlan] || PLAN_CONFIGS.free;

  const existingResumes = await db
    .select({ id: resumes.id })
    .from(resumes)
    .where(eq(resumes.userId, session.user.id));

  if (existingResumes.length >= planConfig.maxResumes) {
    return NextResponse.json(
      {
        error: `You have reached your limit of ${planConfig.maxResumes} resume${
          planConfig.maxResumes > 1 ? 's' : ''
        } on the ${planConfig.name} plan. Upgrade to duplicate or create more resumes!`,
        planLimitReached: true,
        currentPlan: userPlan,
        currentCount: existingResumes.length,
        maxAllowed: planConfig.maxResumes,
      },
      { status: 403 }
    );
  }

  // 2. Fetch the original resume to clone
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
