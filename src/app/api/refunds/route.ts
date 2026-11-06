import { NextRequest, NextResponse } from 'next/server';
import { and, desc, eq } from 'drizzle-orm';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { planPurchases, resumeDownloads, resumes, type Resume, type ResumeDownload } from '@/lib/db/schema';
import { refundPayPalCapture } from '@/lib/paypal';

const REFUND_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

type RefundDecision = {
  eligible: boolean;
  refundAmountCents: number;
  reason: string;
  newResumeCount: number;
  newResumeDownloadCount: number;
  changedResumeCount: number;
  daysRemaining: number;
};

function parseBaselineIds(value: string): Set<string> {
  try {
    const parsed = JSON.parse(value);
    return new Set(Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}

async function getRefundDecision(userId: string): Promise<{
  purchase: typeof planPurchases.$inferSelect | null;
  decision: RefundDecision;
}> {
  const db = getDb();
  const [purchase] = await db
    .select()
    .from(planPurchases)
    .where(and(eq(planPurchases.userId, userId), eq(planPurchases.status, 'active')))
    .orderBy(desc(planPurchases.capturedAt))
    .limit(1);

  if (!purchase) {
    return {
      purchase: null,
      decision: {
        eligible: false,
        refundAmountCents: 0,
        reason: 'No eligible paid purchase was found.',
        newResumeCount: 0,
        newResumeDownloadCount: 0,
        changedResumeCount: 0,
        daysRemaining: 0,
      },
    };
  }

  const now = Date.now();
  const capturedAt = purchase.capturedAt.getTime();
  const elapsed = now - capturedAt;
  const daysRemaining = Math.max(0, Math.ceil((REFUND_WINDOW_MS - elapsed) / (24 * 60 * 60 * 1000)));
  const baselineIds = parseBaselineIds(purchase.baselineResumeIdsJson);
  const userResumes: Resume[] = await db.select().from(resumes).where(eq(resumes.userId, userId));
  const newResumes = userResumes.filter((resume: Resume) => !baselineIds.has(resume.id) && resume.createdAt.getTime() >= capturedAt);
  const changedResumes = userResumes.filter((resume: Resume) => {
    if (resume.updatedAt.getTime() <= capturedAt) return false;
    if (baselineIds.has(resume.id)) return true;
    return resume.updatedAt.getTime() > resume.createdAt.getTime() + 1000;
  });
  const downloads: ResumeDownload[] = await db
    .select()
    .from(resumeDownloads)
    .where(and(eq(resumeDownloads.userId, userId)));
  const newResumeDownloads = downloads.filter(
    (download: ResumeDownload) => download.downloadedAt.getTime() >= capturedAt && !baselineIds.has(download.resumeId)
  );

  if (elapsed > REFUND_WINDOW_MS) {
    return {
      purchase,
      decision: {
        eligible: false,
        refundAmountCents: 0,
        reason: 'The 7-day refund window has expired.',
        newResumeCount: newResumes.length,
        newResumeDownloadCount: newResumeDownloads.length,
        changedResumeCount: changedResumes.length,
        daysRemaining,
      },
    };
  }

  if (newResumeDownloads.length > 0) {
    return {
      purchase,
      decision: {
        eligible: false,
        refundAmountCents: 0,
        reason: 'Refunds are unavailable after downloading a newly-created resume.',
        newResumeCount: newResumes.length,
        newResumeDownloadCount: newResumeDownloads.length,
        changedResumeCount: changedResumes.length,
        daysRemaining,
      },
    };
  }

  if (changedResumes.length > 0) {
    return {
      purchase,
      decision: {
        eligible: false,
        refundAmountCents: 0,
        reason: 'Refunds require no changes to resumes after payment.',
        newResumeCount: newResumes.length,
        newResumeDownloadCount: 0,
        changedResumeCount: changedResumes.length,
        daysRemaining,
      },
    };
  }

  if (newResumes.length === 0) {
    return {
      purchase,
      decision: {
        eligible: true,
        refundAmountCents: purchase.amountCents,
        reason: 'Full refund: no new resume, edit, or qualifying download was recorded.',
        newResumeCount: 0,
        newResumeDownloadCount: 0,
        changedResumeCount: 0,
        daysRemaining,
      },
    };
  }

  if (purchase.plan === 'plus' && newResumes.length === 1) {
    return {
      purchase,
      decision: {
        eligible: true,
        refundAmountCents: Math.floor(purchase.amountCents / 2),
        reason: '50% refund: one new Plus resume was created but not changed or downloaded.',
        newResumeCount: 1,
        newResumeDownloadCount: 0,
        changedResumeCount: 0,
        daysRemaining,
      },
    };
  }

  return {
    purchase,
    decision: {
      eligible: false,
      refundAmountCents: 0,
      reason: 'This purchase has activity outside the full or partial refund conditions.',
      newResumeCount: newResumes.length,
      newResumeDownloadCount: 0,
      changedResumeCount: 0,
      daysRemaining,
    },
  };
}

export async function GET(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session || session.user.isGuest) {
    return NextResponse.json({ error: 'Sign in to check refund eligibility.' }, { status: 401 });
  }

  const result = await getRefundDecision(session.user.id);
  return NextResponse.json(result.decision);
}

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session || session.user.isGuest) {
    return NextResponse.json({ error: 'Sign in to request a refund.' }, { status: 401 });
  }

  const result = await getRefundDecision(session.user.id);
  if (!result.purchase || !result.decision.eligible) {
    return NextResponse.json({ ...result.decision, refunded: false }, { status: 403 });
  }

  const db = getDb();
  const requestedAt = new Date();
  await db
    .update(planPurchases)
    .set({
      status: 'refund_pending',
      refundAmountCents: result.decision.refundAmountCents,
      refundReason: result.decision.reason,
      refundRequestedAt: requestedAt,
    })
    .where(eq(planPurchases.id, result.purchase.id));

  try {
    await refundPayPalCapture({
      captureId: result.purchase.providerCaptureId,
      amountCents:
        result.decision.refundAmountCents === result.purchase.amountCents
          ? undefined
          : result.decision.refundAmountCents,
    });

    await db
      .update(planPurchases)
      .set({ status: 'refunded', refundedAt: new Date() })
      .where(eq(planPurchases.id, result.purchase.id));

    return NextResponse.json({ ...result.decision, refunded: true });
  } catch (error) {
    await db
      .update(planPurchases)
      .set({ status: 'active' })
      .where(eq(planPurchases.id, result.purchase.id));
    console.error('Refund processing failed:', error);
    return NextResponse.json({ error: 'Refund could not be processed. Please contact support.' }, { status: 502 });
  }
}
