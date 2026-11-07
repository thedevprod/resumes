'use client';

import React, { useRef, useState, useEffect, useMemo } from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage, TemplateId } from '@/lib/types/resume';
import { MasterTemplate } from './MasterTemplates';
import { getFontFamilyClass, getFontFamilyCss, getDir, getDefaultFontForLanguage } from '@/lib/utils/fonts';
import { getPageMarginMm } from '@/lib/utils/templateHelpers';
import { PageFrameSvg, getPageBackgroundPreset } from '@/lib/data/pageBackgrounds';
import { useResumeStore } from '@/lib/store/useResumeStore';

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

  // Page Background & Margin Frame Architecture
  const pageBgType = customization.style?.pageBackgroundType || 'none';
  const pageBgPresetId = customization.style?.pageBackgroundPreset;
  const pageBgPreset = pageBgType !== 'none' ? getPageBackgroundPreset(pageBgPresetId) : undefined;
  const pageFrameStyle = customization.style?.pageFrameStyle || 'none';
  const pageFrameColor = customization.style?.pageFrameColor || pageBgPreset?.suggestedFrameColor || primaryColor;
  const pageFrameWidth = customization.style?.pageFrameWidth || 'medium';
  const hasBackgroundCover = Boolean(pageBgPreset && pageBgPreset.cssBackground);
  const hasFrame = pageFrameStyle !== 'none';
  const hasBorderThemeOrCover = hasBackgroundCover || hasFrame;

  // Comfortable internal margin padding when a background cover or border frame is active:
  // Guarantees text NEVER starts flush against the edge of the colored border / frame!
  const contentPaddingX = hasBorderThemeOrCover ? 28 : 0;
  const contentPaddingY = hasBorderThemeOrCover ? 24 : 0;
  const effectivePrintableWidth = Math.max(1, printableWidthPx - 2 * contentPaddingX);
  const effectivePrintableHeight = Math.max(1, printableHeightPx - 2 * contentPaddingY);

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
    '--line-height': calculatedLineHeight,
    lineHeight: calculatedLineHeight,
    ...(calculatedLetterSpacing ? { letterSpacing: calculatedLetterSpacing } : {}),
  } as React.CSSProperties;

  const renderTemplate = (pageNumber = 1, pageSections?: string[], showHeader?: boolean) => {
    const tProps = {
      content,
      customization,
      language,
      pageNumber,
      pageSections,
      showHeader: showHeader !== undefined ? showHeader : pageNumber === 1,
    };
    switch (templateId) {
      // 52 Master Global Templates + Seamless Backward Compatibility Mappings
      case 'harvard_ats':
      case 'ats':
      case 'ats_classic':
      case 'classic':
        return <MasterTemplate {...tProps} variant="harvard_ats" />;

      case 'stanford_tech':
      case 'modern':
      case 'ats_modern':
        return <MasterTemplate {...tProps} variant="stanford_tech" />;

      case 'mit_stem':
      case 'compact':
      case 'ats_compact':
        return <MasterTemplate {...tProps} variant="mit_stem" />;

      case 'wharton_finance':
        return <MasterTemplate {...tProps} variant="wharton_finance" />;

      case 'yale_legal':
        return <MasterTemplate {...tProps} variant="yale_legal" />;

      case 'columbia_exec':
      case 'corporate_director':
        return <MasterTemplate {...tProps} variant="columbia_exec" />;

      case 'canadian_standard':
      case 'canadian_professional':
        return <MasterTemplate {...tProps} variant="canadian_standard" />;

      case 'sydney_metro':
        return <MasterTemplate {...tProps} variant="sydney_metro" />;

      case 'europass_clean':
        return <MasterTemplate {...tProps} variant="europass_clean" />;

      case 'uk_chronological':
        return <MasterTemplate {...tProps} variant="uk_chronological" />;

      case 'mckinsey_advisory':
      case 'consultant':
      case 'mckinsey_strategy':
        return <MasterTemplate {...tProps} variant="mckinsey_advisory" />;

      case 'vanguard_leadership':
      case 'vanguard':
      case 'executive':
      case 'ats_executive':
      case 'wall_street':
        return <MasterTemplate {...tProps} variant="vanguard_leadership" />;

      case 'summit_alpine':
      case 'summit':
        return <MasterTemplate {...tProps} variant="summit_alpine" />;

      case 'catalyst_operator':
      case 'catalyst':
        return <MasterTemplate {...tProps} variant="catalyst_operator" />;

      case 'dubai_executive':
        return <MasterTemplate {...tProps} variant="dubai_executive" />;

      case 'riyadh_vision':
        return <MasterTemplate {...tProps} variant="riyadh_vision" />;

      case 'zurich_wealth':
        return <MasterTemplate {...tProps} variant="zurich_wealth" />;

      case 'singapore_hub':
        return <MasterTemplate {...tProps} variant="singapore_hub" />;

      case 'london_city':
        return <MasterTemplate {...tProps} variant="london_city" />;

      case 'silicon_architect':
      case 'tech':
      case 'fullstack_code':
      case 'product':
      case 'silicon_vp':
      case 'beacon':
        return <MasterTemplate {...tProps} variant="silicon_architect" />;

      case 'terminal_developer':
      case 'matrix':
      case 'cyber_matrix':
      case 'terminal_cli':
        return <MasterTemplate {...tProps} variant="terminal_developer" />;

      case 'quantum_ai':
      case 'quantum':
        return <MasterTemplate {...tProps} variant="quantum_ai" />;

      case 'cobalt_cloud':
      case 'cobalt':
      case 'devops_cloud':
        return <MasterTemplate {...tProps} variant="cobalt_cloud" />;

      case 'orbit_systems':
      case 'orbit':
        return <MasterTemplate {...tProps} variant="orbit_systems" />;

      case 'nexus_fullstack':
      case 'nexus':
        return <MasterTemplate {...tProps} variant="nexus_fullstack" />;

      case 'data_metrics':
      case 'metrics':
      case 'data_scientist':
        return <MasterTemplate {...tProps} variant="data_metrics" />;

      case 'gridline_spec':
      case 'gridline':
      case 'contrast':
      case 'berlin_industrial':
        return <MasterTemplate {...tProps} variant="gridline_spec" />;

      case 'bengaluru_tech':
        return <MasterTemplate {...tProps} variant="bengaluru_tech" />;

      case 'studio_creative':
      case 'creative':
      case 'portfolio':
      case 'art_director':
        return <MasterTemplate {...tProps} variant="studio_creative" />;

      case 'vibrant_prism':
      case 'prism':
      case 'prismatic_sunset':
        return <MasterTemplate {...tProps} variant="vibrant_prism" />;

      case 'neo_brutalism':
      case 'bold':
      case 'neo_brutalist':
        return <MasterTemplate {...tProps} variant="neo_brutalism" />;

      case 'paris_couture':
      case 'elegant':
      case 'velvet':
        return <MasterTemplate {...tProps} variant="paris_couture" />;

      case 'milan_architecture':
      case 'architect':
      case 'architectural_blueprint':
        return <MasterTemplate {...tProps} variant="milan_architecture" />;

      case 'film_cinema':
      case 'film':
        return <MasterTemplate {...tProps} variant="film_cinema" />;

      case 'terracotta_studio':
      case 'terracotta':
      case 'ember':
        return <MasterTemplate {...tProps} variant="terracotta_studio" />;

      case 'beirut_atelier':
        return <MasterTemplate {...tProps} variant="beirut_atelier" />;

      case 'amsterdam_digital':
        return <MasterTemplate {...tProps} variant="amsterdam_digital" />;

      case 'swiss_grid':
      case 'swiss':
        return <MasterTemplate {...tProps} variant="swiss_grid" />;

      case 'tokyo_zen':
      case 'zen':
      case 'minimal':
      case 'harmony':
        return <MasterTemplate {...tProps} variant="tokyo_zen" />;

      case 'stockholm_nordic':
      case 'aurora':
      case 'glacier':
        return <MasterTemplate {...tProps} variant="stockholm_nordic" />;

      case 'broadsheet_news':
      case 'newspaper':
      case 'editorial':
      case 'magazine_editorial':
      case 'timeline':
      case 'visual_timeline':
        return <MasterTemplate {...tProps} variant="broadsheet_news" />;

      case 'monochrome_gallery':
      case 'monochrome':
        return <MasterTemplate {...tProps} variant="monochrome_gallery" />;

      case 'noir_prestige':
      case 'noir':
        return <MasterTemplate {...tProps} variant="noir_prestige" />;

      case 'quiet_restraint':
      case 'quiet':
        return <MasterTemplate {...tProps} variant="quiet_restraint" />;

      case 'oxford_scholar':
      case 'academic':
        return <MasterTemplate {...tProps} variant="oxford_scholar" />;

      case 'cambridge_research':
      case 'research':
      case 'research_fellow':
        return <MasterTemplate {...tProps} variant="cambridge_research" />;

      case 'clinical_physician':
      case 'healthcare':
        return <MasterTemplate {...tProps} variant="clinical_physician" />;

      case 'legal_advocate':
      case 'legal':
      case 'legal_counsel':
        return <MasterTemplate {...tProps} variant="legal_advocate" />;

      case 'healthcare_nursing':
        return <MasterTemplate {...tProps} variant="healthcare_nursing" />;

      case 'heritage_diplomat':
      case 'heritage':
        return <MasterTemplate {...tProps} variant="heritage_diplomat" />;

      case 'startup_founder':
      case 'startup':
        return <MasterTemplate {...tProps} variant="startup_founder" />;

      default:
        return <MasterTemplate {...tProps} variant="harvard_ats" />;
    }
  };

  const baseTemplateElement = useMemo(
    () => renderTemplate(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [content, customization, language, templateId]
  );

  const contentElement = baseTemplateElement;

  // Check if explicit multi-page assignments exist from Section Organizer
  const sectionPages = customization.sectionPages || {};
  const activeSections = (customization.sectionOrder || []).filter((k) => k !== 'personal');
  const assignedPages = Object.values(sectionPages).filter((p): p is number => typeof p === 'number' && p > 0);
  const maxAssignedPage = assignedPages.length > 0 ? Math.max(...assignedPages) : 1;
  const hasExplicitMultiPage = maxAssignedPage > 1;

  // Build explicit page sections mapping
  const explicitPages = useMemo(() => {
    if (!hasExplicitMultiPage) return null;
    const pages: string[][] = [];
    for (let p = 1; p <= maxAssignedPage; p++) {
      pages.push(activeSections.filter((k) => (sectionPages[k] || 1) === p));
    }
    return pages;
  }, [hasExplicitMultiPage, maxAssignedPage, activeSections, sectionPages]);

  // Pagination / Snapping Algorithm
  useEffect(() => {
    if (isPrint) return;

    if (hasExplicitMultiPage && explicitPages) {
      setPageBreaks(explicitPages.map((_, i) => i * effectivePrintableHeight));
      onPageCountChange?.(maxAssignedPage);
      useResumeStore.getState().setPageCount(maxAssignedPage);
      return;
    }

    if (!measureRef.current) return;
    const el = measureRef.current;

    const calculateBreaks = () => {
      const totalHeight = el.scrollHeight;
      // If entire content fits in 1 printable page (with small subpixel tolerance), no second page
      if (totalHeight <= effectivePrintableHeight + 4) {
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

      // Bottom safety buffer: Keep content at least 14px away from the bottom margin/frame
      const bottomBuffer = 14;

      // Pre-map all candidate breakable elements with relative coordinates
      const mappedElements = elements.map(child => {
        const rect = child.getBoundingClientRect();
        const isHeader =
          child.classList.contains('resume-section-header') ||
          /^h[1-4]$/i.test(child.tagName) ||
          (child.getAttribute('data-break-id') || '').startsWith('header-');
        return {
          element: child,
          top: rect.top - elRect.top,
          bottom: rect.bottom - elRect.top,
          height: rect.bottom - rect.top,
          isHeader,
        };
      });

      while (maxPages-- > 0) {
        // If remaining content fits on current page, we are finished
        if (totalHeight - currentStart <= effectivePrintableHeight + 4) {
          break;
        }

        const maxAllowed = currentStart + effectivePrintableHeight - bottomBuffer;
        let breakY = maxAllowed;
        const minProgress = currentStart + 45;

        // Multi-column iterative convergence loop:
        // Iteratively pull breakY up until NO element across ANY column is sliced in half.
        let hasCollision = true;
        let passes = 0;

        while (hasCollision && passes < 30) {
          passes++;
          hasCollision = false;

          // An element is collided/sliced if it starts before breakY and ends after breakY
          const slicedElements = mappedElements
            .filter(e => e.top < breakY - 2 && e.bottom > breakY + 2 && e.top >= minProgress)
            .sort((a, b) => a.top - b.top);

          if (slicedElements.length > 0) {
            const firstSliced = slicedElements[0];
            let newBreak = firstSliced.top;

            // Orphan header prevention:
            // If newBreak lands right after a section header (leaving the header alone on this page),
            // pull the header over to the next page as well.
            const strandedHeader = mappedElements.find(
              h => h.isHeader && h.top >= minProgress && h.bottom <= newBreak + 4 && (newBreak - h.bottom) < 55
            );
            if (strandedHeader) {
              newBreak = strandedHeader.top;
            }

            if (newBreak < breakY && newBreak >= minProgress) {
              breakY = newBreak;
              hasCollision = true; // Re-evaluate all columns against this lower breakY!
            }
          }
        }

        // Ensure strictly forward progress
        if (breakY > currentStart + 40 && breakY <= maxAllowed) {
          breaks.push(breakY);
          currentStart = breakY;
        } else {
          const forced = currentStart + effectivePrintableHeight;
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
      useResumeStore.getState().setPageCount(breaks.length);
    };

    calculateBreaks();
    if (typeof document !== 'undefined' && (document as any).fonts) {
      (document as any).fonts.ready.then(calculateBreaks);
    }
    const obs = new ResizeObserver(calculateBreaks);
    obs.observe(el);
    return () => obs.disconnect();
  }, [contentElement, effectivePrintableHeight, effectivePrintableWidth, marginPx, onPageCountChange, isPrint]);

  const printStyles = `
    @media print {
      @page {
        size: ${isLetter ? 'letter portrait' : 'A4 portrait'};
        margin: ${hasBorderThemeOrCover ? '0' : `${marginMm}mm ${marginSideMm}mm`} !important;
      }
      html, body, body.app-body {
        margin: 0 !important; padding: 0 !important;
        background: ${hasBackgroundCover ? (pageBgPreset?.cssBackground || paperToneInfo.hex) : paperToneInfo.hex} !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .resume-preview-container { transform: none !important; padding: 0 !important; margin: 0 !important; }
      #resume-document-root, .resume-paper-sheet {
        min-height: auto !important; max-height: none !important;
        box-shadow: none !important; border: none !important; border-radius: 0 !important;
        background: ${hasBackgroundCover ? (pageBgPreset?.cssBackground || paperToneInfo.hex) : paperToneInfo.hex} !important;
        padding: 0 !important; margin: 0 !important;
      }
      .resume-section, section { break-inside: auto !important; page-break-inside: auto !important; }
      .resume-break-avoid, .resume-card, [data-break-id],
      .resume-section.resume-card, article, li, tr {
        break-inside: avoid !important; page-break-inside: avoid !important;
      }
      .resume-section-header, h1, h2, h3, h4 {
        break-after: avoid !important; page-break-after: avoid !important;
      }
      .resume-column-flow-container {
        column-fill: auto !important;
      }
      .resume-column-flow-container > * {
        break-inside: avoid !important;
        -webkit-column-break-inside: avoid !important;
        page-break-inside: avoid !important;
      }
    }
  `;

  if (isPrint) {
    return (
      <>
        <style>{printStyles}</style>
        <div dir={dir} className={`resume-preview-container flex flex-col items-center ${fontClass}`} style={sharedRootStyle}>
          <div
            id="resume-document-root"
            className={`resume-paper-sheet ${hasBackgroundCover ? (isDark ? 'text-slate-100' : 'text-slate-900') : paperToneInfo.bgClass}`}
            style={{
              ...sharedRootStyle,
              width: paperWidthCss,
              position: 'relative',
              boxSizing: 'border-box',
              ...(hasBackgroundCover ? { background: pageBgPreset?.cssBackground } : {}),
              ...(hasBorderThemeOrCover ? { padding: `${marginPx}px ${marginSidePx}px` } : {}),
            }}
          >
            {hasFrame && (
              <PageFrameSvg
                frameStyle={pageFrameStyle}
                frameColor={pageFrameColor}
                width={paperWidthPx}
                height={pageHeightPx}
                marginSide={marginSidePx}
                marginTopBottom={marginPx}
                frameWidth={pageFrameWidth}
              />
            )}
            <div
              style={{
                position: 'relative',
                background: paperToneInfo.hex,
                boxShadow: hasBackgroundCover ? '0 2px 14px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)' : undefined,
                borderRadius: hasBackgroundCover ? '4px' : undefined,
                boxSizing: 'border-box',
                ...(hasBorderThemeOrCover ? { padding: `${contentPaddingY}px ${contentPaddingX}px` } : {}),
              }}
            >
              {contentElement}
            </div>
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
        .resume-column-flow-container {
          column-fill: auto;
        }
        .resume-column-flow-container > * {
          break-inside: avoid !important;
          -webkit-column-break-inside: avoid !important;
          page-break-inside: avoid !important;
        }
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
          width: effectivePrintableWidth, zIndex: -1,
        }}
      >
        <div className={fontClass} style={{ ...sharedRootStyle, width: effectivePrintableWidth }}>
          {contentElement}
        </div>
      </div>

      {/* Print fallback: standard flow for physical printing (Ctrl+P) */}
      <div className={`preview-print-fallback ${fontClass}`} style={sharedRootStyle}>
        <div
          className={`resume-paper-sheet ${hasBackgroundCover ? (isDark ? 'text-slate-100' : 'text-slate-900') : paperToneInfo.bgClass}`}
          style={{
            ...sharedRootStyle,
            width: paperWidthCss,
            position: 'relative',
            boxSizing: 'border-box',
            ...(hasBackgroundCover ? { background: pageBgPreset?.cssBackground } : {}),
            ...(hasBorderThemeOrCover ? { padding: `${marginPx}px ${marginSidePx}px` } : {}),
          }}
        >
          {hasFrame && (
            <PageFrameSvg
              frameStyle={pageFrameStyle}
              frameColor={pageFrameColor}
              width={paperWidthPx}
              height={pageHeightPx}
              marginSide={marginSidePx}
              marginTopBottom={marginPx}
              frameWidth={pageFrameWidth}
            />
          )}
          <div
            style={{
              position: 'relative',
              background: paperToneInfo.hex,
              boxShadow: hasBackgroundCover ? '0 2px 14px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)' : undefined,
              borderRadius: hasBackgroundCover ? '4px' : undefined,
              boxSizing: 'border-box',
              ...(hasBorderThemeOrCover ? { padding: `${contentPaddingY}px ${contentPaddingX}px` } : {}),
            }}
          >
            {contentElement}
          </div>
        </div>
      </div>

      {/* Visible paginated preview with snapping and explicit per-page column architecture */}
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
        {hasExplicitMultiPage && explicitPages ? (
          explicitPages.map((pageSections, idx) => (
            <div
              key={idx}
              className={`resume-paper-sheet ${hasBackgroundCover ? (isDark ? 'text-slate-100' : 'text-slate-900') : paperToneInfo.bgClass}`}
              style={{
                width: paperWidthPx,
                height: pageHeightPx,
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '3px',
                boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.03)',
                background: hasBackgroundCover ? pageBgPreset!.cssBackground : paperToneInfo.hex,
              }}
            >
              {/* Margin Frame (vector SVG drawn in margin whitespace without touching inner sheet) */}
              {hasFrame && (
                <PageFrameSvg
                  frameStyle={pageFrameStyle}
                  frameColor={pageFrameColor}
                  width={paperWidthPx}
                  height={pageHeightPx}
                  marginSide={marginSidePx}
                  marginTopBottom={marginPx}
                  frameWidth={pageFrameWidth}
                />
              )}

              {/* Precision Printable Area (guarantees left/right/top/bottom margins; isolates content from background cover) */}
              <div
                style={{
                  position: 'absolute',
                  top: marginPx,
                  left: marginSidePx,
                  width: printableWidthPx,
                  height: printableHeightPx,
                  overflow: 'hidden',
                  background: paperToneInfo.hex,
                  boxShadow: hasBackgroundCover
                    ? '0 2px 14px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)'
                    : hasFrame
                    ? '0 0 0 1px rgba(0,0,0,0.04)'
                    : undefined,
                  borderRadius: hasBackgroundCover ? '4px' : undefined,
                  boxSizing: 'border-box',
                  padding: hasBorderThemeOrCover ? `${contentPaddingY}px ${contentPaddingX}px` : undefined,
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: effectivePrintableWidth,
                    height: effectivePrintableHeight,
                    overflow: 'hidden',
                  }}
                >
                  {renderTemplate(idx + 1, pageSections, idx === 0)}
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
                  {language === 'ar' ? `صفحة ${idx + 1} من ${explicitPages.length}` : `Page ${idx + 1} of ${explicitPages.length}`}
                </div>
              )}
            </div>
          ))
        ) : (
          pageBreaks.map((startY, idx) => {
            const nextStartY = pageBreaks[idx + 1];
            // Strictly clip content to this page's calculated range so content pushed to next page is never duplicated at the bottom
            const pageContentHeight =
              nextStartY !== undefined
                ? Math.max(0, Math.min(effectivePrintableHeight, nextStartY - startY))
                : effectivePrintableHeight;

            return (
              <div
                key={idx}
                className={`resume-paper-sheet ${hasBackgroundCover ? (isDark ? 'text-slate-100' : 'text-slate-900') : paperToneInfo.bgClass}`}
                style={{
                  width: paperWidthPx,
                  height: pageHeightPx,
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '3px',
                  boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.03)',
                  background: hasBackgroundCover ? pageBgPreset!.cssBackground : paperToneInfo.hex,
                }}
              >
                {/* Margin Frame (vector SVG drawn in margin whitespace without touching inner sheet) */}
                {hasFrame && (
                  <PageFrameSvg
                    frameStyle={pageFrameStyle}
                    frameColor={pageFrameColor}
                    width={paperWidthPx}
                    height={pageHeightPx}
                    marginSide={marginSidePx}
                    marginTopBottom={marginPx}
                    frameWidth={pageFrameWidth}
                  />
                )}

                {/* Precision Printable Area (guarantees left/right/top/bottom margins; isolates content from background cover) */}
                <div
                  style={{
                    position: 'absolute',
                    top: marginPx,
                    left: marginSidePx,
                    width: printableWidthPx,
                    height: printableHeightPx,
                    overflow: 'hidden',
                    background: paperToneInfo.hex,
                    boxShadow: hasBackgroundCover
                      ? '0 2px 14px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)'
                      : hasFrame
                      ? '0 0 0 1px rgba(0,0,0,0.04)'
                      : undefined,
                    borderRadius: hasBackgroundCover ? '4px' : undefined,
                    boxSizing: 'border-box',
                    padding: hasBorderThemeOrCover ? `${contentPaddingY}px ${contentPaddingX}px` : undefined,
                  }}
                >
                  {/* Snapped Content Mask (content never touches bottom margin and stops cleanly before separator) */}
                  <div
                    style={{
                      position: 'relative',
                      width: effectivePrintableWidth,
                      height: pageContentHeight,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: effectivePrintableWidth,
                        transform: `translateY(-${startY}px)`,
                      }}
                    >
                      {contentElement}
                    </div>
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
          })
        )}
      </div>
    </>
  );
};