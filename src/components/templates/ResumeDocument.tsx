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
  AcademicTemplate, ArchitectTemplate, AtsTemplate, AuroraTemplate, BeaconTemplate,
  BoldTemplate, CatalystTemplate, CobaltTemplate, ConsultantTemplate, ContrastTemplate,
  EditorialTemplate, EmberTemplate, FilmTemplate, GlacierTemplate, GridlineTemplate,
  HarmonyTemplate, HealthcareTemplate, HeritageTemplate, LegalTemplate, MatrixTemplate,
  MetricsTemplate, MonochromeTemplate, NexusTemplate, NewspaperTemplate, NoirTemplate,
  OrbitTemplate, PortfolioTemplate, PrismTemplate, ProductTemplate, QuantumTemplate,
  QuietTemplate, ResearchTemplate, SummitTemplate, SwissTemplate, TerracottaTemplate,
  VanguardTemplate, VelvetTemplate, ZenTemplate,
} from './AdditionalTemplates';
import { getFontFamilyClass, getFontFamilyCss, getDir, getDefaultFontForLanguage } from '@/lib/utils/fonts';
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
    case 'cream': return { bgClass: 'bg-[#fdfbf7] text-stone-900', hex: '#fdfbf7' };
    case 'linen': return { bgClass: 'bg-[#f7f5f0] text-stone-900', hex: '#f7f5f0' };
    case 'nordic': return { bgClass: 'bg-[#f0fdf4] text-slate-900', hex: '#f0fdf4' };
    case 'slate': return { bgClass: 'bg-[#f8fafc] text-slate-900', hex: '#f8fafc' };
    case 'obsidian': return { bgClass: 'bg-[#0f172a] text-slate-100', hex: '#0f172a' };
    default: return { bgClass: 'bg-white text-slate-900', hex: '#ffffff' };
  }
}

