import { FontFamily, ResumeLanguage } from '../types/resume';

export function getFontFamilyCss(font: FontFamily): string {
  switch (font) {
    // Arabic Modern & Geometric Sans
    case 'cairo':
      return "'Cairo', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'tajawal':
      return "'Tajawal', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'almarai':
      return "'Almarai', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'alexandria':
      return "'Alexandria', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'readex':
      return "'Readex Pro', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'ibm-arabic':
      return "'IBM Plex Sans Arabic', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'noto-arabic':
      return "'Noto Sans Arabic', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'rubik':
      return "'Rubik', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'mada':
      return "'Mada', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";

    // Arabic Headline & Kufi
    case 'changa':
      return "'Changa', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'noto-kufi':
      return "'Noto Kufi Arabic', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'reem-kufi':
      return "'Reem Kufi', 'Noto Kufi Arabic', system-ui, sans-serif";
    case 'aref-ruqaa':
      return "'Aref Ruqaa', 'Amiri', Georgia, serif";

    // Arabic Classical & Naskh
    case 'amiri':
      return "'Amiri', Georgia, 'Times New Roman', serif";
    case 'el-messiri':
      return "'El Messiri', 'Amiri', Georgia, serif";
    case 'scheherazade':
      return "'Scheherazade New', 'Amiri', Georgia, serif";
    case 'marhey':
      return "'Marhey', 'Cairo', system-ui, sans-serif";

    // Latin Sans-Serif
    case 'inter':
      return "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'roboto':
      return "'Roboto', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'outfit':
      return "'Outfit', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'jakarta':
      return "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'poppins':
      return "'Poppins', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'montserrat':
      return "'Montserrat', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'dm-sans':
      return "'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'open-sans':
      return "'Open Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'lato':
      return "'Lato', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'raleway':
      return "'Raleway', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'space-grotesk':
      return "'Space Grotesk', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'work-sans':
      return "'Work Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'manrope':
      return "'Manrope', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'nunito':
      return "'Nunito', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'cabin':
      return "'Cabin', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
    case 'archivo':
      return "'Archivo', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";

    // Latin Serif
    case 'merriweather':
      return "'Merriweather', Georgia, 'Times New Roman', serif";
    case 'playfair':
      return "'Playfair Display', Georgia, 'Times New Roman', serif";
    case 'lora':
      return "'Lora', Georgia, 'Times New Roman', serif";
    case 'cormorant':
      return "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
    case 'eb-garamond':
      return "'EB Garamond', Georgia, 'Times New Roman', serif";
    case 'cinzel':
      return "'Cinzel', Georgia, 'Times New Roman', serif";
    case 'libre-baskerville':
      return "'Libre Baskerville', Georgia, 'Times New Roman', serif";
    case 'bodoni':
      return "'Bodoni Moda', Georgia, 'Times New Roman', serif";
    case 'prata':
      return "'Prata', Georgia, 'Times New Roman', serif";

    // Latin Monospace
    case 'jetbrains':
      return "'JetBrains Mono', 'Courier New', monospace";
    case 'fira-code':
      return "'Fira Code', 'Courier New', monospace";
    case 'space-mono':
      return "'Space Mono', 'Courier New', monospace";
    case 'source-code':
      return "'Source Code Pro', 'Courier New', monospace";

    default:
      return "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  }
}

export function getFontFamilyClass(font: FontFamily): string {
  return `font-${font}`;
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
