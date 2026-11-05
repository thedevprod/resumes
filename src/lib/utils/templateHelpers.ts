import { ResumeLanguage, ResumeStyle, Density, FontSize } from '../types/resume';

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
  fontSize?: FontSize,
  headingSize?: 'sm' | 'base' | 'lg' | 'xl',
  customFontSizePx?: number,
  customHeadingSizePx?: number
) {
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

  const baseInlineStyle = customFontSizePx ? { fontSize: `${customFontSizePx}px` } : undefined;
  const headingInlineStyle = customHeadingSizePx ? { fontSize: `${customHeadingSizePx}px` } : undefined;

  return { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle };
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

export function getHeaderStyles(style?: ResumeStyle, primaryColor = '#1e40af') {
  const headerStyle = style?.headerStyle || 'underlined';
  const thickness = style?.headerLineThickness || 'medium';

  const borderThicknessClass =
    thickness === 'thin' ? 'border-b' : thickness === 'thick' ? 'border-b-4' : 'border-b-2';

  const accentThicknessClass =
    thickness === 'thin' ? 'border-s-2' : thickness === 'thick' ? 'border-s-4' : 'border-s-[3px]';

  switch (headerStyle) {
    case 'double-underline':
      return {
        className: 'border-b-4 border-double pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider',
        inlineStyle: { color: primaryColor, borderColor: primaryColor },
      };
    case 'left-accent':
      return {
        className: `${accentThicknessClass} ps-2.5 mb-3 flex items-center gap-2 uppercase tracking-wider`,
        inlineStyle: { color: primaryColor, borderColor: primaryColor },
      };
    case 'filled':
      return {
        className: 'px-3 py-1 rounded-md text-white mb-3 flex items-center gap-2 uppercase tracking-wider',
        inlineStyle: { backgroundColor: primaryColor, color: '#ffffff' },
      };
    case 'badge':
      return {
        className: 'px-2.5 py-0.5 rounded-full border mb-3 inline-flex items-center gap-1.5 uppercase tracking-wider font-bold',
        inlineStyle: {
          color: primaryColor,
          borderColor: `${primaryColor}40`,
          backgroundColor: `${primaryColor}10`,
        },
      };
    case 'minimal':
      return {
        className: 'mb-2.5 flex items-center gap-2 uppercase tracking-wider',
        inlineStyle: { color: primaryColor },
      };
    case 'underlined':
    default:
      return {
        className: `${borderThicknessClass} pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider`,
        inlineStyle: { color: primaryColor, borderColor: `${primaryColor}40` },
      };
  }
}
