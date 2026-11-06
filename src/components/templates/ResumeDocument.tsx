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
  const [pageBreakOffsets, setPageBreakOffsets] = useState<number[]>([]);

  const dir = getDir(language);
  const fontClass = getFontFamilyClass(customization.style?.fontFamily || 'inter');
  const fontCss = getFontFamilyCss(customization.style?.fontFamily || 'inter');
  const primaryColor = customization.style?.primaryColor || '#1e40af';

  const isLetter = customization.style?.paperFormat === 'letter';
  const paperWidth = isLetter ? '215.9mm' : '210mm';
  const paperMinHeight = isLetter ? '279.4mm' : '297mm';

  // Standard 96 DPI pixel height for pagination calculation
  const pageHeightPx = isLetter ? 1056 : 1123;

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

  // Calculate clean page breaks that avoid slicing text or sections across page boundaries
  useEffect(() => {
    if (!probeRef.current) return;

    const measureAndPaginate = () => {
      if (!probeRef.current) return;

      const probe = probeRef.current;
      const breakables = Array.from(
        probe.querySelectorAll<HTMLElement>('.resume-break-avoid, section')
      );

      // Collect offsets of each page break
      const breaks: number[] = [0];
      let currentBreakTop = 0;

      while (currentBreakTop + pageHeightPx < probe.scrollHeight - 20) {
        const targetPageEnd = currentBreakTop + pageHeightPx;

        // Find the best break candidate: an element that ends before targetPageEnd
        // or starts just after targetPageEnd
        let bestBreakPoint = targetPageEnd;

        for (const el of breakables) {
          const elTop = el.offsetTop;
          const elBottom = elTop + el.offsetHeight;

          // If element crosses targetPageEnd
          if (elTop > currentBreakTop + 100 && elTop < targetPageEnd && elBottom > targetPageEnd) {
            // Push break point to before this element so it starts cleanly on the new page
            bestBreakPoint = elTop;
            break;
          }
        }

        breaks.push(bestBreakPoint);
        currentBreakTop = bestBreakPoint;
      }

      const totalCalculatedPages = Math.max(1, breaks.length);
      setPageBreakOffsets(breaks);
      setPageCount(totalCalculatedPages);

      if (onPageCountChange) {
        onPageCountChange(totalCalculatedPages);
      }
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

  // Print mode: single continuous layout with browser print page breaks
  if (isPrint) {
    return (
      <div
        id="resume-document-root"
        dir={dir}
        className={`resume-paper-wrapper ${fontClass} ${lineHeightClass} ${letterSpacingClass} bg-white`}
        style={{
          ...sharedRootStyle,
          width: '100%',
          minHeight: 'auto',
        }}
      >
        <style>{`
          @media print {
            .resume-break-avoid, section, div[class*="rounded"] {
              break-inside: avoid !important;
              page-break-inside: avoid !important;
            }
          }
        `}</style>
        {renderTemplate()}
      </div>
    );
  }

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
      {/* Hidden Probe Element for exact height measurement without jitter */}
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
        // Single Page Model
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
            <div className="absolute bottom-2 right-4 text-[10px] text-slate-500 font-mono select-none pointer-events-none">
              Page 1 of 1
            </div>
          )}
        </div>
      ) : (
        // Multi-Page Real PDF Viewer: Discrete Sheets with clean section-aware page breaks
        <div className="flex flex-col items-center gap-8 pb-12">
          {Array.from({ length: pageCount }).map((_, pageIndex) => {
            const currentOffset = pageBreakOffsets[pageIndex] ?? pageIndex * pageHeightPx;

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
                <div className="absolute top-2.5 right-3 z-30 px-2.5 py-0.5 rounded-full bg-slate-900/80 text-white text-[10px] font-mono font-bold shadow-md select-none pointer-events-none">
                  Page {pageIndex + 1} of {pageCount}
                </div>

                {/* Vertical Slice shifted to the clean break point without slicing text lines */}
                <div
                  style={{
                    transform: `translateY(-${currentOffset}px)`,
                    transformOrigin: 'top center',
                  }}
                >
                  {renderTemplate()}
                </div>

                {/* Footer Page Number */}
                <div className="absolute bottom-2 right-4 text-[10px] text-slate-500 font-mono select-none pointer-events-none z-30">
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