export const ResumeDocument: React.FC<ResumeDocumentProps> = ({
  content, customization, language, templateId,
  scale = 1, isPrint = false, onPageCountChange,
}) => {
  const measureRef = useRef<HTMLDivElement>(null);
  const [pageBreaks, setPageBreaks] = useState<number[]>([0]);

  const dir = getDir(language);
  const isArabic = language === 'ar';
  const defaultFont = getDefaultFontForLanguage(language);
  const effectiveFont = customization.style?.fontFamily || defaultFont;
  const fontClass = getFontFamilyClass(effectiveFont);
  const fontCss = getFontFamilyCss(effectiveFont);
  const headingFontCss = customization.style?.headingFontFamily
    ? getFontFamilyCss(customization.style.headingFontFamily)
    : fontCss;
  const primaryColor = customization.style?.primaryColor || '#1e40af';
  const accentColor = customization.style?.accentColor || primaryColor;

  const isLetter = customization.style?.paperFormat === 'letter';
  const paperWidthPx = isLetter ? 816 : 794;
  const pageHeightPx = isLetter ? 1056 : 1123;
  const paperWidthCss = isLetter ? '215.9mm' : '210mm';

  const { topBottom: marginMm, leftRight: marginSideMm } = getPageMarginMm(customization.style);
  const marginPx = Math.round(marginMm * 3.7795);
  const marginSidePx = Math.round(marginSideMm * 3.7795);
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
      : isArabic
      ? (customization.style?.lineHeight === 'tight' ? 1.4 : customization.style?.lineHeight === 'relaxed' ? 1.85 : 1.6)
      : (customization.style?.lineHeight === 'tight' ? 1.25 : customization.style?.lineHeight === 'relaxed' ? 1.75 : 1.45);

  const calculatedLetterSpacing =
    isArabic
      ? undefined // Letter-spacing breaks Arabic cursive connections; must remain normal
      : (customLetterSpacingEm !== undefined
        ? `${customLetterSpacingEm}em`
        : customization.style?.letterSpacing === 'tight'
        ? '-0.025em'
        : customization.style?.letterSpacing === 'wide'
        ? '0.05em'
        : undefined);

  const sharedRootStyle: React.CSSProperties = {
    fontFamily: fontCss,
    '--font-family-body': fontCss,
    '--heading-font-family': headingFontCss,
    '--primary-color': primaryColor,
    '--accent-color': accentColor,
    lineHeight: calculatedLineHeight,
    ...(calculatedLetterSpacing ? { letterSpacing: calculatedLetterSpacing } : {}),
  } as React.CSSProperties;

  const renderTemplate = () => {
    switch (templateId) {
      // 10 Standalone Templates
      case 'modern':
      case 'ats_modern':
      case 'europass_clean':
      case 'canadian_professional':
        return <ModernTemplate content={content} customization={customization} language={language} />;
      case 'classic':
      case 'uk_chronological':
        return <ClassicTemplate content={content} customization={customization} language={language} />;
      case 'minimal':
        return <MinimalTemplate content={content} customization={customization} language={language} />;
      case 'executive':
      case 'ats_executive':
      case 'corporate_director':
        return <ExecutiveTemplate content={content} customization={customization} language={language} />;
      case 'compact':
      case 'ats_compact':
        return <CompactTemplate content={content} customization={customization} language={language} />;
      case 'creative':
        return <CreativeTemplate content={content} customization={customization} language={language} />;
      case 'tech':
      case 'fullstack_code':
        return <TechTemplate content={content} customization={customization} language={language} />;
      case 'elegant':
        return <ElegantTemplate content={content} customization={customization} language={language} />;
      case 'timeline':
      case 'visual_timeline':
        return <TimelineTemplate content={content} customization={customization} language={language} />;
      case 'startup':
        return <StartupTemplate content={content} customization={customization} language={language} />;

      // 38 Specialized Archetypes from AdditionalTemplates
      case 'editorial':
        return <EditorialTemplate content={content} customization={customization} language={language} />;
      case 'swiss':
      case 'swiss_grid':
        return <SwissTemplate content={content} customization={customization} language={language} />;
      case 'monochrome':
      case 'monochrome_gallery':
        return <MonochromeTemplate content={content} customization={customization} language={language} />;
      case 'noir':
        return <NoirTemplate content={content} customization={customization} language={language} />;
      case 'academic':
      case 'oxford_scholar':
        return <AcademicTemplate content={content} customization={customization} language={language} />;
      case 'portfolio':
      case 'art_director':
        return <PortfolioTemplate content={content} customization={customization} language={language} />;
      case 'ats':
      case 'ats_classic':
        return <AtsTemplate content={content} customization={customization} language={language} />;
      case 'bold':
      case 'neo_brutalist':
        return <BoldTemplate content={content} customization={customization} language={language} />;
      case 'zen':
      case 'tokyo_zen':
        return <ZenTemplate content={content} customization={customization} language={language} />;
      case 'metrics':
      case 'data_scientist':
        return <MetricsTemplate content={content} customization={customization} language={language} />;
      case 'orbit':
        return <OrbitTemplate content={content} customization={customization} language={language} />;
      case 'newspaper':
      case 'magazine_editorial':
        return <NewspaperTemplate content={content} customization={customization} language={language} />;
      case 'architect':
      case 'architectural_blueprint':
        return <ArchitectTemplate content={content} customization={customization} language={language} />;
      case 'consultant':
      case 'mckinsey_strategy':
        return <ConsultantTemplate content={content} customization={customization} language={language} />;
      case 'healthcare':
      case 'clinical_physician':
        return <HealthcareTemplate content={content} customization={customization} language={language} />;
      case 'legal':
      case 'legal_counsel':
        return <LegalTemplate content={content} customization={customization} language={language} />;
      case 'film':
      case 'film_cinema':
        return <FilmTemplate content={content} customization={customization} language={language} />;
      case 'product':
      case 'silicon_vp':
        return <ProductTemplate content={content} customization={customization} language={language} />;
      case 'research':
      case 'research_fellow':
        return <ResearchTemplate content={content} customization={customization} language={language} />;
      case 'quiet':
        return <QuietTemplate content={content} customization={customization} language={language} />;
      case 'contrast':
      case 'berlin_industrial':
        return <ContrastTemplate content={content} customization={customization} language={language} />;
      case 'cobalt':
      case 'devops_cloud':
        return <CobaltTemplate content={content} customization={customization} language={language} />;
      case 'terracotta':
      case 'terracotta_studio':
        return <TerracottaTemplate content={content} customization={customization} language={language} />;
      case 'gridline':
        return <GridlineTemplate content={content} customization={customization} language={language} />;
      case 'prism':
      case 'vibrant_prism':
        return <PrismTemplate content={content} customization={customization} language={language} />;
      case 'aurora':
        return <AuroraTemplate content={content} customization={customization} language={language} />;
      case 'nexus':
        return <NexusTemplate content={content} customization={customization} language={language} />;
      case 'catalyst':
        return <CatalystTemplate content={content} customization={customization} language={language} />;
      case 'vanguard':
      case 'wall_street':
        return <VanguardTemplate content={content} customization={customization} language={language} />;
      case 'summit':
        return <SummitTemplate content={content} customization={customization} language={language} />;
      case 'matrix':
      case 'cyber_matrix':
      case 'terminal_cli':
        return <MatrixTemplate content={content} customization={customization} language={language} />;
      case 'harmony':
        return <HarmonyTemplate content={content} customization={customization} language={language} />;
      case 'glacier':
      case 'nordic_glacier':
        return <GlacierTemplate content={content} customization={customization} language={language} />;
      case 'velvet':
      case 'paris_couture':
        return <VelvetTemplate content={content} customization={customization} language={language} />;
      case 'beacon':
        return <BeaconTemplate content={content} customization={customization} language={language} />;
      case 'ember':
      case 'prismatic_sunset':
        return <EmberTemplate content={content} customization={customization} language={language} />;
      case 'quantum':
        return <QuantumTemplate content={content} customization={customization} language={language} />;
      case 'heritage':
        return <HeritageTemplate content={content} customization={customization} language={language} />;

      default:
        return <ModernTemplate content={content} customization={customization} language={language} />;
    }
  };

  const baseTemplateElement = useMemo(
    () => renderTemplate(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [content, customization, language, templateId]
  );

  const contentElement = baseTemplateElement;

  // Pagination / Snapping Algorithm
  useEffect(() => {
    if (isPrint || !measureRef.current) return;
    const el = measureRef.current;

    const calculateBreaks = () => {
      const totalHeight = el.scrollHeight;
      // If entire content fits in 1 printable page (with small subpixel tolerance), no second page
      if (totalHeight <= printableHeightPx + 4) {
        setPageBreaks([0]);
        onPageCountChange?.(1);
        return;
      }

      // Query candidate breakable elements: individual cards, list items, and section headers.
      // Exclude outer container elements like <section> or wrappers that contain nested cards/headers.
      const rawElements = Array.from(
        el.querySelectorAll<HTMLElement>(
          '.resume-card, .resume-break-avoid, .resume-section-header, article, li, tr, [data-break-id]'
        )
      );

      const elements = rawElements.filter(elem => {
        if (elem.tagName.toLowerCase() === 'section') return false;
        // Avoid selecting wrapper elements that contain nested cards or headers
        return !elem.querySelector('.resume-card, article, tr, .resume-section-header');
      });

      const elRect = el.getBoundingClientRect();
      const breaks: number[] = [0];
      let currentStart = 0;
      let maxPages = 30;

      while (maxPages-- > 0) {
        // If remaining content fits on current page, we are finished
        if (totalHeight - currentStart <= printableHeightPx + 4) {
          break;
        }

        const idealBreak = currentStart + printableHeightPx;
        let breakY = idealBreak;

        // Find elements crossing the bottom boundary of current page
        const crossingElements = elements
          .map(child => {
            const rect = child.getBoundingClientRect();
            const isHeader =
              child.classList.contains('resume-section-header') ||
              /^h[1-4]$/i.test(child.tagName) ||
              (child.getAttribute('data-break-id') || '').startsWith('header-');
            return {
              element: child,
              top: rect.top - elRect.top,
              bottom: rect.bottom - elRect.top,
              isHeader,
            };
          })
          .filter(e => e.top > currentStart + 20 && e.top < idealBreak - 4 && e.bottom > idealBreak)
          .sort((a, b) => a.top - b.top);

        if (crossingElements.length > 0) {
          const first = crossingElements[0];
          const elHeight = first.bottom - first.top;

          // Snap only if the element can fit on the next page
          if (elHeight <= printableHeightPx) {
            let snapTarget = first.top;

            // Orphan header prevention:
            // If the element is a card/item, check if a section header immediately precedes it
            // on this page, leaving no items on this page for that section.
            if (!first.isHeader) {
              const headersOnPage = elements
                .map(child => {
                  const rect = child.getBoundingClientRect();
                  const isHeader =
                    child.classList.contains('resume-section-header') ||
                    /^h[1-4]$/i.test(child.tagName) ||
                    (child.getAttribute('data-break-id') || '').startsWith('header-');
                  return {
                    top: rect.top - elRect.top,
                    bottom: rect.bottom - elRect.top,
                    isHeader,
                  };
                })
                .filter(h => h.isHeader && h.top > currentStart && h.bottom <= first.top + 20)
                .sort((a, b) => b.top - a.top);

              if (headersOnPage.length > 0) {
                const closestHeader = headersOnPage[0];
                if (first.top - closestHeader.bottom < 60) {
                  snapTarget = closestHeader.top;
                }
              }
            }

            breakY = snapTarget;
          }
        }

        // Ensure strictly forward progress
        if (breakY > currentStart + 40 && breakY <= idealBreak) {
          breaks.push(breakY);
          currentStart = breakY;
        } else {
          const forced = currentStart + printableHeightPx;
          if (forced < totalHeight) {
            breaks.push(forced);
            currentStart = forced;
          } else {
            break;
          }
        }
      }

      setPageBreaks(breaks);
      onPageCountChange?.(breaks.length);
    };

    calculateBreaks();
    if (typeof document !== 'undefined' && (document as any).fonts) {
      (document as any).fonts.ready.then(calculateBreaks);
    }
    const obs = new ResizeObserver(calculateBreaks);
    obs.observe(el);
    return () => obs.disconnect();
  }, [contentElement, printableHeightPx, marginPx, onPageCountChange, isPrint]);

  const printStyles = `
    @media print {
      @page {
        size: ${isLetter ? 'letter portrait' : 'A4 portrait'};
        margin: ${marginMm}mm ${marginSideMm}mm !important;
      }
      html, body, body.app-body {
        margin: 0 !important; padding: 0 !important;
        background: ${paperToneInfo.hex} !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .resume-preview-container { transform: none !important; padding: 0 !important; margin: 0 !important; }
      #resume-document-root, .resume-paper-sheet {
        width: 100% !important; min-height: auto !important; max-height: none !important;
        box-shadow: none !important; border: none !important; border-radius: 0 !important;
        background: ${paperToneInfo.hex} !important; padding: 0 !important; margin: 0 !important;
      }
      .resume-section, section { break-inside: auto !important; page-break-inside: auto !important; }
      .resume-break-avoid, .resume-card, [data-break-id],
      .resume-section.resume-card, article, li, tr {
        break-inside: avoid !important; page-break-inside: avoid !important;
      }
      .resume-section-header, h1, h2, h3, h4 {
        break-after: avoid !important; page-break-after: avoid !important;
      }
    }
  `;

  if (isPrint) {
    return (
      <>
        <style>{printStyles}</style>
        <div dir={dir} className={`resume-preview-container flex flex-col items-center ${fontClass}`} style={sharedRootStyle}>
          <div id="resume-document-root" className={`resume-paper-sheet ${paperToneInfo.bgClass}`}
            style={{ ...sharedRootStyle, width: paperWidthCss }}>
            {contentElement}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{printStyles}</style>
      <style>{`
        .preview-paginated { display: flex; flex-direction: column; align-items: center; gap: 24px; }
        .preview-print-fallback { display: none; }
        @media print {
          .preview-paginated { display: none !important; }
          .preview-print-fallback { display: block !important; }
        }
      `}</style>

      {/* Hidden measurement layer for snapping algorithm */}
      <div
        ref={measureRef}
        aria-hidden="true"
        style={{
          position: 'absolute', top: 0, left: 0,
          visibility: 'hidden', pointerEvents: 'none',
          width: printableWidthPx, zIndex: -1,
        }}
      >
        <div className={fontClass} style={{ ...sharedRootStyle, width: printableWidthPx }}>
          {contentElement}
        </div>
      </div>

      {/* Print fallback: standard flow for physical printing (Ctrl+P) */}
      <div className={`preview-print-fallback ${fontClass}`} style={sharedRootStyle}>
        <div className={`resume-paper-sheet ${paperToneInfo.bgClass}`} style={{ ...sharedRootStyle, width: paperWidthCss }}>
          {contentElement}
        </div>
      </div>

      {/* Visible paginated preview with snapping */}
      <div
        dir={dir}
        className={`preview-paginated ${fontClass}`}
        style={{
          ...sharedRootStyle,
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
          transition: 'transform 0.15s ease-out',
        }}
      >
        {pageBreaks.map((startY, idx) => {
          const nextStartY = pageBreaks[idx + 1];
          // Strictly clip content to this page's calculated range so content pushed to next page is never duplicated at the bottom
          const pageContentHeight =
            nextStartY !== undefined
              ? Math.max(0, Math.min(printableHeightPx, nextStartY - startY))
              : printableHeightPx;

          return (
            <div
              key={idx}
              className={`resume-paper-sheet ${paperToneInfo.bgClass}`}
              style={{
                width: paperWidthPx,
                height: pageHeightPx,
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '2px',
                boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.03)',
                background: paperToneInfo.hex,
              }}
            >
              {/* Precision Printable Area (guarantees left/right/top/bottom margins) */}
              <div
                style={{
                  position: 'absolute',
                  top: marginPx,
                  left: marginSidePx,
                  width: printableWidthPx,
                  height: pageContentHeight,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: printableWidthPx,
                    transform: `translateY(-${startY}px)`,
                  }}
                >
                  {contentElement}
                </div>
              </div>

              {showPageNumbers && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: Math.max(6, Math.round(marginPx / 2) - 6),
                    ...(dir === 'rtl' ? { left: marginSidePx } : { right: marginSidePx }),
                    fontSize: 10,
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    color: isDark ? '#94a3b8' : '#64748b',
                    pointerEvents: 'none',
                  }}
                >
                  {language === 'ar' ? `صفحة ${idx + 1} من ${pageBreaks.length}` : `Page ${idx + 1} of ${pageBreaks.length}`}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};