import React from 'react';
import {
  ResumeLanguage,
  ResumeStyle,
  Density,
  FontSize,
  LanguageItem,
  Alignment,
  SkillDisplay,
} from '../types/resume';

export function getSectionTitle(
  sectionKey: string,
  language: ResumeLanguage,
  customTitles?: Record<string, string>
): string {
  if (customTitles && customTitles[sectionKey]?.trim()) {
    return customTitles[sectionKey];
  }

  switch (sectionKey) {
    case 'personal':
      return language === 'ar'
        ? 'بيانات التواصل'
        : language === 'fr'
        ? 'Coordonnées'
        : 'Contact Details';
    case 'experience':
      return language === 'ar'
        ? 'الخبرات المهنية'
        : language === 'fr'
        ? 'Expériences Professionnelles'
        : 'Work Experience';
    case 'education':
      return language === 'ar'
        ? 'التعليم والمؤهلات'
        : language === 'fr'
        ? 'Formation & Diplômes'
        : 'Education';
    case 'skills':
      return language === 'ar' ? 'المهارات' : language === 'fr' ? 'Compétences' : 'Skills';
    case 'languages':
      return language === 'ar' ? 'اللغات' : language === 'fr' ? 'Langues' : 'Languages';
    case 'projects':
      return language === 'ar'
        ? 'المشاريع البارزة'
        : language === 'fr'
        ? 'Projets Réalisés'
        : 'Key Projects';
    case 'custom':
      return language === 'ar'
        ? 'أقسام إضافية'
        : language === 'fr'
        ? 'Sections Personnalisées'
        : 'Additional Sections';
    default:
      return sectionKey;
  }
}

export function isSectionHidden(sectionKey: string, hiddenSections?: string[]): boolean {
  if (!hiddenSections) return false;
  return hiddenSections.includes(sectionKey);
}

export function getDensityGap(density?: Density): string {
  switch (density) {
    case 'compact':
      return 'space-y-2';
    case 'spacious':
      return 'space-y-4';
    case 'normal':
    default:
      return 'space-y-3';
  }
}

export function getTextSizes(
  fontSize?: FontSize | ResumeStyle,
  headingSize?: 'sm' | 'base' | 'lg' | 'xl',
  customFontSizePx?: number,
  customHeadingSizePx?: number
) {
  // Support either (style) or (fontSize, headingSize, customFontSizePx, customHeadingSizePx)
  let style: ResumeStyle | undefined;
  if (typeof fontSize === 'object' && fontSize !== null) {
    style = fontSize as ResumeStyle;
    fontSize = style.fontSize;
    headingSize = style.headingSize;
    customFontSizePx = style.customFontSizePx;
    customHeadingSizePx = style.customHeadingSizePx;
  }

  const baseTextSize =
    fontSize === 'sm' ? 'text-xs' : fontSize === 'lg' ? 'text-base' : 'text-sm';

  const headingTextSize =
    headingSize === 'sm'
      ? 'text-xs font-bold'
      : headingSize === 'lg'
      ? 'text-base font-black'
      : headingSize === 'xl'
      ? 'text-lg font-black'
      : 'text-sm font-black';

  const calculatedLineHeight =
    style?.customLineHeight !== undefined
      ? style.customLineHeight
      : style?.lineHeight === 'tight'
      ? 1.25
      : style?.lineHeight === 'relaxed'
      ? 1.75
      : 1.45;

  const calculatedLetterSpacing =
    style?.customLetterSpacingEm !== undefined
      ? `${style.customLetterSpacingEm}em`
      : style?.letterSpacing === 'tight'
      ? '-0.025em'
      : style?.letterSpacing === 'wide'
      ? '0.05em'
      : undefined;

  const baseInlineStyle: React.CSSProperties = {
    ...(customFontSizePx ? { fontSize: `${customFontSizePx}px` } : {}),
    lineHeight: calculatedLineHeight,
    ...(calculatedLetterSpacing ? { letterSpacing: calculatedLetterSpacing } : {}),
  };

  const headingInlineStyle: React.CSSProperties = {
    ...(customHeadingSizePx ? { fontSize: `${customHeadingSizePx}px` } : {}),
    lineHeight: 1.25,
    ...(calculatedLetterSpacing ? { letterSpacing: calculatedLetterSpacing } : {}),
  };

  return {
    baseTextSize,
    headingTextSize,
    baseInlineStyle,
    headingInlineStyle,
    calculatedLineHeight,
    calculatedLetterSpacing,
  };
}

export function getMarginStyle(style?: ResumeStyle) {
  if (style?.customMarginMm !== undefined && style?.customMarginMm !== null) {
    return { padding: `${style.customMarginMm}mm` };
  }
  switch (style?.pageMargin) {
    case 'compact':
      return { padding: '10mm' };
    case 'spacious':
      return { padding: '20mm' };
    case 'normal':
    default:
      return { padding: '15mm' };
  }
}

export function getSectionTitleAlignment(align?: Alignment) {
  switch (align) {
    case 'center':
      return 'justify-center text-center';
    case 'right':
      return 'justify-end text-end';
    case 'left':
    default:
      return 'justify-start text-start';
  }
}

