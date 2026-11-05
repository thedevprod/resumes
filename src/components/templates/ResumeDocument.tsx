'use client';

import React, { useRef, useState, useEffect } from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage, TemplateId } from '@/lib/types/resume';
import { ModernTemplate } from './ModernTemplate';
import { ClassicTemplate } from './ClassicTemplate';
import { MinimalTemplate } from './MinimalTemplate';
import { ExecutiveTemplate } from './ExecutiveTemplate';
import { CompactTemplate } from './CompactTemplate';
import { CreativeTemplate } from './CreativeTemplate';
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

  const dir = getDir(language);
  const fontClass = getFontFamilyClass(customization.style?.fontFamily || 'inter');
  const fontCss = getFontFamilyCss(customization.style?.fontFamily || 'inter');
  const primaryColor = customization.style?.primaryColor || '#1e40af';

  const isLetter = customization.style?.paperFormat === 'letter';
  const paperWidth = isLetter ? '215.9mm' : '210mm';
  const paperMinHeight = isLetter ? '279.4mm' : '297mm';

  // Exact 96 DPI pixel height for pagination calculation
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

  // Measure content height and calculate total pages dynamically
  useEffect(() => {
    if (!probeRef.current) return;

    const measureHeight = () => {
      if (!probeRef.current) return;
      const height = probeRef.current.scrollHeight;
      // Allow 15px threshold before splitting to 2nd page
      const calculatedPages = Math.max(1, Math.ceil((height - 15) / pageHeightPx));
      setPageCount(calculatedPages);
      if (onPageCountChange) {
        onPageCountChange(calculatedPages);
      }
    };

    measureHeight();
    const observer = new ResizeObserver(measureHeight);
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

  // Print mode: single continuous layout with browser page breaks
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
        // Multi-Page Real PDF Viewer: Discrete Sheets separated by real spacing gap
        <div className="flex flex-col items-center gap-8 pb-12">
          {Array.from({ length: pageCount }).map((_, pageIndex) => (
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

              {/* Seamless Vertical Slice: Shifting view to page slice without repeating content */}
              <div
                style={{
                  transform: `translateY(-${pageIndex * pageHeightPx}px)`,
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
          ))}
        </div>
      )}
    </div>
  );
};
