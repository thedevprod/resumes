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
  Alignment,
  CardStyle,
  SkillDisplay,
  HeaderLayout,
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
  AlignLeft,
  AlignCenter,
  AlignRight,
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
    {
      id: 'tech',
      category: 'tech',
      name: 'Developer Terminal',
      desc: 'Code Comments & Terminal Aesthetic',
      previewClass: 'bg-slate-900 border-s-4 border-s-emerald-400',
    },
    {
      id: 'elegant',
      category: 'corporate',
      name: 'Academic & Editorial',
      desc: 'Luxury Serif with Symmetrical Rules',
      previewClass: 'border-b-2 border-indigo-700 bg-slate-50',
    },
    {
      id: 'timeline',
      category: 'creative',
      name: 'Visual Timeline',
      desc: 'Connected Chronological Milestones',
      previewClass: 'border-s-4 border-s-teal-600',
    },
    {
      id: 'startup',
      category: 'corporate',
      name: 'Startup & Product',
      desc: 'High-Impact Header & Metric Badges',
      previewClass: 'bg-slate-900 border-t-4 border-t-orange-500',
    },
    { id: 'editorial', category: 'creative', name: 'Editorial', desc: 'Magazine-inspired serif hierarchy', previewClass: 'border-y-4 border-double border-stone-800 bg-stone-50' },
    { id: 'swiss', category: 'corporate', name: 'Swiss Grid', desc: 'Precise red-accent information grid', previewClass: 'border-t-2 border-slate-950' },
    { id: 'monochrome', category: 'creative', name: 'Monochrome', desc: 'High-contrast art direction', previewClass: 'border-y-2 border-black' },
    { id: 'noir', category: 'creative', name: 'Noir', desc: 'Dark leadership profile with gold accents', previewClass: 'bg-slate-950 border-s-4 border-amber-400' },
    { id: 'academic', category: 'corporate', name: 'Academic', desc: 'Formal research and education layout', previewClass: 'border-y border-slate-500 bg-stone-50' },
    { id: 'portfolio', category: 'creative', name: 'Portfolio', desc: 'Cyan studio profile with framed projects', previewClass: 'bg-slate-900 border-b-4 border-cyan-400' },
    { id: 'ats', category: 'corporate', name: 'ATS Focus', desc: 'Plain, searchable, hiring-system friendly', previewClass: 'border-b border-black' },
    { id: 'bold', category: 'creative', name: 'Bold Signal', desc: 'Orange editorial blocks and strong type', previewClass: 'border-s-4 border-orange-500 bg-orange-50' },
    { id: 'zen', category: 'creative', name: 'Zen', desc: 'Quiet whitespace and green details', previewClass: 'border-s-2 border-emerald-500 bg-stone-50' },
    { id: 'metrics', category: 'tech', name: 'Metrics', desc: 'Indigo product profile with skill meters', previewClass: 'bg-indigo-950 border-b-4 border-indigo-400' },
    { id: 'orbit', category: 'tech', name: 'Orbit', desc: 'Violet systems layout with modular cards', previewClass: 'border-s-4 border-violet-500' },
    { id: 'newspaper', category: 'creative', name: 'Newspaper', desc: 'Classic newsroom columns and rules', previewClass: 'border-y-4 border-stone-900 bg-stone-50' },
    { id: 'architect', category: 'creative', name: 'Architect', desc: 'Structured editorial portfolio', previewClass: 'border-s-8 border-stone-900 bg-stone-100' },
    { id: 'consultant', category: 'corporate', name: 'Consultant', desc: 'Teal advisory profile with side rail', previewClass: 'border-b border-teal-700' },
    { id: 'healthcare', category: 'corporate', name: 'Healthcare', desc: 'Calm clinical profile with clear cards', previewClass: 'bg-emerald-700 border-b-4 border-emerald-300' },
    { id: 'legal', category: 'corporate', name: 'Legal', desc: 'Formal serif counsel layout', previewClass: 'border-b-4 border-slate-950' },
    { id: 'film', category: 'creative', name: 'Film', desc: 'Dark red cinematic profile', previewClass: 'bg-zinc-950 border-s-2 border-red-500' },
    { id: 'product', category: 'tech', name: 'Product', desc: 'Product manager profile with modular cards', previewClass: 'bg-slate-50 border border-slate-200' },
    { id: 'research', category: 'corporate', name: 'Research', desc: 'Focused publications and academic hierarchy', previewClass: 'border-b border-slate-900' },
    { id: 'quiet', category: 'creative', name: 'Quiet', desc: 'Soft, restrained whitespace layout', previewClass: 'bg-stone-50 border-s-2 border-slate-400' },
    { id: 'contrast', category: 'creative', name: 'Contrast', desc: 'Black and lime high-impact layout', previewClass: 'bg-black border-b-4 border-lime-300' },
    { id: 'cobalt', category: 'tech', name: 'Cobalt', desc: 'Blue systems profile with side rail', previewClass: 'bg-blue-950 border-b-4 border-blue-400' },
    { id: 'terracotta', category: 'creative', name: 'Terracotta', desc: 'Warm studio resume with strong rules', previewClass: 'border-s-8 border-orange-700 bg-orange-50' },
    { id: 'gridline', category: 'tech', name: 'Gridline', desc: 'Monospaced technical information grid', previewClass: 'border border-cyan-600' },
    { id: 'prism', category: 'creative', name: 'Prism', desc: 'Prismatic creative gradient banner & dual column', previewClass: 'bg-gradient-to-r from-slate-900 to-indigo-900 border-s-4 border-indigo-400' },
    { id: 'aurora', category: 'tech', name: 'Aurora', desc: 'Nordic clean layout with soft emerald highlights', previewClass: 'bg-teal-50 border-s-4 border-teal-500' },
    { id: 'nexus', category: 'tech', name: 'Nexus', desc: 'Connected nodes & data-dense tech layout', previewClass: 'border border-sky-400 bg-slate-50' },
    { id: 'catalyst', category: 'corporate', name: 'Catalyst', desc: 'High-impact operator format with bold metrics', previewClass: 'border-b-4 border-orange-500' },
    { id: 'vanguard', category: 'corporate', name: 'Vanguard', desc: 'Contemporary executive layout with bold left rail', previewClass: 'border-s-6 border-blue-900 bg-slate-50' },
    { id: 'summit', category: 'corporate', name: 'Summit', desc: 'Executive alpine layout with structured dividers', previewClass: 'border-y-2 border-stone-800 bg-[#faf8f5]' },
    { id: 'matrix', category: 'tech', name: 'Matrix', desc: 'Cyber-terminal aesthetic with monospaced accents', previewClass: 'bg-slate-950 border border-emerald-500' },
    { id: 'harmony', category: 'creative', name: 'Harmony', desc: 'Balanced wellness & educator profile with soft curves', previewClass: 'bg-[#fcfaf7] border-s-4 border-emerald-600' },
    { id: 'glacier', category: 'creative', name: 'Glacier', desc: 'Crisp, cool minimalist layout with ice-blue accents', previewClass: 'border-b-4 border-sky-300 bg-white' },
    { id: 'velvet', category: 'creative', name: 'Velvet', desc: 'High-luxury boutique editorial profile', previewClass: 'border-s-4 border-fuchsia-800 bg-[#faf9fa]' },
    { id: 'beacon', category: 'tech', name: 'Beacon', desc: 'Product and engineering leadership layout', previewClass: 'border-2 border-blue-600 bg-blue-50/50' },
    { id: 'ember', category: 'creative', name: 'Ember', desc: 'High-energy warm layout with burnt-orange accents', previewClass: 'bg-gradient-to-r from-orange-500 to-amber-500 text-white' },
    { id: 'quantum', category: 'tech', name: 'Quantum', desc: 'Research & deep-tech layout with formulaic clarity', previewClass: 'border-b-4 border-violet-600 bg-slate-50' },
    { id: 'heritage', category: 'corporate', name: 'Heritage', desc: 'Traditional Ivy-league style with classic double rules', previewClass: 'border-y-4 border-double border-stone-800 bg-[#faf8f2]' },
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
                max="28"
                step="1"
                value={style.customHeadingSizePx || (style.headingSize === 'sm' ? 14 : style.headingSize === 'lg' ? 18 : style.headingSize === 'xl' ? 22 : 16)}
                onChange={(e) => updateStyle({ customHeadingSizePx: parseFloat(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <input
                type="number"
                min="12"
                max="28"
                step="1"
                value={style.customHeadingSizePx || (style.headingSize === 'sm' ? 14 : style.headingSize === 'lg' ? 18 : style.headingSize === 'xl' ? 22 : 16)}
                onChange={(e) => updateStyle({ customHeadingSizePx: parseFloat(e.target.value) || 16 })}
                className="w-14 text-center text-xs font-bold py-1 bg-white border border-slate-300 rounded"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 7. Text Spacing Controls (Line Height & Letter Spacing) */}
      <div className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Text Line Height */}
          <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
                {t.lineSpacing}
              </label>
              <span className="text-xs font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                {(style.customLineHeight || (style.lineHeight === 'tight' ? 1.25 : style.lineHeight === 'relaxed' ? 1.75 : 1.5)).toFixed(2)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-xs mb-2.5">
              {[
                { id: 'tight', label: 'Tight', val: 1.25 },
                { id: 'normal', label: 'Normal', val: 1.5 },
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
                max="2.4"
                step="0.05"
                value={style.customLineHeight || (style.lineHeight === 'tight' ? 1.25 : style.lineHeight === 'relaxed' ? 1.75 : 1.5)}
                onChange={(e) => updateStyle({ customLineHeight: parseFloat(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <input
                type="number"
                min="1.0"
                max="2.4"
                step="0.05"
                value={style.customLineHeight || (style.lineHeight === 'tight' ? 1.25 : style.lineHeight === 'relaxed' ? 1.75 : 1.5)}
                onChange={(e) => updateStyle({ customLineHeight: parseFloat(e.target.value) || 1.5 })}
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
                {(style.customLetterSpacingEm || (style.letterSpacing === 'tight' ? -0.02 : style.letterSpacing === 'wide' ? 0.05 : 0)).toFixed(2)}em
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-xs mb-2.5">
              {[
                { id: 'tight', label: 'Tight', val: -0.02 },
                { id: 'normal', label: 'Normal', val: 0 },
                { id: 'wide', label: 'Wide', val: 0.05 },
              ].map((ls) => (
                <button
                  key={ls.id}
                  type="button"
                  onClick={() => updateStyle({ letterSpacing: ls.id as LetterSpacing, customLetterSpacingEm: ls.val })}
                  className={`py-1.5 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                    (style.customLetterSpacingEm !== undefined ? style.customLetterSpacingEm === ls.val : (style.letterSpacing || 'normal') === ls.id)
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
      <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
            {t.pageMargins} (Precision mm)
          </label>
          <span className="text-xs font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200">
            {(style.customMarginMm || (style.pageMargin === 'compact' ? 10 : style.pageMargin === 'spacious' ? 20 : 15))}mm
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-xs">
          {[
            { id: 'compact', label: '10mm (Compact)', mm: 10 },
            { id: 'normal', label: '15mm (Normal)', mm: 15 },
            { id: 'spacious', label: '20mm (Spacious)', mm: 20 },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => updateStyle({ pageMargin: m.id as PageMargin, customMarginMm: m.mm })}
              className={`py-1.5 px-1 text-center rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                (style.customMarginMm ? style.customMarginMm === m.mm : (style.pageMargin || 'normal') === m.id)
                  ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        {/* Numeric Margin Slider & Input */}
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="5"
            max="35"
            step="1"
            value={style.customMarginMm || (style.pageMargin === 'compact' ? 10 : style.pageMargin === 'spacious' ? 20 : 15)}
            onChange={(e) => updateStyle({ customMarginMm: parseInt(e.target.value, 10) })}
            className="w-full accent-blue-600 cursor-pointer"
          />
          <input
            type="number"
            min="5"
            max="35"
            step="1"
            value={style.customMarginMm || (style.pageMargin === 'compact' ? 10 : style.pageMargin === 'spacious' ? 20 : 15)}
            onChange={(e) => updateStyle({ customMarginMm: parseInt(e.target.value, 10) || 15 })}
            className="w-14 text-center text-xs font-bold py-1 bg-white border border-slate-300 rounded"
          />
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
