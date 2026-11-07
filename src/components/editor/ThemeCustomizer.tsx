'use client';

import React from 'react';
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
  PhotoShape,
  Alignment,
  CardStyle,
  SkillDisplay,
  HeaderLayout,
  PaperTone,
  AvatarSize,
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
} from 'lucide-react';
import { getTemplatePreset } from '@/lib/data/templatePresets';
import { getContrastSafeColor, getLuminance, isDarkPaper } from '@/lib/utils/templateHelpers';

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

  // Language-based font library
  const arabicFonts: { id: FontFamily; name: string; fontClass: string; badge: string }[] = [
    { id: 'cairo', name: 'Cairo (Modern Sans)', fontClass: 'font-cairo', badge: 'Geometric Sans' },
    { id: 'tajawal', name: 'Tajawal (Contemporary)', fontClass: 'font-tajawal', badge: 'Clean Sans' },
    { id: 'amiri', name: 'Amiri (Classic Naskh)', fontClass: 'font-amiri', badge: 'Formal Serif' },
    { id: 'almarai', name: 'Almarai (Crisp UI)', fontClass: 'font-almarai', badge: 'High Legibility' },
    { id: 'changa', name: 'Changa (Tech Headline)', fontClass: 'font-changa', badge: 'Headline & Tech' },
  ];

  const latinFonts: { id: FontFamily; name: string; fontClass: string; badge: string }[] = [
    { id: 'inter', name: 'Inter', fontClass: 'font-inter', badge: 'Clean Sans' },
    { id: 'roboto', name: 'Roboto', fontClass: 'font-roboto', badge: 'Geometric Sans' },
    { id: 'merriweather', name: 'Merriweather', fontClass: 'font-merriweather', badge: 'Classic Serif' },
    { id: 'playfair', name: 'Playfair Display', fontClass: 'font-playfair', badge: 'Luxury Serif' },
    { id: 'outfit', name: 'Outfit', fontClass: 'font-outfit', badge: 'Futuristic' },
    { id: 'lora', name: 'Lora', fontClass: 'font-lora', badge: 'Editorial Serif' },
    { id: 'jetbrains', name: 'JetBrains Mono', fontClass: 'font-jetbrains', badge: 'Monospace' },
  ];

  const currentFonts = language === 'ar' ? arabicFonts : latinFonts;

  return (
    <div className="studio-customizer space-y-7 pb-8 text-slate-800">
      {/* 1. Document Language & Direction */}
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
      </div>

      {/* 5. Section Divider Accent Style & Header Line Thickness */}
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

        {/* Thickness Controls */}
        <div className="flex items-center justify-between pt-1">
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

        {/* Card Container Architecture */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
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

      {/* 6. Typography Font Family (Language Dependent) */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Type className="w-4 h-4 text-blue-600" />
            <span>Document Font ({language.toUpperCase()})</span>
          </label>
          <span className="text-[10px] font-semibold text-slate-500">
            {language === 'ar' ? 'Arabic Font Library' : 'Latin Font Library'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {currentFonts.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => updateStyle({ fontFamily: f.id })}
              className={`p-2.5 text-start rounded-xl border transition-all cursor-pointer ${
                style.fontFamily === f.id
                  ? 'border-blue-600 bg-blue-50 text-blue-950 font-bold shadow-2xs ring-1 ring-blue-500/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700 font-medium'
              } ${f.fontClass}`}
            >
              <div className="flex items-center justify-between">
                <span className="truncate text-xs font-bold">{f.name}</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-500 font-sans shrink-0">
                  {f.badge}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 7. Font Size Adjustments (Base Body + Section Headings) */}
      <div className="space-y-3.5">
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

      {/* 8. Page Settings: Margins & Paper Format */}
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
      </div>

      {/* 9. Profile Photo Shape & Avatar Size */}
      <div className="space-y-3">
        <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
          {t.photoStyle} & Avatar Size
        </label>
        <div className="grid grid-cols-4 gap-2 text-xs">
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
              className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                (style.photoShape || 'circle') === ps.id
                  ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              {ps.label}
            </button>
          ))}
        </div>

        {/* Avatar Size */}
        {style.photoShape !== 'hidden' && (
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span>Avatar Size</span>
            </span>
            <div className="flex gap-1">
              {[
                { id: 'sm', label: 'Small' },
                { id: 'md', label: 'Medium' },
                { id: 'lg', label: 'Large' },
                { id: 'xl', label: 'XL' },
              ].map((as) => (
                <button
                  key={as.id}
                  type="button"
                  onClick={() => updateStyle({ avatarSize: as.id as AvatarSize })}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                    (style.avatarSize || 'md') === as.id
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-black'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  {as.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 10. Date Badges & Additional Toggles */}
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
    </div>
  );
};
