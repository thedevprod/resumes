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

export function isDarkPaper(style?: ResumeStyle): boolean {
  return style?.paperTone === 'obsidian';
}

/**
 * Calculates standard relative luminance for hex color (0.0 = darkest, 1.0 = brightest)
 */
export function getLuminance(hex?: string): number {
  if (!hex || typeof hex !== 'string') return 0.5;
  const cleanHex = hex.replace('#', '').trim();
  let r = 0, g = 0, b = 0;
  if (cleanHex.length === 3) {
    r = parseInt(cleanHex[0] + cleanHex[0], 16);
    g = parseInt(cleanHex[1] + cleanHex[1], 16);
    b = parseInt(cleanHex[2] + cleanHex[2], 16);
  } else if (cleanHex.length >= 6) {
    r = parseInt(cleanHex.substring(0, 2), 16);
    g = parseInt(cleanHex.substring(2, 4), 16);
    b = parseInt(cleanHex.substring(4, 6), 16);
  } else {
    return 0.5;
  }
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

/**
 * Ensures primary colors have high contrast against the paper background:
 * - On dark paper (obsidian): prevents dark navy, slate, or black text from becoming invisible.
 * - On light paper: prevents white or ultra-pale yellow accents from fading into the page.
 */
export function getContrastSafeColor(color?: string, isDark: boolean = false): string {
  if (!color) return isDark ? '#38bdf8' : '#1e40af';
  const lum = getLuminance(color);
  if (isDark) {
    // If on dark background and color is too dark (e.g. charcoal, navy, black)
    if (lum < 0.28) {
      const lower = color.toLowerCase();
      if (lower === '#000000' || lower === '#0f172a' || lower === '#1e293b' || lower === '#1c1917') {
        return '#38bdf8'; // Crisp sky blue accent on obsidian
      }
      return '#60a5fa'; // Bright vibrant blue
    }
  } else {
    // If on light background and color is too light (e.g. white, pale pastel)
    if (lum > 0.82) {
      return '#1e40af'; // Fall back to classic deep navy
    }
  }
  return color;
}

/**
 * Centralized theme resolver for all templates guaranteeing 100% readable text and contrast
 */
export function getTemplateTheme(style?: ResumeStyle, defaultColor = '#1e40af') {
  const isDark = isDarkPaper(style);
  const paperTone = style?.paperTone || 'white';
  const primaryColor = getContrastSafeColor(style?.primaryColor || defaultColor, isDark);
  const itemGap = getDensityGap(style?.density);
  const textSizes = getTextSizes(style);
  const headerStyleResult = getHeaderStyles(style, primaryColor);
  const cardClassName = getCardClasses(style?.cardStyle, undefined, isDark, paperTone);

  const isOffWhite = paperTone !== 'white' && !isDark;

  return {
    isDark,
    paperTone,
    primaryColor,
    headingColorClass: isDark ? 'text-white' : 'text-slate-950',
    bodyColorClass: isDark ? 'text-slate-200' : 'text-slate-800',
    mutedColorClass: isDark ? 'text-slate-400' : isOffWhite ? 'text-stone-600' : 'text-slate-600',
    subtleColorClass: isDark ? 'text-slate-500' : 'text-slate-500',
    borderRuleColor: isDark
      ? 'border-white/10'
      : isOffWhite
      ? 'border-black/[0.08]'
      : 'border-slate-200',
    badgeColorClass: isDark
      ? 'bg-white/10 text-slate-200 border border-white/10 shadow-2xs'
      : isOffWhite
      ? 'bg-black/[0.04] text-slate-800 border border-black/[0.08] shadow-2xs'
      : 'bg-slate-100 text-slate-700 border border-slate-200/90 shadow-2xs',
    itemGap,
    textSizes,
    headerStyleResult,
    cardClassName,
    marginStyle: getMarginStyle(style),
  };
}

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
      ? 'text-lg font-black'
      : headingSize === 'xl'
      ? 'text-xl font-black'
      : 'text-sm font-extrabold';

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

export function getPageMarginMm(style?: ResumeStyle): { topBottom: number; leftRight: number } {
  if (style?.customMarginMm !== undefined && style?.customMarginMm !== null) {
    return { topBottom: style.customMarginMm, leftRight: style.customMarginMm };
  }
  switch (style?.pageMargin) {
    case 'compact':
      return { topBottom: 10, leftRight: 10 };
    case 'spacious':
      return { topBottom: 18, leftRight: 16 };
    case 'normal':
    default:
      return { topBottom: 14, leftRight: 12 };
  }
}

export function getMarginStyle(style?: ResumeStyle) {
  // Page margins are handled at the physical page & sheet container boundary
  // (via printable area in ResumeDocument and @page in PDF rendering).
  // Applying padding here would duplicate the page margin and compress content.
  return { padding: 0 };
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
  const isDark = isDarkPaper(style);

  const borderThicknessClass =
    thickness === 'thin' ? 'border-b' : thickness === 'thick' ? 'border-b-4' : 'border-b-2';

  const accentThicknessClass =
    thickness === 'thin' ? 'border-s-2' : thickness === 'thick' ? 'border-s-4' : 'border-s-[3px]';

  // Ensure high contrast for header title
  const effectiveColor = getContrastSafeColor(primaryColor, isDark);
  const isLightAccent = getLuminance(effectiveColor) > 0.65;

  switch (headerStyle) {
    case 'double-underline':
      return {
        className: `w-full border-b-4 border-double pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { color: effectiveColor, borderColor: effectiveColor },
      };
    case 'left-accent':
      return {
        className: `w-full ${accentThicknessClass} ps-2.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { color: effectiveColor, borderColor: effectiveColor },
      };
    case 'filled':
      return {
        className: `w-full px-3 py-1 rounded-md mb-3 flex items-center gap-2 uppercase tracking-wider font-bold ${alignClass}`,
        inlineStyle: {
          backgroundColor: effectiveColor,
          color: isLightAccent ? '#0f172a' : '#ffffff',
        },
      };
    case 'badge':
      return {
        className: `w-full mb-3 flex items-center ${alignClass}`,
        inlineStyle: {
          color: effectiveColor,
          borderColor: `${effectiveColor}40`,
        },
      };
    case 'minimal':
      return {
        className: `w-full mb-2.5 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { color: effectiveColor },
      };
    case 'underlined':
    default:
      return {
        className: `w-full ${borderThicknessClass} pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { color: effectiveColor, borderColor: `${effectiveColor}50` },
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
    prof.includes('طلاقة') ||
    prof.includes('courant')
  ) {
    return 90;
  }
  if (
    prof.includes('advanced') ||
    prof.includes('b2') ||
    prof.includes('متقدم') ||
    prof.includes('avancé')
  ) {
    return 75;
  }
  if (
    prof.includes('intermediate') ||
    prof.includes('b1') ||
    prof.includes('متوسط') ||
    prof.includes('intermédiaire')
  ) {
    return 60;
  }
  if (
    prof.includes('elementary') ||
    prof.includes('a2') ||
    prof.includes('مبتدئ') ||
    prof.includes('élémentaire')
  ) {
    return 40;
  }
  return 75;
}

export function getCardClasses(
  cardStyle?: string,
  customDefaultClass?: string,
  isDark = false,
  paperTone = 'white'
) {
  if (isDark) {
    switch (cardStyle) {
      case 'flat':
        return 'pb-3.5 border-b border-white/10 last:border-0';
      case 'filled':
        return 'p-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-slate-100';
      case 'elevated':
        return 'p-4 rounded-xl bg-slate-900 shadow-md border border-white/15 text-slate-100';
      case 'bordered':
      default:
        return 'p-3.5 rounded-xl border border-white/10 bg-white/[0.02] text-slate-100';
    }
  }

  const isOffWhite = paperTone !== 'white';

  switch (cardStyle) {
    case 'flat':
      return isOffWhite
        ? 'pb-3.5 border-b border-black/[0.08] last:border-0'
        : 'pb-3.5 border-b border-slate-200/90 last:border-0';
    case 'filled':
      return isOffWhite
        ? 'p-3.5 rounded-xl bg-black/[0.035] border border-black/[0.06] text-slate-900'
        : 'p-3.5 rounded-xl bg-slate-100/70 border border-slate-200/60 text-slate-900';
    case 'elevated':
      return isOffWhite
        ? 'p-4 rounded-xl bg-black/[0.02] shadow-xs border border-black/[0.08] text-slate-900'
        : 'p-4 rounded-xl bg-white shadow-xs border border-slate-200/80 text-slate-900';
    case 'bordered':
    default:
      if (customDefaultClass) {
        if (isOffWhite) {
          return customDefaultClass
            .replace(/bg-white\/?\d*/g, 'bg-black/[0.015]')
            .replace(/bg-slate-[0-9]+\/?\d*/g, 'bg-black/[0.015]')
            .replace(/bg-\[[^\]]+\]/g, 'bg-black/[0.015]')
            .replace(/border-slate-[0-9]+/g, 'border-black/[0.08]');
        }
        return customDefaultClass;
      }
      return isOffWhite
        ? 'p-3.5 rounded-xl border border-black/[0.08] bg-black/[0.015] shadow-2xs'
        : 'p-3.5 rounded-xl border border-slate-200/90 bg-white/70 shadow-2xs';
  }
}

export function renderSkillItems(
  skills?: { id: string; name: string; level?: number }[],
  skillDisplay: SkillDisplay = 'pills',
  primaryColor: string = '#1e40af',
  mutedClass?: string,
  isDark = false
) {
  if (!skills || skills.length === 0) return null;
  const safePrimary = getContrastSafeColor(primaryColor, isDark);
  const effectiveMuted = mutedClass || (isDark ? 'text-slate-200' : 'text-slate-800');

  if (skillDisplay === 'bars') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 min-w-0 break-words">
        {skills.map((skill) => {
          const levelPct = skill.level ? Math.round((skill.level / 5) * 100) : 80;
          return (
            <div key={skill.id} data-break-id={`skill-${skill.id}`} className="space-y-1 text-xs resume-card resume-break-avoid min-w-0">
              <div className="flex justify-between font-bold min-w-0">
                <span className="truncate">{skill.name}</span>
                <span className={`text-[10px] shrink-0 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {skill.level ? `${skill.level}/5` : ''}
                </span>
              </div>
              <div className={`h-1.5 w-full rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${levelPct}%`, backgroundColor: safePrimary }}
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs min-w-0 break-words">
        {skills.map((skill) => {
          const lvl = skill.level || 4;
          return (
            <div key={skill.id} data-break-id={`skill-${skill.id}`} className="flex justify-between items-center py-0.5 resume-card resume-break-avoid min-w-0 gap-2">
              <span className="font-semibold truncate">{skill.name}</span>
              <div className="flex gap-1 shrink-0">
                {[1, 2, 3, 4, 5].map((d) => (
                  <span
                    key={d}
                    className={`w-2 h-2 rounded-full ${d <= lvl ? '' : (isDark ? 'bg-slate-800' : 'bg-slate-200')}`}
                    style={d <= lvl ? { backgroundColor: safePrimary } : {}}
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
      <div className={`text-xs font-semibold ${effectiveMuted} leading-relaxed break-words`}>
        {skills.map((s) => s.name).join(' · ')}
      </div>
    );
  }

  // Default: 'pills'
  return (
    <div className="flex flex-wrap gap-1.5 min-w-0 break-words">
      {skills.map((skill) => (
        <span
          key={skill.id}
          data-break-id={`skill-${skill.id}`}
          className={`resume-card resume-break-avoid rounded-md border px-2.5 py-0.5 text-xs font-semibold shadow-2xs break-words max-w-full ${
            isDark ? 'bg-slate-800/80 text-slate-200' : 'bg-slate-50 text-slate-800'
          }`}
          style={{
            borderColor: `${safePrimary}50`,
          }}
        >
          {skill.name}
        </span>
      ))}
    </div>
  );
}
