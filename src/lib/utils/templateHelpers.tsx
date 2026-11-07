import React from 'react';
import {
  ResumeLanguage,
  ResumeStyle,
  Density,
  FontSize,
  LanguageItem,
  Alignment,
  SkillDisplay,
  PageColumns,
  ColumnFlowMode,
  SectionColumnAssignment,
} from '../types/resume';
import { getFontFamilyCss } from './fonts';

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
  const accentColor = style?.accentColor ? getContrastSafeColor(style.accentColor, isDark) : undefined;
  const itemGap = getDensityGap(style?.density, style?.customSectionGapPx);
  const textSizes = getTextSizes(style);
  const headerStyleResult = getHeaderStyles(style, primaryColor);
  const cardClassName = getCardClasses(style?.cardStyle, undefined, isDark, paperTone, style?.cardRadius);
  const avatarStyleResult = getAvatarStyles(style, primaryColor);
  const columnLayoutConfig = getColumnLayoutConfig(style);

  const isOffWhite = paperTone !== 'white' && !isDark;

  return {
    isDark,
    paperTone,
    primaryColor,
    accentColor: accentColor || primaryColor,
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
    dateBadgeStyle: {
      backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : `${accentColor || primaryColor}18`,
      color: isDark ? '#ffffff' : (accentColor || primaryColor),
      borderColor: `${accentColor || primaryColor}40`,
    },
    itemGap,
    textSizes,
    headerStyleResult,
    cardClassName,
    avatarStyleResult,
    columnLayoutConfig,
    formatDescription: (desc?: string) => formatDescriptionBullets(desc, style?.bulletStyle),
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

export function getDensityGap(density?: Density, customGapPx?: number): string {
  if (customGapPx !== undefined && customGapPx !== null) {
    // Return standard Tailwind class closest or inline spacing can be applied
    if (customGapPx <= 8) return 'space-y-1.5';
    if (customGapPx <= 12) return 'space-y-2';
    if (customGapPx <= 16) return 'space-y-3';
    if (customGapPx <= 22) return 'space-y-4';
    if (customGapPx <= 28) return 'space-y-5';
    return 'space-y-6';
  }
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

export function getColumnLayoutConfig(style?: ResumeStyle) {
  const mode = style?.pageColumns || 'single';
  const flowMode: ColumnFlowMode = style?.columnFlowMode || 'placement';
  const isMultiColumn = mode !== 'single';
  const defaultColCount = mode === 'single' ? 1 : mode === 'three-column' ? 3 : 2;
  const colCount = !isMultiColumn ? 1 : (style?.columnCount && style.columnCount > 1 ? style.columnCount : defaultColCount);

  // Determine Col 1 ratio (%) with generous sidebar proportioning
  let col1Ratio: number;
  if (style?.columnSizeRatio !== undefined && style.columnSizeRatio !== null) {
    col1Ratio = Math.max(15, Math.min(85, style.columnSizeRatio));
  } else {
    switch (mode) {
      case 'two-left-sidebar':
        // 36% sidebar, 64% main to ensure sidebar metadata and badges never cramp
        col1Ratio = 36;
        break;
      case 'two-right-sidebar':
        // 64% main, 36% sidebar
        col1Ratio = 64;
        break;
      case 'two-equal':
        col1Ratio = 50;
        break;
      case 'three-column':
        col1Ratio = 33;
        break;
      case 'single':
      default:
        col1Ratio = 100;
        break;
    }
  }

  // Calculate secondary columns
  let col2Ratio = 100 - col1Ratio;
  let col3Ratio = 0;
  if (colCount === 3) {
    col2Ratio = Math.round((100 - col1Ratio) / 2);
    col3Ratio = 100 - col1Ratio - col2Ratio;
  }

  const gapChoice = style?.columnGap || 'md';
  const divider = style?.columnDivider || 'none';

  // Gap sizing
  const gapClass =
    gapChoice === 'sm'
      ? 'gap-3'
      : gapChoice === 'lg'
      ? 'gap-6'
      : gapChoice === 'xl'
      ? 'gap-8'
      : 'gap-4';

  const gapPx = gapChoice === 'sm' ? 12 : gapChoice === 'lg' ? 24 : gapChoice === 'xl' ? 32 : 16;

  // Divider styling
  const dividerBorderClass =
    divider === 'solid'
      ? 'border-solid border-slate-300 dark:border-white/10'
      : divider === 'dashed'
      ? 'border-dashed border-slate-300 dark:border-white/10'
      : divider === 'dotted'
      ? 'border-dotted border-slate-300 dark:border-white/10'
      : '';

  // CSS Grid template string for vertical multi-column
  let gridTemplateColumns = '1fr';
  if (isMultiColumn) {
    if (colCount === 2) {
      gridTemplateColumns = `${col1Ratio}fr ${col2Ratio}fr`;
    } else if (colCount === 3) {
      gridTemplateColumns = `${col1Ratio}fr ${col2Ratio}fr ${col3Ratio}fr`;
    }
  }

  return {
    mode,
    flowMode,
    colCount,
    isMultiColumn,
    col1Ratio,
    col2Ratio,
    col3Ratio,
    gridTemplateColumns,
    gapClass,
    gapPx,
    divider,
    dividerBorderClass,
  };
}

export function getBulletSymbol(bulletStyle?: string): string {
  switch (bulletStyle) {
    case 'none':
      return '';
    case 'dash':
    case 'hyphen':
      return '—';
    case 'square':
      return '▪';
    case 'chevron':
      return '›';
    case 'arrow':
      return '▸';
    case 'diamond':
      return '◆';
    case 'star':
      return '★';
    case 'disc':
    case 'bullet':
    default:
      return '•';
  }
}

export function splitSectionsForColumns(
  sectionKeys: string[] = [],
  mode: PageColumns = 'single',
  sectionColumns?: Record<string, SectionColumnAssignment>
) {
  const safeKeys = Array.isArray(sectionKeys) ? sectionKeys : [];
  if (mode === 'single' || safeKeys.length <= 1) {
    return {
      fullSections: [] as string[],
      col1Sections: safeKeys,
      col2Sections: [] as string[],
      col3Sections: [] as string[],
      leftSections: safeKeys,
      rightSections: [] as string[],
    };
  }

  // If explicit column assignments exist in customization.sectionColumns
  if (sectionColumns && Object.keys(sectionColumns).length > 0) {
    const full: string[] = [];
    const col1: string[] = [];
    const col2: string[] = [];
    const col3: string[] = [];

    safeKeys.forEach((key) => {
      const assigned = sectionColumns[key];
      if (assigned === 'full') {
        full.push(key);
      } else if (assigned === 'col1') {
        col1.push(key);
      } else if (assigned === 'col2') {
        col2.push(key);
      } else if (assigned === 'col3') {
        col3.push(key);
      } else {
        // Fallback for unassigned: compact metadata into sidebar, heavy sections in main
        const isSide = ['skills', 'languages', 'certifications', 'awards', 'volunteer'].includes(key);
        if (mode === 'two-right-sidebar') {
          if (isSide) col2.push(key);
          else col1.push(key);
        } else {
          if (isSide) col1.push(key);
          else col2.push(key);
        }
      }
    });

    return {
      fullSections: full,
      col1Sections: col1,
      col2Sections: col2,
      col3Sections: col3,
      leftSections: col1,
      rightSections: col2,
    };
  }

  // Smart fallback defaults based on column layout mode:
  // Narrative heavy sections (experience, education, projects) are anchored to the main column.
  // Compact metadata sections (skills, languages, certifications, awards, volunteer) populate the sidebar.
  // This completely prevents narrow rail starvation and word-breaking in degree/institution titles.
  const sideCandidateKeys = ['skills', 'languages', 'certifications', 'awards', 'volunteer'];

  if (mode === 'two-left-sidebar') {
    let side = safeKeys.filter((k) => sideCandidateKeys.includes(k));
    let main = safeKeys.filter((k) => !sideCandidateKeys.includes(k));
    if (side.length === 0) {
      if (safeKeys.includes('education')) {
        side = ['education'];
        main = safeKeys.filter((k) => k !== 'education');
      } else {
        const splitIdx = Math.max(1, Math.min(safeKeys.length - 1, Math.round(safeKeys.length * 0.4)));
        side = safeKeys.slice(0, splitIdx);
        main = safeKeys.slice(splitIdx);
      }
    }
    return {
      fullSections: [] as string[],
      col1Sections: side,
      col2Sections: main,
      col3Sections: [] as string[],
      leftSections: side,
      rightSections: main,
    };
  }

  if (mode === 'two-right-sidebar') {
    let side = safeKeys.filter((k) => sideCandidateKeys.includes(k));
    let main = safeKeys.filter((k) => !sideCandidateKeys.includes(k));
    if (side.length === 0) {
      if (safeKeys.includes('education')) {
        side = ['education'];
        main = safeKeys.filter((k) => k !== 'education');
      } else {
        const splitIdx = Math.max(1, Math.min(safeKeys.length - 1, Math.round(safeKeys.length * 0.6)));
        main = safeKeys.slice(0, splitIdx);
        side = safeKeys.slice(splitIdx);
      }
    }
    return {
      fullSections: [] as string[],
      col1Sections: main,
      col2Sections: side,
      col3Sections: [] as string[],
      leftSections: main,
      rightSections: side,
    };
  }

  if (mode === 'three-column') {
    const chunk = Math.ceil(safeKeys.length / 3);
    const col1 = safeKeys.slice(0, chunk);
    const col2 = safeKeys.slice(chunk, chunk * 2);
    const col3 = safeKeys.slice(chunk * 2);
    return {
      fullSections: [] as string[],
      col1Sections: col1,
      col2Sections: col2,
      col3Sections: col3,
      leftSections: col1,
      rightSections: col2,
    };
  }

  // mode === 'two-equal' or default:
  const mid = Math.ceil(safeKeys.length / 2);
  const left = safeKeys.slice(0, mid);
  const right = safeKeys.slice(mid);
  return {
    fullSections: [] as string[],
    col1Sections: left,
    col2Sections: right,
    col3Sections: [] as string[],
    leftSections: left,
    rightSections: right,
  };
}

/**
 * Transforms bullet points in text descriptions using the configured bullet symbol
 */
export function formatDescriptionBullets(text?: string, bulletStyle?: string): string {
  if (!text) return '';
  if (bulletStyle === 'none') {
    // Strip leading bullet symbols and leading bullet spaces completely
    return text.replace(/^[ \t]*[•\-\*⁃–—▪›→▸◆★][ \t]*/gm, '');
  }
  const symbol = getBulletSymbol(bulletStyle);
  if (symbol === '•' && (!bulletStyle || bulletStyle === 'disc' || bulletStyle === 'bullet')) return text;
  // Replace leading bullets (•, -, *, ⁃, etc.) at line starts with chosen symbol
  return text.replace(/^([ \t]*)[•\-\*⁃–—▪›→▸◆★][ \t]+/gm, `$1${symbol} `);
}

export function getAvatarStyles(style?: ResumeStyle, defaultPrimaryColor = '#1e40af') {
  const shape = style?.photoShape || 'circle';
  const size = style?.avatarSize || 'md';
  const customPx = style?.customAvatarSizePx;
  const filter = style?.avatarFilter || 'none';
  const borderWidth = style?.avatarBorderWidth || 'medium';
  const borderColorChoice = style?.avatarBorderColor || 'primary';
  const shadow = style?.avatarShadow || 'sm';
  const primaryColor = style?.primaryColor || defaultPrimaryColor;

  // 1. Shape / Border Radius
  const borderRadiusClass =
    shape === 'square'
      ? 'rounded-none'
      : shape === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-full';

  // 2. Size Class (or Custom Pixels)
  const defaultSizePx = size === 'sm' ? 64 : size === 'lg' ? 112 : size === 'xl' ? 144 : 88;
  const effectiveSizePx = customPx || defaultSizePx;

  // 3. Border Width
  const borderWidthPx =
    borderWidth === 'none' ? 0 : borderWidth === 'thin' ? 2 : borderWidth === 'thick' ? 4 : 3;

  // 4. Border Color
  let effectiveBorderColor = 'transparent';
  if (borderWidthPx > 0) {
    if (borderColorChoice === 'primary') {
      effectiveBorderColor = primaryColor;
    } else if (borderColorChoice === 'white') {
      effectiveBorderColor = '#ffffff';
    } else if (borderColorChoice === 'slate') {
      effectiveBorderColor = '#94a3b8';
    }
  }

  // 5. CSS Filter
  let filterCss: string | undefined = undefined;
  switch (filter) {
    case 'grayscale':
      filterCss = 'grayscale(100%)';
      break;
    case 'warm':
      filterCss = 'sepia(25%) saturate(120%) brightness(102%)';
      break;
    case 'cool':
      filterCss = 'hue-rotate(185deg) saturate(90%) brightness(105%)';
      break;
    case 'contrast':
      filterCss = 'contrast(125%) brightness(102%)';
      break;
    case 'sepia':
      filterCss = 'sepia(70%) contrast(105%) brightness(95%)';
      break;
    case 'vintage':
      filterCss = 'sepia(35%) contrast(110%) brightness(95%) saturate(115%)';
      break;
    case 'dramatic':
      filterCss = 'contrast(140%) brightness(95%) saturate(110%)';
      break;
    case 'noir':
      filterCss = 'grayscale(100%) contrast(150%) brightness(90%)';
      break;
    case 'vivid':
      filterCss = 'saturate(150%) contrast(110%) brightness(103%)';
      break;
    case 'none':
    default:
      filterCss = undefined;
      break;
  }

  // 6. Shadow
  const shadowClass =
    shadow === 'none'
      ? 'shadow-none'
      : shadow === 'md'
      ? 'shadow-md'
      : shadow === 'lg'
      ? 'shadow-xl'
      : 'shadow-xs';

  const inlineStyle: React.CSSProperties = {
    width: `${effectiveSizePx}px`,
    height: `${effectiveSizePx}px`,
    borderWidth: `${borderWidthPx}px`,
    borderColor: effectiveBorderColor,
    borderStyle: borderWidthPx > 0 ? 'solid' : 'none',
    ...(filterCss ? { filter: filterCss } : {}),
  };

  const className = `object-cover shrink-0 ${borderRadiusClass} ${shadowClass}`;

  return {
    className,
    inlineStyle,
    effectiveSizePx,
    borderRadiusClass,
    shadowClass,
  };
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

  const bodyFontCss = style?.fontFamily ? getFontFamilyCss(style.fontFamily) : 'var(--font-family-body, inherit)';
  const headingFontCss = style?.headingFontFamily
    ? getFontFamilyCss(style.headingFontFamily)
    : style?.fontFamily
    ? getFontFamilyCss(style.fontFamily)
    : 'var(--heading-font-family, inherit)';

  const baseInlineStyle: React.CSSProperties = {
    fontFamily: bodyFontCss,
    ...(customFontSizePx ? { fontSize: `${customFontSizePx}px` } : {}),
    lineHeight: calculatedLineHeight,
    ...(calculatedLetterSpacing ? { letterSpacing: calculatedLetterSpacing } : {}),
  };

  const headingInlineStyle: React.CSSProperties = {
    fontFamily: headingFontCss,
    ...(customHeadingSizePx ? { fontSize: `${customHeadingSizePx}px` } : {}),
    lineHeight: 1.25,
    ...(calculatedLetterSpacing ? { letterSpacing: calculatedLetterSpacing } : {}),
  };

  const nameInlineStyle: React.CSSProperties = {
    fontFamily: headingFontCss,
    ...(style?.customNameSizePx ? { fontSize: `${style.customNameSizePx}px` } : {}),
    ...(style?.nameTransform && style.nameTransform !== 'none' ? { textTransform: style.nameTransform } : {}),
  };

  return {
    baseTextSize,
    headingTextSize,
    baseInlineStyle,
    headingInlineStyle,
    nameInlineStyle,
    calculatedLineHeight,
    calculatedLetterSpacing,
    headingFontCss,
    bodyFontCss,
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
  const borderStyle = style?.headerBorderStyle || 'solid';
  const thickness = style?.headerLineThickness || 'medium';
  const alignClass = getSectionTitleAlignment(style?.sectionTitleAlign);
  const isDark = isDarkPaper(style);

  const borderThicknessClass =
    thickness === 'thin' ? 'border-b' : thickness === 'thick' ? 'border-b-4' : 'border-b-2';

  const accentThicknessClass =
    thickness === 'thin' ? 'border-s-2' : thickness === 'thick' ? 'border-s-4' : 'border-s-[3px]';

  const borderStyleClass =
    borderStyle === 'dashed'
      ? 'border-dashed'
      : borderStyle === 'dotted'
      ? 'border-dotted'
      : borderStyle === 'double'
      ? 'border-double'
      : borderStyle === 'none'
      ? 'border-none'
      : 'border-solid';

  // Ensure high contrast for header title
  const effectiveColor = getContrastSafeColor(primaryColor, isDark);
  const isLightAccent = getLuminance(effectiveColor) > 0.65;

  if (borderStyle === 'gradient') {
    return {
      className: `w-full pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass} relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gradient-to-r after:from-current after:via-current/40 after:to-transparent`,
      inlineStyle: { color: effectiveColor },
    };
  }

  if (borderStyle === 'none') {
    return {
      className: `w-full pb-1 mb-2.5 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
      inlineStyle: { color: effectiveColor },
    };
  }

  switch (headerStyle) {
    case 'double-underline':
      return {
        className: `w-full border-b-4 border-double pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
        inlineStyle: { color: effectiveColor, borderColor: effectiveColor },
      };
    case 'left-accent':
      return {
        className: `w-full ${accentThicknessClass} ${borderStyleClass} ps-2.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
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
        className: `w-full ${borderThicknessClass} ${borderStyleClass} pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider ${alignClass}`,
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
  paperTone = 'white',
  cardRadius?: string
) {
  if (cardStyle === 'none') {
    return 'bg-transparent border-0 shadow-none p-0';
  }

  const normalizedCardStyle =
    cardStyle === 'flat-minimal' ? 'flat' : cardStyle === 'tinted' ? 'filled' : cardStyle;

  const radiusClass =
    cardRadius === 'none'
      ? 'rounded-none'
      : cardRadius === 'sm'
      ? 'rounded-md'
      : cardRadius === 'lg'
      ? 'rounded-2xl'
      : 'rounded-xl';

  if (isDark) {
    switch (normalizedCardStyle) {
      case 'flat':
        return 'pb-3.5 border-b border-white/10 last:border-0';
      case 'filled':
        return `p-3.5 ${radiusClass} bg-white/[0.05] border border-white/10 text-slate-100`;
      case 'elevated':
        return `p-4 ${radiusClass} bg-slate-900 shadow-md border border-white/15 text-slate-100`;
      case 'bordered':
      default:
        return `p-3.5 ${radiusClass} border border-white/10 bg-white/[0.02] text-slate-100`;
    }
  }

  const isOffWhite = paperTone !== 'white';

  switch (normalizedCardStyle) {
    case 'flat':
      return isOffWhite
        ? 'pb-3.5 border-b border-black/[0.08] last:border-0'
        : 'pb-3.5 border-b border-slate-200/90 last:border-0';
    case 'filled':
      return isOffWhite
        ? `p-3.5 ${radiusClass} bg-black/[0.035] border border-black/[0.06] text-slate-900`
        : `p-3.5 ${radiusClass} bg-slate-100/70 border border-slate-200/60 text-slate-900`;
    case 'elevated':
      return isOffWhite
        ? `p-4 ${radiusClass} bg-black/[0.02] shadow-xs border border-black/[0.08] text-slate-900`
        : `p-4 ${radiusClass} bg-white shadow-xs border border-slate-200/80 text-slate-900`;
    case 'bordered':
    default:
      if (customDefaultClass) {
        let res = customDefaultClass;
        if (cardRadius) {
          res = res.replace(/rounded-[a-z0-9]+/g, radiusClass);
        }
        if (isOffWhite) {
          return res
            .replace(/bg-white\/?\d*/g, 'bg-black/[0.015]')
            .replace(/bg-slate-[0-9]+\/?\d*/g, 'bg-black/[0.015]')
            .replace(/bg-\[[^\]]+\]/g, 'bg-black/[0.015]')
            .replace(/border-slate-[0-9]+/g, 'border-black/[0.08]');
        }
        return res;
      }
      return isOffWhite
        ? `p-3.5 ${radiusClass} border border-black/[0.08] bg-black/[0.015] shadow-2xs`
        : `p-3.5 ${radiusClass} border border-slate-200/90 bg-white/70 shadow-2xs`;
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

  const normalizedDisplay =
    skillDisplay === 'minimal-dots'
      ? 'dots'
      : skillDisplay === 'inline-comma'
      ? 'inline'
      : skillDisplay;

  if (normalizedDisplay === 'bars') {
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

  if (normalizedDisplay === 'dots') {
    return (
      <div className={`resume-card resume-break-avoid flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-semibold leading-relaxed ${effectiveMuted} break-words`}>
        {skills.map((skill, index) => (
          <span key={skill.id} className="inline-flex items-center gap-2.5">
            <span className={isDark ? 'text-slate-100' : 'text-slate-900'}>{skill.name}</span>
            {index < skills.length - 1 && (
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: safePrimary }}
              />
            )}
          </span>
        ))}
      </div>
    );
  }

  if (normalizedDisplay === 'inline') {
    return (
      <div className={`resume-card resume-break-avoid text-xs font-medium leading-relaxed ${effectiveMuted} break-words`}>
        {skills.map((skill, index) => (
          <span key={skill.id}>
            <span className={`font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>{skill.name}</span>
            {index < skills.length - 1 ? (
              <span className="text-slate-400 dark:text-slate-500 font-normal">, </span>
            ) : (
              <span className="text-slate-400 dark:text-slate-500 font-normal">.</span>
            )}
          </span>
        ))}
      </div>
    );
  }

  if (normalizedDisplay === 'tags') {
    return (
      <div className="flex flex-wrap gap-1.5 min-w-0 break-words">
        {skills.map((skill) => (
          <span
            key={skill.id}
            data-break-id={`skill-${skill.id}`}
            className={`resume-card resume-break-avoid inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium border ${
              isDark
                ? 'bg-white/[0.04] text-slate-200 border-white/10'
                : 'bg-black/[0.025] text-slate-800 border-black/10'
            }`}
          >
            <span className="font-bold me-1 text-[11px]" style={{ color: safePrimary }}>#</span>
            <span>{skill.name}</span>
          </span>
        ))}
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
          className={`resume-card resume-break-avoid inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-bold shadow-2xs break-words max-w-full ${
            isDark ? 'bg-slate-800/80 text-slate-100' : 'bg-slate-50 text-slate-850'
          }`}
          style={{
            borderColor: `${safePrimary}45`,
          }}
        >
          {skill.name}
        </span>
      ))}
    </div>
  );
}