export function getHeaderStyles(style?: ResumeStyle, primaryColor = '#1e40af') {
  const headerStyle = style?.headerStyle || 'underlined';
  const thickness = style?.headerLineThickness || 'medium';
  const alignClass = getSectionTitleAlignment(style?.sectionTitleAlign);

  const borderThicknessClass =
    thickness === 'thin' ? 'border-b' : thickness === 'thick' ? 'border-b-4' : 'border-b-2';

  const accentThicknessClass =
    thickness === 'thin' ? 'border-s-2' : thickness === 'thick' ? 'border-s-4' : 'border-s-[3px]';

  switch (headerStyle) {
    case 'double-underline':
      return {
        className: `w-full border-b-4 border-double pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { color: primaryColor, borderColor: primaryColor },
      };
    case 'left-accent':
      return {
        className: `w-full ${accentThicknessClass} ps-2.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { color: primaryColor, borderColor: primaryColor },
      };
    case 'filled':
      return {
        className: `w-full px-3 py-1 rounded-md text-white mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { backgroundColor: primaryColor, color: '#ffffff' },
      };
    case 'badge':
      return {
        className: `w-full mb-3 flex items-center ${alignClass}`,
        inlineStyle: {
          color: primaryColor,
          borderColor: `${primaryColor}40`,
        },
      };
    case 'minimal':
      return {
        className: `w-full mb-2.5 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { color: primaryColor },
      };
    case 'underlined':
    default:
      return {
        className: `w-full ${borderThicknessClass} pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { color: primaryColor, borderColor: `${primaryColor}40` },
      };
  }
}

export function getLanguageFillPercentage(lang: LanguageItem): number {
  if (lang.level !== undefined && lang.level !== null) {
    return lang.level <= 5 ? Math.round(lang.level * 20) : Math.min(100, Math.max(10, lang.level));
  }
  const prof = (lang.proficiency || '').toLowerCase().trim();
  if (
    prof.includes('native') ||
    prof.includes('mother') ||
    prof.includes('bilingual') ||
    prof.includes('أم') ||
    prof.includes('أصلية') ||
    prof.includes('maternelle')
  ) {
    return 100;
  }
  if (
    prof.includes('fluent') ||
    prof.includes('c2') ||
    prof.includes('c1') ||
    prof.includes('متقدم') ||
    prof.includes('طلاقة') ||
    prof.includes('courant')
  ) {
    return 85;
  }
  if (
    prof.includes('intermediate') ||
    prof.includes('b2') ||
    prof.includes('b1') ||
    prof.includes('متوسط') ||
    prof.includes('intermédiaire')
  ) {
    return 65;
  }
  if (
    prof.includes('basic') ||
    prof.includes('elementary') ||
    prof.includes('a2') ||
    prof.includes('a1') ||
    prof.includes('مبتدئ') ||
    prof.includes('débutant')
  ) {
    return 40;
  }
  return 75;
}

export function getCardClasses(cardStyle?: string, defaultClass = 'p-3.5 rounded-xl border border-slate-200 bg-white shadow-2xs') {
  switch (cardStyle) {
    case 'flat':
      return 'pb-3.5 border-b border-slate-200/80 last:border-0';
    case 'filled':
      return 'p-3.5 rounded-xl bg-slate-100/80 border border-slate-200/60';
    case 'elevated':
      return 'p-4 rounded-xl bg-white shadow-md border border-slate-100';
    case 'bordered':
    default:
      return defaultClass;
  }
}

export function renderSkillItems(
  skills?: { id: string; name: string; level?: number }[],
  skillDisplay: SkillDisplay = 'pills',
  primaryColor: string = '#1e40af',
  mutedClass: string = 'text-slate-700'
) {
  if (!skills || skills.length === 0) return null;

  if (skillDisplay === 'bars') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {skills.map((skill) => {
          const levelPct = skill.level ? Math.round((skill.level / 5) * 100) : 80;
          return (
            <div key={skill.id} data-break-id={`skill-${skill.id}`} className="space-y-1 text-xs resume-card resume-break-avoid">
              <div className="flex justify-between font-bold">
                <span>{skill.name}</span>
                <span className="text-[10px] text-slate-500">{skill.level ? `${skill.level}/5` : ''}</span>
              </div>
              <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${levelPct}%`, backgroundColor: primaryColor }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (skillDisplay === 'dots') {
    return (
      <div className="grid grid-cols-2 gap-2 text-xs">
        {skills.map((skill) => {
          const lvl = skill.level || 4;
          return (
            <div key={skill.id} data-break-id={`skill-${skill.id}`} className="flex justify-between items-center py-0.5 resume-card resume-break-avoid">
              <span className="font-semibold">{skill.name}</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((d) => (
                  <span
                    key={d}
                    className={`w-2 h-2 rounded-full ${d <= lvl ? '' : 'bg-slate-200'}`}
                    style={d <= lvl ? { backgroundColor: primaryColor } : {}}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (skillDisplay === 'tags') {
    return (
      <div className={`text-xs font-medium ${mutedClass} leading-relaxed`}>
        {skills.map((s) => s.name).join(' · ')}
      </div>
    );
  }

  // Default: 'pills'
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill.id}
          data-break-id={`skill-${skill.id}`}
          className={`resume-card resume-break-avoid rounded-lg border px-3 py-1 text-xs font-semibold shadow-2xs ${mutedClass}`}
          style={{ borderColor: `${primaryColor}30`, backgroundColor: `${primaryColor}08` }}
        >
          {skill.name}
        </span>
      ))}
    </div>
  );
}
