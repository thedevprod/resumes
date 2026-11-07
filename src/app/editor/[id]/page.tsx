import { notFound, redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';
import { EditorInitializer } from '@/components/editor/EditorInitializer';
import { sampleResumes, getSamplePersona, getNextAlternatingGender, defaultCustomization } from '@/lib/data/sampleResumes';
import { ResumeLanguage, TemplateId } from '@/lib/types/resume';

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ template?: string; lang?: string }>;
}

export default async function EditorPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { template, lang } = await searchParams;
  const session = await getServerSession();

  // If visiting guest editor
  if (id === 'guest' || session?.user?.isGuest) {
    const selectedLang: ResumeLanguage = (lang as ResumeLanguage) || 'en';
    const selectedTemplate: TemplateId = (template as TemplateId) || 'modern';
    const sample = getSamplePersona(selectedLang, getNextAlternatingGender());

    const guestResume: any = {
      id: 'guest',
      userId: 'guest',
      title: sample.title || (selectedLang === 'ar' ? 'سيرتي الذاتية (مسودة)' : 'My Resume (Guest Draft)'),
      language: selectedLang,
      templateId: selectedTemplate,
      contentJson: JSON.stringify(sample.content),
      customizationJson: JSON.stringify({
        ...sample.customization,
        style: {
          ...sample.customization.style,
          fontFamily: selectedLang === 'ar' ? 'cairo' : 'inter',
        },
      }),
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
