import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes, users } from '@/lib/db/schema';
import { eq, desc } from 'drizzle-orm';
import { sampleResumes, getSamplePersona, getNextAlternatingGender, defaultCustomization } from '@/lib/data/sampleResumes';
import { ResumeLanguage } from '@/lib/types/resume';
import { PLAN_CONFIGS, PlanType } from '@/lib/stripe';

export async function GET(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = getDb();
  // Fetch user record for plan status
  const [userRecord] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.user.id));

  const plan = (userRecord?.plan || 'free') as PlanType;

  // Enforce user row isolation
  const userResumes = await db
    .select()
    .from(resumes)
    .where(eq(resumes.userId, session.user.id))
    .orderBy(desc(resumes.updatedAt));

  return NextResponse.json({
    resumes: userResumes,
    plan,
    planConfig: PLAN_CONFIGS[plan] || PLAN_CONFIGS.free,
  });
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
    const db = getDb();

    // Check user's current plan and resume count limits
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
          error: `You have reached your limit of ${planConfig.maxResumes} resume${planConfig.maxResumes > 1 ? 's' : ''} on the ${planConfig.name} plan. Upgrade to create more resumes!`,
          planLimitReached: true,
          currentPlan: userPlan,
          currentCount: existingResumes.length,
          maxAllowed: planConfig.maxResumes,
        },
        { status: 403 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const language: ResumeLanguage = body.language || 'en';
    const templateId = body.templateId || 'modern';
    // Use alternating mock template (Woman / Man) matching language as starter content
    const sample = getSamplePersona(language, getNextAlternatingGender());
    const title = body.title || sample.title || (language === 'ar' ? 'سيرة ذاتية جديدة' : language === 'fr' ? 'Nouveau CV' : 'Untitled Resume');

    const newResumeId = crypto.randomUUID();
    const now = new Date();

    await db.insert(resumes).values({
      id: newResumeId,
      userId: session.user.id,
      title,
      language,
      templateId,
      contentJson: JSON.stringify(sample.content),
      customizationJson: JSON.stringify({
        ...sample.customization,
        style: {
          ...sample.customization.style,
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

