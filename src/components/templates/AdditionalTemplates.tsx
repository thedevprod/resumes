'use client';

import React from 'react';
import {
  Award,
  Briefcase,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Zap,
  Globe,
  Terminal,
  Cpu,
  Layers,
  Compass,
  Building2,
  Stethoscope,
  Scale,
  Film as FilmIcon,
  Atom,
  Feather,
  Flame,
  Activity,
  FolderGit2,
} from 'lucide-react';
import { ResumeContent, ResumeCustomization, ResumeLanguage, TemplateId } from '@/lib/types/resume';
import { getDir } from '@/lib/utils/fonts';
import {
  getLanguageFillPercentage,
  getSectionTitle,
  getTextSizes,
  getHeaderStyles,
  getMarginStyle,
  getDensityGap,
  getSectionTitleAlignment,
  isSectionHidden,
} from '@/lib/utils/templateHelpers';

export type AdditionalTemplateVariant =
  | 'editorial'
  | 'swiss'
  | 'monochrome'
  | 'noir'
  | 'academic'
  | 'portfolio'
  | 'ats'
  | 'bold'
  | 'zen'
  | 'metrics'
  | 'orbit'
  | 'newspaper'
  | 'architect'
  | 'consultant'
  | 'healthcare'
  | 'legal'
  | 'film'
  | 'product'
  | 'research'
  | 'quiet'
  | 'contrast'
  | 'cobalt'
  | 'terracotta'
  | 'gridline'
  | 'prism'
  | 'aurora'
  | 'nexus'
  | 'catalyst'
  | 'vanguard'
  | 'summit'
  | 'matrix'
  | 'harmony'
  | 'glacier'
  | 'velvet'
  | 'beacon'
  | 'ember'
  | 'quantum'
  | 'heritage';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

interface VariantConfig {
  shell: string;
  header: string;
  headerName: string;
  headerTitle: string;
  section: string;
  card: string;
  muted: string;
  twoColumn: boolean;
  sidebar: string;
  defaultColor: string;
  icon?: React.ComponentType<{ className?: string }>;
}

