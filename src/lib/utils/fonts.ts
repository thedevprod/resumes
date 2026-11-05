import { FontFamily, ResumeLanguage } from '../types/resume';

export function getFontFamilyClass(font: FontFamily): string {
  switch (font) {
    case 'cairo':
      return 'font-cairo';
    case 'tajawal':
      return 'font-tajawal';
    case 'inter':
      return 'font-inter';
    case 'roboto':
      return 'font-roboto';
    case 'merriweather':
      return 'font-merriweather';
    case 'amiri':
      return 'font-amiri';
    default:
      return 'font-inter';
  }
}

export function getDefaultFontForLanguage(lang: ResumeLanguage): FontFamily {
  switch (lang) {
    case 'ar':
      return 'cairo';
    case 'en':
    case 'fr':
    default:
      return 'inter';
  }
}

export function isRTL(lang: ResumeLanguage | 'ar' | 'en' | 'fr'): boolean {
  return lang === 'ar';
}

export function getDir(lang: ResumeLanguage | 'ar' | 'en' | 'fr'): 'rtl' | 'ltr' {
  return isRTL(lang) ? 'rtl' : 'ltr';
}

