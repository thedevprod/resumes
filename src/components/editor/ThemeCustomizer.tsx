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
} from '@/lib/types/resume';
import {
  Layout,
  Palette,
  Type,
  Sliders,
  Check,
  Globe2,
  FileText,
  AlignLeft,
  AlignRight,
  Maximize2,
  UserCheck,
  Sparkles,
} from 'lucide-react';

const PRESET_COLORS = [
  '#1e40af', // Classic Navy Blue
  '#0f766e', // Deep Teal
  '#047857', // Emerald Green
  '#6366f1', // Indigo Violet
  '#7c3aed', // Royal Purple
  '#b91c1c', // Crimson Ruby
  '#0f172a', // Slate / Charcoal
  '#c2410c', // Amber Bronze
  '#0284c7', // Sky Blue
  '#475569', // Steel Graphite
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

  return (
    <div className="space-y-7 pb-8 text-slate-800">
      {/* 1. Document Language & Direction (Moved from Header Bar into Constructor Panel) */}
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
              className={`p-2.5 rounded-xl border text-center transition-all ${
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

      {/* 2. Resume Models & Templates */}
      <div>
        <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Layout className="w-4 h-4 text-blue-600" />
          <span>{t.templates}</span>
        </label>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            {
              id: 'modern',
              name: t.templateModern,
              desc: 'Dual Column with Sidebar',
              previewClass: 'border-s-4 border-s-blue-600',
            },
            {
              id: 'classic',
              name: t.templateClassic,
              desc: 'Timeless Single Column',
              previewClass: 'border-t-4 border-t-blue-600',
            },
            {
              id: 'minimal',
              name: t.templateMinimal,
              desc: 'High Impact Minimalist',
              previewClass: 'border border-slate-400',
            },
          ].map((tmpl) => (
            <button
              key={tmpl.id}
              type="button"
              onClick={() => setTemplateId(tmpl.id)}
              className={`p-3 text-start rounded-xl border transition-all ${
                templateId === tmpl.id
                  ? 'border-blue-600 bg-blue-50/60 text-blue-950 ring-2 ring-blue-500/20 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              <div className={`h-10 w-full bg-slate-100 rounded-md mb-2 ${tmpl.previewClass}`} />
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
              className="w-8 h-8 rounded-full transition-all hover:scale-110 flex items-center justify-center shadow-xs cursor-pointer border border-white"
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
              <span className="text-[10px] font-black text-slate-600">HEX</span>
            </label>
          </div>
        </div>
      </div>

      {/* 4. Section Divider Accent Style */}
      <div>
        <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2.5 block">
          {t.headerStyle}
        </label>
        <div className="grid grid-cols-4 gap-2 text-xs">
          {[
            { id: 'underlined', label: 'Underline' },
            { id: 'left-accent', label: 'Left Accent' },
            { id: 'filled', label: 'Pill Box' },
            { id: 'minimal', label: 'Minimal' },
          ].map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => updateStyle({ headerStyle: h.id as HeaderStyle })}
              className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition-all ${
                (style.headerStyle || 'underlined') === h.id
                  ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              {h.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Typography Font Family */}
      <div>
        <label className="text-xs font-black text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-2">
          <Type className="w-4 h-4 text-blue-600" />
          <span>{t.typography}</span>
        </label>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {[
            { id: 'cairo', name: 'Cairo (عربي / Latin)', fontClass: 'font-cairo', badge: 'Bilingual' },
            { id: 'tajawal', name: 'Tajawal (عربي / Clean)', fontClass: 'font-tajawal', badge: 'Bilingual' },
            { id: 'amiri', name: 'Amiri (عربي / Serif)', fontClass: 'font-amiri', badge: 'Arabic Serif' },
            { id: 'inter', name: 'Inter (Modern Latin)', fontClass: 'font-inter', badge: 'Sans' },
            { id: 'roboto', name: 'Roboto (Geometric)', fontClass: 'font-roboto', badge: 'Sans' },
            { id: 'merriweather', name: 'Merriweather (Classic)', fontClass: 'font-merriweather', badge: 'Serif' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => updateStyle({ fontFamily: f.id as FontFamily })}
              className={`p-2.5 text-start rounded-xl border transition-all ${
                style.fontFamily === f.id
                  ? 'border-blue-600 bg-blue-50 text-blue-950 font-bold shadow-2xs ring-1 ring-blue-500/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700 font-medium'
              } ${f.fontClass}`}
            >
              <div className="flex items-center justify-between">
                <span className="truncate">{f.name}</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-500 font-sans">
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
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all ${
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
          <div className="grid grid-cols-3 gap-1.5 text-xs">
            {[
              { id: 'sm', label: 'Compact' },
              { id: 'base', label: 'Standard' },
              { id: 'lg', label: 'Bold' },
            ].map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => updateStyle({ headingSize: h.id as any })}
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all ${
                  (style.headingSize || 'base') === h.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                {h.label}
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
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all ${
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
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all ${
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
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all ${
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
              { id: 'a4', label: 'A4 (210×297)' },
              { id: 'letter', label: 'US Letter' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => updateStyle({ paperFormat: p.id as PaperFormat })}
                className={`py-2 px-1 text-center rounded-lg border font-bold text-xs transition-all ${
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
              className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition-all ${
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
