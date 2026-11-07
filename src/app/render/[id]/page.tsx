import { getDb } from '@/lib/db';
import { resumeDownloads, resumes } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { ResumeDocument } from '@/components/templates/ResumeDocument';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { getServerSession } from '@/lib/auth';
import { getPageBackgroundPreset } from '@/lib/data/pageBackgrounds';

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

  const getPaperToneHex = (tone?: string) => {
    switch (tone) {
      case 'cream':
        return '#fdfbf7';
      case 'linen':
        return '#f7f5f0';
      case 'nordic':
        return '#f0fdf4';
      case 'slate':
        return '#f8fafc';
      case 'obsidian':
        return '#0f172a';
      case 'white':
      default:
        return '#ffffff';
    }
  };
  const paperToneHex = getPaperToneHex(customization.style?.paperTone);
  const pageBgType = customization.style?.pageBackgroundType || 'none';
  const pageBgPreset = pageBgType !== 'none' ? getPageBackgroundPreset(customization.style?.pageBackgroundPreset) : undefined;
  const pageFrameStyle = customization.style?.pageFrameStyle || 'none';
  const hasBackgroundCover = Boolean(pageBgPreset && pageBgPreset.cssBackground);
  const hasFrame = pageFrameStyle !== 'none';
  const hasBorderThemeOrCover = hasBackgroundCover || hasFrame;
  const effectiveSheetBg = hasBackgroundCover ? pageBgPreset!.cssBackground : paperToneHex;

  return (
    <main
      id="render-page-main"
      className="w-full min-h-screen text-slate-900"
      style={{ backgroundColor: paperToneHex }}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      lang={language}
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700;800&family=Almarai:wght@300;400;700;800&family=Amiri:ital,wght@0,400;0,700;1,400&family=Aref+Ruqaa:wght@400;700&family=Cairo:wght@300;400;500;600;700;800;900&family=Changa:wght@300;400;500;600;700;800&family=El+Messiri:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Mada:wght@300;400;500;600;700&family=Marhey:wght@300;400;600;700&family=Noto+Kufi+Arabic:wght@300;400;500;600;700;800&family=Noto+Sans+Arabic:wght@300;400;500;600;700;800&family=Readex+Pro:wght@300;400;500;600;700&family=Reem+Kufi:wght@400;600;700&family=Rubik:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Scheherazade+New:wght@400;700&family=Tajawal:wght@300;400;500;700;800&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Cabin:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Fira+Code:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Lato:ital,wght@0,300;0,400;0,700;1,300;1,400&family=Manrope:wght@300;400;500;600;700;800&family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Nunito:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Raleway:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Roboto:wght@300;400;500;700&family=Source+Code+Pro:wght@400;600;700&family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Work+Sans:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;0,6..96,700;1,6..96,400&family=Cinzel:wght@400;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Merriweather:ital,wght@0,300;0,400;0,700;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Prata&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @page {
          size: ${isLetter ? 'letter portrait' : 'A4 portrait'};
          margin: 0 !important;
        }
        html, body, body.app-body {
          display: block !important;
          width: 100% !important;
          height: auto !important;
          min-height: auto !important;
          max-height: none !important;
          overflow: visible !important;
          background: ${effectiveSheetBg} !important;
          margin: 0 !important;
          padding: 0 !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        #render-page-main {
          background: ${effectiveSheetBg} !important;
          padding: 0 !important;
          margin: 0 !important;
          width: 100% !important;
        }
        .resume-preview-container {
          transform: none !important;
          padding: 0 !important;
          margin: 0 !important;
        }
        .preview-paginated {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          transform: none !important;
          gap: 0 !important;
          padding: 0 !important;
          margin: 0 !important;
        }
        .resume-paper-sheet {
          box-shadow: none !important;
          border-radius: 0 !important;
          margin: 0 auto !important;
          page-break-after: always !important;
          break-after: page !important;
          page-break-inside: avoid !important;
          break-inside: avoid !important;
        }
        .resume-paper-sheet:last-child {
          page-break-after: avoid !important;
          break-after: auto !important;
        }
        .resume-paper {
          background: transparent !important;
        }
      `}</style>
      <div>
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
