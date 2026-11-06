'use client';

import React, { useRef, useState, useEffect } from 'react';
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

export const ResumeDocument: React.FC<ResumeDocumentProps> = ({
  content,
  customization,
  language,
  templateId,
  scale = 1,
  isPrint = false,
  onPageCountChange,
}) => {
  const docRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState<number>(1);

  const dir = getDir(language);
  const fontClass = getFontFamilyClass(customization.style?.fontFamily || 'inter');
  const fontCss = getFontFamilyCss(customization.style?.fontFamily || 'inter');
  const primaryColor = customization.style?.primaryColor || '#1e40af';

  const isLetter = customization.style?.paperFormat === 'letter';
  const paperWidth = isLetter ? '215.9mm' : '210mm';
  const paperMinHeight = isLetter ? '279.4mm' : '297mm';

  // Standard 96 DPI pixel height for exact physical A4/Letter page canvas
  const pageHeightPx = isLetter ? 1056 : 1123;

  const { topBottom: marginMm, leftRight: marginSideMm } = getPageMarginMm(customization.style);
  const marginPx = Math.round(marginMm * 3.7795);
  const marginSidePx = Math.round(marginSideMm * 3.7795);
  const showPageNumbers = Boolean(customization.style?.showPageNumbers);
  const footerReservePx = showPageNumbers ? 28 : 0;
  const page1Capacity = pageHeightPx - marginPx - footerReservePx;
  const continuedPageCapacity = pageHeightPx - (2 * marginPx) - footerReservePx;
  const isDark = customization.style?.paperTone === 'obsidian';

  const customLineHeight = customization.style?.customLineHeight;
  const customLetterSpacingEm = customization.style?.customLetterSpacingEm;

  const getPaperTone = (tone?: string) => {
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
  };
  const paperToneInfo = getPaperTone(customization.style?.paperTone);

  const lineHeightClass =
    customLineHeight !== undefined
      ? ''
      : customization.style?.lineHeight === 'tight'
      ? 'leading-snug'
      : customization.style?.lineHeight === 'relaxed'
      ? 'leading-relaxed'
      : 'leading-normal';

  const letterSpacingClass =
    customLetterSpacingEm !== undefined
      ? ''
      : customization.style?.letterSpacing === 'tight'
      ? 'tracking-tight'
      : customization.style?.letterSpacing === 'wide'
      ? 'tracking-wide'
      : 'tracking-normal';

  // Dynamic document height and page count tracking:
  // Reflects natural document flow without chopping DOM elements with artificial transforms
  useEffect(() => {
    if (!docRef.current) return;

    const updateDimensions = () => {
      if (docRef.current) {
        const h = docRef.current.scrollHeight;
        const pages = Math.max(1, Math.ceil(h / pageHeightPx));
        setPageCount(pages);
        onPageCountChange?.(pages);
      }
    };

    updateDimensions();

    if (typeof document !== 'undefined' && (document as any).fonts) {
      (document as any).fonts.ready.then(updateDimensions);
    }

    const observer = new ResizeObserver(updateDimensions);
    observer.observe(docRef.current);

    return () => observer.disconnect();
  }, [content, customization, templateId, pageHeightPx, onPageCountChange]);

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

  // Interactive Screen Preview & Vector PDF Print Mode:
  // Both render the exact same structured document with complete data integrity
  return (
    <div
      dir={dir}
      data-paginated="true"
      className={`resume-preview-container flex flex-col items-center ${fontClass} ${lineHeightClass} ${letterSpacingClass}`}
      style={
        {
          ...sharedRootStyle,
          ...(isPrint
            ? { transform: 'none' }
            : {
                transform: `scale(${scale})`,
                transformOrigin: 'top center',
                transition: 'transform 0.15s ease-out',
              }),
        } as React.CSSProperties
      }
    >
      <style>{`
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
          #resume-document-root {
            width: 100% !important;
            min-height: auto !important;
            box-shadow: none !important;
            border: none !important;
            background: ${paperToneInfo.hex} !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .resume-section,
          section {
            break-inside: auto !important;
            page-break-inside: auto !important;
          }
          .resume-break-avoid,
          .resume-card,
          [data-break-id],
          .resume-section.resume-card,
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
        }
      `}</style>

      {/* Document Root: Exactly represents the final render with complete structure and layout integrity */}
      <div
        id="resume-document-root"
        ref={docRef}
        className={`resume-paper-sheet ${paperToneInfo.bgClass} shadow-2xl rounded-xs ring-1 ring-slate-900/10 relative select-text overflow-visible`}
        style={{
          ...sharedRootStyle,
          width: paperWidth,
          minHeight: `${pageCount * pageHeightPx}px`,
        }}
      >
        {/* Render Template: 100% natural structured layout matching the final render identically */}
        <div className="relative z-10 w-full min-w-0">
          {renderTemplate()}
        </div>

        {/* Visual Page Boundary Indicators (when content spans multiple pages) */}
        {pageCount > 1 &&
          Array.from({ length: pageCount - 1 }).map((_, idx) => {
            const pageNum = idx + 1;
            const topPx = pageNum * pageHeightPx;
            return (
              <div
                key={`page-divider-${pageNum}`}
                className="pointer-events-none absolute left-0 right-0 z-20 flex items-center justify-center border-b border-dashed border-slate-400/60 print:hidden"
                style={{ top: `${topPx}px` }}
              >
                <span
                  className={`text-[10px] font-mono px-3 py-0.5 rounded-full border shadow-2xs -translate-y-1/2 ${
                    isDark
                      ? 'bg-slate-800 text-slate-300 border-slate-700'
                      : 'bg-slate-100 text-slate-600 border-slate-300'
                  }`}
                >
                  Page {pageNum + 1}
                </span>
              </div>
            );
          })}

        {/* Page Footers (Page X of Y) */}
        {showPageNumbers &&
          Array.from({ length: pageCount }).map((_, idx) => {
            const footerTopPx = (idx + 1) * pageHeightPx - 26;
            return (
              <div
                key={`page-footer-${idx}`}
                className={`pointer-events-none absolute ${dir === 'rtl' ? 'left-4' : 'right-4'} z-20 text-[10px] font-mono print:hidden ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
                style={{ top: `${footerTopPx}px` }}
              >
                Page {idx + 1} of {pageCount}
              </div>
            );
          })}
      </div>
    </div>
  );
};