const variants: Record<AdditionalTemplateVariant, VariantConfig> = {
  editorial: {
    shell: 'bg-stone-50 text-stone-900 font-serif',
    header: 'border-b-4 border-double border-stone-800 pb-6 mb-6',
    headerName: 'text-4xl font-black tracking-tight',
    headerTitle: 'mt-1 text-lg italic text-stone-600',
    section: 'mb-6',
    card: 'border-b border-stone-300 pb-3.5 last:border-0',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#292524',
  },
  swiss: {
    shell: 'bg-white text-slate-950 font-sans',
    header: 'grid grid-cols-12 gap-5 border-b-2 border-slate-950 pb-6 mb-6',
    headerName: 'col-span-8 text-4xl font-black leading-none tracking-tight',
    headerTitle: 'col-span-4 self-end text-end text-sm font-bold uppercase tracking-widest',
    section: 'mb-6',
    card: 'border-t border-slate-200 py-3',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#dc2626',
  },
  monochrome: {
    shell: 'bg-white text-black font-sans',
    header: 'mb-6 border-y-2 border-black py-5 text-center',
    headerName: 'text-4xl font-black uppercase tracking-[0.12em]',
    headerTitle: 'mt-1 text-xs font-bold uppercase tracking-[0.3em] text-neutral-600',
    section: 'mb-6',
    card: 'mb-3 border-s-2 border-black ps-4',
    muted: 'text-neutral-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#000000',
  },
  noir: {
    shell: 'bg-slate-950 text-slate-100 font-sans',
    header: 'mb-6 border-b border-slate-700 pb-6',
    headerName: 'text-4xl font-black tracking-tight text-white',
    headerTitle: 'mt-1 text-sm font-semibold uppercase tracking-[0.2em]',
    section: 'mb-6',
    card: 'rounded-lg border border-slate-700 bg-slate-900/90 p-3.5',
    muted: 'text-slate-300',
    twoColumn: true,
    sidebar: 'border-e border-slate-800 bg-slate-900/50 p-6',
    defaultColor: '#f59e0b',
  },
  academic: {
    shell: 'bg-[#fcfbf9] text-slate-900 font-serif',
    header: 'mb-6 text-center border-b border-slate-300 pb-4',
    headerName: 'text-3xl font-bold tracking-tight',
    headerTitle: 'mt-1 text-base italic text-slate-600',
    section: 'mb-5',
    card: 'mb-3.5',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1e3a8a',
  },
  portfolio: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 rounded-2xl bg-slate-900 p-6 text-white shadow-sm',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-base font-semibold text-cyan-300',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0891b2',
  },
  ats: {
    shell: 'bg-white text-black font-sans',
    header: 'mb-5 pb-3 border-b-2 border-slate-900',
    headerName: 'text-3xl font-black uppercase tracking-wide',
    headerTitle: 'text-sm font-bold uppercase tracking-wider text-slate-700 mt-0.5',
    section: 'mb-5',
    card: 'mb-3',
    muted: 'text-slate-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0f172a',
  },
  bold: {
    shell: 'bg-orange-50/30 text-slate-950 font-sans',
    header: 'mb-6 border-s-6 ps-4 py-1',
    headerName: 'text-4xl font-black tracking-tight',
    headerTitle: 'mt-1 text-base font-bold',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 bg-white/70 p-5',
    defaultColor: '#ea580c',
  },
  zen: {
    shell: 'bg-stone-50/60 text-stone-900 font-sans',
    header: 'mb-6 pb-4 border-b border-stone-200',
    headerName: 'text-3xl font-light tracking-wide',
    headerTitle: 'mt-1 text-sm font-medium text-stone-500 uppercase tracking-widest',
    section: 'mb-6',
    card: 'mb-3 ps-3 border-s border-stone-300',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#059669',
  },
  metrics: {
    shell: 'bg-slate-50 text-slate-900 font-sans',
    header: 'mb-6 rounded-xl bg-slate-900 text-white p-5',
    headerName: 'text-3xl font-black',
    headerTitle: 'text-sm font-bold text-indigo-300 mt-1 uppercase tracking-wider',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-white',
    defaultColor: '#4f46e5',
  },
  orbit: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 pb-4 border-b-2',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200/90 p-3.5 bg-slate-50/40 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-slate-50/50',
    defaultColor: '#8b5cf6',
  },
  newspaper: {
    shell: 'bg-[#faf8f5] text-stone-950 font-serif',
    header: 'mb-6 border-y-4 border-double border-stone-900 py-4 text-center',
    headerName: 'text-4xl font-black uppercase tracking-tight',
    headerTitle: 'mt-1 text-sm italic text-stone-700',
    section: 'mb-5',
    card: 'border-b border-stone-300 pb-3 mb-3 last:border-0',
    muted: 'text-stone-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1c1917',
  },
  architect: {
    shell: 'bg-[#faf9f6] text-stone-900 font-sans',
    header: 'mb-6 border-s-8 border-stone-900 ps-5 py-2',
    headerName: 'text-4xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-semibold uppercase tracking-widest text-stone-600',
    section: 'mb-6',
    card: 'border border-stone-200 bg-white p-3.5 shadow-2xs rounded-lg',
    muted: 'text-stone-600',
    twoColumn: true,
    sidebar: 'border-e border-stone-300 p-5 bg-stone-100/70',
    defaultColor: '#1c1917',
  },
  consultant: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 border-b-4 pb-4',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest',
    section: 'mb-6',
    card: 'border-b border-slate-200 pb-3 last:border-0',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-slate-50',
    defaultColor: '#0f766e',
  },
  healthcare: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 rounded-xl p-5 border text-slate-900 shadow-2xs',
    headerName: 'text-3xl font-black',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-wider',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0d9488',
  },
  legal: {
    shell: 'bg-[#fafafa] text-slate-900 font-serif',
    header: 'mb-6 border-b-2 border-slate-900 pb-4 text-center',
    headerName: 'text-3xl font-black uppercase tracking-wider',
    headerTitle: 'mt-1 text-sm italic text-slate-700',
    section: 'mb-6',
    card: 'border-b border-slate-300 pb-3 last:border-0',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0f172a',
  },
  film: {
    shell: 'bg-zinc-950 text-zinc-100 font-sans',
    header: 'mb-6 border-b border-zinc-800 pb-5',
    headerName: 'text-4xl font-black tracking-tight text-white',
    headerTitle: 'mt-1 text-sm uppercase tracking-widest',
    section: 'mb-6',
    card: 'rounded-lg border border-zinc-800 bg-zinc-900/80 p-3.5',
    muted: 'text-zinc-400',
    twoColumn: true,
    sidebar: 'border-e border-zinc-800 p-5 bg-zinc-900/40',
    defaultColor: '#dc2626',
  },
  product: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 p-5 rounded-2xl border border-slate-200 bg-slate-50/80 shadow-2xs',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-wider',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-slate-50/50',
    defaultColor: '#2563eb',
  },
  research: {
    shell: 'bg-white text-slate-900 font-serif',
    header: 'mb-6 border-b border-slate-300 pb-4',
    headerName: 'text-3xl font-bold tracking-tight',
    headerTitle: 'mt-1 text-sm italic text-slate-600',
    section: 'mb-5',
    card: 'mb-3',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#334155',
  },
  quiet: {
    shell: 'bg-[#faf9f7] text-stone-900 font-sans',
    header: 'mb-6 pb-4 border-b border-stone-200',
    headerName: 'text-3xl font-normal tracking-wide',
    headerTitle: 'mt-1 text-xs font-semibold uppercase tracking-widest text-stone-500',
    section: 'mb-6',
    card: 'mb-3',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#475569',
  },
  contrast: {
    shell: 'bg-white text-slate-950 font-sans',
    header: 'mb-6 bg-slate-950 text-white p-6 rounded-xl shadow-xs',
    headerName: 'text-4xl font-black uppercase tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-wider text-lime-400',
    section: 'mb-6',
    card: 'border-b-2 border-slate-950 pb-3 last:border-0',
    muted: 'text-slate-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#84cc16',
  },
  cobalt: {
    shell: 'bg-[#f8faff] text-slate-900 font-sans',
    header: 'mb-6 border-b-6 border-blue-700 pb-5',
    headerName: 'text-4xl font-black text-blue-950',
    headerTitle: 'mt-1 text-sm font-semibold uppercase tracking-wider text-blue-700',
    section: 'mb-6',
    card: 'rounded-xl border border-blue-100 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-blue-100 p-5 bg-blue-50/40',
    defaultColor: '#1d4ed8',
  },
  terracotta: {
    shell: 'bg-[#fffaf7] text-stone-900 font-sans',
    header: 'mb-6 border-s-8 border-orange-700 ps-5 py-2',
    headerName: 'text-4xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-semibold uppercase tracking-wider text-orange-800',
    section: 'mb-6',
    card: 'border-b border-orange-200 pb-3 last:border-0',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#c2410c',
  },
  gridline: {
    shell: 'bg-white text-slate-900 font-mono',
    header: 'mb-6 border border-slate-300 p-5 bg-slate-50/50',
    headerName: 'text-3xl font-bold tracking-tight',
    headerTitle: 'mt-1 text-xs font-semibold uppercase tracking-widest text-cyan-700',
    section: 'mb-6',
    card: 'border border-slate-200 p-3.5 bg-white shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-300 p-5 bg-slate-50/30',
    defaultColor: '#0e7490',
  },

  // 14 Brand-New Templates
  prism: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white shadow-sm',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest text-indigo-300',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs hover:shadow-xs transition-shadow',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-indigo-50/30',
    defaultColor: '#6366f1',
  },
  aurora: {
    shell: 'bg-[#f7faf9] text-slate-900 font-sans',
    header: 'mb-6 pb-4 border-b-2',
    headerName: 'text-3xl font-black tracking-tight text-slate-950',
    headerTitle: 'mt-1 text-sm font-semibold uppercase tracking-wider',
    section: 'mb-6',
    card: 'rounded-xl border border-teal-100 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-teal-100 p-5 bg-teal-50/30',
    defaultColor: '#0d9488',
  },
  nexus: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 p-5 rounded-xl border border-slate-300/80 bg-slate-50 shadow-2xs',
    headerName: 'text-3xl font-black font-mono',
    headerTitle: 'mt-1 text-xs font-bold uppercase tracking-widest text-slate-600',
    section: 'mb-6',
    card: 'rounded-lg border border-slate-200 bg-white p-3 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-slate-100/60',
    defaultColor: '#0284c7',
  },
  catalyst: {
    shell: 'bg-white text-slate-950 font-sans',
    header: 'mb-6 border-b-4 pb-4',
    headerName: 'text-4xl font-black tracking-tight leading-none',
    headerTitle: 'mt-1 text-sm font-black uppercase tracking-wider',
    section: 'mb-6',
    card: 'p-3.5 rounded-xl border border-slate-200 bg-white shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#f97316',
  },
  vanguard: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 pb-4 border-b-2 border-slate-900',
    headerName: 'text-4xl font-black tracking-tight text-slate-950',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest text-slate-700',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e-2 border-slate-900 p-5 bg-slate-50',
    defaultColor: '#1e3a8a',
  },
  summit: {
    shell: 'bg-[#faf8f5] text-stone-900 font-serif',
    header: 'mb-6 text-center border-b border-stone-400 pb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-semibold uppercase tracking-widest text-stone-600',
    section: 'mb-6',
    card: 'border-b border-stone-200 pb-3 last:border-0',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1c1917',
  },
  matrix: {
    shell: 'bg-slate-950 text-slate-100 font-mono',
    header: 'mb-6 border border-emerald-500/40 p-5 rounded-lg bg-slate-900/90 shadow-sm',
    headerName: 'text-3xl font-bold tracking-tight text-white',
    headerTitle: 'mt-1 text-xs font-bold text-emerald-400 uppercase tracking-widest',
    section: 'mb-6',
    card: 'border border-slate-800 bg-slate-900/60 p-3.5 rounded-lg',
    muted: 'text-slate-400',
    twoColumn: true,
    sidebar: 'border-e border-slate-800 p-5 bg-slate-900/30',
    defaultColor: '#10b981',
  },
  harmony: {
    shell: 'bg-[#fcfaf7] text-stone-900 font-sans',
    header: 'mb-6 pb-4 border-b border-stone-200',
    headerName: 'text-3xl font-semibold tracking-normal text-stone-900',
    headerTitle: 'mt-1 text-sm font-medium text-stone-500 uppercase tracking-wider',
    section: 'mb-6',
    card: 'rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-2xs',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#059669',
  },
  glacier: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 pb-5 border-b-2 border-sky-200',
    headerName: 'text-4xl font-extralight tracking-tight text-slate-900',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest text-sky-700',
    section: 'mb-6',
    card: 'rounded-xl border border-sky-100 bg-sky-50/20 p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-sky-100 p-5 bg-sky-50/30',
    defaultColor: '#0284c7',
  },
  velvet: {
    shell: 'bg-[#faf9fa] text-zinc-900 font-serif',
    header: 'mb-6 border-s-4 border-fuchsia-800 ps-5 py-2',
    headerName: 'text-4xl font-black tracking-tight text-zinc-950',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest text-fuchsia-900',
    section: 'mb-6',
    card: 'rounded-xl border border-zinc-200 bg-white p-3.5 shadow-2xs',
    muted: 'text-zinc-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#86198f',
  },
  beacon: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 rounded-2xl border-2 p-5 bg-slate-50 shadow-2xs',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-wider',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-slate-50/50',
    defaultColor: '#2563eb',
  },
  ember: {
    shell: 'bg-[#fffaf5] text-stone-900 font-sans',
    header: 'mb-6 p-6 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-sm',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-wider text-amber-100',
    section: 'mb-6',
    card: 'rounded-xl border border-orange-100 bg-white p-3.5 shadow-2xs',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#ea580c',
  },
  quantum: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 border-b-2 border-violet-600 pb-4',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-xs font-bold uppercase tracking-widest text-violet-700',
    section: 'mb-6',
    card: 'rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-violet-100 p-5 bg-violet-50/30',
    defaultColor: '#7c3aed',
  },
  heritage: {
    shell: 'bg-[#faf8f2] text-stone-900 font-serif',
    header: 'mb-6 border-y-2 border-stone-800 py-4 text-center',
    headerName: 'text-4xl font-bold tracking-tight text-stone-950',
    headerTitle: 'mt-1 text-sm italic text-stone-700',
    section: 'mb-6',
    card: 'border-b border-stone-300 pb-3 last:border-0',
    muted: 'text-stone-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1e3a8a',
  },
};

