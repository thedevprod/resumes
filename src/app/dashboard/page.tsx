import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes, users } from '@/lib/db/schema';
import { eq, desc } from 'drizzle-orm';
import { PlanType } from '@/lib/stripe';
import { DashboardClient } from '@/components/dashboard/DashboardClient';

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session || session.user?.isGuest) {
    redirect('/');
  }

  const db = getDb();
  // Fetch user record for plan details
  const [userRecord] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.user.id));
  const userPlan = (userRecord?.plan || 'free') as PlanType;

  // Enforce user row isolation: user_id == session.user.id
  const userResumes = await db
    .select()
    .from(resumes)
    .where(eq(resumes.userId, session.user.id))
    .orderBy(desc(resumes.updatedAt));

  return (
    <DashboardClient
      user={{ ...session.user, plan: userPlan }}
      initialPlan={userPlan}
      initialResumes={userResumes}
    />
  );
}
