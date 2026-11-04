import { notFound, redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';
import { EditorInitializer } from '@/components/editor/EditorInitializer';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditorPage({ params }: Props) {
  const { id } = await params;
  const session = await getServerSession();

  if (!session) {
    redirect('/');
  }

  const db = getDb();
  // Enforce user row isolation: user_id == session.user.id
  const result = await db
    .select()
    .from(resumes)
    .where(and(eq(resumes.id, id), eq(resumes.userId, session.user.id)));

  if (result.length === 0) {
    notFound();
  }

  return <EditorInitializer resume={result[0]} />;
}
