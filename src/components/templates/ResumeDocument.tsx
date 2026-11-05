import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage, TemplateId } from '@/lib/types/resume';
import { ModernTemplate } from './ModernTemplate';
import { ClassicTemplate } from './ClassicTemplate';
import { MinimalTemplate } from './MinimalTemplate';
import { getFontFamilyClass, getDir } from '@/lib/utils/fonts';

interface ResumeDocumentProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
  templateId: TemplateId | string;
  scale?: number;
  isPrint?: boolean;
}

export const ResumeDocument: React.FC<ResumeDocumentProps> = ({
  content,
  customization,
  language,
  templateId,
  scale = 1,
  isPrint = false,
}) => {
  const dir = getDir(language);
  const fontClass = getFontFamilyClass(customization.style?.fontFamily || 'inter');
  const primaryColor = customization.style?.primaryColor || '#1e40af';

  const isLetter = customization.style?.paperFormat === 'letter';
  const paperWidth = isLetter ? '215.9mm' : '210mm';
  const paperMinHeight = isLetter ? '279.4mm' : '297mm';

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

  const renderTemplate = () => {
    switch (templateId) {
      case 'classic':
        return <ClassicTemplate content={content} customization={customization} language={language} />;
      case 'minimal':
        return <MinimalTemplate content={content} customization={customization} language={language} />;
      case 'modern':
      default:
        return <ModernTemplate content={content} customization={customization} language={language} />;
    }
  };

  return (
    <div
      id="resume-document-root"
      dir={dir}
      className={`resume-paper-wrapper ${fontClass} ${lineHeightClass} ${letterSpacingClass} bg-white`}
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
    </div>
  );
};
