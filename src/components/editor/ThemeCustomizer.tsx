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
  PhotoShape,
  TemplateId,
} from '@/lib/types/resume';
import {
  Layout,
  Palette,
  Type,
  Globe2,
  Check,
  Sparkles,
  Layers,
  Sliders,
  Eye,
  EyeOff,
} from 'lucide-react';

const PRESET_COLORS = [
  '#1e40af', // Navy Blue
  '#0f172a', // Executive Charcoal
  '#0f766e', // Deep Teal
  '#047857', // Emerald Green
  '#7c3aed', // Royal Purple
  '#b91c1c', // Crimson Ruby
  '#c2410c', // Amber Bronze
  '#0284c7', // Sky Blue
  '#475569', // Steel Graphite
  '#6366f1', // Indigo Cyber
];

export const ThemeCustomizer: React.FC = () => {
  const {
    templateId,
    setTemplateId,
    language,
    setLanguage,
    customization,
    updateStyle,
    uiLanguage,
  } = useResumeStore();

  const t = translations[uiLanguage];
  const { style } = customization;

  const [modelFilter, setModelFilter] = useState<'all' | 'corporate' | 'tech' | 'creative'>('all');

  const allModels = [
    {
      id: 'modern',
      category: 'tech',
      name: 'Modern Tech',
      desc: 'Dual Column with Accent Sidebar',
      previewClass: 'border-s-4 border-s-blue-600',
    },
    {
      id: 'classic',
      category: 'corporate',
      name: 'Classic Corporate',
      desc: 'Timeless Single Column with Dividers',
      previewClass: 'border-t-4 border-t-blue-600',
    },
    {
      id: 'executive',
      category: 'corporate',
      name: 'Executive Leadership',
      desc: 'Dual-Tone Banner & Strategic Summary',
      previewClass: 'bg-slate-800 border-b-2 border-blue-400',
    },
    {
      id: 'compact',
      category: 'tech',
      name: 'Compact Density',
      desc: 'High-Density 1-Page Engineering Layout',
      previewClass: 'border-b-4 border-b-sky-600',
    },
    {
      id: 'creative',
      category: 'creative',
      name: 'Creative Portfolio',
      desc: 'Vibrant Accent Pillar & Skill Pills',
      previewClass: 'bg-gradient-to-r from-purple-600 to-indigo-700',
    },
    {
      id: 'minimal',
      category: 'creative',
      name: 'Clean Minimalist',
      desc: 'High-Impact Whitespace & Typography',
      previewClass: 'border border-slate-300',
    },
  ];

  const filteredModels =
    modelFilter === 'all'
      ? allModels
      : allModels.filter((m) => m.category === modelFilter);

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
    <div className="space-y-7 pb-8 text-slate-800">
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

      {/* 2. Resume Models Gallery */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Layout className="w-4 h-4 text-blue-600" />
            <span>Resume Models ({allModels.length})</span>
          </label>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[10px] font-bold">
            {[
              { id: 'all', label: 'All' },
              { id: 'corporate', label: 'Corporate' },
              { id: 'tech', label: 'Tech' },
              { id: 'creative', label: 'Creative' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setModelFilter(cat.id as any)}
                className={`px-2 py-0.5 rounded-md transition-all cursor-pointer ${
                  modelFilter === cat.id
                    ? 'bg-white text-blue-700 shadow-2xs font-black'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {filteredModels.map((tmpl) => (
            <button
              key={tmpl.id}
              type="button"
              onClick={() => setTemplateId(tmpl.id)}
              className={`p-2.5 text-start rounded-xl border transition-all cursor-pointer ${
                templateId === tmpl.id
                  ? 'border-blue-600 bg-blue-50/60 text-blue-950 ring-2 ring-blue-500/20 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              <div className={`h-11 w-full rounded-md mb-2 shadow-2xs ${tmpl.previewClass}`} />
              <span className="block text-xs font-black truncate">{tmpl.name}</span>
              <span className="block text-[10px] text-slate-500 truncate mt-0.5">{tmpl.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Primary & Accent Colors */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Palette className="w-4 h-4 text-blue-600" />
            <span>{t.primaryColor}</span>
          </label>
          <span className="text-[11px] font-mono font-bold uppercase text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
            {style.primaryColor}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => updateStyle({ primaryColor: color })}
              className="w-8 h-8 rounded-full transition-all hover:scale-110 flex items-center justify-center shadow-xs cursor-pointer border-2 border-white ring-1 ring-slate-200"
              style={{ backgroundColor: color }}
              title={color}
            >
              {style.primaryColor === color && <Check className="w-4 h-4 text-white stroke-[3]" />}
            </button>
          ))}
          {/* Custom Color Input */}
          <div className="flex items-center gap-1.5 ms-1">
            <label className="w-8 h-8 rounded-full border border-slate-300 cursor-pointer overflow-hidden flex items-center justify-center shadow-2xs bg-white hover:border-slate-400">
              <input
                type="color"
                value={style.primaryColor || '#1e40af'}
                onChange={(e) => updateStyle({ primaryColor: e.target.value })}
                className="opacity-0 w-0 h-0 cursor-pointer"
              />
              <span className="text-[9px] font-black text-slate-600">HEX</span>
            </label>
          </div>
        </div>
      </div>

      {/* 4. Section Divider Accent Style & Header Line Thickness */}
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
      </div>

      {/* 5. Typography Font Family (Language Dependent) */}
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

      {/* 6. Font Size Adjustments (Base Body + Section Headings) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Base Body Size */}
        <div>
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 block truncate">
            {t.fontSizeScale}
          </label>
          <div className="grid grid-cols-3 gap-1.5 text-xs">
            {[
              { id: 'sm', label: 'Small' },
              { id: 'base', label: 'Medium' },
              { id: 'lg', label: 'Large' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => updateStyle({ fontSize: s.id as FontSize })}
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                  style.fontSize === s.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Section Heading Size */}
        <div>
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 block truncate">
            {t.headingSize}
          </label>
          <div className="grid grid-cols-4 gap-1 text-xs">
            {[
              { id: 'sm', label: 'S' },
              { id: 'base', label: 'M' },
              { id: 'lg', label: 'L' },
              { id: 'xl', label: 'XL' },
            ].map((hs) => (
              <button
                key={hs.id}
                type="button"
                onClick={() => updateStyle({ headingSize: hs.id as any })}
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                  (style.headingSize || 'base') === hs.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                {hs.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 7. Text Spacing Controls (Line Height & Letter Spacing) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Text Line Height */}
        <div>
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 block truncate">
            {t.lineSpacing}
          </label>
          <div className="grid grid-cols-3 gap-1.5 text-xs">
            {[
              { id: 'tight', label: 'Tight' },
              { id: 'normal', label: 'Normal' },
              { id: 'relaxed', label: 'Relaxed' },
            ].map((lh) => (
              <button
                key={lh.id}
                type="button"
                onClick={() => updateStyle({ lineHeight: lh.id as LineHeight })}
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                  (style.lineHeight || 'normal') === lh.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                {lh.label}
              </button>
            ))}
          </div>
        </div>

        {/* Letter Spacing */}
        <div>
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 block truncate">
            {t.letterSpacing}
          </label>
          <div className="grid grid-cols-3 gap-1.5 text-xs">
            {[
              { id: 'tight', label: 'Tight' },
              { id: 'normal', label: 'Normal' },
              { id: 'wide', label: 'Wide' },
            ].map((ls) => (
              <button
                key={ls.id}
                type="button"
                onClick={() => updateStyle({ letterSpacing: ls.id as LetterSpacing })}
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                  (style.letterSpacing || 'normal') === ls.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                {ls.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 8. Page Settings: Margins & Paper Format */}
      <div className="grid grid-cols-2 gap-3">
        {/* Page Margins */}
        <div>
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 block truncate">
            {t.pageMargins}
          </label>
          <div className="grid grid-cols-3 gap-1.5 text-xs">
            {[
              { id: 'compact', label: '10mm' },
              { id: 'normal', label: '15mm' },
              { id: 'spacious', label: '20mm' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => updateStyle({ pageMargin: m.id as PageMargin })}
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                  (style.pageMargin || 'normal') === m.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Paper Format */}
        <div>
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2 block truncate">
            {t.paperFormat}
          </label>
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            {[
              { id: 'a4', label: 'A4' },
              { id: 'letter', label: 'Letter' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => updateStyle({ paperFormat: p.id as PaperFormat })}
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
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

      {/* 9. Profile Photo Shape */}
      <div>
        <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2.5 block">
          {t.photoStyle}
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
                  ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              {ps.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
