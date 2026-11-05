'use client';

import React, { useRef, useState, useEffect } from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage, TemplateId } from '@/lib/types/resume';
import { ModernTemplate } from './ModernTemplate';
import { ClassicTemplate } from './ClassicTemplate';
import { MinimalTemplate } from './MinimalTemplate';
import { ExecutiveTemplate } from './ExecutiveTemplate';
import { CompactTemplate } from './CompactTemplate';
import { CreativeTemplate } from './CreativeTemplate';
import { getFontFamilyClass, getDir } from '@/lib/utils/fonts';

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
  const containerRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState<number>(1);

  const dir = getDir(language);
  const fontClass = getFontFamilyClass(customization.style?.fontFamily || 'inter');
  const primaryColor = customization.style?.primaryColor || '#1e40af';

  const isLetter = customization.style?.paperFormat === 'letter';
  const paperWidth = isLetter ? '215.9mm' : '210mm';
  const paperMinHeight = isLetter ? '279.4mm' : '297mm';

  // Exact 96 DPI pixel height for pagination calculation
  const pageHeightPx = isLetter ? 1056 : 1123;

  const lineHeightClass =
    customization.style?.lineHeight === 'tight'
      ? 'leading-snug'
      : customization.style?.lineHeight === 'relaxed'
      ? 'leading-relaxed'
      : 'leading-normal';

  const letterSpacingClass =
    customization.style?.letterSpacing === 'tight'
      ? 'tracking-tight'
      : customization.style?.letterSpacing === 'wide'
      ? 'tracking-wide'
      : 'tracking-normal';

  // Measure content height and calculate total pages dynamically
  useEffect(() => {
    if (!containerRef.current) return;

    const measureHeight = () => {
      if (!containerRef.current) return;
      const height = containerRef.current.scrollHeight;
      const calculatedPages = Math.max(1, Math.ceil((height - 10) / pageHeightPx));
      setPageCount(calculatedPages);
      if (onPageCountChange) {
        onPageCountChange(calculatedPages);
      }
    };

    measureHeight();
    const observer = new ResizeObserver(measureHeight);
    observer.observe(containerRef.current);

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

  // Generate page break indicators for multi-page documents
  const pageBreaks = [];
  if (!isPrint && pageCount > 1) {
    for (let i = 1; i < pageCount; i++) {
      pageBreaks.push(
        <div
          key={`page-break-${i}`}
          className="absolute left-0 right-0 pointer-events-none z-30 select-none flex items-center justify-center"
          style={{ top: `${i * pageHeightPx}px` }}
        >
          {/* Dashed cut indicator */}
          <div className="w-full border-b-2 border-dashed border-rose-400/80" />
          <div className="absolute px-3 py-1 rounded-full bg-rose-600 text-white font-mono text-[10px] font-bold shadow-md uppercase tracking-wider flex items-center gap-1.5">
            <span>Page {i} End</span>
            <span>•</span>
            <span>Page {i + 1} Starts</span>
          </div>
        </div>
      );
    }
  }

  return (
    <div
      ref={containerRef}
      id="resume-document-root"
      dir={dir}
      className={`resume-paper-wrapper relative ${fontClass} ${lineHeightClass} ${letterSpacingClass} bg-white`}
      style={
        {
          '--primary-color': primaryColor,
          width: isPrint ? '100%' : paperWidth,
          minHeight: isPrint ? 'auto' : paperMinHeight,
          transform: isPrint ? 'none' : `scale(${scale})`,
          transformOrigin: 'top center',
          transition: 'transform 0.15s ease-out',
        } as React.CSSProperties
      }
    >
      {renderTemplate()}

      {/* Visual Page Break Dividers in Live Preview */}
      {pageBreaks}

      {/* Page Numbering Footer (if enabled or multi-page) */}
      {(customization.style?.showPageNumbers || pageCount > 1) && !isPrint && (
        <div className="absolute bottom-2 right-4 text-[10px] text-slate-400 font-mono select-none pointer-events-none">
          {pageCount > 1 ? `1 of ${pageCount}` : 'Page 1'}
        </div>
      )}
    </div>
  );
};