export function AdditionalTemplate({
  content,
  customization,
  language,
  variant,
}: TemplateProps & { variant: AdditionalTemplateVariant }) {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const config = variants[variant];
  const primaryColor = style?.primaryColor || config.defaultColor;
  const dir = getDir(language);

  const itemGap = getDensityGap(style?.density);
  const { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle } = getTextSizes(style);
  const marginStyle = getMarginStyle(style);
  const headerStyleResult = getHeaderStyles(style, primaryColor);
  const alignClass = getSectionTitleAlignment(style?.sectionTitleAlign);

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';
  const photoBorderRadius =
    style?.photoShape === 'square'
      ? 'rounded-none'
      : style?.photoShape === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-full';

  const showIcons = style?.showIcons !== false;

  const orderedSections = (sectionOrder || [
    'experience',
    'education',
    'projects',
    'skills',
    'languages',
    'custom',
  ]).filter((key) => key !== 'personal');

  const name = personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name');
  const title = personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title');

  const contact = (
    <div className={`flex flex-wrap gap-x-4 gap-y-2 text-xs ${config.muted}`}>
      {personalInfo.email && (
        <div className="flex items-center gap-1.5 break-all">
          {showIcons && <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <span>{personalInfo.email}</span>
        </div>
      )}
      {personalInfo.phone && (
        <div className="flex items-center gap-1.5">
          {showIcons && <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <span dir="ltr">{personalInfo.phone}</span>
        </div>
      )}
      {personalInfo.location && (
        <div className="flex items-center gap-1.5">
          {showIcons && <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <span>{personalInfo.location}</span>
        </div>
      )}
      {personalInfo.website && (
        <div className="flex items-center gap-1.5 break-all">
          {showIcons && <Globe className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline font-semibold" style={{ color: primaryColor }}>
            {personalInfo.website.replace(/^https?:\/\//, '')}
          </a>
        </div>
      )}
    </div>
  );

  const skillsBlock =
    skills.length > 0 && !isSectionHidden('skills', hiddenSections) ? (
      <section className="mb-6 resume-section" data-break-id="additional-skills" data-section-key="skills">
        <h2
          className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
          style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
        >
          {showIcons && <Code2 className="h-4 w-4 shrink-0" />}
          <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill.id}
              className={`resume-card rounded-lg border px-3 py-1 text-xs font-semibold shadow-2xs ${config.muted}`}
              style={{ borderColor: `${primaryColor}30`, backgroundColor: `${primaryColor}08` }}
            >
              {skill.name}
            </span>
          ))}
        </div>
      </section>
    ) : null;

  const languagesBlock =
    languages.length > 0 && !isSectionHidden('languages', hiddenSections) ? (
      <section className="mb-6 resume-section" data-break-id="additional-languages" data-section-key="languages">
        <h2
          className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
          style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
        >
          {showIcons && <Languages className="h-4 w-4 shrink-0" />}
          <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {languages.map((lang) => {
            const percent = getLanguageFillPercentage(lang);
            return (
              <div
                key={lang.id}
                data-break-id={`lang-${lang.id}`}
                className="resume-card space-y-1.5 p-3 rounded-xl border border-slate-200/90 bg-white shadow-2xs"
              >
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-900">{lang.name}</span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {lang.proficiency} ({percent}%)
                  </span>
                </div>
                {/* Visual Fill Bar */}
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${percent}%`, backgroundColor: primaryColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    ) : null;

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;
    if (sectionKey === 'skills') return skillsBlock;
    if (sectionKey === 'languages') return languagesBlock;

    const sectionData =
      sectionKey === 'experience'
        ? workExperience
        : sectionKey === 'education'
        ? education
        : sectionKey === 'projects'
        ? projects
        : null;

    if (sectionKey === 'custom') {
      return customSections.map((section) => (
        <section key={section.id} className="mb-6 resume-section" data-section-key={`custom-${section.id}`}>
          <h2
            className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
            style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
          >
            {showIcons && <Sparkles className="h-4 w-4 shrink-0" />}
            <span>{section.title}</span>
          </h2>
          <div className={itemGap}>
            {section.items.map((item) => (
              <article
                key={item.id}
                data-break-id={`additional-custom-${item.id}`}
                className={`resume-card ${config.card}`}
              >
                <div className="flex flex-wrap justify-between items-baseline gap-1">
                  <strong className="text-sm font-bold text-slate-950">{item.title}</strong>
                  {item.date && <span className={`text-xs font-bold ${config.muted}`}>{item.date}</span>}
                </div>
                {item.subtitle && <div className={`text-xs font-semibold ${config.muted} mb-1`}>{item.subtitle}</div>}
                {item.description && (
                  <p className={`mt-1 whitespace-pre-line ${baseTextSize} ${config.muted}`} style={baseInlineStyle}>
                    {item.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      ));
    }

    if (!sectionData || sectionData.length === 0) return null;

    const sectionIcon =
      sectionKey === 'experience' ? (
        <Briefcase className="h-4 w-4 shrink-0" />
      ) : sectionKey === 'education' ? (
        <GraduationCap className="h-4 w-4 shrink-0" />
      ) : (
        <FolderGit2 className="h-4 w-4 shrink-0" />
      );

    return (
      <section key={sectionKey} className="mb-6 resume-section" data-section-key={sectionKey}>
        <h2
          className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
          style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
        >
          {showIcons && sectionIcon}
          <span>{getSectionTitle(sectionKey, language, customSectionTitles)}</span>
        </h2>
        <div className={itemGap}>
          {sectionData.map((item: any) => {
            if (sectionKey === 'experience') {
              return (
                <article
                  key={item.id}
                  data-break-id={`additional-exp-${item.id}`}
                  className={`resume-card ${config.card}`}
                >
                  <div className="flex flex-wrap justify-between items-baseline gap-1">
                    <h3 className="font-extrabold text-sm text-slate-950">{item.position}</h3>
                    <span className={`text-xs font-bold ${config.muted}`}>
                      {item.startDate} — {item.current ? (language === 'ar' ? 'الآن' : 'Present') : item.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold mb-1" style={{ color: primaryColor }}>
                    <span>{item.company}</span>
                    {item.location && <span className={`font-normal ${config.muted}`}>{item.location}</span>}
                  </div>
                  {item.description && (
                    <p className={`mt-1.5 whitespace-pre-line ${baseTextSize} ${config.muted}`} style={baseInlineStyle}>
                      {item.description}
                    </p>
                  )}
                </article>
              );
            }

            if (sectionKey === 'education') {
              return (
                <article
                  key={item.id}
                  data-break-id={`additional-edu-${item.id}`}
                  className={`resume-card ${config.card}`}
                >
                  <div className="flex flex-wrap justify-between items-baseline gap-1">
                    <h3 className="font-extrabold text-sm text-slate-950">
                      {item.degree} {item.field && `· ${item.field}`}
                    </h3>
                    <span className={`text-xs font-bold ${config.muted}`}>
                      {item.startDate} — {item.current ? (language === 'ar' ? 'الآن' : 'Present') : item.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold mb-1" style={{ color: primaryColor }}>
                    {item.institution}
                  </div>
                  {item.description && (
                    <p className={`mt-1.5 whitespace-pre-line ${baseTextSize} ${config.muted}`} style={baseInlineStyle}>
                      {item.description}
                    </p>
                  )}
                </article>
              );
            }

            // Projects
            return (
              <article
                key={item.id}
                data-break-id={`additional-project-${item.id}`}
                className={`resume-card ${config.card}`}
              >
                <div className="flex flex-wrap justify-between items-center gap-1">
                  <h3 className="font-extrabold text-sm text-slate-950">{item.title}</h3>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold flex items-center gap-1 hover:underline"
                      style={{ color: primaryColor }}
                    >
                      <ExternalLink className="inline h-3.5 w-3.5" />
                      <span>{item.url.replace(/^https?:\/\//, '')}</span>
                    </a>
                  )}
                </div>
                {item.description && (
                  <p className={`mt-1.5 whitespace-pre-line ${baseTextSize} ${config.muted}`} style={baseInlineStyle}>
                    {item.description}
                  </p>
                )}
                {item.technologies && item.technologies.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className="rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                        style={{ borderColor: `${primaryColor}30`, color: primaryColor, backgroundColor: `${primaryColor}08` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    );
  };

  const mainSections = orderedSections.filter(
    (key) => !config.twoColumn || (key !== 'skills' && key !== 'languages')
  );
  const sideSections = config.twoColumn
    ? orderedSections.filter((key) => key === 'skills' || key === 'languages')
    : [];

  return (
    <div
      dir={dir}
      className={`resume-paper w-full min-h-[297mm] box-border ${config.shell}`}
      style={{ ...marginStyle, ...baseInlineStyle }}
    >
      <header className={config.header}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1">
            <h1 className={config.headerName}>{name}</h1>
            <p className={config.headerTitle} style={{ color: primaryColor }}>
              {title}
            </p>
          </div>
          {showPhoto && (
            <img
              src={personalInfo.avatarUrl}
              alt={name}
              className={`h-24 w-24 object-cover border-2 shadow-sm ${photoBorderRadius}`}
              style={{ borderColor: primaryColor }}
            />
          )}
        </div>
        <div className="mt-3.5">{contact}</div>
        {personalInfo.summary && (
          <p
            className={`mt-3.5 max-w-3xl whitespace-pre-line ${baseTextSize} ${config.muted}`}
            style={baseInlineStyle}
          >
            {personalInfo.summary}
          </p>
        )}
      </header>

      {config.twoColumn ? (
        <div className="grid grid-cols-12 gap-6">
          <aside className={`col-span-4 ${config.sidebar}`}>
            {sideSections.map(renderSection)}
          </aside>
          <main className="col-span-8">{mainSections.map(renderSection)}</main>
        </div>
      ) : (
        <main>
          {mainSections.map(renderSection)}
          {!mainSections.includes('skills') && skillsBlock}
          {!mainSections.includes('languages') && languagesBlock}
        </main>
      )}
    </div>
  );
}

// Existing 24 Additional Templates
export const EditorialTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="editorial" />;
export const SwissTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="swiss" />;
export const MonochromeTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="monochrome" />;
export const NoirTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="noir" />;
export const AcademicTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="academic" />;
export const PortfolioTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="portfolio" />;
export const AtsTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="ats" />;
export const BoldTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="bold" />;
export const ZenTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="zen" />;
export const MetricsTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="metrics" />;
export const OrbitTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="orbit" />;
export const NewspaperTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="newspaper" />;
export const ArchitectTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="architect" />;
export const ConsultantTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="consultant" />;
export const HealthcareTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="healthcare" />;
export const LegalTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="legal" />;
export const FilmTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="film" />;
export const ProductTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="product" />;
export const ResearchTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="research" />;
export const QuietTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="quiet" />;
export const ContrastTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="contrast" />;
export const CobaltTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="cobalt" />;
export const TerracottaTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="terracotta" />;
export const GridlineTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="gridline" />;

// 14 Brand-New Templates
export const PrismTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="prism" />;
export const AuroraTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="aurora" />;
export const NexusTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="nexus" />;
export const CatalystTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="catalyst" />;
export const VanguardTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="vanguard" />;
export const SummitTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="summit" />;
export const MatrixTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="matrix" />;
export const HarmonyTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="harmony" />;
export const GlacierTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="glacier" />;
export const VelvetTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="velvet" />;
export const BeaconTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="beacon" />;
export const EmberTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="ember" />;
export const QuantumTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="quantum" />;
export const HeritageTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="heritage" />;
