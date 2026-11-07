import React from 'react';
import { PageBackgroundType, PageFrameStyle } from '@/lib/types/resume';

export interface PageBackgroundPreset {
  id: string;
  name: string;
  nameAr: string;
  category: PageBackgroundType;
  description: string;
  /** Full background CSS rule applied to the outer paper sheet */
  cssBackground: string;
  /** Preview swatch CSS for the studio picker */
  previewSwatch: string;
  /** Recommended frame color accent */
  suggestedFrameColor?: string;
}

export const PAGE_BACKGROUND_CATEGORIES: {
  id: PageBackgroundType;
  label: string;
  labelAr: string;
}[] = [
  { id: 'none', label: 'Clean Paper (None)', labelAr: 'ورق نقي (بدون خلفية)' },
  { id: 'abstract', label: 'Abstract & Modern', labelAr: 'تجريدي وعصري' },
  { id: 'nature', label: 'Nature & Organic', labelAr: 'طبيعي ونباتي' },
  { id: 'ocean', label: 'Ocean & Fluid', labelAr: 'محيطي وأمواج' },
  { id: 'solid', label: 'Solid Color Border', labelAr: 'إطار لوني مصمت' },
  { id: 'gradient', label: 'Modern Gradients', labelAr: 'تدرجات لونية حديثة' },
];

