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

interface ResumeDocumentProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
  templateId: TemplateId | string;
  scale?: number;
  isPrint?: boolean;
  onPageCountChange?: (count: number) => void;
}

interface PageSlice {
  start: number;
  end: number;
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
  const probeRef = useRef<HTMLDivElement>(null);
  const [pageSlices, setPageSlices] = useState<PageSlice[]>([{ start: 0, end: 1123 }]);

  const dir = getDir(language);
  const fontClass = getFontFamilyClass(customization.style?.fontFamily || 'inter');
  const fontCss = getFontFamilyCss(customization.style?.fontFamily || 'inter');
  const primaryColor = customization.style?.primaryColor || '#1e40af';

  const isLetter = customization.style?.paperFormat === 'letter';
  const paperWidth = isLetter ? '215.9mm' : '210mm';
  const paperMinHeight = isLetter ? '279.4mm' : '297mm';

  // Standard 96 DPI pixel height for exact physical A4/Letter page canvas
  const pageHeightPx = isLetter ? 1056 : 1123;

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

  // Section-aware and card-aware pagination engine:
  // Dynamically measures remaining available space per page.
  // Partitions content into independent physical page sheets at clean element boundaries.
  useEffect(() => {
    if (!probeRef.current) return;

    const measureAndPaginate = () => {
      const probe = probeRef.current;
      if (!probe) return;

      const probeRect = probe.getBoundingClientRect();
      const totalHeight = probe.scrollHeight;

      // Available height on Page 1: accounting for bottom margin and page number footer
      const page1Capacity = pageHeightPx - marginPx - footerReservePx;
      // Available height on continued pages: accounting for top margin, bottom margin, and footer
      const continuedPageCapacity = pageHeightPx - (2 * marginPx) - footerReservePx;

      // If document fits comfortably on a single page, render exactly 1 sheet
      if (totalHeight <= page1Capacity) {
        if (pageSlices.length !== 1 || pageSlices[0].start !== 0 || pageSlices[0].end !== totalHeight) {
          setPageSlices([{ start: 0, end: totalHeight }]);
          onPageCountChange?.(1);
        }
        return;
      }

      // 1. Collect all atomic card containers (work experience, education, projects, skills, languages, custom sections)
      const allCardContainers = Array.from(
        probe.querySelectorAll<HTMLElement>(
          '.resume-card, .resume-break-avoid, [data-break-id^="exp-"], [data-break-id^="edu-"], [data-break-id^="proj-"], [data-break-id^="lang-"], [data-break-id^="skill-"], [data-break-id^="custom-"], [data-break-id^="c-item-"]'
        )
      );

      // Keep only top-level cards so nested items within a card container don't fragment the card
      const atomicCards = allCardContainers.filter(
        (card) => !allCardContainers.some((parent) => parent !== card && parent.contains(card))
      );

      // 2. Collect section headers that are NOT inside any card
      const sectionHeaders = Array.from(
        probe.querySelectorAll<HTMLElement>(
          '.resume-section-header, [data-break-id^="header-"], [data-break-id^="hdr-"], [data-break-id^="sec-hdr-"]'
        )
      ).filter((hdr) => !atomicCards.some((card) => card.contains(hdr)));

      // 3. Collect standalone sections that do not contain any cards or headers (e.g. summary text)
      const standaloneSections = Array.from(
        probe.querySelectorAll<HTMLElement>('section, [data-section-key], header')
      ).filter(
        (sec) =>
          !atomicCards.some((card) => card.contains(sec) || sec.contains(card)) &&
          !sectionHeaders.some((hdr) => sec.contains(hdr))
      );

      const allCandidateElements = [
        ...atomicCards.map((el) => ({ el, isHeader: false })),
        ...sectionHeaders.map((el) => ({ el, isHeader: true })),
        ...standaloneSections.map((el) => ({ el, isHeader: false })),
      ];

      const candidateItems = allCandidateElements
        .map(({ el, isHeader }) => {
          const rect = el.getBoundingClientRect();
          return {
            el,
            isHeader,
            top: rect.top - probeRect.top,
            bottom: rect.bottom - probeRect.top,
            height: rect.height,
          };
        })
        .filter((item) => item.height > 2);

      // Sort candidate items strictly by vertical natural position
      candidateItems.sort((a, b) => a.top - b.top);

      const computedRanges: PageSlice[] = [];
      let currentStart = 0;
      let pageIdx = 0;
      const MAX_PAGES = 10;

      while (currentStart < totalHeight - 5 && pageIdx < MAX_PAGES) {
        const availableHeight = pageIdx === 0 ? page1Capacity : continuedPageCapacity;
        const pageLimit = currentStart + availableHeight;

        // If remaining content fits completely on this page
        if (pageLimit >= totalHeight) {
          computedRanges.push({ start: currentStart, end: totalHeight });
          break;
        }

        // Active candidate items that start or end past currentStart
        const activeItems = candidateItems.filter((item) => item.bottom > currentStart + 5);

        // Start from maximum available capacity
        let cutPoint = pageLimit;

        // Iteratively resolve any straddling elements:
        // If an element starts before cutPoint and ends after cutPoint, it cannot fit on this page,
        // so cutPoint must be moved to before that element (item.top).
        let adjusted = true;
        let iteration = 0;
        while (adjusted && iteration < 30) {
          adjusted = false;
          iteration++;

          for (const item of activeItems) {
            if (item.top < cutPoint && item.bottom > cutPoint) {
              if (item.top > currentStart + 10) {
                cutPoint = item.top;
                adjusted = true;
              }
            }
          }
        }

        // Typography orphan prevention:
        // If the last item before cutPoint is a section header, or if its next item is after cutPoint,
        // move cutPoint before the header so it starts on the next page with its items.
        const fittingItems = activeItems.filter((item) => item.top >= currentStart && item.bottom <= cutPoint);
        if (fittingItems.length > 0) {
          const lastItem = fittingItems[fittingItems.length - 1];
          if (lastItem.isHeader && lastItem.top > currentStart + 10) {
            cutPoint = lastItem.top;
          }
        }

        // Safety fallback: if no cut point was found (e.g. single giant element larger than a page),
        // ensure forward progress by cutting at pageLimit.
        if (cutPoint <= currentStart + 10) {
          cutPoint = pageLimit;
        }

        computedRanges.push({ start: currentStart, end: cutPoint });
        currentStart = cutPoint;
        pageIdx++;
      }

      // Stability comparison to prevent infinite React re-renders
      const isDiff =
        pageSlices.length !== computedRanges.length ||
        computedRanges.some((r, i) => r.start !== pageSlices[i]?.start || r.end !== pageSlices[i]?.end);

      if (isDiff) {
        setPageSlices(computedRanges);
        onPageCountChange?.(computedRanges.length);
      }
    };

    measureAndPaginate();

    if (typeof document !== 'undefined' && (document as any).fonts) {
      (document as any).fonts.ready.then(() => {
        measureAndPaginate();
      });
    }

    const observer = new ResizeObserver(measureAndPaginate);
    observer.observe(probeRef.current);

    return () => observer.disconnect();
  }, [content, customization, templateId, pageHeightPx, marginMm, marginSideMm, showPageNumbers, onPageCountChange, pageSlices]);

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

