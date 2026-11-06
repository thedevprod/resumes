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
  const [pageCount, setPageCount] = useState<number>(1);
  const [elementSpacers, setElementSpacers] = useState<Record<string, number>>({});

  const dir = getDir(language);
  const fontClass = getFontFamilyClass(customization.style?.fontFamily || 'inter');
  const fontCss = getFontFamilyCss(customization.style?.fontFamily || 'inter');
  const primaryColor = customization.style?.primaryColor || '#1e40af';

  const isLetter = customization.style?.paperFormat === 'letter';
  const paperWidth = isLetter ? '215.9mm' : '210mm';
  const paperMinHeight = isLetter ? '279.4mm' : '297mm';

  // Standard 96 DPI pixel height for exact A4/Letter page canvas
  const pageHeightPx = isLetter ? 1056 : 1123;

  // Clean padding margins for pages: ensures content never touches top or bottom edges
  const PAGE_TOP_PADDING_PX = 56; // ~15mm clean top margin on continued pages
  const PAGE_BOTTOM_PADDING_PX = 56; // ~15mm clean bottom margin on all pages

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
  // When an element cannot fit completely, injects a top spacer pushing it to the next page.
  useEffect(() => {
    if (!probeRef.current) return;

    const measureAndPaginate = () => {
      const probe = probeRef.current;
      if (!probe) return;

      const probeRect = probe.getBoundingClientRect();
      const totalHeight = probe.scrollHeight;

      // If document fits comfortably on a single page, clear all spacers
      if (totalHeight <= pageHeightPx - PAGE_BOTTOM_PADDING_PX) {
        if (Object.keys(elementSpacers).length > 0) {
          setElementSpacers({});
        }
        if (pageCount !== 1) {
          setPageCount(1);
          onPageCountChange?.(1);
        }
        return;
      }

      // Collect all candidate breakable elements
      const allCandidateNodes = Array.from(
        probe.querySelectorAll<HTMLElement>(
          '[data-break-id], .resume-card, .resume-break-avoid, .resume-section-header, h2, h3'
        )
      );

      const explicitBreakNodes = allCandidateNodes.filter((el) => el.hasAttribute('data-break-id'));
      const leafCandidates = allCandidateNodes.filter((el) => {
        if (el.hasAttribute('data-break-id')) {
          return !explicitBreakNodes.some((other) => other !== el && other.contains(el));
        }

        return !explicitBreakNodes.some((parent) => parent.contains(el));
      });

      const candidateItems = leafCandidates.map((el, idx) => {
        const rect = el.getBoundingClientRect();
        const isHeader =
          el.tagName.toLowerCase() === 'h2' ||
          el.tagName.toLowerCase() === 'h3' ||
          el.classList.contains('resume-section-header');
        const breakId =
          el.getAttribute('data-break-id') ||
          (isHeader ? `hdr-${idx}` : `item-${idx}`);
        return {
          id: breakId,
          el,
          isHeader,
          naturalTop: rect.top - probeRect.top,
          height: rect.height,
        };
      });

      // Sort by natural vertical position in probe
      candidateItems.sort((a, b) => a.naturalTop - b.naturalTop);

      const computedSpacers: Record<string, number> = {};
      let cumulativeShift = 0;
      let currentPage = 0;
      let pageLimit = (currentPage + 1) * pageHeightPx - PAGE_BOTTOM_PADDING_PX;

      for (let i = 0; i < candidateItems.length; i++) {
        const item = candidateItems[i];
        const effectiveTop = item.naturalTop + cumulativeShift;
        const effectiveBottom = effectiveTop + item.height;

        let mustBreak = false;

        if (item.isHeader) {
          // Typography rule: A section header must never be orphaned.
          // Check if header + its first card can fit together on currentPage.
          const nextCard = candidateItems.slice(i + 1).find((c) => !c.isHeader);
          const combinedHeight = item.height + (nextCard ? nextCard.height : 40);
          if (
            effectiveTop + combinedHeight > pageLimit &&
            effectiveTop > currentPage * pageHeightPx + PAGE_TOP_PADDING_PX + 20
          ) {
            mustBreak = true;
          }
        } else {
          // Card item: check if it overflows the available space of currentPage
          if (
            effectiveBottom > pageLimit &&
            effectiveTop > currentPage * pageHeightPx + PAGE_TOP_PADDING_PX + 20
          ) {
            mustBreak = true;
          }
        }

        if (mustBreak) {
          // Move item cleanly to the top of the next page
          const nextPageTop = (currentPage + 1) * pageHeightPx + PAGE_TOP_PADDING_PX;
          const delta = nextPageTop - effectiveTop;

          if (delta > 0) {
            const computedStyle = window.getComputedStyle(item.el);
            const currentMarginTop = parseFloat(computedStyle.marginTop) || 0;
            const targetMarginTop = Math.round(currentMarginTop + delta);

            computedSpacers[item.id] = targetMarginTop;
            cumulativeShift += delta;
          }

          currentPage += 1;
          pageLimit = (currentPage + 1) * pageHeightPx - PAGE_BOTTOM_PADDING_PX;
        }
      }

      // Check total height after all shifts
      const totalShiftedHeight = totalHeight + cumulativeShift;
      const totalPages = Math.max(currentPage + 1, Math.ceil(totalShiftedHeight / pageHeightPx));

      // Stability comparison to prevent infinite React re-renders
      const currentKeys = Object.keys(elementSpacers);
      const newKeys = Object.keys(computedSpacers);
      const isDiff =
        currentKeys.length !== newKeys.length ||
        newKeys.some((k) => elementSpacers[k] !== computedSpacers[k]) ||
        totalPages !== pageCount;

      if (isDiff) {
        setElementSpacers(computedSpacers);
        setPageCount(totalPages);
        onPageCountChange?.(totalPages);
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
  }, [content, customization, templateId, pageHeightPx, onPageCountChange, elementSpacers, pageCount]);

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
          /* Multi-column float fallback in print so Chromium respects break-inside: avoid */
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
          .resume-section.resume-card,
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
        {renderTemplate()}
      </div>
    );
  }

  // Interactive Screen Preview Mode (Simulated PDF Viewer with discrete sheets and realistic gap)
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
      {/* Hidden Probe Element for exact height measurement without screen jitter */}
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

      {/* Dynamic page break stylesheet generated by pagination engine */}
      {Object.keys(elementSpacers).length > 0 && (
        <style>{`
          ${Object.entries(elementSpacers)
            .map(
              ([id, spacer]) => `
            .resume-preview-sheets [data-break-id="${id}"] {
              margin-top: ${spacer}px !important;
            }
          `
            )
            .join('\n')}
        `}</style>
      )}

      {/* Discrete Physical PDF Viewer Sheets */}
      {pageCount === 1 ? (
        // Single Page Document
        <div
          id="resume-document-root"
          className={`resume-paper-sheet ${paperToneInfo.bgClass} shadow-2xl rounded-xs ring-1 ring-slate-900/10 overflow-visible relative`}
          style={{
            ...sharedRootStyle,
            width: paperWidth,
            minHeight: paperMinHeight,
          }}
        >
          {renderTemplate()}
          {customization.style?.showPageNumbers && (
            <div className="absolute bottom-2.5 right-4 text-[10px] text-slate-500 font-mono select-none pointer-events-none">
              Page 1 of 1
            </div>
          )}
        </div>
      ) : (
        // Multi-page document: rendered as a continuous, elegant paper canvas
        // with clean visual page break divider indicators to avoid cutting mid-card elements
        <div
          id="resume-document-root"
          className={`resume-preview-sheets ${paperToneInfo.bgClass} shadow-2xl rounded-xs ring-1 ring-slate-900/10 overflow-visible relative select-text pb-16`}
          style={{
            ...sharedRootStyle,
            width: paperWidth,
            minHeight: `${pageCount * pageHeightPx}px`,
          }}
        >
          {Array.from({ length: pageCount }).map((_, pageIndex) => (
            <React.Fragment key={`page-marker-${pageIndex}`}>
              {pageIndex > 0 && (
                <div
                  className="pointer-events-none absolute left-0 right-0 z-20 flex items-center justify-center border-b border-dashed border-slate-300"
                  style={{ top: `${pageIndex * pageHeightPx}px` }}
                >
                  <span className="bg-slate-100 text-slate-500 text-[10px] font-mono px-3 py-0.5 rounded-full border border-slate-200 shadow-2xs -translate-y-1/2">
                    Page {pageIndex + 1}
                  </span>
                </div>
              )}
              {customization.style?.showPageNumbers && (
                <div
                  className="pointer-events-none absolute right-4 z-20 text-[10px] font-mono text-slate-400"
                  style={{ top: `${(pageIndex + 1) * pageHeightPx - 24}px` }}
                >
                  {pageIndex + 1} / {pageCount}
                </div>
              )}
            </React.Fragment>
          ))}
          <div className="relative">{renderTemplate()}</div>
        </div>
      )}
    </div>
  );
};
