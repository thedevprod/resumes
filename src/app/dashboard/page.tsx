import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
import { eq, desc } from 'drizzle-orm';
import { DashboardClient } from '@/components/dashboard/DashboardClient';

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session || session.user?.isGuest) {
    redirect('/');
  }

  const db = getDb();
  // Enforce user row isolation: user_id == session.user.id
  const userResumes = await db
    .select()
    .from(resumes)
    .where(eq(resumes.userId, session.user.id))
    .orderBy(desc(resumes.updatedAt));

  return <DashboardClient user={session.user} initialResumes={userResumes} />;
}
