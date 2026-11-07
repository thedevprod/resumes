'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import {
  FontFamily,
  Density,
  FontSize,
  ResumeLanguage,
  LineHeight,
  LetterSpacing,
  PageMargin,
  PaperFormat,
  HeaderStyle,
  HeaderBorderStyle,
  BulletStyle,
  CardRadius,
  NameTransform,
  PhotoShape,
  Alignment,
  CardStyle,
  SkillDisplay,
  HeaderLayout,
  PaperTone,
  AvatarSize,
  AvatarFilter,
  AvatarBorderWidth,
  AvatarBorderColor,
  AvatarShadow,
  PageColumns,
  ColumnFlowMode,
  SectionColumnAssignment,
  ColumnGap,
  ColumnDivider,
  PageBackgroundType,
  PageFrameStyle,
} from '@/lib/types/resume';
import {
  Palette,
  Type,
  Globe2,
  Check,
  RotateCcw,
  Sliders,
  Eye,
  EyeOff,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Layers,
  Sparkles,
  Calendar,
  User,
  Zap,
  List,
  Square,
  Columns,
  Columns2,
  Columns3,
  Divide,
  Maximize2,
  Minimize2,
  CaseSensitive,
  Frame,
} from 'lucide-react';
import { getTemplatePreset } from '@/lib/data/templatePresets';
import { FontDropdown, FontOption } from './FontDropdown';
import { getContrastSafeColor, getLuminance, isDarkPaper } from '@/lib/utils/templateHelpers';
import {
  PAGE_BACKGROUND_PRESETS,
  PAGE_BACKGROUND_CATEGORIES,
  getPageBackgroundPreset,
} from '@/lib/data/pageBackgrounds';

const COLOR_CATEGORIES = [
  {
    name: 'Executive & Corporate',
    colors: ['#1e3a8a', '#0f172a', '#334155', '#1e40af'],
  },
  {
    name: 'Tech & Silicon Valley',
    colors: ['#0284c7', '#0d9488', '#059669', '#4f46e5'],
  },
  {
    name: 'Creative & Modern',
    colors: ['#7c3aed', '#ea580c', '#dc2626', '#be185d'],
  },
];

const PRESET_COLORS = [
  '#0f172a', // Executive Charcoal / Slate 900
  '#1e40af', // Classic Navy Blue
  '#1e3a8a', // Deep Wall Street Blue
  '#0f766e', // Deep Teal
  '#047857', // Emerald Green / Terminal
  '#7c3aed', // Royal Violet / Purple
  '#dc2626', // Crimson Swiss Red
  '#c2410c', // Terracotta Amber
  '#0284c7', // Cyan Sky
  '#334155', // Slate Monochrome
  '#475569', // Steel Graphite
  '#6366f1', // Cyber Indigo
];

