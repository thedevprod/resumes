import { getDb } from '@/lib/db';
import { resumeDownloads, resumes } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { ResumeDocument } from '@/components/templates/ResumeDocument';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { getServerSession } from '@/lib/auth';

function getInternalSecret(): string {
  let secret = process.env.INTERNAL_SECRET;
  try {
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const cf = getCloudflareContext();
    if (cf?.env?.INTERNAL_SECRET) secret = cf.env.INTERNAL_SECRET;
  } catch {}
  if (!secret) {
    const cfEnv = (globalThis as any).__env;
    if (cfEnv?.INTERNAL_SECRET) secret = cfEnv.INTERNAL_SECRET;
  }
  return secret || 'dev-secret-cf-render-token-98765';
}

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ token?: string; action?: string }>;
}

export default async function RenderPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { token, action } = await searchParams;

  const internalSecret = getInternalSecret();
  const isInternal = Boolean(token && token === internalSecret);
  const session = await getServerSession();

  if (!isInternal && !session) {
    return (
      <div className="p-8 text-center text-red-600 font-bold">
        Access Denied. A valid internal secret token or active user session is required.
      </div>
    );
  }

  const db = getDb();
  const queryResult = await db.select().from(resumes).where(eq(resumes.id, id));

  if (queryResult.length === 0) {
    notFound();
  }

  const resume = queryResult[0];

  // If user session is used instead of internal token, verify row ownership
  if (!isInternal && session && resume.userId !== session.user.id) {
    return (
      <div className="p-8 text-center text-red-600 font-bold">
        Access Denied. You do not have permission to view this resume.
      </div>
    );
  }

  const content: ResumeContent = JSON.parse(resume.contentJson);
  const customization: ResumeCustomization = JSON.parse(resume.customizationJson);
  const language = resume.language as ResumeLanguage;

  if (action === 'print' && session && !session.user.isGuest) {
    await getDb().insert(resumeDownloads).values({
      id: crypto.randomUUID(),
      userId: session.user.id,
      resumeId: resume.id,
      downloadedAt: new Date(),
    });
  }

  const isLetter = customization.style?.paperFormat === 'letter';
  const customMargin = customization.style?.customMarginMm;
  const pageMarginSetting = customization.style?.pageMargin;

  const marginMm =
    customMargin !== undefined && customMargin !== null
      ? customMargin
      : pageMarginSetting === 'compact'
      ? 10
      : pageMarginSetting === 'spacious'
      ? 18
      : 14;

  const marginSideMm =
    customMargin !== undefined && customMargin !== null
      ? customMargin
      : pageMarginSetting === 'compact'
      ? 10
      : pageMarginSetting === 'spacious'
      ? 16
      : 12;

  return (
    <main
      id="render-page-main"
      className="w-full bg-white min-h-screen text-slate-900"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      lang={language}
    >
      <style>{`
        @page {
          size: ${isLetter ? 'letter portrait' : 'A4 portrait'};
          margin: ${marginMm}mm ${marginSideMm}mm !important;
        }
        html, body, body.app-body {
          display: block !important;
          width: 100% !important;
          height: auto !important;
          min-height: auto !important;
          max-height: none !important;
          overflow: visible !important;
          background: #ffffff !important;
          margin: 0 !important;
          padding: 0 !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        #render-page-main,
        #resume-document-root,
        .resume-paper-wrapper,
        .resume-paper {
          width: 100% !important;
          height: auto !important;
          min-height: auto !important;
          max-height: none !important;
          overflow: visible !important;
          box-shadow: none !important;
          border: none !important;
          background: #ffffff !important;
          padding-top: 0 !important;
          padding-bottom: 0 !important;
        }
        .resume-paper aside,
        .resume-paper main {
          padding-top: 0 !important;
          padding-bottom: 0 !important;
        }
        .resume-paper .grid.grid-cols-12,
        .resume-paper-wrapper .grid.grid-cols-12,
        #resume-document-root .grid.grid-cols-12 {
          display: block !important;
        }
        .resume-paper .col-span-8,
        .resume-paper-wrapper .col-span-8,
        #resume-document-root .col-span-8 {
          display: block !important;
          float: left !important;
          width: 65% !important;
          box-sizing: border-box !important;
        }
        .resume-paper .col-span-4,
        .resume-paper-wrapper .col-span-4,
        #resume-document-root .col-span-4 {
          display: block !important;
          float: right !important;
          width: 32% !important;
          box-sizing: border-box !important;
        }
        [dir="rtl"] .resume-paper .col-span-8,
        [dir="rtl"] .resume-paper-wrapper .col-span-8,
        [dir="rtl"] #resume-document-root .col-span-8 {
          float: right !important;
        }
        [dir="rtl"] .resume-paper .col-span-4,
        [dir="rtl"] .resume-paper-wrapper .col-span-4,
        [dir="rtl"] #resume-document-root .col-span-4 {
          float: left !important;
        }
        .resume-paper .grid::after,
        .resume-paper-wrapper .grid::after,
        #resume-document-root .grid::after {
          content: "" !important;
          display: table !important;
          clear: both !important;
        }
        .resume-section,
        section {
          break-inside: auto !important;
          page-break-inside: auto !important;
        }
        .resume-break-avoid,
        .resume-card,
        [data-break-id],
        article,
        li,
        tr {
          break-inside: avoid !important;
          page-break-inside: avoid !important;
          display: block !important;
        }
        .resume-section-header,
        h1, h2, h3, h4 {
          break-after: avoid !important;
          page-break-after: avoid !important;
        }
      `}</style>
      <div className="bg-white">
        <ResumeDocument
          content={content}
          customization={customization}
          language={language}
          templateId={resume.templateId}
          isPrint={true}
        />
        {action === 'print' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.addEventListener('load', () => {
                  setTimeout(() => {
                    window.print();
                  }, 600);
                });
              `,
            }}
          />
        )}
      </div>
    </main>
  );
}
