'use client';

import React from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { FontFamily, Density, FontSize } from '@/lib/types/resume';
import { Layout, Palette, Type, Sliders, Check } from 'lucide-react';

const PRESET_COLORS = [
  '#1e40af', // Classic Blue
  '#0f766e', // Teal
  '#047857', // Emerald Green
  '#7c3aed', // Purple
  '#b91c1c', // Ruby Red
  '#0f172a', // Slate / Charcoal
  '#c2410c', // Orange Amber
  '#0369a1', // Sky Cyan
];

export const ThemeCustomizer: React.FC = () => {
  const { templateId, setTemplateId, customization, updateStyle, uiLanguage } = useResumeStore();
  const t = translations[uiLanguage];
  const { style } = customization;

  return (
    <div className="space-y-6">
      {/* 1. Templates */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-2">
          <Layout className="w-4 h-4 text-blue-600" />
          <span>{t.templates}</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'modern', name: t.templateModern, previewClass: 'border-l-4 border-l-blue-600' },
            { id: 'classic', name: t.templateClassic, previewClass: 'border-t-4 border-t-blue-600' },
            { id: 'minimal', name: t.templateMinimal, previewClass: 'border border-slate-400' },
          ].map((tmpl) => (
            <button
              key={tmpl.id}
              onClick={() => setTemplateId(tmpl.id)}
              className={`p-3 text-start rounded-xl border text-xs font-semibold transition-all ${
                templateId === tmpl.id
                  ? 'border-blue-600 bg-blue-50/60 text-blue-900 ring-2 ring-blue-500/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              <div className={`h-8 w-full bg-slate-100 rounded-sm mb-2 ${tmpl.previewClass}`} />
              <span className="block truncate">{tmpl.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Primary Color */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-2">
          <Palette className="w-4 h-4 text-blue-600" />
          <span>{t.primaryColor}</span>
        </label>
        <div className="flex items-center gap-2 flex-wrap mb-3">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              onClick={() => updateStyle({ primaryColor: color })}
              className="w-7 h-7 rounded-full transition-transform hover:scale-110 flex items-center justify-center shadow-xs"
              style={{ backgroundColor: color }}
              title={color}
            >
              {style.primaryColor === color && <Check className="w-4 h-4 text-white stroke-[3]" />}
            </button>
          ))}
          {/* Custom Color Input */}
          <div className="flex items-center gap-2 ms-2">
            <input
              type="color"
              value={style.primaryColor || '#1e40af'}
              onChange={(e) => updateStyle({ primaryColor: e.target.value })}
              className="w-7 h-7 p-0 rounded-full border border-slate-300 cursor-pointer overflow-hidden"
              title="Pick custom color"
            />
            <span className="text-xs font-mono text-slate-500 uppercase">{style.primaryColor}</span>
          </div>
        </div>
      </div>

      {/* 3. Typography */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-2">
          <Type className="w-4 h-4 text-blue-600" />
          <span>{t.typography}</span>
        </label>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {[
            { id: 'cairo', name: 'Cairo (عربي / Latin)', fontClass: 'font-cairo' },
            { id: 'tajawal', name: 'Tajawal (عربي / Latin)', fontClass: 'font-tajawal' },
            { id: 'inter', name: 'Inter (Modern Latin)', fontClass: 'font-inter' },
            { id: 'roboto', name: 'Roboto (Clean)', fontClass: 'font-roboto' },
            { id: 'merriweather', name: 'Merriweather (Serif)', fontClass: 'font-merriweather' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => updateStyle({ fontFamily: f.id as FontFamily })}
              className={`p-2.5 text-start rounded-lg border transition-all ${
                style.fontFamily === f.id
                  ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              } ${f.fontClass}`}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Density & Spacing */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-blue-600" />
          <span>{t.spacingDensity}</span>
        </label>
        <div className="grid grid-cols-3 gap-2 text-xs">
          {[
            { id: 'compact', label: t.densityCompact },
            { id: 'normal', label: t.densityNormal },
            { id: 'spacious', label: t.densitySpacious },
          ].map((d) => (
            <button
              key={d.id}
              onClick={() => updateStyle({ density: d.id as Density })}
              className={`py-2 px-3 text-center rounded-lg border font-semibold transition-all ${
                style.density === d.id
                  ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Font Size Scale */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 block">
          Scale: Base Text Size
        </label>
        <div className="grid grid-cols-3 gap-2 text-xs">
          {[
            { id: 'sm', label: 'Small (Compact)' },
            { id: 'base', label: 'Medium (Standard)' },
            { id: 'lg', label: 'Large (Spaced)' },
          ].map((s) => (
            <button
              key={s.id}
              onClick={() => updateStyle({ fontSize: s.id as FontSize })}
              className={`py-2 px-3 text-center rounded-lg border font-semibold transition-all ${
                style.fontSize === s.id
                  ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

