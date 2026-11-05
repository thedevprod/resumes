import { notFound, redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';
import { EditorInitializer } from '@/components/editor/EditorInitializer';
import { sampleResumes, defaultCustomization } from '@/lib/data/sampleResumes';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditorPage({ params }: Props) {
  const { id } = await params;
  const session = await getServerSession();

  // If visiting guest editor
  if (id === 'guest' || session?.user?.isGuest) {
    const sample = sampleResumes.en;
    const guestResume: any = {
      id: 'guest',
      userId: 'guest',
      title: 'My Resume (Guest Draft)',
      language: 'en',
      templateId: 'modern',
      contentJson: JSON.stringify(sample.content),
      customizationJson: JSON.stringify(sample.customization),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return <EditorInitializer resume={guestResume} isGuest={true} />;
  }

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

  return <EditorInitializer resume={result[0]} isGuest={false} />;
}