export const PAGE_BACKGROUND_PRESETS: PageBackgroundPreset[] = [
  // ==========================================
  // ABSTRACT CATEGORY
  // ==========================================
  {
    id: 'abstract_fluid_waves',
    name: 'Fluid Waves',
    nameAr: 'أمواج تجريدية انسيابية',
    category: 'abstract',
    description: 'Dynamic flowing topographic curves across outer margins with slate-indigo tone.',
    cssBackground: `linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cpath d='M0 20 Q 25 5, 50 20 T 100 20 M0 50 Q 25 35, 50 50 T 100 50 M0 80 Q 25 65, 50 80 T 100 80' fill='none' stroke='%233b82f6' stroke-width='1.2' stroke-opacity='0.45'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(135deg, #c7d2fe, #93c5fd)',
    suggestedFrameColor: '#2563eb',
  },
  {
    id: 'abstract_geometric_mesh',
    name: 'Isometric Lattice',
    nameAr: 'شبيكة هندسية ثلاثية الأبعاد',
    category: 'abstract',
    description: 'Technical isometric grid with soft subtle architectural lines.',
    cssBackground: `linear-gradient(120deg, #e2e8f0 0%, #cbd5e1 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M20 0 L40 10 L40 30 L20 40 L0 30 L0 10 Z' fill='none' stroke='%23334155' stroke-width='0.9' stroke-opacity='0.35'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(120deg, #cbd5e1, #94a3b8)',
    suggestedFrameColor: '#334155',
  },
  {
    id: 'abstract_circuit_matrix',
    name: 'Cyber Matrix',
    nameAr: 'مصفوفة إلكترونية',
    category: 'abstract',
    description: 'Engineering circuit conduits in technical cyan-slate framing.',
    cssBackground: `linear-gradient(145deg, #0f172a 0%, #1e293b 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cpath d='M10 0 v20 h20 v20 h20 M0 40 h15 v15' fill='none' stroke='%2306b6d4' stroke-width='0.8' stroke-opacity='0.35'/%3E%3Ccircle cx='30' cy='20' r='2' fill='%2306b6d4' fill-opacity='0.4'/%3E%3Ccircle cx='50' cy='40' r='2' fill='%2338bdf8' fill-opacity='0.4'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(145deg, #0f172a, #0284c7)',
    suggestedFrameColor: '#06b6d4',
  },
  {
    id: 'abstract_architectural_blueprint',
    name: 'Architectural Blueprint',
    nameAr: 'مخطط معماري',
    category: 'abstract',
    description: 'Crisp precision millimeter grid in deep cobalt blueprint styling.',
    cssBackground: `linear-gradient(to right, #1e3a8a, #1e40af), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M 24 0 L 0 0 0 24' fill='none' stroke='%2393c5fd' stroke-width='0.6' stroke-opacity='0.25'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(to right, #1e3a8a, #3b82f6)',
    suggestedFrameColor: '#93c5fd',
  },

  // ==========================================
  // NATURE CATEGORY
  // ==========================================
  {
    id: 'nature_botanical_leaves',
    name: 'Botanical Flora',
    nameAr: 'أوراق نباتية طبيعية',
    category: 'nature',
    description: 'Subtle sage eucalyptus leaf silhouettes in organic framing.',
    cssBackground: `linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M20 40 C 20 20, 40 20, 40 40 C 40 60, 20 60, 20 40 Z M60 20 C 60 5, 75 10, 70 25 C 65 35, 55 30, 60 20 Z' fill='%2315803d' fill-opacity='0.28'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(135deg, #bbf7d0, #86efac)',
    suggestedFrameColor: '#15803d',
  },
  {
    id: 'nature_forest_canopy',
    name: 'Forest Canopy',
    nameAr: 'ظلال الغابة الخضراء',
    category: 'nature',
    description: 'Deep evergreen pine foliage frame with serene natural luxury.',
    cssBackground: `linear-gradient(160deg, #064e3b 0%, #022c22 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Cpath d='M35 5 L50 35 L40 35 L55 60 L15 60 L30 35 L20 35 Z' fill='%2334d399' fill-opacity='0.16'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(160deg, #064e3b, #047857)',
    suggestedFrameColor: '#34d399',
  },
  {
    id: 'nature_carrara_marble',
    name: 'Carrara Marble',
    nameAr: 'رخام كرارا الإيطالي',
    category: 'nature',
    description: 'Classic luxury Italian Carrara stone veining with golden veins.',
    cssBackground: `linear-gradient(135deg, #f5f5f4 0%, #e7e5e4 50%, #d6d3d1 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cpath d='M0 30 Q 50 80, 110 50 T 160 120 M20 160 Q 90 110, 130 160' fill='none' stroke='%23d97706' stroke-width='1.2' stroke-opacity='0.35'/%3E%3Cpath d='M10 0 Q 80 40, 140 10' fill='none' stroke='%2378716c' stroke-width='0.9' stroke-opacity='0.4'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(135deg, #e7e5e4, #d6d3d1)',
    suggestedFrameColor: '#b45309',
  },
  {
    id: 'nature_terracotta_flora',
    name: 'Terracotta Earth',
    nameAr: 'تراب تيراكوتا الدافئ',
    category: 'nature',
    description: 'Mediterranean warm clay tone with subtle terracotta floral branches.',
    cssBackground: `linear-gradient(140deg, #ffedd5 0%, #fed7aa 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90' viewBox='0 0 90 90'%3E%3Cpath d='M10 80 Q 40 40, 80 20 M40 50 C 45 40, 55 45, 50 55 C 45 60, 35 55, 40 50 Z' fill='none' stroke='%23ea580c' stroke-width='1.2' stroke-opacity='0.35'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(140deg, #fed7aa, #fdba74)',
    suggestedFrameColor: '#c2410c',
  },

  // ==========================================
  // OCEAN CATEGORY
  // ==========================================
  {
    id: 'ocean_deep_waves',
    name: 'Deep Pacific Waves',
    nameAr: 'أمواج المحيط الهادئ العميقة',
    category: 'ocean',
    description: 'Layered marine oceanic waves in deep sapphire and turquoise.',
    cssBackground: `linear-gradient(160deg, #0c4a6e 0%, #082f49 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60' viewBox='0 0 120 60'%3E%3Cpath d='M0 30 C 30 15, 60 45, 90 30 C 105 22, 115 25, 120 30 L 120 60 L 0 60 Z' fill='%2338bdf8' fill-opacity='0.16'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(160deg, #0284c7, #075985)',
    suggestedFrameColor: '#38bdf8',
  },
  {
    id: 'ocean_coastal_azure',
    name: 'Coastal Azure',
    nameAr: 'أزرق ساحلي منعش',
    category: 'ocean',
    description: 'Fresh breezy Mediterranean coastal sea mist with soft cyan undertones.',
    cssBackground: `linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #7dd3fc 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Ccircle cx='30' cy='30' r='20' fill='none' stroke='%230284c7' stroke-width='0.9' stroke-opacity='0.32'/%3E%3Ccircle cx='30' cy='30' r='10' fill='none' stroke='%230284c7' stroke-width='0.8' stroke-opacity='0.25'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(135deg, #bae6fd, #7dd3fc)',
    suggestedFrameColor: '#0284c7',
  },
  {
    id: 'ocean_abyss_dark',
    name: 'Abyssal Midnight',
    nameAr: 'أعماق الليل البحرية',
    category: 'ocean',
    description: 'Submersible deep midnight ocean with glowing bioluminescent hints.',
    cssBackground: `linear-gradient(175deg, #030712 0%, #0a192f 60%, #0f2c4a 100%)`,
    previewSwatch: 'linear-gradient(175deg, #030712, #0a192f)',
    suggestedFrameColor: '#38bdf8',
  },
  {
    id: 'ocean_water_ripples',
    name: 'Sunlit Ripples',
    nameAr: 'تموجات المياه المشمسة',
    category: 'ocean',
    description: 'Gentle pool caustic light reflections in crystalline aqua blue.',
    cssBackground: `linear-gradient(125deg, #cffafe 0%, #a5f3fc 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M0 40 Q 20 20, 40 40 T 80 40 Q 60 60, 40 40 T 0 40' fill='none' stroke='%230891b2' stroke-width='1.1' stroke-opacity='0.35'/%3E%3C/svg%3E")`,
    previewSwatch: 'linear-gradient(125deg, #a5f3fc, #67e8f9)',
    suggestedFrameColor: '#0891b2',
  },

  // ==========================================
  // SOLID COLOR CATEGORY
  // ==========================================
  {
    id: 'solid_midnight_navy',
    name: 'Executive Midnight Navy',
    nameAr: 'كحلي تنفيذي فاخر',
    category: 'solid',
    description: 'Prestige corporate deep navy blue outer frame with immaculate authority.',
    cssBackground: '#0f172a',
    previewSwatch: '#0f172a',
    suggestedFrameColor: '#38bdf8',
  },
  {
    id: 'solid_regal_emerald',
    name: 'Regal Emerald',
    nameAr: 'زمردي ملكي',
    category: 'solid',
    description: 'Rich dark imperial emerald green frame expressing prestige and stability.',
    cssBackground: '#064e3b',
    previewSwatch: '#064e3b',
    suggestedFrameColor: '#34d399',
  },
  {
    id: 'solid_warm_terracotta',
    name: 'Warm Terracotta',
    nameAr: 'تيراكوتا دافئ',
    category: 'solid',
    description: 'Artisanal rich earthenware clay color for creative and human-centric roles.',
    cssBackground: '#7c2d12',
    previewSwatch: '#7c2d12',
    suggestedFrameColor: '#fb923c',
  },
  {
    id: 'solid_imperial_burgundy',
    name: 'Imperial Burgundy',
    nameAr: 'خمري إمبراطوري',
    category: 'solid',
    description: 'Prestigious deep wine red suitable for legal, academic, and executive profiles.',
    cssBackground: '#4c0519',
    previewSwatch: '#4c0519',
    suggestedFrameColor: '#f43f5e',
  },
  {
    id: 'solid_slate_charcoal',
    name: 'Architect Slate Charcoal',
    nameAr: 'رمادي حجري معاصر',
    category: 'solid',
    description: 'Minimalist high-contrast dark graphite charcoal for engineering and tech.',
    cssBackground: '#1e293b',
    previewSwatch: '#1e293b',
    suggestedFrameColor: '#94a3b8',
  },

  // ==========================================
  // GRADIENT CATEGORY
  // ==========================================
  {
    id: 'gradient_aurora_borealis',
    name: 'Aurora Borealis',
    nameAr: 'الشفق القطبي الأورورا',
    category: 'gradient',
    description: 'Luminous emerald-to-violet northern lights spectrum encircling the margin.',
    cssBackground: 'linear-gradient(135deg, #064e3b 0%, #0e7490 50%, #4c1d95 100%)',
    previewSwatch: 'linear-gradient(135deg, #10b981, #06b6d4, #8b5cf6)',
    suggestedFrameColor: '#34d399',
  },
  {
    id: 'gradient_sunset_glow',
    name: 'Californian Sunset',
    nameAr: 'غروب كاليفورنيا الدافئ',
    category: 'gradient',
    description: 'Inspiring warm amber, magenta, and coral gradient framing the document.',
    cssBackground: 'linear-gradient(135deg, #831843 0%, #b91c1c 50%, #c2410c 100%)',
    previewSwatch: 'linear-gradient(135deg, #ec4899, #f43f5e, #fb923c)',
    suggestedFrameColor: '#f43f5e',
  },
  {
    id: 'gradient_cyber_blue',
    name: 'Cyberpunk Neon Blue',
    nameAr: 'أزرق سايبر نيون',
    category: 'gradient',
    description: 'High-tech electric cyan transitioning into ultra-violet and dark cobalt.',
    cssBackground: 'linear-gradient(135deg, #0284c7 0%, #2563eb 50%, #4f46e5 100%)',
    previewSwatch: 'linear-gradient(135deg, #38bdf8, #3b82f6, #6366f1)',
    suggestedFrameColor: '#38bdf8',
  },
  {
    id: 'gradient_holographic_prism',
    name: 'Holographic Silver',
    nameAr: 'فضي موشوري هولوغرافي',
    category: 'gradient',
    description: 'Soft metallic iridescent pastel highlights running through paper margins.',
    cssBackground: 'linear-gradient(135deg, #e0e7ff 0%, #fae8ff 35%, #e0f2fe 70%, #dbeafe 100%)',
    previewSwatch: 'linear-gradient(135deg, #c7d2fe, #f5d0fe, #bae6fd)',
    suggestedFrameColor: '#6366f1',
  },
  {
    id: 'gradient_midnight_executive',
    name: 'Midnight Gold Shimmer',
    nameAr: 'الليل التنفيذي مع بريق ذهبي',
    category: 'gradient',
    description: 'Dark obsidian background with subtle warm champagne gold edge reflections.',
    cssBackground: 'linear-gradient(145deg, #0f172a 0%, #1e1b4b 60%, #451a03 100%)',
    previewSwatch: 'linear-gradient(145deg, #0f172a, #1e1b4b, #78350f)',
    suggestedFrameColor: '#f59e0b',
  },
];

export function getPageBackgroundPreset(id?: string): PageBackgroundPreset | undefined {
  if (!id) return undefined;
  return PAGE_BACKGROUND_PRESETS.find((p) => p.id === id);
}

export function getFrameStrokeWidthPx(width?: 'thin' | 'medium' | 'thick'): number {
  switch (width) {
    case 'thin':
      return 1;
    case 'thick':
      return 2.5;
    case 'medium':
    default:
      return 1.5;
  }
}

export interface PageFrameSvgProps {
  frameStyle?: PageFrameStyle;
  frameColor?: string;
  width: number;
  height: number;
  marginSide: number;
  marginTopBottom: number;
  frameWidth?: 'thin' | 'medium' | 'thick';
}

export const PageFrameSvg: React.FC<PageFrameSvgProps> = ({
  frameStyle = 'none',
  frameColor = '#3b82f6',
  width,
  height,
  marginSide,
  marginTopBottom,
  frameWidth = 'medium',
}) => {
  if (!frameStyle || frameStyle === 'none') {
    return null;
  }

  const sw = getFrameStrokeWidthPx(frameWidth);

  // Position frame midway within the margin whitespace so it elegantly frames without touching content
  const insetX = Math.max(10, Math.round(marginSide * 0.42));
  const insetY = Math.max(10, Math.round(marginTopBottom * 0.42));
  const rectX = insetX;
  const rectY = insetY;
  const rectW = Math.max(20, width - 2 * insetX);
  const rectH = Math.max(20, height - 2 * insetY);

  if (frameStyle === 'full-border') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 z-20"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 20 }}
      >
        <rect
          x={rectX}
          y={rectY}
          width={rectW}
          height={rectH}
          fill="none"
          stroke={frameColor}
          strokeWidth={sw}
        />
      </svg>
    );
  }

  if (frameStyle === 'double-frame') {
    const gap = Math.max(3, Math.round(sw * 2.5));
    return (
      <svg
        className="pointer-events-none absolute inset-0 z-20"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 20 }}
      >
        {/* Outer Frame */}
        <rect
          x={rectX}
          y={rectY}
          width={rectW}
          height={rectH}
          fill="none"
          stroke={frameColor}
          strokeWidth={sw * 1.3}
        />
        {/* Inner Frame */}
        <rect
          x={rectX + gap}
          y={rectY + gap}
          width={Math.max(10, rectW - 2 * gap)}
          height={Math.max(10, rectH - 2 * gap)}
          fill="none"
          stroke={frameColor}
          strokeWidth={Math.max(0.75, sw * 0.65)}
        />
      </svg>
    );
  }

  if (frameStyle === 'corner-accents') {
    const arm = Math.min(32, Math.max(16, Math.round(marginSide * 0.55)));
    return (
      <svg
        className="pointer-events-none absolute inset-0 z-20"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 20 }}
      >
        {/* Top-Left */}
        <path
          d={`M ${rectX} ${rectY + arm} L ${rectX} ${rectY} L ${rectX + arm} ${rectY}`}
          fill="none"
          stroke={frameColor}
          strokeWidth={sw * 1.4}
          strokeLinecap="square"
        />
        <circle cx={rectX + 4} cy={rectY + 4} r={sw * 0.9} fill={frameColor} />

        {/* Top-Right */}
        <path
          d={`M ${rectX + rectW - arm} ${rectY} L ${rectX + rectW} ${rectY} L ${rectX + rectW} ${rectY + arm}`}
          fill="none"
          stroke={frameColor}
          strokeWidth={sw * 1.4}
          strokeLinecap="square"
        />
        <circle cx={rectX + rectW - 4} cy={rectY + 4} r={sw * 0.9} fill={frameColor} />

        {/* Bottom-Left */}
        <path
          d={`M ${rectX} ${rectY + rectH - arm} L ${rectX} ${rectY + rectH} L ${rectX + arm} ${rectY + rectH}`}
          fill="none"
          stroke={frameColor}
          strokeWidth={sw * 1.4}
          strokeLinecap="square"
        />
        <circle cx={rectX + 4} cy={rectY + rectH - 4} r={sw * 0.9} fill={frameColor} />

        {/* Bottom-Right */}
        <path
          d={`M ${rectX + rectW - arm} ${rectY + rectH} L ${rectX + rectW} ${rectY + rectH} L ${rectX + rectW} ${rectY + rectH - arm}`}
          fill="none"
          stroke={frameColor}
          strokeWidth={sw * 1.4}
          strokeLinecap="square"
        />
        <circle cx={rectX + rectW - 4} cy={rectY + rectH - 4} r={sw * 0.9} fill={frameColor} />
      </svg>
    );
  }

  if (frameStyle === 'diploma') {
    const gap = Math.max(3, Math.round(sw * 2.2));
    const diamond = Math.max(4, Math.round(sw * 2.5));
    return (
      <svg
        className="pointer-events-none absolute inset-0 z-20"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 20 }}
      >
        <rect
          x={rectX}
          y={rectY}
          width={rectW}
          height={rectH}
          fill="none"
          stroke={frameColor}
          strokeWidth={sw * 1.25}
        />
        <rect
          x={rectX + gap}
          y={rectY + gap}
          width={Math.max(10, rectW - 2 * gap)}
          height={Math.max(10, rectH - 2 * gap)}
          fill="none"
          stroke={frameColor}
          strokeWidth={Math.max(0.75, sw * 0.6)}
        />
        {/* 4 Corner Diamonds */}
        <polygon
          points={`${rectX},${rectY - diamond} ${rectX + diamond},${rectY} ${rectX},${rectY + diamond} ${rectX - diamond},${rectY}`}
          fill={frameColor}
        />
        <polygon
          points={`${rectX + rectW},${rectY - diamond} ${rectX + rectW + diamond},${rectY} ${rectX + rectW},${rectY + diamond} ${rectX + rectW - diamond},${rectY}`}
          fill={frameColor}
        />
        <polygon
          points={`${rectX},${rectY + rectH - diamond} ${rectX + diamond},${rectY + rectH} ${rectX},${rectY + rectH + diamond} ${rectX - diamond},${rectY + rectH}`}
          fill={frameColor}
        />
        <polygon
          points={`${rectX + rectW},${rectY + rectH - diamond} ${rectX + rectW + diamond},${rectY + rectH} ${rectX + rectW},${rectY + rectH + diamond} ${rectX + rectW - diamond},${rectY + rectH}`}
          fill={frameColor}
        />
      </svg>
    );
  }

  if (frameStyle === 'minimal-inset') {
    const tick = 6;
    return (
      <svg
        className="pointer-events-none absolute inset-0 z-20"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 20 }}
      >
        <rect
          x={rectX}
          y={rectY}
          width={rectW}
          height={rectH}
          fill="none"
          stroke={frameColor}
          strokeWidth={sw}
          strokeDasharray="4 2"
        />
        {/* Crosshair ticks */}
        <line x1={rectX - tick} y1={rectY} x2={rectX + tick} y2={rectY} stroke={frameColor} strokeWidth={sw} />
        <line x1={rectX} y1={rectY - tick} x2={rectX} y2={rectY + tick} stroke={frameColor} strokeWidth={sw} />

        <line x1={rectX + rectW - tick} y1={rectY} x2={rectX + rectW + tick} y2={rectY} stroke={frameColor} strokeWidth={sw} />
        <line x1={rectX + rectW} y1={rectY - tick} x2={rectX + rectW} y2={rectY + tick} stroke={frameColor} strokeWidth={sw} />

        <line x1={rectX - tick} y1={rectY + rectH} x2={rectX + tick} y2={rectY + rectH} stroke={frameColor} strokeWidth={sw} />
        <line x1={rectX} y1={rectY + rectH - tick} x2={rectX} y2={rectY + rectH + tick} stroke={frameColor} strokeWidth={sw} />

        <line x1={rectX + rectW - tick} y1={rectY + rectH} x2={rectX + rectW + tick} y2={rectY + rectH} stroke={frameColor} strokeWidth={sw} />
        <line x1={rectX + rectW} y1={rectY + rectH - tick} x2={rectX + rectW} y2={rectY + rectH + tick} stroke={frameColor} strokeWidth={sw} />
      </svg>
    );
  }

  return null;
};
