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
  AlignLeft,
  AlignCenter,
  AlignRight,
  Layers,
  Sparkles,
  Calendar,
  User,
  Zap,
  Columns,
  Maximize2,
  Minimize2,
  CaseSensitive,
  Frame,
  Split,
  ArrowLeftRight,
  SlidersHorizontal,
  Award,
} from 'lucide-react';
import { getTemplatePreset, getDefaultSectionColumnsForMode } from '@/lib/data/templatePresets';
import { FontDropdown, FontOption } from './FontDropdown';
import { getContrastSafeColor, isDarkPaper } from '@/lib/utils/templateHelpers';
import {
  PAGE_BACKGROUND_PRESETS,
  PAGE_BACKGROUND_CATEGORIES,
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

  type StudioTab = 'all' | 'header' | 'colors' | 'columns' | 'background' | 'typography' | 'spacing' | 'components';
  const [studioTab, setStudioTab] = useState<StudioTab>('all');
  const [bgCategoryFilter, setBgCategoryFilter] = useState<string>('all');

  return (
    <div className="studio-customizer space-y-6 pb-12 text-slate-800">
      {/* 1. Studio Suite Category Filter Switcher Bar */}
      <div className="sticky top-0 z-20 -mx-4 px-4 py-2.5 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs font-bold">
          {[
            { id: 'all', label: 'All Studio', icon: <Sparkles className="w-3.5 h-3.5 text-blue-600" /> },
            { id: 'header', label: 'Header & Photo', icon: <User className="w-3.5 h-3.5 text-cyan-600" />, badge: 'Layout' },
            { id: 'colors', label: 'Colors & Canvas', icon: <Palette className="w-3.5 h-3.5 text-blue-600" />, badge: 'Base' },
            { id: 'columns', label: 'Page Columns', icon: <Columns className="w-3.5 h-3.5 text-purple-600" />, badge: 'Word' },
            { id: 'background', label: 'Cover & Frames', icon: <Frame className="w-3.5 h-3.5 text-rose-600" />, badge: 'Margin' },
            { id: 'typography', label: 'Fonts & Text', icon: <Type className="w-3.5 h-3.5 text-emerald-600" />, badge: `${currentFonts.length}` },
            { id: 'spacing', label: 'Spacing & Margins', icon: <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" /> },
            { id: 'components', label: 'Cards & Elements', icon: <Layers className="w-3.5 h-3.5 text-cyan-600" /> },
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
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                      active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Template Signature & Quick Revert */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-4 flex items-center justify-between gap-3 shadow-xs border border-slate-700/50">
        <div className="space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Active Designer Signature
          </span>
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-black text-white">{activePreset.name}</h3>
            <span className="text-[9px] px-2 py-0.5 rounded-md font-mono bg-blue-500/30 text-blue-300 font-bold border border-blue-400/30 uppercase">
              {activePreset.archetype}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={resetToTemplateDefaults}
          className="flex items-center gap-1.5 text-xs text-blue-300 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl transition-all cursor-pointer font-bold border border-white/10 shadow-2xs"
          title="Restore this template's original designer colors, fonts, and controls"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Signature</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* SUITE 1: 🎨 COLORS & CANVAS SUITE (Blue / Indigo)                          */}
      {/* ========================================================================= */}
      {(studioTab === 'all' || studioTab === 'colors') && (
        <section className="border-s-4 border-s-blue-600 bg-white border border-slate-200/90 shadow-2xs rounded-2xl p-4 sm:p-5 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-black text-blue-950 uppercase tracking-wider">
                  Colors & Canvas Suite
                </h3>
                <p className="text-[11px] text-slate-500">
                  Paper tone canvas, brand palette, and 1-click page calibration
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
              Palette
            </span>
          </div>

          {/* 1.2 Paper Tone / Reading Canvas */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-blue-600" />
                <span>Paper Tone & Canvas Surface</span>
              </span>
              <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full capitalize">
                {style.paperTone || 'white'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              The high-contrast reading surface of your resume. Stays crisp even when outer covers are active.
            </p>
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

          {/* 1.3 Primary Brand Color & Accent Tone */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-blue-600" />
                <span>Primary Brand Color</span>
              </span>
              <div className="flex items-center gap-2">
                {isDarkPaper(style) && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                    Auto-Contrast
                  </span>
                )}
                <span className="text-[11px] font-mono font-bold uppercase text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                  {style.primaryColor || '#1e40af'}
                </span>
              </div>
            </div>

            {/* Categorized Designer Palettes */}
            <div className="space-y-1.5">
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

            {/* Custom Brand & Accent Pickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
              <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200">
                <span className="text-[11px] font-bold text-slate-600">Custom Brand Color</span>
                <label className="h-7 px-2.5 rounded-lg border border-slate-300 cursor-pointer flex items-center gap-1.5 shadow-2xs bg-white hover:border-slate-400">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-slate-300"
                    style={{ backgroundColor: style.primaryColor || '#1e40af' }}
                  />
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

              <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200">
                <span className="text-[11px] font-bold text-slate-600">Secondary Accent</span>
                <label className="h-7 px-2.5 rounded-lg border border-slate-300 cursor-pointer flex items-center gap-1.5 shadow-2xs bg-white hover:border-slate-400">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-slate-300"
                    style={{ backgroundColor: style.accentColor || '#64748b' }}
                  />
                  <input
                    type="color"
                    value={style.accentColor || '#64748b'}
                    onChange={(e) => updateStyle({ accentColor: e.target.value })}
                    className="opacity-0 w-0 h-0 cursor-pointer absolute"
                  />
                  <span className="text-[11px] font-mono font-bold uppercase text-slate-700">
                    {style.accentColor || '#64748b'}
                  </span>
                </label>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SUITE 2: 🏛️ PAGE COLUMNS SUITE (Violet / Purple)                            */}
      {/* ========================================================================= */}
      {(studioTab === 'all' || studioTab === 'columns') && (
        <section className="border-s-4 border-s-purple-600 bg-white border border-slate-200/90 shadow-2xs rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-xl border border-purple-100">
                <Columns className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-black text-purple-950 uppercase tracking-wider">
                  Page Columns Architecture
                </h3>
                <p className="text-[11px] text-slate-500">
                  Word-like page columns, sidebar ratios, and multi-column flow modes
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 capitalize">
              {style.pageColumns || 'single'}
            </span>
          </div>

          {/* 2.1 Column Presets */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-700 block">Page Column Layout</span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-xs">
              {[
                { id: 'single', label: '1 Column', sub: '100% Full' },
                { id: 'two-equal', label: '2 Equal', sub: '50% / 50%' },
                { id: 'two-left-sidebar', label: 'Left Sidebar', sub: '33% / 67%' },
                { id: 'two-right-sidebar', label: 'Right Sidebar', sub: '67% / 33%' },
                { id: 'three-column', label: '3 Columns', sub: 'Tri-Split' },
              ].map((col) => {
                const isSelected = (style.pageColumns || 'single') === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => {
                      const count = col.id === 'single' ? 1 : col.id === 'three-column' ? 3 : 2;
                      const ratio =
                        col.id === 'two-left-sidebar'
                          ? 33
                          : col.id === 'two-right-sidebar'
                          ? 67
                          : col.id === 'two-equal'
                          ? 50
                          : 100;
                      updateStyle({
                        pageColumns: col.id as PageColumns,
                        columnCount: count as any,
                        columnSizeRatio: ratio,
                      });
                      useResumeStore.getState().setSectionColumns(getDefaultSectionColumnsForMode(col.id as PageColumns));
                    }}
                    className={`py-2 px-1 text-center rounded-xl border text-[11px] font-bold transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-purple-600 bg-purple-50 text-purple-950 shadow-2xs font-black ring-1 ring-purple-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <span>{col.label}</span>
                    <span className="text-[9px] text-slate-400 font-normal mt-0.5">{col.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2.2 Interactive Column Width Ratio Slider */}
          {style.pageColumns && style.pageColumns !== 'single' && (
            <div className="p-3 bg-purple-50/50 rounded-xl border border-purple-100 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-purple-950">Column Width Proportions</span>
                <span className="font-mono font-bold text-purple-800 bg-white px-2 py-0.5 rounded border border-purple-200">
                  {`Col 1: ${style.columnSizeRatio || (style.pageColumns === 'two-left-sidebar' ? 33 : style.pageColumns === 'two-right-sidebar' ? 67 : 50)}% | Col 2: ${100 - (style.columnSizeRatio || (style.pageColumns === 'two-left-sidebar' ? 33 : style.pageColumns === 'two-right-sidebar' ? 67 : 50))}%`}
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="80"
                step="2"
                value={
                  style.columnSizeRatio ||
                  (style.pageColumns === 'two-left-sidebar' ? 33 : style.pageColumns === 'two-right-sidebar' ? 67 : 50)
                }
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  updateStyle({
                    columnSizeRatio: val,
                    pageColumns:
                      val < 42
                        ? 'two-left-sidebar'
                        : val > 58
                        ? 'two-right-sidebar'
                        : 'two-equal',
                  });
                }}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>
          )}

          {/* 2.3 Flow Mode & Divider Styling */}
          {style.pageColumns && style.pageColumns !== 'single' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100">
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-600 block">Multi-Column Flow</span>
                <div className="grid grid-cols-2 gap-1 text-xs">
                  <button
                    type="button"
                    onClick={() => updateStyle({ columnFlowMode: 'placement' })}
                    className={`py-1 text-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                      (style.columnFlowMode || 'placement') === 'placement'
                        ? 'border-purple-600 bg-purple-600 text-white shadow-2xs'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Structured
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStyle({ columnFlowMode: 'continuous-flow' })}
                    className={`py-1 text-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                      style.columnFlowMode === 'continuous-flow'
                        ? 'border-purple-600 bg-purple-600 text-white shadow-2xs'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Continuous Flow
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-600 block">Column Divider Rule</span>
                <div className="grid grid-cols-4 gap-1 text-xs">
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
                      className={`py-1 text-center rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                        (style.columnDivider || 'none') === cd.id
                          ? 'border-purple-600 bg-purple-50 text-purple-900 font-black'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {cd.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ========================================================================= */}
      {/* SUITE 3: 🖼️ COVER FRAMES & MARGINS (Rose / Pink)                           */}
      {/* ========================================================================= */}
      {(studioTab === 'all' || studioTab === 'background') && (
        <section className="border-s-4 border-s-rose-600 bg-white border border-slate-200/90 shadow-2xs rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-rose-50 text-rose-600 rounded-xl border border-rose-100">
                <Frame className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-black text-rose-950 uppercase tracking-wider">
                  Cover & Margin Frames Suite
                </h3>
                <p className="text-[11px] text-slate-500">
                  Decorative patterns and architectural vector frames outside printable content
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
              Isolated
            </span>
          </div>

          {/* 3.1 Category Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
            {[
              { id: 'all', label: 'All Covers' },
              { id: 'abstract', label: 'Abstract' },
              { id: 'nature', label: 'Nature' },
              { id: 'ocean', label: 'Ocean' },
              { id: 'solid', label: 'Solid Border' },
              { id: 'gradient', label: 'Gradients' },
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

          {/* 3.2 Preset Swatches Grid */}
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
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Clean Paper</span>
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

          {/* 3.3 Margin Vector Frame Style Selector */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Margin Vector Frame Style</span>
              <span className="text-[10px] text-slate-500">Vector SVG frame in margin</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'none', label: 'None' },
                { id: 'full-border', label: 'Single Border' },
                { id: 'double-frame', label: 'Double Frame' },
                { id: 'corner-accents', label: 'Corner Accents' },
                { id: 'diploma', label: 'Diploma' },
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

            {/* Frame Stroke Width & Color Controls (when a frame is active) */}
            {style.pageFrameStyle && style.pageFrameStyle !== 'none' && (
              <div className="pt-2.5 mt-2.5 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-600">Frame Stroke Thickness</span>
                  <div className="flex items-center gap-1">
                    {[
                      { id: 'thin', label: 'Thin' },
                      { id: 'medium', label: 'Medium' },
                      { id: 'thick', label: 'Thick' },
                    ].map((w) => {
                      const active = (style.pageFrameWidth || 'medium') === w.id;
                      return (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => updateStyle({ pageFrameWidth: w.id as 'thin' | 'medium' | 'thick' })}
                          className={`px-2 py-0.5 rounded text-[11px] font-bold border transition-all cursor-pointer ${
                            active
                              ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {w.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-600">Frame Vector Color</span>
                  <div className="flex items-center gap-1.5">
                    {[
                      { color: style.primaryColor || '#1e40af', label: 'Brand' },
                      { color: '#334155', label: 'Slate' },
                      { color: '#1e3a8a', label: 'Navy' },
                      { color: '#d97706', label: 'Gold' },
                      { color: '#059669', label: 'Emerald' },
                      { color: '#991b1b', label: 'Crimson' },
                    ].map((sw) => {
                      const isSelected = (style.pageFrameColor || style.primaryColor || '#1e40af') === sw.color;
                      return (
                        <button
                          key={sw.color}
                          type="button"
                          onClick={() => updateStyle({ pageFrameColor: sw.color })}
                          title={sw.label}
                          className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${
                            isSelected ? 'ring-2 ring-rose-500 scale-110 shadow-xs' : 'border-slate-300 hover:scale-105'
                          }`}
                          style={{ backgroundColor: sw.color }}
                        />
                      );
                    })}
                    <input
                      type="color"
                      value={style.pageFrameColor || style.primaryColor || '#1e40af'}
                      onChange={(e) => updateStyle({ pageFrameColor: e.target.value })}
                      className="w-5 h-5 rounded cursor-pointer border border-slate-300 p-0"
                      title="Custom Color"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SUITE 4: 🔤 TYPOGRAPHY & FONT STUDIO (Emerald / Teal)                      */}
      {/* ========================================================================= */}
      {(studioTab === 'all' || studioTab === 'typography') && (
        <section className="border-s-4 border-s-emerald-600 bg-white border border-slate-200/90 shadow-2xs rounded-2xl p-4 sm:p-5 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
                <Type className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-black text-emerald-950 uppercase tracking-wider">
                  Typography & Font Studio
                </h3>
                <p className="text-[11px] text-slate-500">
                  Body font, heading pairings, and precise typographic scales
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {currentFonts.length} Fonts
            </span>
          </div>

          {/* 4.1 Document Language & Direction */}
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.documentLanguage}</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900">
                {language === 'ar' ? 'RTL • عربي' : 'LTR • Latin'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'en', label: 'English', sub: 'LTR • Latin' },
                { id: 'fr', label: 'Français', sub: 'LTR • Latin' },
                { id: 'ar', label: 'العربية', sub: 'RTL • عربي' },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLanguage(l.id as ResumeLanguage)}
                  className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                    language === l.id
                      ? 'border-emerald-600 bg-white text-emerald-950 shadow-2xs ring-2 ring-emerald-500/20 font-black'
                      : 'border-emerald-200/80 bg-white/70 text-slate-700 font-semibold hover:border-emerald-300'
                  }`}
                >
                  <div className="text-xs font-bold">{l.label}</div>
                  <div className="text-[10px] text-slate-500">{l.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 4.2 Body & Heading Fonts */}
          <div className="space-y-3.5">
            <div>
              <FontDropdown
                label="Primary Body Font"
                subLabel="Used across paragraphs, descriptions, and metadata"
                fonts={currentFonts}
                selectedFontId={activeBodyFont}
                onSelect={(fontId) => updateStyle({ fontFamily: fontId })}
                onPreviewChange={(previewFontId) => {
                  updateStyle({ fontFamily: previewFontId || activeBodyFont });
                }}
              />
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Heading Font Pair</span>
                <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!style.headingFontFamily}
                    onChange={(e) => {
                      if (e.target.checked) {
                        updateStyle({ headingFontFamily: undefined });
                      } else {
                        updateStyle({ headingFontFamily: activeBodyFont });
                      }
                    }}
                    className="w-3.5 h-3.5 accent-emerald-600 rounded cursor-pointer"
                  />
                  <span>Inherit from body font</span>
                </label>
              </div>
              <FontDropdown
                label="Heading Typography"
                subLabel={!style.headingFontFamily ? `Inheriting from body (${activeBodyFont})` : 'Selected heading font'}
                fonts={currentFonts}
                selectedFontId={style.headingFontFamily || activeBodyFont}
                disabled={!style.headingFontFamily}
                onSelect={(fontId) => updateStyle({ headingFontFamily: fontId })}
                onPreviewChange={(previewFontId) => {
                  if (style.headingFontFamily) {
                    updateStyle({ headingFontFamily: previewFontId || style.headingFontFamily });
                  }
                }}
              />
            </div>
          </div>

          {/* 4.3 Typography Scale Sliders */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            {/* Font Size */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-slate-700">Body Font Size</span>
                <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {style.customFontSizePx || (style.fontSize === 'sm' ? 12 : style.fontSize === 'lg' ? 15 : 13.5)}px
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="18"
                step="0.5"
                value={style.customFontSizePx || (style.fontSize === 'sm' ? 12 : style.fontSize === 'lg' ? 15 : 13.5)}
                onChange={(e) => updateStyle({ customFontSizePx: parseFloat(e.target.value) })}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            {/* Line Height */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-slate-700">Line Height (Leading)</span>
                <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {style.customLineHeight || (style.lineHeight === 'tight' ? 1.25 : style.lineHeight === 'relaxed' ? 1.75 : 1.45)}
                </span>
              </div>
              <input
                type="range"
                min="1.1"
                max="2.1"
                step="0.05"
                value={style.customLineHeight || (style.lineHeight === 'tight' ? 1.25 : style.lineHeight === 'relaxed' ? 1.75 : 1.45)}
                onChange={(e) => updateStyle({ customLineHeight: parseFloat(e.target.value) })}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SUITE 5: 📐 SPACING, DENSITY & GEOMETRY (Amber / Orange)                  */}
      {/* ========================================================================= */}
      {(studioTab === 'all' || studioTab === 'spacing') && (
        <section className="border-s-4 border-s-amber-600 bg-white border border-slate-200/90 shadow-2xs rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-black text-amber-950 uppercase tracking-wider">
                  Spacing & Margin Geometry
                </h3>
                <p className="text-[11px] text-slate-500">
                  Vertical section density, page margins, and paper format standard
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
              Density
            </span>
          </div>

          {/* 5.1 Vertical Section Density */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-slate-800">Vertical Section Spacing</span>
              <span className="font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                {style.customSectionGapPx || (style.density === 'compact' ? 10 : style.density === 'spacious' ? 24 : 16)}px
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              {[
                { id: 'compact', label: 'Compact', px: 10 },
                { id: 'normal', label: 'Normal', px: 16 },
                { id: 'spacious', label: 'Spacious', px: 24 },
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => updateStyle({ density: d.id as Density, customSectionGapPx: d.px })}
                  className={`py-1.5 text-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                    (style.customSectionGapPx ? style.customSectionGapPx === d.px : (style.density || 'normal') === d.id)
                      ? 'border-amber-600 bg-amber-50 text-amber-950 shadow-2xs font-black'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
            <input
              type="range"
              min="6"
              max="36"
              step="2"
              value={style.customSectionGapPx || (style.density === 'compact' ? 10 : style.density === 'spacious' ? 24 : 16)}
              onChange={(e) => updateStyle({ customSectionGapPx: parseInt(e.target.value, 10) })}
              className="w-full accent-amber-600 cursor-pointer pt-1"
            />
          </div>

          {/* 5.2 Page Margins */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-slate-800">Page Margins (Padding)</span>
              <span className="font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                {style.customMarginMm || (style.pageMargin === 'compact' ? 8 : style.pageMargin === 'spacious' ? 20 : 14)}mm
              </span>
            </div>
            <input
              type="range"
              min="6"
              max="26"
              step="1"
              value={style.customMarginMm || (style.pageMargin === 'compact' ? 8 : style.pageMargin === 'spacious' ? 20 : 14)}
              onChange={(e) => updateStyle({ customMarginMm: parseInt(e.target.value, 10) })}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </div>

          {/* 5.3 Paper Sheet Standard Format */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
            <div>
              <span className="text-[11px] font-bold text-slate-700 block mb-1">Paper Sheet Standard</span>
              <div className="grid grid-cols-2 gap-1 text-xs">
                {[
                  { id: 'a4', label: 'A4 Global' },
                  { id: 'letter', label: 'US Letter' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => updateStyle({ paperFormat: p.id as PaperFormat })}
                    className={`py-1.5 text-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                      (style.paperFormat || 'a4') === p.id
                        ? 'border-amber-600 bg-amber-50 text-amber-950 font-black'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-700 block mb-1">Page Numbers</span>
              <button
                type="button"
                onClick={() => updateStyle({ showPageNumbers: !style.showPageNumbers })}
                className={`w-full py-1.5 text-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                  style.showPageNumbers
                    ? 'border-amber-600 bg-amber-50 text-amber-950 font-black'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                {style.showPageNumbers ? 'Page Numbers ✓' : 'Hidden'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SUITE 6: 🧩 HEADER, AVATAR & COMPONENTS (Cyan / Sky)                       */}
      {/* ========================================================================= */}
      {(studioTab === 'all' || studioTab === 'header' || studioTab === 'components') && (
        <section className="border-s-4 border-s-cyan-600 bg-white border border-slate-200/90 shadow-2xs rounded-2xl p-4 sm:p-5 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-cyan-50 text-cyan-600 rounded-xl border border-cyan-100">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-black text-cyan-950 uppercase tracking-wider">
                  Personal Information & Avatar Suite
                </h3>
                <p className="text-[11px] text-slate-500">
                  Header layout architecture, photo framing, filters, and cards
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800">
              Header
            </span>
          </div>

          {/* 6.1 Personal Information Layout & Direction */}
          <div className="space-y-2.5 bg-cyan-50/40 p-3.5 rounded-xl border border-cyan-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-cyan-950 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cyan-600" />
                <span>Personal Information Layout & Direction</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 capitalize">
                {style.headerLayout || style.personalInfoLayout || 'classic'}
              </span>
            </div>
            <p className="text-[11px] text-slate-600">
              Choose how your personal information, name, professional title, and contacts are arranged in the header.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-xs pt-1">
              {[
                { id: 'classic', label: 'Classic', sub: 'Photo + Title' },
                { id: 'split', label: 'Split', sub: 'Name & Contact' },
                { id: 'banner', label: 'Banner', sub: 'High Contrast' },
                { id: 'centered', label: 'Centered', sub: 'Balanced Axis' },
                { id: 'compact-inline', label: 'Compact', sub: '1-Line Flow' },
              ].map((hl) => {
                const isSelected = (style.headerLayout || style.personalInfoLayout || 'classic') === hl.id;
                return (
                  <button
                    key={hl.id}
                    type="button"
                    onClick={() =>
                      updateStyle({
                        headerLayout: hl.id as HeaderLayout,
                        personalInfoLayout: hl.id as any,
                      })
                    }
                    className={`py-2 px-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer text-center flex flex-col items-center justify-center ${
                      isSelected
                        ? 'border-cyan-600 bg-white text-cyan-950 shadow-2xs font-black ring-2 ring-cyan-500/20'
                        : 'border-cyan-200/80 bg-white/70 hover:border-cyan-300 text-slate-700'
                    }`}
                  >
                    <span className="text-[11px] font-bold">{hl.label}</span>
                    <span className="text-[9px] text-slate-400 font-normal mt-0.5">{hl.sub}</span>
                  </button>
                );
              })}
            </div>

            {/* Header Text Reading Direction */}
            <div className="pt-2.5 border-t border-cyan-100 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                <ArrowLeftRight className="w-3.5 h-3.5 text-slate-500" />
                <span>Text Reading Direction</span>
              </span>
              <div className="grid grid-cols-3 gap-1 text-[11px] font-bold">
                {[
                  { id: 'auto', label: 'Auto (Lang)' },
                  { id: 'ltr', label: 'LTR (Left)' },
                  { id: 'rtl', label: 'RTL (Right)' },
                ].map((d) => {
                  const isSelected = (style.personalInfoDirection || 'auto') === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => updateStyle({ personalInfoDirection: d.id as any })}
                      className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-cyan-600 bg-cyan-600 text-white font-black shadow-2xs'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 6.2 Profile Photo & Avatar Studio */}
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-cyan-600" />
                <span>Profile Photo & Avatar Studio</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 capitalize">
                {style.photoShape || 'circle'}
              </span>
            </div>

            {/* Shape */}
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
                  className={`py-1.5 text-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                    (style.photoShape || 'circle') === ps.id
                      ? 'border-cyan-600 bg-cyan-50 text-cyan-950 font-black'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {ps.label}
                </button>
              ))}
            </div>

            {style.photoShape !== 'hidden' && (
              <div className="space-y-3 pt-1">
                {/* Size Scale Slider */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-600">Avatar Scale Size</span>
                    <span className="font-mono text-xs font-bold text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                      {style.customAvatarSizePx || (style.avatarSize === 'sm' ? 64 : style.avatarSize === 'lg' ? 112 : 88)}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min="48"
                    max="160"
                    step="4"
                    value={style.customAvatarSizePx || (style.avatarSize === 'sm' ? 64 : style.avatarSize === 'lg' ? 112 : 88)}
                    onChange={(e) => updateStyle({ customAvatarSizePx: parseInt(e.target.value, 10) })}
                    className="w-full accent-cyan-600 cursor-pointer"
                  />
                </div>

                {/* 10 Pro Color Filters */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-slate-600 block">Color & Lighting Filter</span>
                  <div className="grid grid-cols-5 gap-1 text-[10px]">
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
                        className={`py-1 text-center rounded-md border font-bold transition-all cursor-pointer ${
                          (style.avatarFilter || 'none') === flt.id
                            ? 'border-cyan-600 bg-cyan-100 text-cyan-900 font-black'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        {flt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 6.3 Card Style, Date Badges & Bullets */}
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Card Container Style */}
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-700 block">Card Container Style</span>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1 text-xs">
                  {[
                    { id: 'none', label: 'None' },
                    { id: 'bordered', label: 'Bordered' },
                    { id: 'flat', label: 'Flat' },
                    { id: 'filled', label: 'Filled' },
                    { id: 'elevated', label: 'Elevated' },
                  ].map((cs) => {
                    const isActive =
                      (style.cardStyle || 'bordered') === cs.id ||
                      (cs.id === 'flat' && style.cardStyle === 'flat-minimal') ||
                      (cs.id === 'filled' && style.cardStyle === 'tinted');
                    return (
                      <button
                        key={cs.id}
                        type="button"
                        onClick={() => updateStyle({ cardStyle: cs.id as CardStyle })}
                        className={`py-1 text-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'border-cyan-600 bg-cyan-50 text-cyan-950 font-black'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {cs.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Timeline Date Badges */}
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-700 block">Timeline Date Badges</span>
                <div className="grid grid-cols-2 gap-1 text-xs">
                  <button
                    type="button"
                    onClick={() => updateStyle({ showDateBadges: true })}
                    className={`py-1 text-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                      style.showDateBadges !== false
                        ? 'border-cyan-600 bg-cyan-50 text-cyan-950 font-black'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Pill Badges ✓
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStyle({ showDateBadges: false })}
                    className={`py-1 text-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                      style.showDateBadges === false
                        ? 'border-cyan-600 bg-cyan-50 text-cyan-950 font-black'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Inline Plain
                  </button>
                </div>
              </div>
            </div>

            {/* Bullet Point Icons & Skill Presentation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-700 block">Bullet Symbol</span>
                <div className="grid grid-cols-7 gap-1 text-xs">
                  {[
                    { id: 'none', symbol: '∅', label: 'None' },
                    { id: 'disc', symbol: '•', label: 'Disc' },
                    { id: 'dash', symbol: '—', label: 'Dash' },
                    { id: 'diamond', symbol: '◆', label: 'Diamond' },
                    { id: 'arrow', symbol: '▸', label: 'Arrow' },
                    { id: 'square', symbol: '▪', label: 'Square' },
                    { id: 'star', symbol: '★', label: 'Star' },
                  ].map((b) => {
                    const isActive =
                      (style.bulletStyle || 'disc') === b.id ||
                      (b.id === 'disc' && style.bulletStyle === 'bullet') ||
                      (b.id === 'dash' && style.bulletStyle === 'hyphen');
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => updateStyle({ bulletStyle: b.id as BulletStyle })}
                        title={b.label}
                        className={`py-1 text-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'border-cyan-600 bg-cyan-600 text-white font-black'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {b.symbol}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-700 block">Skills Presentation</span>
                <div className="grid grid-cols-2 gap-1 text-xs">
                  {[
                    { id: 'pills', label: 'Pills' },
                    { id: 'tags', label: 'Tags' },
                    { id: 'dots', label: 'Dots' },
                    { id: 'inline', label: 'Inline' },
                  ].map((sk) => {
                    const isActive =
                      (style.skillDisplay || 'pills') === sk.id ||
                      (sk.id === 'dots' && style.skillDisplay === 'minimal-dots') ||
                      (sk.id === 'inline' && style.skillDisplay === 'inline-comma');
                    return (
                      <button
                        key={sk.id}
                        type="button"
                        onClick={() => updateStyle({ skillDisplay: sk.id as SkillDisplay })}
                        className={`py-1 text-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'border-cyan-600 bg-cyan-50 text-cyan-950 font-black'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {sk.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