  // Print mode (for Puppeteer PDF export and browser window.print):
  // Renders clean continuous vector document with native @page margins, section break avoidance, and no overflow clipping
  if (isPrint) {
    const customMargin = customization?.style?.customMarginMm;
    const pageMarginSetting = customization?.style?.pageMargin;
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
      <div
        id="resume-document-root"
        dir={dir}
        className={`resume-paper-wrapper ${fontClass} ${lineHeightClass} ${letterSpacingClass} ${paperToneInfo.bgClass}`}
        style={sharedRootStyle}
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
            background: ${paperToneInfo.hex} !important;
            margin: 0 !important;
            padding: 0 !important;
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
            background: ${paperToneInfo.hex} !important;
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
        `}</style>
        {renderTemplate()}
      </div>
    );
  }

  // Interactive Screen Preview Mode (Genuine Multi-Page Document Viewport with discrete A4 sheets)
  return (
    <div
      dir={dir}
      className={`resume-preview-container flex flex-col items-center ${fontClass} ${lineHeightClass} ${letterSpacingClass}`}
      style={
        {
          ...sharedRootStyle,
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
          transition: 'transform 0.15s ease-out',
        } as React.CSSProperties
      }
    >
      {/* Hidden Probe Element for exact height and boundary measurement */}
      <div
        ref={probeRef}
        aria-hidden="true"
        className="absolute top-0 left-[-9999px] invisible pointer-events-none select-none"
        style={{
          ...sharedRootStyle,
          width: paperWidth,
        }}
      >
        {renderTemplate()}
      </div>

      {/* Discrete Physical PDF Viewer Sheets (Page 1, Page 2, Page 3...) */}
      <div className="flex flex-col items-center gap-8 w-full select-text pb-16">
        {pageSlices.map((slice, pageIdx) => {
          const isFirstPage = pageIdx === 0;
          const sliceHeight = slice.end - slice.start;
          const topPadding = isFirstPage ? 0 : marginPx;
          const maxCapacity = isFirstPage ? page1Capacity : continuedPageCapacity;
          const clampedHeight = Math.min(sliceHeight, maxCapacity);

          return (
            <div
              key={`page-sheet-${pageIdx}`}
              id={isFirstPage ? 'resume-document-root' : undefined}
              className={`resume-page-sheet ${paperToneInfo.bgClass} shadow-2xl rounded-xs ring-1 ring-slate-900/10 relative overflow-hidden select-text`}
              style={{
                ...sharedRootStyle,
                width: paperWidth,
                height: `${pageHeightPx}px`,
                boxSizing: 'border-box',
                ...(isFirstPage ? {} : { paddingTop: `${topPadding}px` }),
              }}
            >
              {/* Sheet Viewport Window: strictly clamped to clampedHeight so NO content below slice.end can ever bleed or cut mid-element! */}
              <div
                className="w-full relative overflow-hidden"
                style={{
                  height: `${clampedHeight}px`,
                  boxSizing: 'border-box',
                }}
              >
                <div
                  style={{
                    transform: `translateY(-${slice.start}px)`,
                    willChange: 'transform',
                  }}
                >
                  {renderTemplate()}
                </div>
              </div>

              {/* True Page Footer with Exact Page Coordinates */}
              {showPageNumbers && (
                <div
                  className={`absolute bottom-2.5 ${dir === 'rtl' ? 'left-4' : 'right-4'} font-mono text-[10px] select-none pointer-events-none z-10 ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Page {pageIdx + 1} of {pageSlices.length}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
