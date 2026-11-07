'use client';

import React, { useRef, useState, useEffect, useMemo } from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage, TemplateId } from '@/lib/types/resume';
import { ModernTemplate } from './ModernTemplate';
import { ClassicTemplate } from './ClassicTemplate';
import { MinimalTemplate } from './MinimalTemplate';
import { ExecutiveTemplate } from './ExecutiveTemplate';
import { CompactTemplate } from './CompactTemplate';
import { CreativeTemplate } from './CreativeTemplate';
import { TechTemplate } from './TechTemplate';
import { ElegantTemplate } from './ElegantTemplate';
import { TimelineTemplate } from './TimelineTemplate';
import { StartupTemplate } from './StartupTemplate';
import {
  AcademicTemplate,
  ArchitectTemplate,
  AtsTemplate,
  AuroraTemplate,
  BeaconTemplate,
  BoldTemplate,
  CatalystTemplate,
  CobaltTemplate,
  ConsultantTemplate,
  ContrastTemplate,
  EditorialTemplate,
  EmberTemplate,
  FilmTemplate,
  GlacierTemplate,
  GridlineTemplate,
  HarmonyTemplate,
  HealthcareTemplate,
  HeritageTemplate,
  LegalTemplate,
  MatrixTemplate,
  MetricsTemplate,
  MonochromeTemplate,
  NexusTemplate,
  NewspaperTemplate,
  NoirTemplate,
  OrbitTemplate,
  PortfolioTemplate,
  PrismTemplate,
  ProductTemplate,
  QuantumTemplate,
  QuietTemplate,
  ResearchTemplate,
  SummitTemplate,
  SwissTemplate,
  TerracottaTemplate,
  VanguardTemplate,
  VelvetTemplate,
  ZenTemplate,
} from './AdditionalTemplates';
import { getFontFamilyClass, getFontFamilyCss, getDir } from '@/lib/utils/fonts';
import { getPageMarginMm } from '@/lib/utils/templateHelpers';

interface ResumeDocumentProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
  templateId: TemplateId | string;
  scale?: number;
  isPrint?: boolean;
  onPageCountChange?: (count: number) => void;
}

function getPaperTone(tone?: string) {
  switch (tone) {
    case 'cream':
      return { bgClass: 'bg-[#fdfbf7] text-stone-900', hex: '#fdfbf7' };
    case 'linen':
      return { bgClass: 'bg-[#f7f5f0] text-stone-900', hex: '#f7f5f0' };
    case 'nordic':
      return { bgClass: 'bg-[#f0fdf4] text-slate-900', hex: '#f0fdf4' };
    case 'slate':
      return { bgClass: 'bg-[#f8fafc] text-slate-900', hex: '#f8fafc' };
    case 'obsidian':
      return { bgClass: 'bg-[#0f172a] text-slate-100', hex: '#0f172a' };
    case 'white':
    default:
      return { bgClass: 'bg-white text-slate-900', hex: '#ffffff' };
  }
}