export const ThemeCustomizer: React.FC = () => {
  const {
    templateId,
    language,
    setLanguage,
    customization,
    updateStyle,
    resetToTemplateDefaults,
    uiLanguage,
  } = useResumeStore();

  const t = translations[uiLanguage];
  const { style } = customization;

  const activePreset = getTemplatePreset(templateId as string);

  // Language-based font library with comprehensive categories
  const arabicFonts: FontOption[] = [
    { id: 'alexandria', name: 'Alexandria', fontClass: 'font-alexandria', badge: 'Modern Geometric' },
    { id: 'cairo', name: 'Cairo', fontClass: 'font-cairo', badge: 'Modern Sans' },
    { id: 'tajawal', name: 'Tajawal', fontClass: 'font-tajawal', badge: 'Contemporary' },
    { id: 'readex', name: 'Readex Pro', fontClass: 'font-readex', badge: 'High Legibility' },
    { id: 'almarai', name: 'Almarai', fontClass: 'font-almarai', badge: 'Crisp UI' },
    { id: 'ibm-arabic', name: 'IBM Plex Arabic', fontClass: 'font-ibm-arabic', badge: 'Corporate Tech' },
    { id: 'noto-arabic', name: 'Noto Sans Arabic', fontClass: 'font-noto-arabic', badge: 'Universal Sans' },
    { id: 'noto-kufi', name: 'Noto Kufi Arabic', fontClass: 'font-noto-kufi', badge: 'Modern Kufic' },
    { id: 'reem-kufi', name: 'Reem Kufi', fontClass: 'font-reem-kufi', badge: 'Elegant Kufic' },
    { id: 'aref-ruqaa', name: 'Aref Ruqaa', fontClass: 'font-aref-ruqaa', badge: 'Artistic Ruqaa' },
    { id: 'changa', name: 'Changa', fontClass: 'font-changa', badge: 'Headline & Tech' },
    { id: 'marhey', name: 'Marhey', fontClass: 'font-marhey', badge: 'Creative Friendly' },
    { id: 'mada', name: 'Mada', fontClass: 'font-mada', badge: 'Humanist Sans' },
    { id: 'rubik', name: 'Rubik', fontClass: 'font-rubik', badge: 'Bilingual Rounded' },
    { id: 'amiri', name: 'Amiri', fontClass: 'font-amiri', badge: 'Formal Naskh' },
    { id: 'el-messiri', name: 'El Messiri', fontClass: 'font-el-messiri', badge: 'Calligraphic' },
    { id: 'scheherazade', name: 'Scheherazade New', fontClass: 'font-scheherazade', badge: 'Classical Quranic' },
  ];

  const latinFonts: FontOption[] = [
    { id: 'jakarta', name: 'Plus Jakarta Sans', fontClass: 'font-jakarta', badge: 'Modern UI' },
    { id: 'inter', name: 'Inter', fontClass: 'font-inter', badge: 'Clean Sans' },
    { id: 'manrope', name: 'Manrope', fontClass: 'font-manrope', badge: 'Modern Tech' },
    { id: 'work-sans', name: 'Work Sans', fontClass: 'font-work-sans', badge: 'Editorial Clean' },
    { id: 'nunito', name: 'Nunito', fontClass: 'font-nunito', badge: 'Friendly Rounded' },
    { id: 'poppins', name: 'Poppins', fontClass: 'font-poppins', badge: 'Geometric Sans' },
    { id: 'dm-sans', name: 'DM Sans', fontClass: 'font-dm-sans', badge: 'Clean Corporate' },
    { id: 'roboto', name: 'Roboto', fontClass: 'font-roboto', badge: 'Neutral Sans' },
    { id: 'montserrat', name: 'Montserrat', fontClass: 'font-montserrat', badge: 'Architectural' },
    { id: 'open-sans', name: 'Open Sans', fontClass: 'font-open-sans', badge: 'Global ATS' },
    { id: 'lato', name: 'Lato', fontClass: 'font-lato', badge: 'Warm Humanist' },
    { id: 'raleway', name: 'Raleway', fontClass: 'font-raleway', badge: 'Refined Display' },
    { id: 'outfit', name: 'Outfit', fontClass: 'font-outfit', badge: 'Futuristic' },
    { id: 'cabin', name: 'Cabin', fontClass: 'font-cabin', badge: 'Humanist Sans' },
    { id: 'archivo', name: 'Archivo', fontClass: 'font-archivo', badge: 'Industrial Bold' },
    { id: 'space-grotesk', name: 'Space Grotesk', fontClass: 'font-space-grotesk', badge: 'Tech Minimal' },
    { id: 'playfair', name: 'Playfair Display', fontClass: 'font-playfair', badge: 'Luxury Serif' },
    { id: 'cormorant', name: 'Cormorant Garamond', fontClass: 'font-cormorant', badge: 'Prestige Serif' },
    { id: 'eb-garamond', name: 'EB Garamond', fontClass: 'font-eb-garamond', badge: 'Classical Serif' },
    { id: 'merriweather', name: 'Merriweather', fontClass: 'font-merriweather', badge: 'Editorial Serif' },
    { id: 'libre-baskerville', name: 'Libre Baskerville', fontClass: 'font-libre-baskerville', badge: 'Legal & Formal' },
    { id: 'bodoni', name: 'Bodoni Moda', fontClass: 'font-bodoni', badge: 'Haute Couture' },
    { id: 'prata', name: 'Prata', fontClass: 'font-prata', badge: 'Refined Elegance' },
    { id: 'lora', name: 'Lora', fontClass: 'font-lora', badge: 'Contemporary Serif' },
    { id: 'cinzel', name: 'Cinzel', fontClass: 'font-cinzel', badge: 'Classical Roman' },
    { id: 'jetbrains', name: 'JetBrains Mono', fontClass: 'font-jetbrains', badge: 'Developer Mono' },
    { id: 'fira-code', name: 'Fira Code', fontClass: 'font-fira-code', badge: 'Code Ligatures' },
    { id: 'space-mono', name: 'Space Mono', fontClass: 'font-space-mono', badge: 'Retro Tech' },
    { id: 'source-code', name: 'Source Code Pro', fontClass: 'font-source-code', badge: 'Silicon Mono' },
  ];

  const currentFonts = language === 'ar' ? arabicFonts : latinFonts;
  const activeBodyFont = style.fontFamily || (language === 'ar' ? 'cairo' : 'inter');

  type StudioTab = 'all' | 'columns' | 'background' | 'avatar' | 'typography' | 'colors' | 'components';
  const [studioTab, setStudioTab] = useState<StudioTab>('all');
  const [bgCategoryFilter, setBgCategoryFilter] = useState<string>('all');

  return (
    <div className="studio-customizer space-y-7 pb-8 text-slate-800">
      {/* Studio Suite Category Switcher Bar */}
      <div className="sticky top-0 z-20 -mx-4 px-4 py-2 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs font-bold">
          {[
            { id: 'all', label: 'All Studio', icon: <Sparkles className="w-3.5 h-3.5 text-blue-600" /> },
            { id: 'columns', label: 'Page Columns', icon: <Columns className="w-3.5 h-3.5 text-indigo-600" />, badge: 'Word' },
            { id: 'background', label: 'Cover & Frames', icon: <Frame className="w-3.5 h-3.5 text-rose-600" />, badge: 'New' },
            { id: 'avatar', label: 'Avatar Studio', icon: <User className="w-3.5 h-3.5 text-violet-600" />, badge: 'Photo' },
            { id: 'typography', label: 'Fonts & Text', icon: <Type className="w-3.5 h-3.5 text-emerald-600" />, badge: `${currentFonts.length}` },
            { id: 'colors', label: 'Colors & Theme', icon: <Palette className="w-3.5 h-3.5 text-amber-600" /> },
            { id: 'components', label: 'Components', icon: <Layers className="w-3.5 h-3.5 text-cyan-600" /> },
          ].map((tab) => {
            const active = studioTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStudioTab(tab.id as StudioTab)}
                className={`py-1.5 px-3 rounded-xl border flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black ring-2 ring-blue-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600 font-semibold'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                    active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      {/* 1. Document Language & Direction */}
      {(studioTab === 'all' || studioTab === 'typography') && (
        <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-blue-600" />
              <span>{t.documentLanguage}</span>
            </label>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
              {language === 'ar' ? 'RTL • من اليمين لليسار' : 'LTR • Left-to-Right'}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {t.documentLanguageDesc}
          </p>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { id: 'en', label: 'English', sub: 'LTR • Latin', dir: 'ltr' },
              { id: 'fr', label: 'Français', sub: 'LTR • Latin', dir: 'ltr' },
              { id: 'ar', label: 'العربية', sub: 'RTL • عربي', dir: 'rtl' },
            ].map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLanguage(l.id as ResumeLanguage)}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  language === l.id
                    ? 'border-blue-600 bg-white text-blue-900 shadow-xs ring-2 ring-blue-500/20 font-black'
                    : 'border-slate-200 hover:border-slate-300 bg-white/70 text-slate-700 font-semibold'
                }`}
              >
                <div className="text-xs font-bold">{l.label}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{l.sub}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 2. Active Template Indicator & Quick Revert */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-4 flex items-center justify-between gap-3 shadow-xs">
        <div className="space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Current Template Configuration
          </span>
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-black text-white">
              {activePreset.name}
            </h3>
            <span className="text-[9px] px-1.5 py-0.2 rounded-md font-mono bg-blue-500/30 text-blue-300 font-bold border border-blue-400/30">
              {activePreset.archetype}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={resetToTemplateDefaults}
          className="flex items-center gap-1.5 text-xs text-blue-300 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl transition-all cursor-pointer font-bold border border-white/10"
          title="Restore this template's original designer colors, fonts, and controls"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Signature</span>
        </button>
      </div>

      {/* Smart Page-Fit Optimizer */}
      {(studioTab === 'all' || studioTab === 'colors' || studioTab === 'columns') && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50/70 border border-blue-200/80 rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-blue-950 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-600 fill-blue-500" />
              <span>Smart Page-Fit Optimizer</span>
            </label>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-200/70 text-blue-800">
              One-Click Tuning
            </span>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Instantly calibrate margins, typography scale, and row density to keep your content neatly contained on your target page count.
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() =>
                updateStyle({
                  density: 'compact',
                  pageMargin: 'compact',
                  customMarginMm: 10,
                  fontSize: 'sm',
                  customFontSizePx: 12,
                  customHeadingSizePx: 15,
                  lineHeight: 'tight',
                  customLineHeight: 1.25,
                  customSectionGapPx: 10,
                })
              }
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-blue-300 bg-white hover:bg-blue-50 text-blue-900 font-black text-xs shadow-2xs transition-all cursor-pointer hover:border-blue-400"
            >
              <Minimize2 className="w-3.5 h-3.5 text-blue-600" />
              <span>Fit to 1 Page</span>
            </button>
            <button
              type="button"
              onClick={() =>
                updateStyle({
                  density: 'normal',
                  pageMargin: 'normal',
                  customMarginMm: 15,
                  fontSize: 'base',
                  customFontSizePx: 13.5,
                  customHeadingSizePx: 17,
                  lineHeight: 'normal',
                  customLineHeight: 1.45,
                  customSectionGapPx: 16,
                })
              }
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-indigo-300 bg-white hover:bg-indigo-50 text-indigo-900 font-black text-xs shadow-2xs transition-all cursor-pointer hover:border-indigo-400"
            >
              <Maximize2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>Fit to 2 Pages</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. Paper Tone / Canvas Theme & 4. Primary & Accent Colors */}
      {(studioTab === 'all' || studioTab === 'colors') && (
        <>
          {/* 3. Paper Tone / Canvas Theme */}
          <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-600" />
            <span>Paper Tone & Canvas Theme</span>
          </label>
          <span className="text-[10px] font-bold text-slate-500 capitalize">
            {style.paperTone || 'white'}
          </span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-xs">
          {[
            { id: 'white', label: 'Pure White', bg: 'bg-white', dot: 'bg-white border-slate-300' },
            { id: 'cream', label: 'Warm Ivory', bg: 'bg-[#fdfbf7]', dot: 'bg-[#fdfbf7] border-amber-200' },
            { id: 'linen', label: 'Linen Parchment', bg: 'bg-[#f7f5f0]', dot: 'bg-[#f7f5f0] border-stone-300' },
            { id: 'nordic', label: 'Nordic Mint', bg: 'bg-[#f0fdf4]', dot: 'bg-[#f0fdf4] border-emerald-200' },
            { id: 'slate', label: 'Slate Frost', bg: 'bg-[#f8fafc]', dot: 'bg-[#f8fafc] border-slate-300' },
            { id: 'obsidian', label: 'Obsidian Dark', bg: 'bg-[#0f172a] text-white', dot: 'bg-[#0f172a] border-slate-700' },
          ].map((pt) => {
            const isSelected = (style.paperTone || 'white') === pt.id;
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() => updateStyle({ paperTone: pt.id as PaperTone })}
                className={`py-2 px-1 text-center rounded-xl border text-[11px] font-bold transition-all cursor-pointer flex flex-col items-center gap-1.5 ${pt.bg} ${
                  isSelected
                    ? 'border-blue-600 ring-2 ring-blue-500/30 shadow-xs font-black'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full border shadow-2xs ${pt.dot}`} />
                <span className="line-clamp-1">{pt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Primary & Accent Colors */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Palette className="w-4 h-4 text-blue-600" />
            <span>{t.primaryColor}</span>
          </label>
          <div className="flex items-center gap-2">
            {isDarkPaper(style) && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                Auto-Contrast Active
              </span>
            )}
            <span className="text-[11px] font-mono font-bold uppercase text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
              {style.primaryColor}
            </span>
          </div>
        </div>

        {/* Categorized Designer Palettes */}
        <div className="space-y-2">
          {COLOR_CATEGORIES.map((cat) => (
            <div key={cat.name} className="flex items-center justify-between text-xs bg-slate-50/70 p-1.5 rounded-xl border border-slate-200/60">
              <span className="text-[11px] font-bold text-slate-600 ms-1">{cat.name}</span>
              <div className="flex items-center gap-1.5">
                {cat.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => updateStyle({ primaryColor: color })}
                    className="w-7 h-7 rounded-full transition-all hover:scale-110 flex items-center justify-center shadow-xs cursor-pointer border-2 border-white ring-1 ring-slate-300"
                    style={{ backgroundColor: color }}
                    title={color}
                  >
                    {style.primaryColor?.toLowerCase() === color.toLowerCase() && (
                      <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Custom Color Input */}
        <div className="flex items-center justify-between pt-1 text-xs">
          <span className="text-[11px] font-bold text-slate-600">Custom Brand Color</span>
          <div className="flex items-center gap-2">
            <label className="h-7 px-3 rounded-lg border border-slate-300 cursor-pointer flex items-center gap-1.5 shadow-2xs bg-white hover:border-slate-400">
              <span className="w-3.5 h-3.5 rounded-full border border-slate-300" style={{ backgroundColor: style.primaryColor || '#1e40af' }} />
              <input
                type="color"
                value={style.primaryColor || '#1e40af'}
                onChange={(e) => updateStyle({ primaryColor: e.target.value })}
                className="opacity-0 w-0 h-0 cursor-pointer absolute"
              />
              <span className="text-[11px] font-mono font-bold uppercase text-slate-700">
                {style.primaryColor || '#1e40af'}
              </span>
            </label>
          </div>
        </div>

        {/* Secondary Accent Color */}
        <div className="pt-2 border-t border-slate-200/80">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-700">Secondary Accent Color</span>
            <span className="text-[10px] font-mono font-bold uppercase text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
              {style.accentColor || style.primaryColor || '#64748b'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {['#64748b', '#0284c7', '#0d9488', '#ea580c', '#7c3aed', '#e11d48'].map((ac) => (
                <button
                  key={ac}
                  type="button"
                  onClick={() => updateStyle({ accentColor: ac })}
                  className="w-5 h-5 rounded-full border border-white shadow-2xs cursor-pointer ring-1 ring-slate-200 hover:scale-110 transition-transform"
                  style={{ backgroundColor: ac }}
                  title={ac}
                />
              ))}
            </div>
            <label className="h-6 px-2 rounded border border-slate-300 cursor-pointer flex items-center gap-1.5 shadow-2xs bg-white text-[10px] font-mono font-bold text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full border border-slate-300" style={{ backgroundColor: style.accentColor || '#64748b' }} />
              <input
                type="color"
                value={style.accentColor || '#64748b'}
                onChange={(e) => updateStyle({ accentColor: e.target.value })}
                className="opacity-0 w-0 h-0 cursor-pointer absolute"
              />
              <span>Pick Custom</span>
            </label>
          </div>
        </div>
      </div>
      </>
    )}

      {/* 4.5. Margin Background Cover & Page Frames */}
      {(studioTab === 'all' || studioTab === 'background') && (
        <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Frame className="w-4 h-4 text-rose-600" />
              <span>Margin Background Covers & Frames</span>
            </label>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
              Content-Isolated
            </span>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Decorative backgrounds and architectural vector frames surround only the margins and whitespace. Your resume text, contact details, and bullet points remain completely isolated on clean, high-contrast, ATS-compliant paper.
          </p>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
            {[
              { id: 'all', label: 'All Covers' },
              { id: 'abstract', label: 'Abstract' },
              { id: 'nature', label: 'Nature' },
              { id: 'ocean', label: 'Ocean' },
              { id: 'solid', label: 'Solid Color' },
              { id: 'gradient', label: 'Gradient' },
            ].map((cat) => {
              const active = bgCategoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setBgCategoryFilter(cat.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-rose-600 text-white shadow-2xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Preset Swatches Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
            {/* Clean Paper (None) Option */}
            <button
              type="button"
              onClick={() =>
                updateStyle({
                  pageBackgroundType: 'none',
                  pageBackgroundPreset: undefined,
                })
              }
              className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer bg-white relative ${
                !style.pageBackgroundType || style.pageBackgroundType === 'none'
                  ? 'border-rose-600 ring-2 ring-rose-500/20 shadow-2xs'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="w-full h-12 rounded-lg border border-slate-200 bg-white flex items-center justify-center mb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Clean White</span>
              </div>
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-bold text-slate-800">No Background</span>
                {(!style.pageBackgroundType || style.pageBackgroundType === 'none') && (
                  <Check className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                )}
              </div>
              <span className="text-[10px] text-slate-500 mt-0.5">Classic clean sheet</span>
            </button>

            {/* Catalog Presets */}
            {PAGE_BACKGROUND_PRESETS.filter(
              (p) => bgCategoryFilter === 'all' || p.category === bgCategoryFilter
            ).map((preset) => {
              const isSelected =
                style.pageBackgroundType === preset.category &&
                style.pageBackgroundPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    updateStyle({
                      pageBackgroundType: preset.category,
                      pageBackgroundPreset: preset.id,
                      ...(preset.suggestedFrameColor && !style.pageFrameColor
                        ? { pageFrameColor: preset.suggestedFrameColor }
                        : {}),
                    })
                  }
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer bg-white relative ${
                    isSelected
                      ? 'border-rose-600 ring-2 ring-rose-500/20 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div
                    className="w-full h-12 rounded-lg border border-slate-200/60 mb-2 relative overflow-hidden"
                    style={{ background: preset.previewSwatch }}
                  >
                    <div className="absolute inset-1.5 rounded bg-white/90 shadow-2xs flex items-center justify-center">
                      <span className="text-[8px] font-bold text-slate-400">Content</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between w-full gap-1">
                    <span className="text-xs font-bold text-slate-800 truncate" title={preset.name}>
                      {language === 'ar' ? preset.nameAr : preset.name}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-rose-600 shrink-0" />}
                  </div>
                  <span className="text-[10px] text-slate-500 mt-0.5 capitalize">{preset.category}</span>
                </button>
              );
            })}
          </div>

          {/* Margin Frame Style Selector */}
          <div className="pt-3 border-t border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Margin Vector Frame Style</span>
              <span className="text-[10px] text-slate-500">Drawn in margin whitespace</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'none', label: 'None' },
                { id: 'full-border', label: 'Single Border' },
                { id: 'double-frame', label: 'Double Frame' },
                { id: 'corner-accents', label: 'Corner Accents' },
                { id: 'diploma', label: 'Diploma / Certificate' },
                { id: 'minimal-inset', label: 'Minimal Inset' },
              ].map((frame) => {
                const active = (style.pageFrameStyle || 'none') === frame.id;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => updateStyle({ pageFrameStyle: frame.id as PageFrameStyle })}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-all cursor-pointer truncate ${
                      active
                        ? 'border-rose-600 bg-rose-50 text-rose-900 ring-1 ring-rose-500/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {frame.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Frame Thickness & Frame Color Controls */}
          {style.pageFrameStyle && style.pageFrameStyle !== 'none' && (
            <div className="pt-2.5 border-t border-slate-200/80 space-y-3">
              {/* Frame Line Width */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Frame Thickness</span>
                <div className="flex items-center gap-1">
                  {[
                    { id: 'thin', label: 'Thin (1px)' },
                    { id: 'medium', label: 'Medium (1.5px)' },
                    { id: 'thick', label: 'Thick (2.5px)' },
                  ].map((w) => {
                    const active = (style.pageFrameWidth || 'medium') === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => updateStyle({ pageFrameWidth: w.id as any })}
                        className={`text-[10px] font-bold px-2 py-1 rounded border transition-all cursor-pointer ${
                          active
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {w.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Frame Color Swatches */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Frame Color</span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    {[
                      style.primaryColor,
                      '#2563eb',
                      '#06b6d4',
                      '#059669',
                      '#b45309',
                      '#dc2626',
                      '#7c3aed',
                      '#1e293b',
                    ].map((fc, idx) => (
                      <button
                        key={`${fc}-${idx}`}
                        type="button"
                        onClick={() => updateStyle({ pageFrameColor: fc })}
                        className="w-5 h-5 rounded-full border border-white shadow-2xs cursor-pointer ring-1 ring-slate-200 hover:scale-110 transition-transform"
                        style={{ backgroundColor: fc }}
                        title={fc}
                      />
                    ))}
                  </div>
                  <label className="h-6 px-2 rounded border border-slate-300 cursor-pointer flex items-center gap-1.5 shadow-2xs bg-white text-[10px] font-mono font-bold text-slate-700">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-slate-300"
                      style={{ backgroundColor: style.pageFrameColor || style.primaryColor }}
                    />
                    <input
                      type="color"
                      value={style.pageFrameColor || style.primaryColor}
                      onChange={(e) => updateStyle({ pageFrameColor: e.target.value })}
                      className="opacity-0 w-0 h-0 cursor-pointer absolute"
                    />
                    <span>Custom</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. Section Divider Accent Style & Header Line Thickness */}
      {(studioTab === 'all' || studioTab === 'components') && (
        <div className="space-y-3">
        <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
          {t.headerStyle}
        </label>
        <div className="grid grid-cols-3 gap-2 text-xs">
          {[
            { id: 'underlined', label: 'Underline' },
            { id: 'double-underline', label: 'Double Line' },
            { id: 'left-accent', label: 'Leading Accent' },
            { id: 'filled', label: 'Filled Pill' },
            { id: 'badge', label: 'Badge Outline' },
            { id: 'minimal', label: 'Clean / None' },
          ].map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => updateStyle({ headerStyle: h.id as HeaderStyle })}
              className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                (style.headerStyle || 'underlined') === h.id
                  ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              {h.label}
            </button>
          ))}
        </div>

        {/* Line Thickness & Divider Line Border Style */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-600">Line Thickness</span>
            <div className="flex gap-1">
              {[
                { id: 'thin', label: 'Thin' },
                { id: 'medium', label: 'Medium' },
                { id: 'thick', label: 'Thick' },
              ].map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => updateStyle({ headerLineThickness: th.id as any })}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                    (style.headerLineThickness || 'medium') === th.id
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  {th.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-600">Divider Border Aesthetic</span>
            <div className="flex gap-1">
              {[
                { id: 'solid', label: 'Solid' },
                { id: 'dashed', label: 'Dashed' },
                { id: 'dotted', label: 'Dotted' },
                { id: 'double', label: 'Double' },
                { id: 'gradient', label: 'Gradient' },
              ].map((bs) => (
                <button
                  key={bs.id}
                  type="button"
                  onClick={() => updateStyle({ headerBorderStyle: bs.id as HeaderBorderStyle })}
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                    (style.headerBorderStyle || 'solid') === bs.id
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  {bs.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section Icons Toggle */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-600">Show Section Icons</span>
          <button
            type="button"
            onClick={() => updateStyle({ showIcons: style.showIcons === false ? true : false })}
            className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
              style.showIcons !== false
                ? 'bg-blue-50 text-blue-700 border-blue-200'
                : 'bg-slate-100 text-slate-500 border-slate-200'
            }`}
          >
            {style.showIcons !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{style.showIcons !== false ? 'Icons Visible' : 'Icons Hidden'}</span>
          </button>
        </div>

        {/* Section Title Placement & Alignment */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <span className="text-[11px] font-bold text-slate-700 block">Section Title Placement</span>
          <div className="grid grid-cols-3 gap-2 text-xs">
            {[
              { id: 'left', label: 'Left', icon: AlignLeft },
              { id: 'center', label: 'Middle', icon: AlignCenter },
              { id: 'right', label: 'Right', icon: AlignRight },
            ].map((align) => {
              const Icon = align.icon;
              const isSelected = (style.sectionTitleAlign || 'left') === align.id;
              return (
                <button
                  key={align.id}
                  type="button"
                  onClick={() => updateStyle({ sectionTitleAlign: align.id as Alignment })}
                  className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black ring-1 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{align.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Header Layout Architecture */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <span className="text-[11px] font-bold text-slate-700 block">Header Layout</span>
          <div className="grid grid-cols-4 gap-1.5 text-xs">
            {[
              { id: 'classic', label: 'Classic' },
              { id: 'split', label: 'Split' },
              { id: 'banner', label: 'Banner' },
              { id: 'centered', label: 'Centered' },
            ].map((hl) => {
              const isSelected = (style.headerLayout || 'classic') === hl.id;
              return (
                <button
                  key={hl.id}
                  type="button"
                  onClick={() => updateStyle({ headerLayout: hl.id as HeaderLayout })}
                  className={`py-1.5 px-1 rounded-lg border text-xs font-bold transition-all cursor-pointer text-center ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {hl.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card Container Architecture & Corner Rounding */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-700 block">Card Container Style</span>
            <div className="grid grid-cols-4 gap-1.5 text-xs">
              {[
                { id: 'bordered', label: 'Bordered' },
                { id: 'flat', label: 'Flat' },
                { id: 'filled', label: 'Filled' },
                { id: 'elevated', label: 'Elevated' },
              ].map((cs) => {
                const isSelected = (style.cardStyle || 'bordered') === cs.id;
                return (
                  <button
                    key={cs.id}
                    type="button"
                    onClick={() => updateStyle({ cardStyle: cs.id as CardStyle })}
                    className={`py-1.5 px-1 rounded-lg border text-xs font-bold transition-all cursor-pointer text-center ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {cs.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Corner Rounding Slider / Toggle */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] font-bold text-slate-600">Card Corner Rounding</span>
            <div className="flex gap-1 text-xs">
              {[
                { id: 'none', label: 'Sharp' },
                { id: 'sm', label: 'Subtle' },
                { id: 'md', label: 'Rounded' },
                { id: 'lg', label: 'Pill' },
              ].map((cr) => (
                <button
                  key={cr.id}
                  type="button"
                  onClick={() => updateStyle({ cardRadius: cr.id as CardRadius })}
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                    (style.cardRadius || 'md') === cr.id
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  {cr.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bullet Point Styles */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
            <List className="w-3.5 h-3.5 text-blue-600" />
            <span>List Bullet Style</span>
          </span>
          <div className="flex gap-1 text-xs">
            {[
              { id: 'disc', symbol: '•', label: 'Disc' },
              { id: 'dash', symbol: '—', label: 'Dash' },
              { id: 'square', symbol: '▪', label: 'Square' },
              { id: 'chevron', symbol: '›', label: 'Chevron' },
              { id: 'arrow', symbol: '→', label: 'Arrow' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => updateStyle({ bulletStyle: b.id as BulletStyle })}
                className={`w-7 h-7 flex items-center justify-center font-bold text-xs rounded-lg border transition-all cursor-pointer ${
                  (style.bulletStyle || 'disc') === b.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 font-black ring-1 ring-blue-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
                title={b.label}
              >
                <span>{b.symbol}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Skill Presentation Format */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <span className="text-[11px] font-bold text-slate-700 block">Skills Presentation</span>
          <div className="grid grid-cols-4 gap-1.5 text-xs">
            {[
              { id: 'pills', label: 'Pill Badges' },
              { id: 'bars', label: 'Progress Bars' },
              { id: 'dots', label: '5-Dot Rating' },
              { id: 'tags', label: 'Compact Tags' },
            ].map((sk) => {
              const isSelected = (style.skillDisplay || 'pills') === sk.id;
              return (
                <button
                  key={sk.id}
                  type="button"
                  onClick={() => updateStyle({ skillDisplay: sk.id as SkillDisplay })}
                  className={`py-1.5 px-1 rounded-lg border text-xs font-bold transition-all cursor-pointer text-center ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {sk.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      )}

      {/* 6. Typography Font Pairing: Heading Font vs Body Font & 7. Typography Scale */}
      {(studioTab === 'all' || studioTab === 'typography') && (
        <>
          {/* 6. Typography Font Pairing: Heading Font vs Body Font */}
          <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Type className="w-4 h-4 text-blue-600" />
            <span>Document Font Pairing ({language.toUpperCase()})</span>
          </label>
          <span className="text-[10px] font-semibold text-slate-500">
            {language === 'ar' ? 'Arabic Font Library' : 'Latin Font Library'}
          </span>
        </div>

        {/* Curated Font Pairing Quick Picks */}
        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 space-y-1.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            {language === 'ar' ? 'تشكيلات خطوط متناسقة مقترحة' : 'Curated Designer Combos'}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
            {(language === 'ar'
              ? [
                  { name: 'الهوية العصرية', heading: 'changa', body: 'cairo' },
                  { name: 'الرسمية التنفيذية', heading: 'noto-kufi', body: 'almarai' },
                  { name: 'التقنية الحديثة', heading: 'alexandria', body: 'tajawal' },
                  { name: 'الأكاديمية الرفيعة', heading: 'amiri', body: 'mada' },
                  { name: 'المؤسسية الذكية', heading: 'ibm-arabic', body: 'readex' },
                  { name: 'التصميم الإبداعي', heading: 'el-messiri', body: 'rubik' },
                ]
              : [
                  { name: 'Tech Elite', heading: 'jakarta', body: 'inter' },
                  { name: 'Modern Startup', heading: 'space-grotesk', body: 'dm-sans' },
                  { name: 'Executive Luxury', heading: 'playfair', body: 'inter' },
                  { name: 'Classical Prestige', heading: 'cormorant', body: 'eb-garamond' },
                  { name: 'Developer Pro', heading: 'jetbrains', body: 'roboto' },
                  { name: 'Clean Corporate', heading: 'montserrat', body: 'open-sans' },
                ]
            ).map((combo) => (
              <button
                key={combo.name}
                type="button"
                onClick={() =>
                  updateStyle({
                    headingFontFamily: combo.heading as FontFamily,
                    fontFamily: combo.body as FontFamily,
                  })
                }
                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:border-blue-400 text-start cursor-pointer text-[11px] transition-all hover:shadow-2xs"
              >
                <div className="font-bold text-slate-800 line-clamp-1">{combo.name}</div>
                <div className="text-[9px] text-slate-500 capitalize line-clamp-1">
                  {combo.heading} + {combo.body}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 1. Body Copy Font Dropdown */}
        <div className="space-y-1.5">
          <FontDropdown
            label="1. Document Body Font"
            subLabel={`${currentFonts.length} typefaces`}
            fonts={currentFonts}
            selectedFontId={activeBodyFont}
            onSelect={(fontId) => updateStyle({ fontFamily: fontId })}
            onPreviewChange={(previewFontId) => {
              if (previewFontId) {
                updateStyle({ fontFamily: previewFontId });
              } else {
                updateStyle({ fontFamily: activeBodyFont });
              }
            }}
          />
        </div>

        {/* 2. Heading & Name Font Dropdown with Inherit Checkbox */}
        <div className="space-y-2.5 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-700">2. Headings & Name Font</span>
            <label className="flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={!style.headingFontFamily}
                onChange={(e) => {
                  if (e.target.checked) {
                    updateStyle({ headingFontFamily: undefined });
                  } else {
                    // Unchecked: enable dropdown and set to current body font or first heading preset
                    updateStyle({ headingFontFamily: activeBodyFont });
                  }
                }}
                className="w-3.5 h-3.5 rounded text-blue-600 focus:ring-blue-500 border-slate-300 cursor-pointer"
              />
              <span className="text-[11px] font-semibold">Inherit from body font</span>
            </label>
          </div>

          <FontDropdown
            label="Custom Heading Typeface"
            disabled={!style.headingFontFamily}
            subLabel={!style.headingFontFamily ? 'Disabled (Inheriting body font)' : undefined}
            fonts={currentFonts}
            selectedFontId={style.headingFontFamily || activeBodyFont}
            onSelect={(fontId) => updateStyle({ headingFontFamily: fontId })}
            onPreviewChange={(previewFontId) => {
              if (style.headingFontFamily) {
                if (previewFontId) {
                  updateStyle({ headingFontFamily: previewFontId });
                } else {
                  updateStyle({ headingFontFamily: style.headingFontFamily });
                }
              }
            }}
          />
        </div>
      </div>

      {/* 7. Typography Scale & Heading Hierarchy */}
      <div className="space-y-3.5">
        {/* Name Header Typography & Scale */}
        <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <CaseSensitive className="w-3.5 h-3.5 text-blue-600" />
              <span>Full Name Styling</span>
            </span>
            <div className="flex items-center gap-1">
              {[
                { id: 'none', label: 'Normal' },
                { id: 'uppercase', label: 'UPPER' },
                { id: 'capitalize', label: 'Title' },
              ].map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => updateStyle({ nameTransform: tr.id as NameTransform })}
                  className={`px-2 py-0.5 text-[10px] font-bold rounded border transition-all cursor-pointer ${
                    (style.nameTransform || 'none') === tr.id
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  {tr.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-600 shrink-0">Name Size:</span>
            <input
              type="range"
              min="20"
              max="44"
              step="1"
              value={style.customNameSizePx || 28}
              onChange={(e) => updateStyle({ customNameSizePx: parseInt(e.target.value, 10) })}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <span className="font-mono text-xs font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200 shrink-0">
              {style.customNameSizePx || 28}px
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Base Body Size */}
          <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
                {t.fontSizeScale}
              </label>
              <span className="text-xs font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                {(style.customFontSizePx || (style.fontSize === 'sm' ? 12 : style.fontSize === 'lg' ? 15 : 13.5)).toFixed(1)}px
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-xs mb-2.5">
              {[
                { id: 'sm', label: 'Small', px: 12 },
                { id: 'base', label: 'Medium', px: 13.5 },
                { id: 'lg', label: 'Large', px: 15 },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => updateStyle({ fontSize: s.id as FontSize, customFontSizePx: s.px })}
                  className={`py-1.5 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                    (style.customFontSizePx ? style.customFontSizePx === s.px : style.fontSize === s.id)
                      ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            {/* Numeric Slider */}
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="9"
                max="20"
                step="0.5"
                value={style.customFontSizePx || (style.fontSize === 'sm' ? 12 : style.fontSize === 'lg' ? 15 : 13.5)}
                onChange={(e) => updateStyle({ customFontSizePx: parseFloat(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <input
                type="number"
                min="9"
                max="20"
                step="0.5"
                value={style.customFontSizePx || (style.fontSize === 'sm' ? 12 : style.fontSize === 'lg' ? 15 : 13.5)}
                onChange={(e) => updateStyle({ customFontSizePx: parseFloat(e.target.value) || 13.5 })}
                className="w-14 text-center text-xs font-bold py-1 bg-white border border-slate-300 rounded"
              />
            </div>
          </div>

          {/* Section Heading Size */}
          <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
                {t.headingSize}
              </label>
              <span className="text-xs font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                {(style.customHeadingSizePx || (style.headingSize === 'sm' ? 14 : style.headingSize === 'lg' ? 18 : style.headingSize === 'xl' ? 22 : 16)).toFixed(0)}px
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1 text-xs mb-2.5">
              {[
                { id: 'sm', label: 'S', px: 14 },
                { id: 'base', label: 'M', px: 16 },
                { id: 'lg', label: 'L', px: 18 },
                { id: 'xl', label: 'XL', px: 22 },
              ].map((hs) => (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => updateStyle({ headingSize: hs.id as any, customHeadingSizePx: hs.px })}
                  className={`py-1.5 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                    (style.customHeadingSizePx ? style.customHeadingSizePx === hs.px : (style.headingSize || 'base') === hs.id)
                      ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {hs.label}
                </button>
              ))}
            </div>
            {/* Numeric Slider */}
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="12"
                max="30"
                step="1"
                value={style.customHeadingSizePx || (style.headingSize === 'sm' ? 14 : style.headingSize === 'lg' ? 18 : style.headingSize === 'xl' ? 22 : 16)}
                onChange={(e) => updateStyle({ customHeadingSizePx: parseFloat(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <input
                type="number"
                min="12"
                max="30"
                step="1"
                value={style.customHeadingSizePx || (style.headingSize === 'sm' ? 14 : style.headingSize === 'lg' ? 18 : style.headingSize === 'xl' ? 22 : 16)}
                onChange={(e) => updateStyle({ customHeadingSizePx: parseFloat(e.target.value) || 16 })}
                className="w-14 text-center text-xs font-bold py-1 bg-white border border-slate-300 rounded"
              />
            </div>
          </div>
        </div>

        {/* Section Spacing & Vertical Gap Slider */}
        <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-800 uppercase tracking-wider block">
              Vertical Section Spacing & Density
            </span>
            <div className="flex items-center gap-1">
              {[
                { id: 'compact', label: 'Compact', px: 10 },
                { id: 'normal', label: 'Balanced', px: 16 },
                { id: 'spacious', label: 'Spacious', px: 24 },
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => updateStyle({ density: d.id as Density, customSectionGapPx: d.px })}
                  className={`px-2 py-0.5 text-[10px] font-bold rounded border transition-all cursor-pointer ${
                    (style.customSectionGapPx ? style.customSectionGapPx === d.px : (style.density || 'normal') === d.id)
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-600 shrink-0">Item Gap:</span>
            <input
              type="range"
              min="6"
              max="36"
              step="2"
              value={style.customSectionGapPx || (style.density === 'compact' ? 10 : style.density === 'spacious' ? 24 : 16)}
              onChange={(e) => updateStyle({ customSectionGapPx: parseInt(e.target.value, 10) })}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <span className="font-mono text-xs font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200 shrink-0">
              {style.customSectionGapPx || (style.density === 'compact' ? 10 : style.density === 'spacious' ? 24 : 16)}px
            </span>
          </div>
        </div>

        {/* Line Height & Letter Spacing Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Line Height */}
          <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
                {t.lineSpacing}
              </label>
              <span className="text-xs font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                {(style.customLineHeight || (style.lineHeight === 'tight' ? 1.25 : style.lineHeight === 'relaxed' ? 1.75 : 1.45)).toFixed(2)}x
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-xs mb-2.5">
              {[
                { id: 'tight', label: 'Tight', val: 1.25 },
                { id: 'normal', label: 'Normal', val: 1.45 },
                { id: 'relaxed', label: 'Relaxed', val: 1.75 },
              ].map((lh) => (
                <button
                  key={lh.id}
                  type="button"
                  onClick={() => updateStyle({ lineHeight: lh.id as LineHeight, customLineHeight: lh.val })}
                  className={`py-1.5 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                    (style.customLineHeight ? style.customLineHeight === lh.val : (style.lineHeight || 'normal') === lh.id)
                      ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {lh.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="1.0"
                max="2.5"
                step="0.05"
                value={style.customLineHeight || (style.lineHeight === 'tight' ? 1.25 : style.lineHeight === 'relaxed' ? 1.75 : 1.45)}
                onChange={(e) => updateStyle({ customLineHeight: parseFloat(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <input
                type="number"
                min="1.0"
                max="2.5"
                step="0.05"
                value={style.customLineHeight || (style.lineHeight === 'tight' ? 1.25 : style.lineHeight === 'relaxed' ? 1.75 : 1.45)}
                onChange={(e) => updateStyle({ customLineHeight: parseFloat(e.target.value) || 1.45 })}
                className="w-14 text-center text-xs font-bold py-1 bg-white border border-slate-300 rounded"
              />
            </div>
          </div>

          {/* Letter Spacing */}
          <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
                {t.letterSpacing}
              </label>
              <span className="text-xs font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                {(style.customLetterSpacingEm !== undefined ? style.customLetterSpacingEm : (style.letterSpacing === 'tight' ? -0.02 : style.letterSpacing === 'wide' ? 0.05 : 0)).toFixed(2)}em
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-xs mb-2.5">
              {[
                { id: 'tight', label: 'Tight', em: -0.02 },
                { id: 'normal', label: 'Normal', em: 0 },
                { id: 'wide', label: 'Wide', em: 0.05 },
              ].map((ls) => (
                <button
                  key={ls.id}
                  type="button"
                  onClick={() => updateStyle({ letterSpacing: ls.id as LetterSpacing, customLetterSpacingEm: ls.em })}
                  className={`py-1.5 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                    (style.customLetterSpacingEm !== undefined ? style.customLetterSpacingEm === ls.em : (style.letterSpacing || 'normal') === ls.id)
                      ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {ls.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="-0.05"
                max="0.15"
                step="0.01"
                value={style.customLetterSpacingEm !== undefined ? style.customLetterSpacingEm : (style.letterSpacing === 'tight' ? -0.02 : style.letterSpacing === 'wide' ? 0.05 : 0)}
                onChange={(e) => updateStyle({ customLetterSpacingEm: parseFloat(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <input
                type="number"
                min="-0.05"
                max="0.15"
                step="0.01"
                value={style.customLetterSpacingEm !== undefined ? style.customLetterSpacingEm : (style.letterSpacing === 'tight' ? -0.02 : style.letterSpacing === 'wide' ? 0.05 : 0)}
                onChange={(e) => updateStyle({ customLetterSpacingEm: parseFloat(e.target.value) || 0 })}
                className="w-14 text-center text-xs font-bold py-1 bg-white border border-slate-300 rounded"
              />
            </div>
          </div>
        </div>
      </div>
      </>
      )}

      {/* 8. Page Settings: Margins & Paper Format (with Page Columns) */}
      {(studioTab === 'all' || studioTab === 'columns') && (
        <div className="p-3.5 bg-slate-50/80 rounded-xl border border-slate-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
            {t.pageMargins} (Precision mm)
          </label>
          <span className="text-xs font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200">
            {(style.customMarginMm || (style.pageMargin === 'compact' ? 10 : style.pageMargin === 'spacious' ? 20 : 15))}mm
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1 text-xs">
          {[
            { id: 'ultra', label: '8mm', sub: 'Ultra', mm: 8 },
            { id: 'compact', label: '12mm', sub: 'Compact', mm: 12 },
            { id: 'normal', label: '15mm', sub: 'Balanced', mm: 15 },
            { id: 'spacious', label: '20mm', sub: 'Spacious', mm: 20 },
            { id: 'wide', label: '25mm', sub: 'Wide', mm: 25 },
          ].map((m) => {
            const currentMm = style.customMarginMm || (style.pageMargin === 'compact' ? 10 : style.pageMargin === 'spacious' ? 20 : 15);
            const isSelected = currentMm === m.mm;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => updateStyle({ pageMargin: (m.mm <= 10 ? 'compact' : m.mm >= 20 ? 'spacious' : 'normal') as PageMargin, customMarginMm: m.mm })}
                className={`py-1.5 px-0.5 text-center rounded-lg border text-xs transition-all cursor-pointer ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700 font-semibold'
                }`}
              >
                <div className="text-[11px] font-bold leading-tight">{m.label}</div>
                <div className="text-[9px] opacity-75">{m.sub}</div>
              </button>
            );
          })}
        </div>
        {/* Numeric Margin Slider & Input */}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="range"
            min="5"
            max="30"
            step="1"
            value={style.customMarginMm || (style.pageMargin === 'compact' ? 10 : style.pageMargin === 'spacious' ? 20 : 15)}
            onChange={(e) => updateStyle({ customMarginMm: parseInt(e.target.value, 10) })}
            className="w-full accent-blue-600 cursor-pointer"
          />
          <div className="flex items-center gap-1 shrink-0 font-mono text-xs font-bold bg-white border border-slate-300 rounded px-2 py-1">
            <span>{style.customMarginMm || (style.pageMargin === 'compact' ? 10 : style.pageMargin === 'spacious' ? 20 : 15)}</span>
            <span className="text-[10px] text-slate-400">mm</span>
          </div>
        </div>

        {/* Paper Format */}
        <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
            {t.paperFormat}
          </label>
          <div className="flex gap-1.5 text-xs">
            {[
              { id: 'a4', label: 'A4' },
              { id: 'letter', label: 'Letter' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => updateStyle({ paperFormat: p.id as PaperFormat })}
                className={`py-1 px-3 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                  (style.paperFormat || 'a4') === p.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Page Columns Architecture (MS Word Layout Parity & Advanced Multi-Track Engine) */}
        <div className="pt-3 border-t border-slate-200 space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Columns className="w-3.5 h-3.5 text-blue-600" />
              <span>Page Columns & Track Architecture</span>
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 capitalize">
                {style.pageColumns || 'single'}
              </span>
            </div>
          </div>

          {/* 1. Column Layout Presets */}
          <div>
            <span className="text-[11px] font-bold text-slate-600 block mb-1.5">Column Configuration</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
              {[
                { id: 'single', label: '1 Column', sub: 'Full width', cols: 1, ratio: 100 },
                { id: 'two-left-sidebar', label: 'Left Rail', sub: '1/3 + 2/3', cols: 2, ratio: 33 },
                { id: 'two-equal', label: '2 Equal', sub: '50% / 50%', cols: 2, ratio: 50 },
                { id: 'two-right-sidebar', label: 'Right Rail', sub: '2/3 + 1/3', cols: 2, ratio: 67 },
              ].map((col) => {
                const isSelected = (style.pageColumns || 'single') === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() =>
                      updateStyle({
                        pageColumns: col.id as PageColumns,
                        columnCount: col.cols as 1 | 2 | 3,
                        columnSizeRatio: col.ratio,
                      })
                    }
                    className={`p-2 text-center rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black ring-1 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <div className="leading-tight">{col.label}</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">{col.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Column Size / Width Controls (Interactive Slider + Presets) */}
          {style.pageColumns && style.pageColumns !== 'single' && (
            <div className="p-3 bg-blue-50/50 border border-blue-200/80 rounded-xl space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-blue-600" />
                  <span>Column Sizing (Width Ratio)</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-blue-800 bg-white px-2 py-0.5 rounded-md border border-blue-200">
                  {`Col 1: ${style.columnSizeRatio || (style.pageColumns === 'two-left-sidebar' ? 33 : style.pageColumns === 'two-right-sidebar' ? 67 : 50)}% | Col 2: ${100 - (style.columnSizeRatio || (style.pageColumns === 'two-left-sidebar' ? 33 : style.pageColumns === 'two-right-sidebar' ? 67 : 50))}%`}
                </span>
              </div>

              {/* Quick Ratio Presets */}
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1">
                {[
                  { ratio: 25, label: '25/75' },
                  { ratio: 33, label: '33/67' },
                  { ratio: 40, label: '40/60' },
                  { ratio: 50, label: '50/50' },
                  { ratio: 60, label: '60/40' },
                  { ratio: 67, label: '67/33' },
                  { ratio: 75, label: '75/25' },
                ].map((preset) => {
                  const currentRatio =
                    style.columnSizeRatio ||
                    (style.pageColumns === 'two-left-sidebar' ? 33 : style.pageColumns === 'two-right-sidebar' ? 67 : 50);
                  const isMatch = Math.abs(currentRatio - preset.ratio) <= 2;
                  return (
                    <button
                      key={preset.ratio}
                      type="button"
                      onClick={() =>
                        updateStyle({
                          columnSizeRatio: preset.ratio,
                          pageColumns:
                            preset.ratio <= 35
                              ? 'two-left-sidebar'
                              : preset.ratio >= 65
                              ? 'two-right-sidebar'
                              : 'two-equal',
                        })
                      }
                      className={`py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer text-center ${
                        isMatch
                          ? 'border-blue-600 bg-blue-600 text-white font-black shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Fine-Tuning Slider */}
              <div className="space-y-1 pt-1">
                <input
                  type="range"
                  min={20}
                  max={80}
                  step={1}
                  value={
                    style.columnSizeRatio ||
                    (style.pageColumns === 'two-left-sidebar' ? 33 : style.pageColumns === 'two-right-sidebar' ? 67 : 50)
                  }
                  onChange={(e) =>
                    updateStyle({
                      columnSizeRatio: Number(e.target.value),
                    })
                  }
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>20% (Narrow Rail)</span>
                  <span>50% (Balanced)</span>
                  <span>80% (Wide Rail)</span>
                </div>
              </div>
            </div>
          )}

          {/* 4. Column Flow & Continuation Across Pages */}
          {style.pageColumns && style.pageColumns !== 'single' && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-700">Column Flow & Continuation</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Per-Page Bounded</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => updateStyle({ columnFlowMode: 'continuous-flow' })}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    style.columnFlowMode === 'continuous-flow'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-black shadow-2xs ring-1 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  <div className="text-[11px] font-bold">Auto Flow Within Page</div>
                  <div className="text-[9px] text-slate-500 mt-0.5">End of Col 1 continues to Col 2 on same page</div>
                </button>

                <button
                  type="button"
                  onClick={() => updateStyle({ columnFlowMode: 'placement' })}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    (style.columnFlowMode || 'placement') === 'placement'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-black shadow-2xs ring-1 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  <div className="text-[11px] font-bold">Dedicated Placements</div>
                  <div className="text-[9px] text-slate-500 mt-0.5">Assign sections via Drag & Drop board</div>
                </button>
              </div>
              <p className="text-[10px] text-slate-500 italic">
                Each page is treated separately: Column 1 and Column 2 flow independently inside each printable page sheet.
              </p>
            </div>
          )}

          {/* 5. Column Gap & Column Divider Line */}
          {style.pageColumns && style.pageColumns !== 'single' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-200/70">
              <div>
                <span className="text-[11px] font-bold text-slate-600 block mb-1">Column Gutter (Gap)</span>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { id: 'sm', label: 'Tight', px: '12px' },
                    { id: 'md', label: 'Normal', px: '16px' },
                    { id: 'lg', label: 'Wide', px: '24px' },
                    { id: 'xl', label: 'Max', px: '32px' },
                  ].map((cg) => (
                    <button
                      key={cg.id}
                      type="button"
                      onClick={() => updateStyle({ columnGap: cg.id as ColumnGap })}
                      className={`py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer text-center ${
                        (style.columnGap || 'md') === cg.id
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                      }`}
                    >
                      {cg.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold text-slate-600 block mb-1">Between-Column Divider</span>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { id: 'none', label: 'None' },
                    { id: 'solid', label: 'Solid' },
                    { id: 'dashed', label: 'Dashed' },
                    { id: 'dotted', label: 'Dotted' },
                  ].map((cd) => (
                    <button
                      key={cd.id}
                      type="button"
                      onClick={() => updateStyle({ columnDivider: cd.id as ColumnDivider })}
                      className={`py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer text-center ${
                        (style.columnDivider || 'none') === cd.id
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                      }`}
                    >
                      {cd.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      )}

      {/* 9. Profile Photo & Avatar Studio Suite */}
      {(studioTab === 'all' || studioTab === 'avatar') && (
        <div className="space-y-3.5 bg-slate-50/70 p-3.5 rounded-2xl border border-slate-200/90">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <User className="w-4 h-4 text-blue-600" />
            <span>Profile Photo & Avatar Studio</span>
          </label>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 capitalize">
            {style.photoShape || 'circle'}
          </span>
        </div>

        {/* 1. Shape Selector */}
        <div className="grid grid-cols-4 gap-1.5 text-xs">
          {[
            { id: 'circle', label: 'Circle' },
            { id: 'rounded', label: 'Rounded' },
            { id: 'square', label: 'Square' },
            { id: 'hidden', label: 'Hide Photo' },
          ].map((ps) => (
            <button
              key={ps.id}
              type="button"
              onClick={() => updateStyle({ photoShape: ps.id as PhotoShape })}
              className={`py-2 px-1 text-center rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                (style.photoShape || 'circle') === ps.id
                  ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              {ps.label}
            </button>
          ))}
        </div>

        {style.photoShape !== 'hidden' && (
          <div className="space-y-3 pt-2 border-t border-slate-200/80">
            {/* 2. Avatar Size Presets & Numeric Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-600">Avatar Scale</span>
                <span className="font-mono text-xs font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                  {style.customAvatarSizePx || (style.avatarSize === 'sm' ? 64 : style.avatarSize === 'lg' ? 112 : style.avatarSize === 'xl' ? 144 : 88)}px
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: 'sm', label: 'Small', px: 64 },
                  { id: 'md', label: 'Medium', px: 88 },
                  { id: 'lg', label: 'Large', px: 112 },
                  { id: 'xl', label: 'XL', px: 144 },
                ].map((as) => (
                  <button
                    key={as.id}
                    type="button"
                    onClick={() => updateStyle({ avatarSize: as.id as AvatarSize, customAvatarSizePx: as.px })}
                    className={`py-1 text-[11px] font-bold rounded-lg border transition-all cursor-pointer ${
                      (style.customAvatarSizePx ? style.customAvatarSizePx === as.px : (style.avatarSize || 'md') === as.id)
                        ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                    }`}
                  >
                    {as.label}
                  </button>
                ))}
              </div>
              <input
                type="range"
                min="48"
                max="160"
                step="4"
                value={style.customAvatarSizePx || (style.avatarSize === 'sm' ? 64 : style.avatarSize === 'lg' ? 112 : style.avatarSize === 'xl' ? 144 : 88)}
                onChange={(e) => updateStyle({ customAvatarSizePx: parseInt(e.target.value, 10) })}
                className="w-full accent-blue-600 cursor-pointer pt-1"
              />
            </div>

            {/* 3. Border Thickness & Border Color Tone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-slate-100">
              <div>
                <span className="text-[11px] font-bold text-slate-600 block mb-1">Border Width</span>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { id: 'none', label: 'None' },
                    { id: 'thin', label: '2px' },
                    { id: 'medium', label: '3px' },
                    { id: 'thick', label: '4px' },
                  ].map((bw) => (
                    <button
                      key={bw.id}
                      type="button"
                      onClick={() => updateStyle({ avatarBorderWidth: bw.id as AvatarBorderWidth })}
                      className={`py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer text-center ${
                        (style.avatarBorderWidth || 'medium') === bw.id
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                      }`}
                    >
                      {bw.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold text-slate-600 block mb-1">Border Tint</span>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { id: 'primary', label: 'Brand' },
                    { id: 'white', label: 'White' },
                    { id: 'slate', label: 'Slate' },
                    { id: 'none', label: 'Clear' },
                  ].map((bc) => (
                    <button
                      key={bc.id}
                      type="button"
                      onClick={() => updateStyle({ avatarBorderColor: bc.id as AvatarBorderColor })}
                      className={`py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer text-center ${
                        (style.avatarBorderColor || 'primary') === bc.id
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                      }`}
                    >
                      {bc.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Professional Photo Filter */}
            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <span className="text-[11px] font-bold text-slate-700 block">Color & Lighting Filter</span>
              <div className="grid grid-cols-5 gap-1 text-xs">
                {[
                  { id: 'none', label: 'Natural' },
                  { id: 'grayscale', label: 'B & W' },
                  { id: 'warm', label: 'Warm' },
                  { id: 'cool', label: 'Cool' },
                  { id: 'contrast', label: 'Crisp' },
                  { id: 'sepia', label: 'Sepia' },
                  { id: 'vintage', label: 'Vintage' },
                  { id: 'dramatic', label: 'Dramatic' },
                  { id: 'noir', label: 'Noir' },
                  { id: 'vivid', label: 'Vivid' },
                ].map((flt) => (
                  <button
                    key={flt.id}
                    type="button"
                    onClick={() => updateStyle({ avatarFilter: flt.id as AvatarFilter })}
                    className={`py-1 px-1 rounded-lg border text-[10px] font-bold transition-all cursor-pointer text-center ${
                      (style.avatarFilter || 'none') === flt.id
                        ? 'border-blue-600 bg-blue-50 text-blue-900 font-black shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                    }`}
                  >
                    {flt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Avatar Elevation / Shadow */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-600">Shadow Elevation</span>
              <div className="flex gap-1 text-xs">
                {[
                  { id: 'none', label: 'Flat' },
                  { id: 'sm', label: 'Subtle' },
                  { id: 'md', label: 'Medium' },
                  { id: 'lg', label: 'Deep' },
                ].map((sh) => (
                  <button
                    key={sh.id}
                    type="button"
                    onClick={() => updateStyle({ avatarShadow: sh.id as AvatarShadow })}
                    className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                      (style.avatarShadow || 'sm') === sh.id
                        ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                    }`}
                  >
                    {sh.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      )}

      {/* 10. Date Badges & Additional Toggles */}
      {(studioTab === 'all' || studioTab === 'components') && (
        <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-blue-600" />
              <span>Timeline Date Badges</span>
            </span>
            <button
              type="button"
              onClick={() => updateStyle({ showDateBadges: style.showDateBadges === false ? true : false })}
              className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                style.showDateBadges !== false
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-white text-slate-500 border-slate-200'
              }`}
            >
              {style.showDateBadges !== false ? 'Pill Badges ✓' : 'Inline Plain Text'}
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-200">
            <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
              Page Numbering
            </span>
            <button
              type="button"
              onClick={() => updateStyle({ showPageNumbers: !style.showPageNumbers })}
              className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                style.showPageNumbers
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-white text-slate-500 border-slate-200'
              }`}
            >
              {style.showPageNumbers ? 'Page Numbers On' : 'Hidden'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
