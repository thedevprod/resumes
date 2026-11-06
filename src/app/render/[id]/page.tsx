import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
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
    <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <title>{resume.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@300;400;500;600;700;800;900&family=Changa:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Merriweather:ital,wght@0,300;0,400;0,700;1,300;1,400&family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Roboto:wght@300;400;500;700&family=Tajawal:wght@300;400;500;700;800&display=swap"
          rel="stylesheet"
        />
        <style>{`
          @page {
            size: ${isLetter ? 'letter portrait' : 'A4 portrait'};
            margin: ${marginMm}mm ${marginSideMm}mm !important;
          }
          html, body {
            width: 100% !important;
            height: auto !important;
            min-height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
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
          }
          .resume-section-header,
          h1, h2, h3, h4 {
            break-after: avoid !important;
            page-break-after: avoid !important;
          }
        `}</style>
      </head>
      <body className="bg-white">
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
      </body>
    </html>
  );
}
