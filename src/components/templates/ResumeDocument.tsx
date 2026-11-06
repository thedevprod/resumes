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
  const [pageBreakOffsets, setPageBreakOffsets] = useState<number[]>([0]);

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

  // Section-aware pagination engine: measures exact element positions relative to root
  useEffect(() => {
    if (!probeRef.current) return;

    const measureAndPaginate = () => {
      const probe = probeRef.current;
      if (!probe) return;

      const probeRect = probe.getBoundingClientRect();
      const totalHeight = probe.scrollHeight;

      // If document fits on a single page, no page breaking needed
      if (totalHeight <= pageHeightPx - 20) {
        setPageBreakOffsets([0]);
        setPageCount(1);
        onPageCountChange?.(1);
        return;
      }

      // Collect all candidate break elements with exact relative offset to probe top
      const candidateElements = Array.from(
        probe.querySelectorAll<HTMLElement>(
          '.resume-break-avoid, section, section > div > div, h2, h3, p, li'
        )
      ).map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          top: rect.top - probeRect.top,
          bottom: rect.bottom - probeRect.top,
          height: rect.height,
        };
      });

      const breaks: number[] = [0];
      let currentContentTop = 0;

      while (true) {
        // Usable height on page 1 vs subsequent pages
        const usableHeight =
          breaks.length === 1
            ? pageHeightPx - PAGE_BOTTOM_PADDING_PX
            : pageHeightPx - PAGE_TOP_PADDING_PX - PAGE_BOTTOM_PADDING_PX;

        const targetPageBottom = currentContentTop + usableHeight;

        // If remaining content fits within this page, terminate loop
        if (totalHeight <= targetPageBottom + 20) {
          break;
        }

        // Find element that crosses targetPageBottom
        let bestBreak = targetPageBottom;
        let foundCrossing = false;

        for (const el of candidateElements) {
          if (
            el.top > currentContentTop + 80 &&
            el.top < targetPageBottom &&
            el.bottom > targetPageBottom
          ) {
            // Break cleanly before this element so it starts on the new page
            bestBreak = el.top;
            foundCrossing = true;
            break;
          }
        }

        // If no element straddles, pick latest element bottom before targetPageBottom
        if (!foundCrossing) {
          let latestBottomBefore = currentContentTop + 100;
          for (const el of candidateElements) {
            if (el.bottom <= targetPageBottom && el.bottom > latestBottomBefore) {
              latestBottomBefore = el.bottom;
            }
          }
          if (latestBottomBefore > currentContentTop + 200) {
            bestBreak = latestBottomBefore;
          }
        }

        breaks.push(bestBreak);
        currentContentTop = bestBreak;

        // Safety limit to prevent runaway loops
        if (breaks.length >= 10) break;
      }

      const totalPages = Math.max(1, breaks.length);
      setPageBreakOffsets(breaks);
      setPageCount(totalPages);
      onPageCountChange?.(totalPages);
    };

    measureAndPaginate();
    const observer = new ResizeObserver(measureAndPaginate);
    observer.observe(probeRef.current);

    return () => observer.disconnect();
  }, [content, customization, templateId, pageHeightPx, onPageCountChange]);

  const renderTemplate = () => {
    switch (templateId) {
      case 'classic':
        return <ClassicTemplate content={content} customization={customization} language={language} />;
      case 'minimal':
        return <MinimalTemplate content={content} customization={customization} language={language} />;
      case 'executive':
        return <ExecutiveTemplate content={content} customization={customization} language={language} />;
      case 'compact':
        return <CompactTemplate content={content} customization={customization} language={language} />;
      case 'creative':
        return <CreativeTemplate content={content} customization={customization} language={language} />;
      case 'tech':
        return <TechTemplate content={content} customization={customization} language={language} />;
      case 'elegant':
        return <ElegantTemplate content={content} customization={customization} language={language} />;
      case 'timeline':
        return <TimelineTemplate content={content} customization={customization} language={language} />;
      case 'startup':
        return <StartupTemplate content={content} customization={customization} language={language} />;
      case 'modern':
      default:
        return <ModernTemplate content={content} customization={customization} language={language} />;
    }
  };

  const sharedRootStyle: React.CSSProperties = {
    fontFamily: fontCss,
    '--primary-color': primaryColor,
    ...(customLineHeight ? { lineHeight: customLineHeight } : {}),
    ...(customLetterSpacingEm !== undefined ? { letterSpacing: `${customLetterSpacingEm}em` } : {}),
  } as React.CSSProperties;

  // Print mode (e.g. for Puppeteer PDF export and browser print):
  // Renders discrete page sheets with clean @media print page breaks and top/bottom padding
  if (isPrint) {
    return (
      <div
        id="resume-document-root"
        dir={dir}
        className={`resume-paper-wrapper ${fontClass} ${lineHeightClass} ${letterSpacingClass} bg-white`}
        style={sharedRootStyle}
      >
        <style>{`
          @page {
            size: ${isLetter ? 'letter portrait' : 'A4 portrait'};
            margin: 0 !important;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .resume-print-sheet {
            width: ${paperWidth} !important;
            height: ${pageHeightPx}px !important;
            min-height: ${pageHeightPx}px !important;
            max-height: ${pageHeightPx}px !important;
            overflow: hidden !important;
            position: relative !important;
            page-break-after: always !important;
            break-after: page !important;
            box-sizing: border-box !important;
            background-color: #ffffff !important;
          }
          .resume-print-sheet:last-child {
            page-break-after: auto !important;
            break-after: auto !important;
          }
        `}</style>

        {pageCount === 1 ? (
          <div
            className="resume-print-sheet bg-white"
            style={{
              width: paperWidth,
              height: `${pageHeightPx}px`,
              minHeight: `${pageHeightPx}px`,
              maxHeight: `${pageHeightPx}px`,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {renderTemplate()}
          </div>
        ) : (
          <div>
            {pageBreakOffsets.map((breakOffset, pageIndex) => {
              const sheetOffset =
                pageIndex === 0 ? 0 : breakOffset - PAGE_TOP_PADDING_PX;

              return (
                <div
                  key={`print-sheet-${pageIndex}`}
                  className="resume-print-sheet bg-white"
                  style={{
                    width: paperWidth,
                    height: `${pageHeightPx}px`,
                    minHeight: `${pageHeightPx}px`,
                    maxHeight: `${pageHeightPx}px`,
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      transform: `translateY(-${sheetOffset}px)`,
                      transformOrigin: 'top center',
                    }}
                  >
                    {renderTemplate()}
                  </div>
                  {customization.style?.showPageNumbers && (
                    <div className="absolute bottom-3 right-5 text-[10px] text-slate-500 font-mono">
                      {pageIndex + 1} / {pageCount}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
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

      {/* Discrete Physical PDF Viewer Sheets */}
      {pageCount === 1 ? (
        // Single Page Document
        <div
          id="resume-document-root"
          className="resume-paper-sheet bg-white shadow-2xl rounded-xs ring-1 ring-slate-900/10 overflow-hidden relative"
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
        // Multi-Page Real PDF Viewer: Discrete Sheets with spacing gap and clean margins
        <div className="flex flex-col items-center gap-10 pb-16">
          {pageBreakOffsets.map((breakOffset, pageIndex) => {
            const sheetOffset =
              pageIndex === 0 ? 0 : breakOffset - PAGE_TOP_PADDING_PX;

            return (
              <div
                key={`page-sheet-${pageIndex}`}
                className="resume-paper-sheet bg-white shadow-2xl rounded-xs ring-1 ring-slate-900/10 overflow-hidden relative select-text"
                style={{
                  ...sharedRootStyle,
                  width: paperWidth,
                  height: `${pageHeightPx}px`,
                  minHeight: `${pageHeightPx}px`,
                  maxHeight: `${pageHeightPx}px`,
                }}
              >
                {/* PDF Viewer Page Header Badge */}
                <div className="absolute top-3 right-3 z-30 px-2.5 py-0.5 rounded-full bg-slate-900/80 text-white text-[10px] font-mono font-bold shadow-md select-none pointer-events-none">
                  Page {pageIndex + 1} of {pageCount}
                </div>

                {/* Sliced content translated cleanly with top margin offset on page 2+ */}
                <div
                  style={{
                    transform: `translateY(-${sheetOffset}px)`,
                    transformOrigin: 'top center',
                  }}
                >
                  {renderTemplate()}
                </div>

                {/* Footer Page Number */}
                <div className="absolute bottom-2.5 right-4 text-[10px] text-slate-500 font-mono select-none pointer-events-none z-30">
                  {pageIndex + 1} / {pageCount}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
