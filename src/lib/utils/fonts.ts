import { FontFamily, ResumeLanguage } from '../types/resume';

export function getFontFamilyCss(font: FontFamily): string {
  switch (font) {
    case 'cairo':
      return "'Cairo', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'tajawal':
      return "'Tajawal', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'amiri':
      return "'Amiri', Georgia, 'Times New Roman', serif";
    case 'almarai':
      return "'Almarai', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'changa':
      return "'Changa', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'roboto':
      return "'Roboto', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'merriweather':
      return "'Merriweather', Georgia, 'Times New Roman', serif";
    case 'playfair':
      return "'Playfair Display', Georgia, 'Times New Roman', serif";
    case 'outfit':
      return "'Outfit', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'lora':
      return "'Lora', Georgia, 'Times New Roman', serif";
    case 'jetbrains':
      return "'JetBrains Mono', 'Courier New', monospace";
    case 'inter':
    default:
      return "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  }
}

export function getFontFamilyClass(font: FontFamily): string {
  switch (font) {
    case 'cairo':
      return 'font-cairo';
    case 'tajawal':
      return 'font-tajawal';
    case 'amiri':
      return 'font-amiri';
    case 'almarai':
      return 'font-almarai';
    case 'changa':
      return 'font-changa';
    case 'roboto':
      return 'font-roboto';
    case 'merriweather':
      return 'font-merriweather';
    case 'playfair':
      return 'font-playfair';
    case 'outfit':
      return 'font-outfit';
    case 'lora':
      return 'font-lora';
    case 'jetbrains':
      return 'font-jetbrains';
    case 'inter':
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