export const ResumeDocument: React.FC<ResumeDocumentProps> = ({
  content,
  customization,
  language,
  templateId,
  scale = 1,
  isPrint = false,
  onPageCountChange,
}) => {
  const measureRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState<number>(1);

  const dir = getDir(language);
  const fontClass = getFontFamilyClass(customization.style?.fontFamily || 'inter');
  const fontCss = getFontFamilyCss(customization.style?.fontFamily || 'inter');
  const primaryColor = customization.style?.primaryColor || '#1e40af';

  const isLetter = customization.style?.paperFormat === 'letter';
  // A4: 210×297mm @ 96 DPI → 794×1123 px. Letter: 215.9×279.4mm → 816×1056 px.
  const paperWidthPx = isLetter ? 816 : 794;
  const pageHeightPx = isLetter ? 1056 : 1123;
  const paperWidthCss = isLetter ? '215.9mm' : '210mm';

  const { topBottom: marginMm, leftRight: marginSideMm } = getPageMarginMm(customization.style);
  const marginPx = Math.round(marginMm * 3.7795);
  const marginSidePx = Math.round(marginSideMm * 3.7795);

  // The printable area inside `@page { margin: … }` — this is what each sheet
  // of the paginated preview must display, and what @page uses in print.
  const printableHeightPx = Math.max(1, pageHeightPx - 2 * marginPx);
  const printableWidthPx = Math.max(1, paperWidthPx - 2 * marginSidePx);

  const showPageNumbers = Boolean(customization.style?.showPageNumbers);
  const isDark = customization.style?.paperTone === 'obsidian';
  const paperToneInfo = getPaperTone(customization.style?.paperTone);

  const customLineHeight = customization.style?.customLineHeight;
  const customLetterSpacingEm = customization.style?.customLetterSpacingEm;

  const calculatedLineHeight =
    customLineHeight !== undefined
      ? customLineHeight
      : customization.style?.lineHeight === 'tight'
        ? 1.25
        : customization.style?.lineHeight === 'relaxed'
          ? 1.75
          : 1.45;

  const calculatedLetterSpacing =
    customLetterSpacingEm !== undefined
      ? `${customLetterSpacingEm}em`
      : customization.style?.letterSpacing === 'tight'
        ? '-0.025em'
        : customization.style?.letterSpacing === 'wide'
          ? '0.05em'
          : undefined;

  const sharedRootStyle: React.CSSProperties = {
    fontFamily: fontCss,
    '--primary-color': primaryColor,
    lineHeight: calculatedLineHeight,
    ...(calculatedLetterSpacing ? { letterSpacing: calculatedLetterSpacing } : {}),
  } as React.CSSProperties;

  const renderTemplate = () => {
    switch (templateId) {
      // 1. Global ATS Standards
      case 'ats_classic':
      case 'ats':
        return <AtsTemplate content={content} customization={customization} language={language} />;
      case 'ats_modern':
        return <ModernTemplate content={content} customization={customization} language={language} />;
      case 'ats_executive':
        return <ExecutiveTemplate content={content} customization={customization} language={language} />;
      case 'ats_compact':
      case 'compact':
        return <CompactTemplate content={content} customization={customization} language={language} />;
      case 'europass_clean':
        return <ModernTemplate content={content} customization={customization} language={language} />;
      case 'uk_chronological':
        return <ClassicTemplate content={content} customization={customization} language={language} />;
      case 'canadian_professional':
        return <ModernTemplate content={content} customization={customization} language={language} />;

      // 2. Executive & C-Suite
      case 'corporate_director':
      case 'executive':
      case 'summit':
        return <ExecutiveTemplate content={content} customization={customization} language={language} />;
      case 'wall_street':
      case 'vanguard':
        return <VanguardTemplate content={content} customization={customization} language={language} />;
      case 'mckinsey_strategy':
      case 'consultant':
        return <ConsultantTemplate content={content} customization={customization} language={language} />;
      case 'silicon_vp':
      case 'product':
      case 'catalyst':
      case 'beacon':
        return <ProductTemplate content={content} customization={customization} language={language} />;
      case 'legal_counsel':
      case 'legal':
        return <LegalTemplate content={content} customization={customization} language={language} />;

      // 3. Tech & Developer CLI
      case 'terminal_cli':
      case 'gridline':
        return <MatrixTemplate content={content} customization={customization} language={language} />;
      case 'devops_cloud':
      case 'orbit':
      case 'cobalt':
      case 'nexus':
        return <CobaltTemplate content={content} customization={customization} language={language} />;
      case 'data_scientist':
      case 'metrics':
      case 'quantum':
        return <MetricsTemplate content={content} customization={customization} language={language} />;
      case 'fullstack_code':
      case 'tech':
        return <TechTemplate content={content} customization={customization} language={language} />;
      case 'cyber_matrix':
      case 'matrix':
        return <MatrixTemplate content={content} customization={customization} language={language} />;

      // 4. Creative & Visual
      case 'vibrant_prism':
      case 'creative':
      case 'prism':
        return <PrismTemplate content={content} customization={customization} language={language} />;
      case 'neo_brutalist':
      case 'bold':
      case 'contrast':
        return <BoldTemplate content={content} customization={customization} language={language} />;
      case 'magazine_editorial':
      case 'newspaper':
      case 'editorial':
        return <NewspaperTemplate content={content} customization={customization} language={language} />;
      case 'art_director':
      case 'portfolio':
        return <PortfolioTemplate content={content} customization={customization} language={language} />;
      case 'film_cinema':
      case 'film':
        return <FilmTemplate content={content} customization={customization} language={language} />;
      case 'prismatic_sunset':
      case 'ember':
        return <EmberTemplate content={content} customization={customization} language={language} />;
      case 'paris_couture':
      case 'elegant':
      case 'velvet':
        return <VelvetTemplate content={content} customization={customization} language={language} />;

      // 5. Modern Minimalist
      case 'swiss_grid':
      case 'swiss':
        return <SwissTemplate content={content} customization={customization} language={language} />;
      case 'tokyo_zen':
      case 'minimal':
      case 'zen':
      case 'quiet':
      case 'harmony':
        return <ZenTemplate content={content} customization={customization} language={language} />;
      case 'nordic_glacier':
      case 'aurora':
      case 'glacier':
        return <GlacierTemplate content={content} customization={customization} language={language} />;
      case 'architectural_blueprint':
      case 'architect':
        return <ArchitectTemplate content={content} customization={customization} language={language} />;
      case 'monochrome_gallery':
      case 'monochrome':
      case 'noir':
        return <MonochromeTemplate content={content} customization={customization} language={language} />;
      case 'terracotta_studio':
      case 'terracotta':
        return <TerracottaTemplate content={content} customization={customization} language={language} />;
      case 'berlin_industrial':
        return <ContrastTemplate content={content} customization={customization} language={language} />;

      // 6. Academic & Global Specialty
      case 'oxford_scholar':
      case 'academic':
      case 'heritage':
        return <AcademicTemplate content={content} customization={customization} language={language} />;
      case 'clinical_physician':
      case 'healthcare':
        return <HealthcareTemplate content={content} customization={customization} language={language} />;
      case 'research_fellow':
      case 'research':
        return <ResearchTemplate content={content} customization={customization} language={language} />;
      case 'visual_timeline':
      case 'timeline':
        return <TimelineTemplate content={content} customization={customization} language={language} />;

      case 'startup':
        return <StartupTemplate content={content} customization={customization} language={language} />;
      case 'classic':
        return <ClassicTemplate content={content} customization={customization} language={language} />;
      case 'modern':
      default:
        return <ModernTemplate content={content} customization={customization} language={language} />;
    }
  };

  // Memoize the rendered template so measurement, print fallback, and
  // paginated preview all reuse the same React element tree.
  const templateElement = useMemo(
    () => renderTemplate(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [content, customization, language, templateId]
  );

  // Measure the real height of the document off-screen (skip in print mode).
  useEffect(() => {
    if (isPrint || !measureRef.current) return;

    const el = measureRef.current;
    const update = () => {
      const h = el.scrollHeight;
      if (h > 0) {
        const pages = Math.max(1, Math.ceil(h / printableHeightPx));
        setPageCount(pages);
        onPageCountChange?.(pages);
      }
    };

    update();
    if (typeof document !== 'undefined' && (document as any).fonts) {
      (document as any).fonts.ready.then(update);
    }

    const obs = new ResizeObserver(update);
    obs.observe(el);
    return () => obs.disconnect();
  }, [content, customization, templateId, printableHeightPx, onPageCountChange, isPrint]);

  const printStyles = `
    @media print {
      @page {
        size: ${isLetter ? 'letter portrait' : 'A4 portrait'};
        margin: ${marginMm}mm ${marginSideMm}mm !important;
      }
      html, body, body.app-body {
        margin: 0 !important;
        padding: 0 !important;
        background: ${paperToneInfo.hex} !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .resume-preview-container {
        transform: none !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      #resume-document-root,
      .resume-paper-sheet {
        width: 100% !important;
        min-height: auto !important;
        max-height: none !important;
        box-shadow: none !important;
        border: none !important;
        border-radius: 0 !important;
        background: ${paperToneInfo.hex} !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      .resume-section, section {
        break-inside: auto !important;
        page-break-inside: auto !important;
      }
      .resume-break-avoid, .resume-card, [data-break-id],
      .resume-section.resume-card, article, li, tr {
        break-inside: avoid !important;
        page-break-inside: avoid !important;
      }
      .resume-section-header, h1, h2, h3, h4 {
        break-after: avoid !important;
        page-break-after: avoid !important;
      }
    }
  `;

  const previewStyles = `
    .resume-paper, .resume-paper-sheet {
      min-height: 0 !important;
    }
    .preview-print-fallback {
      display: none;
    }
    .preview-paginated {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
    }
    @media print {
      .preview-print-fallback {
        display: block !important;
      }
      .preview-paginated {
        display: none !important;
      }
    }
  `;

  /* ──────────────────────────────────────────────────────────
     PRINT MODE — single continuous flow.
     The browser's @page rules (margin + break-inside) produce the
     real page breaks, exactly matching what the PDF renderer emits.
     Used by /render/[id]?action=print.
     ────────────────────────────────────────────────────────── */
  if (isPrint) {
    return (
      <>
        <style>{printStyles}</style>
        <div
          dir={dir}
          className={`resume-preview-container flex flex-col items-center ${fontClass}`}
          style={sharedRootStyle}
        >
          <div
            id="resume-document-root"
            className={`resume-paper-sheet ${paperToneInfo.bgClass}`}
            style={{ ...sharedRootStyle, width: paperWidthCss }}
          >
            {templateElement}
          </div>
        </div>
      </>
    );
  }

  /* ──────────────────────────────────────────────────────────
     PREVIEW MODE — real pagination.
     - One white sheet per physical page (A4 / Letter).
     - Each sheet is clipped to `printableHeightPx` so the break
       happens exactly where @page margin cuts the printed page.
     - Content is shifted up by `idx * printableHeightPx` so each
       sheet shows the correct slice of the document — no more
       fake dashed "Page N starts here" overlays.
     - A hidden twin measures real height; the visible render
       is exactly what the PDF will show.
     ────────────────────────────────────────────────────────── */
  return (
    <>
      <style>{printStyles}</style>
      <style>{previewStyles}</style>

      {/* Off-screen measurement layer (never visible) */}
      <div
        ref={measureRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          visibility: 'hidden',
          pointerEvents: 'none',
          width: printableWidthPx,
          zIndex: -1,
        }}
      >
        <div
          className={paperToneInfo.bgClass}
          style={{ ...sharedRootStyle, width: printableWidthPx }}
        >
          {templateElement}
        </div>
      </div>

      {/* Print fallback: hidden on screen, visible on Ctrl+P — continuous flow, identical to /render path */}
      <div
        className={`preview-print-fallback resume-preview-container ${fontClass}`}
        style={sharedRootStyle}
      >
        <div
          className={`resume-paper-sheet ${paperToneInfo.bgClass}`}
          style={{ ...sharedRootStyle, width: paperWidthCss }}
        >
          {templateElement}
        </div>
      </div>

      {/* Visible paginated preview */}
      <div
        dir={dir}
        className={`preview-paginated resume-preview-container ${fontClass}`}
        style={{
          ...sharedRootStyle,
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
          transition: 'transform 0.15s ease-out',
        }}
      >
        {Array.from({ length: pageCount }).map((_, idx) => (
          <div
            key={idx}
            className={`resume-paper-sheet ${paperToneInfo.bgClass}`}
            style={{
              width: paperWidthPx,
              height: pageHeightPx,
              position: 'relative',
              overflow: 'hidden',
              boxShadow:
                '0 10px 40px -10px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.03)',
              borderRadius: '2px',
            }}
          >
            {/* Printable area (inside the simulated @page margin) */}
            <div
              style={{
                position: 'absolute',
                top: marginPx,
                left: marginSidePx,
                width: printableWidthPx,
                height: printableHeightPx,
                overflow: 'hidden',
              }}
            >
              {/* Shift the full document up by page index * printable area height */}
              <div
                style={{
                  position: 'relative',
                  top: -idx * printableHeightPx,
                  width: '100%',
                }}
              >
                {templateElement}
              </div>
            </div>

            {/* Optional page footer — mirrors the PDF footer */}
            {showPageNumbers && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 8,
                  ...(dir === 'rtl' ? { left: 16 } : { right: 16 }),
                  fontSize: 10,
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  color: isDark ? '#94a3b8' : '#64748b',
                  pointerEvents: 'none',
                }}
              >
                Page {idx + 1} of {pageCount}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};