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
  Globe,
  Terminal,
  Cpu,
  Building2,
  Stethoscope,
  Scale,
  Film as FilmIcon,
  Atom,
  Flame,
  Activity,
  FolderGit2,
  CheckCircle2,
  FileText,
  Bookmark,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { getDir } from '@/lib/utils/fonts';
import {
  getLanguageFillPercentage,
  getSectionTitle,
  getTextSizes,
  getHeaderStyles,
  getMarginStyle,
  getDensityGap,
  getSectionTitleAlignment,
  getCardClasses,
  renderSkillItems,
  isSectionHidden,
  getContrastSafeColor,
  getAvatarStyles,
  formatDescriptionBullets,
  getColumnLayoutConfig,
  splitSectionsForColumns,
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
  archetype:
    | 'newspaper'
    | 'swiss'
    | 'matrix'
    | 'noir'
    | 'film'
    | 'contrast'
    | 'academic'
    | 'legal'
    | 'prism'
    | 'ember'
    | 'orbit'
    | 'vanguard'
    | 'ats'
    | 'architect'
    | 'standard';
  shell: string;
  header: string;
  headerName: string;
  headerTitle: string;
  section: string;
  card: string;
  muted: string;
  twoColumn: boolean;
  invertSidebar?: boolean;
  sidebar: string;
  defaultColor: string;
  isDark?: boolean;
  badgeStyle?: string;
}

const variants: Record<AdditionalTemplateVariant, VariantConfig> = {
  newspaper: {
    archetype: 'newspaper',
    shell: 'bg-[#faf8f5] text-stone-950 font-serif',
    header: 'border-y-4 border-double border-stone-900 py-4 mb-6 text-center',
    headerName: 'text-4xl font-black uppercase tracking-tight',
    headerTitle: 'mt-1 text-sm italic text-stone-700',
    section: 'mb-5',
    card: 'border-b border-stone-300 pb-3 mb-3 last:border-0',
    muted: 'text-stone-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1c1917',
  },
  swiss: {
    archetype: 'swiss',
    shell: 'bg-white text-slate-950 font-sans',
    header: 'border-b-4 border-slate-950 pb-5 mb-6',
    headerName: 'text-4xl font-black leading-none tracking-tight',
    headerTitle: 'text-sm font-black uppercase tracking-widest mt-1 text-red-600',
    section: 'mb-6',
    card: 'border-t border-slate-200 py-3.5',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#dc2626',
  },
  matrix: {
    archetype: 'matrix',
    shell: 'bg-[#0d1117] text-slate-100 font-mono',
    header: 'mb-6 border border-emerald-500/30 p-5 rounded-lg bg-[#161b22] shadow-sm',
    headerName: 'text-3xl font-bold tracking-tight text-emerald-400',
    headerTitle: 'mt-1 text-xs font-bold text-slate-400 uppercase tracking-widest',
    section: 'mb-6',
    card: 'border-s-2 border-emerald-500 bg-[#161b22]/70 p-3.5 rounded-r-lg border-y border-e border-slate-800',
    muted: 'text-slate-400',
    twoColumn: true,
    sidebar: 'border-e border-slate-800 p-5 bg-[#161b22]/40',
    defaultColor: '#10b981',
    isDark: true,
  },
  noir: {
    archetype: 'noir',
    shell: 'bg-slate-950 text-slate-100 font-sans',
    header: 'mb-6 border-b border-slate-800 pb-6',
    headerName: 'text-4xl font-black tracking-tight text-white',
    headerTitle: 'mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-amber-400',
    section: 'mb-6',
    card: 'rounded-lg border border-slate-800 bg-slate-900/90 p-3.5 shadow-sm',
    muted: 'text-slate-400',
    twoColumn: true,
    sidebar: 'border-e border-slate-800 bg-slate-900/50 p-6',
    defaultColor: '#f59e0b',
    isDark: true,
  },
  academic: {
    archetype: 'academic',
    shell: 'bg-[#fcfbf9] text-slate-900 font-serif',
    header: 'mb-6 text-center border-b border-slate-300 pb-4',
    headerName: 'text-3xl font-bold tracking-tight',
    headerTitle: 'mt-1 text-base italic text-slate-600',
    section: 'mb-5',
    card: 'mb-3.5 border-b border-slate-200/60 pb-3 last:border-0',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1e3a8a',
  },
  research: {
    archetype: 'academic',
    shell: 'bg-white text-slate-900 font-serif',
    header: 'mb-6 border-b border-slate-300 pb-4 text-center',
    headerName: 'text-3xl font-bold tracking-tight',
    headerTitle: 'mt-1 text-sm italic text-slate-600',
    section: 'mb-5',
    card: 'mb-3.5 border-b border-slate-200/60 pb-3 last:border-0',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#334155',
  },
  heritage: {
    archetype: 'academic',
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
  legal: {
    archetype: 'legal',
    shell: 'bg-[#fafafa] text-slate-900 font-serif',
    header: 'mb-6 border-2 border-slate-900 p-5 text-center',
    headerName: 'text-3xl font-black uppercase tracking-wider',
    headerTitle: 'mt-1 text-sm italic text-slate-700',
    section: 'mb-6',
    card: 'border-b border-slate-300 pb-3 mb-3 last:border-0',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0f172a',
  },
  prism: {
    archetype: 'prism',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 p-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest text-indigo-100',
    section: 'mb-6',
    card: 'rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs hover:shadow-xs transition-shadow',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-indigo-50/30',
    defaultColor: '#6366f1',
  },
  ember: {
    archetype: 'ember',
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
  orbit: {
    archetype: 'orbit',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 pb-4 border-b-2 border-violet-500',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest text-violet-600',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200/90 p-3.5 bg-slate-50/40 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true, // Asymmetric Inverted Right Sidebar
    sidebar: 'border-s border-slate-200 p-5 bg-violet-50/30',
    defaultColor: '#8b5cf6',
  },
  nexus: {
    archetype: 'orbit',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 p-5 rounded-xl border border-slate-300/80 bg-slate-50 shadow-2xs',
    headerName: 'text-3xl font-black font-mono',
    headerTitle: 'mt-1 text-xs font-bold uppercase tracking-widest text-sky-600',
    section: 'mb-6',
    card: 'rounded-lg border border-slate-200 bg-white p-3 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'border-s border-slate-200 p-5 bg-sky-50/30',
    defaultColor: '#0284c7',
  },
  quantum: {
    archetype: 'orbit',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 border-b-2 border-violet-600 pb-4',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-xs font-bold uppercase tracking-widest text-violet-700',
    section: 'mb-6',
    card: 'rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'border-s border-violet-100 p-5 bg-violet-50/30',
    defaultColor: '#7c3aed',
  },
  vanguard: {
    archetype: 'vanguard',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 pb-4 border-b-2 border-blue-950',
    headerName: 'text-4xl font-black tracking-tight text-blue-950',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest text-slate-700',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e-4 border-blue-950 p-5 bg-slate-50',
    defaultColor: '#1e3a8a',
  },
  film: {
    archetype: 'film',
    shell: 'bg-zinc-950 text-zinc-100 font-sans',
    header: 'mb-6 border-b border-zinc-800 pb-5',
    headerName: 'text-4xl font-black tracking-tight text-white',
    headerTitle: 'mt-1 text-sm uppercase tracking-widest text-red-500',
    section: 'mb-6',
    card: 'rounded-lg border border-zinc-800 bg-zinc-900/80 p-3.5',
    muted: 'text-zinc-400',
    twoColumn: true,
    sidebar: 'border-e border-zinc-800 p-5 bg-zinc-900/40',
    defaultColor: '#dc2626',
    isDark: true,
  },
  contrast: {
    archetype: 'contrast',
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
  ats: {
    archetype: 'ats',
    shell: 'bg-white text-black font-sans',
    header: 'mb-5 pb-3 border-b-2 border-black',
    headerName: 'text-3xl font-black uppercase tracking-wide',
    headerTitle: 'text-sm font-bold uppercase tracking-wider text-slate-700 mt-0.5',
    section: 'mb-5',
    card: 'mb-3 pb-2 border-b border-slate-200 last:border-0',
    muted: 'text-slate-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0f172a',
  },
  architect: {
    archetype: 'architect',
    shell: 'bg-[#faf9f6] text-stone-900 font-sans',
    header: 'mb-6 border-s-8 border-stone-900 ps-5 py-2',
    headerName: 'text-4xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-semibold uppercase tracking-widest text-stone-600',
    section: 'mb-6',
    card: 'border border-stone-300 bg-white p-3.5 shadow-2xs rounded-lg',
    muted: 'text-stone-600',
    twoColumn: true,
    sidebar: 'border-e-2 border-stone-300 p-5 bg-stone-100/70',
    defaultColor: '#1c1917',
  },
  editorial: {
    archetype: 'standard',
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
  monochrome: {
    archetype: 'standard',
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
  portfolio: {
    archetype: 'standard',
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
  bold: {
    archetype: 'standard',
    shell: 'bg-orange-50/30 text-slate-950 font-sans',
    header: 'mb-6 border-s-6 border-orange-500 ps-4 py-1',
    headerName: 'text-4xl font-black tracking-tight',
    headerTitle: 'mt-1 text-base font-bold text-orange-600',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 bg-white/70 p-5',
    defaultColor: '#ea580c',
  },
  zen: {
    archetype: 'standard',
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
    archetype: 'standard',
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
  consultant: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 border-b-4 pb-4 border-teal-700',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-widest text-teal-700',
    section: 'mb-6',
    card: 'border-b border-slate-200 pb-3 last:border-0',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-slate-50',
    defaultColor: '#0f766e',
  },
  healthcare: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 rounded-xl p-5 border border-teal-200 bg-teal-50/50 text-slate-900 shadow-2xs',
    headerName: 'text-3xl font-black',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-wider text-teal-700',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0d9488',
  },
  product: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 p-5 rounded-2xl border border-slate-200 bg-slate-50/80 shadow-2xs',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-wider text-blue-600',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-slate-50/50',
    defaultColor: '#2563eb',
  },
  quiet: {
    archetype: 'standard',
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
  cobalt: {
    archetype: 'standard',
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
    archetype: 'standard',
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
    archetype: 'matrix',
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
  aurora: {
    archetype: 'standard',
    shell: 'bg-[#f7faf9] text-slate-900 font-sans',
    header: 'mb-6 pb-4 border-b-2 border-teal-500',
    headerName: 'text-3xl font-black tracking-tight text-slate-950',
    headerTitle: 'mt-1 text-sm font-semibold uppercase tracking-wider text-teal-600',
    section: 'mb-6',
    card: 'rounded-xl border border-teal-100 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-teal-100 p-5 bg-teal-50/30',
    defaultColor: '#0d9488',
  },
  catalyst: {
    archetype: 'standard',
    shell: 'bg-white text-slate-950 font-sans',
    header: 'mb-6 border-b-4 border-orange-500 pb-4',
    headerName: 'text-4xl font-black tracking-tight leading-none',
    headerTitle: 'mt-1 text-sm font-black uppercase tracking-wider text-orange-600',
    section: 'mb-6',
    card: 'p-3.5 rounded-xl border border-slate-200 bg-white shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#f97316',
  },
  summit: {
    archetype: 'academic',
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
  harmony: {
    archetype: 'standard',
    shell: 'bg-[#fcfaf7] text-stone-900 font-sans',
    header: 'mb-6 pb-4 border-b border-emerald-500',
    headerName: 'text-3xl font-semibold tracking-normal text-stone-900',
    headerTitle: 'mt-1 text-sm font-medium text-emerald-700 uppercase tracking-wider',
    section: 'mb-6',
    card: 'rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-2xs',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#059669',
  },
  glacier: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 pb-4 border-b-2 border-sky-400',
    headerName: 'text-3xl font-black tracking-tight text-slate-950',
    headerTitle: 'mt-1 text-xs font-bold uppercase tracking-widest text-sky-600',
    section: 'mb-6',
    card: 'rounded-xl border border-sky-100 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0284c7',
  },
  velvet: {
    archetype: 'standard',
    shell: 'bg-[#faf9fa] text-stone-900 font-serif',
    header: 'mb-6 pb-4 border-b-2 border-fuchsia-800',
    headerName: 'text-3xl font-bold tracking-tight text-stone-950',
    headerTitle: 'mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-800',
    section: 'mb-6',
    card: 'border-b border-fuchsia-100 pb-3.5 last:border-0',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#86198f',
  },
  beacon: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-6 border-b-2 border-blue-600 pb-4',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-1 text-sm font-bold uppercase tracking-wider text-blue-600',
    section: 'mb-6',
    card: 'rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs',
    muted: 'text-slate-600',
    twoColumn: true,
    sidebar: 'border-e border-slate-200 p-5 bg-slate-50/50',
    defaultColor: '#2563eb',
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
  const config = variants[variant] || variants.swiss;
  const isDark = style?.paperTone ? style.paperTone === 'obsidian' : Boolean(config.isDark);
  const primaryColor = getContrastSafeColor(style?.primaryColor || config.defaultColor, isDark);
  const dir = getDir(language);

  const headingColorClass = isDark ? 'text-white' : 'text-slate-950';
  const mutedColorClass = isDark ? 'text-slate-400' : (config.muted || 'text-slate-600');
  const bodyColorClass = isDark ? 'text-slate-200' : 'text-slate-800';
  const borderRuleColor = isDark ? 'border-slate-800' : 'border-slate-200';

  const itemGap = getDensityGap(style?.density, style?.customSectionGapPx);
  const { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle, nameInlineStyle } = getTextSizes(style);
  const marginStyle = getMarginStyle(style);
  const headerStyleResult = getHeaderStyles(style, primaryColor);
  const alignClass = getSectionTitleAlignment(style?.sectionTitleAlign);
  const cardClassName = getCardClasses(style?.cardStyle, config.card, isDark, style?.paperTone || 'white', style?.cardRadius);
  const dateBadgeStyle = {
    backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : `${style?.accentColor || primaryColor}18`,
    color: isDark ? '#ffffff' : (style?.accentColor || primaryColor),
    borderColor: `${style?.accentColor || primaryColor}40`,
  };
  const formatDescription = (desc?: string) => formatDescriptionBullets(desc, style?.bulletStyle);

  const isOffWhite = style?.paperTone && style.paperTone !== 'white' && !isDark;
  const sidebarClass = isDark
    ? config.sidebar
        .replace(/bg-white\/?\d*/g, 'bg-white/[0.02]')
        .replace(/bg-slate-[0-9]+\/?\d*/g, 'bg-white/[0.02]')
        .replace(/bg-[a-z]+-50\/?\d*/g, 'bg-white/[0.02]')
        .replace(/border-slate-[0-9]+/g, 'border-white/10')
    : isOffWhite
    ? config.sidebar
        .replace(/bg-white\/?\d*/g, 'bg-black/[0.02]')
        .replace(/bg-slate-[0-9]+\/?\d*/g, 'bg-black/[0.02]')
        .replace(/bg-[a-z]+-50\/?\d*/g, 'bg-black/[0.02]')
        .replace(/border-slate-[0-9]+/g, 'border-black/[0.08]')
    : config.sidebar;

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';
  const avatarStyleResult = getAvatarStyles(style, primaryColor);
  const columnLayoutConfig = getColumnLayoutConfig(style);

  const showIcons = style?.showIcons !== false;
  const skillDisplay = style?.skillDisplay || 'pills';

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

  // Contact Element with showIcons toggle and word wrapping
  const contact = (
    <div className={`flex flex-wrap gap-x-4 gap-y-2 text-xs min-w-0 break-words ${mutedColorClass}`}>
      {personalInfo.email && (
        <div className="flex items-center gap-1.5 break-all min-w-0">
          {showIcons && <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <span dir="ltr" className="break-all">{personalInfo.email}</span>
        </div>
      )}
      {personalInfo.phone && (
        <div className="flex items-center gap-1.5 min-w-0">
          {showIcons && <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <span dir="ltr">{personalInfo.phone}</span>
        </div>
      )}
      {personalInfo.location && (
        <div className="flex items-center gap-1.5 min-w-0">
          {showIcons && <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <span className="break-words">{personalInfo.location}</span>
        </div>
      )}
      {personalInfo.website && (
        <div className="flex items-center gap-1.5 break-all min-w-0">
          {showIcons && <Globe className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <a
            dir="ltr"
            href={personalInfo.website}
            target="_blank"
            rel="noreferrer"
            className="hover:underline font-semibold break-all"
            style={{ color: primaryColor }}
          >
            {personalInfo.website.replace(/^https?:\/\//, '')}
          </a>
        </div>
      )}
    </div>
  );

  // Skills Block with skillDisplay support (pills, bars, dots, tags)
  const skillsBlock =
    skills.length > 0 && !isSectionHidden('skills', hiddenSections) ? (
      <section key="skills" className="mb-6 resume-section" data-break-id="additional-skills" data-section-key="skills">
        <h2
          data-break-id="header-skills"
          className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
          style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
        >
          {showIcons && <Code2 className="h-4 w-4 shrink-0" />}
          <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
        </h2>
        <div className="mt-2">
          {renderSkillItems(skills, skillDisplay, primaryColor, config.muted)}
        </div>
      </section>
    ) : null;

  // Languages Block
  const languagesBlock =
    languages.length > 0 && !isSectionHidden('languages', hiddenSections) ? (
      <section key="languages" className="mb-6 resume-section" data-break-id="additional-languages" data-section-key="languages">
        <h2
          data-break-id="header-languages"
          className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
          style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
        >
          {showIcons && <Languages className="h-4 w-4 shrink-0" />}
          <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
          {languages.map((lang) => {
            const percent = getLanguageFillPercentage(lang);
            return (
              <div
                key={lang.id}
                data-break-id={`lang-${lang.id}`}
                className={`resume-card resume-break-avoid space-y-1.5 min-w-0 break-words ${cardClassName}`}
              >
                <div className="flex justify-between items-center text-xs font-bold min-w-0">
                  <span className={`truncate ${headingColorClass}`}>{lang.name}</span>
                  <span className={`text-[11px] font-semibold shrink-0 ${mutedColorClass}`}>
                    {lang.proficiency} ({percent}%)
                  </span>
                </div>
                {/* Visual Fill Bar */}
                <div className={`h-1.5 w-full rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200/80'}`}>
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

  // Section Item Renderer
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
        <section key={section.id} className="mb-6 resume-section min-w-0" data-section-key={`custom-${section.id}`}>
          <h2
            data-break-id={`header-custom-${section.id}`}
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
                className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}
              >
                <div className="flex flex-wrap justify-between items-baseline gap-1 min-w-0">
                  <strong className={`text-sm font-bold break-words ${headingColorClass}`}>
                    {item.title}
                  </strong>
                  {item.date && (
                    style?.showDateBadges !== false ? (
                      <span className={`text-xs font-bold px-2 py-0.5 rounded font-mono ${isDark ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-slate-100 text-slate-700 border border-slate-200'}`}>
                        {item.date}
                      </span>
                    ) : (
                      <span className={`text-xs font-medium ${mutedColorClass}`}>{item.date}</span>
                    )
                  )}
                </div>
                {item.subtitle && <div className={`text-xs font-semibold ${mutedColorClass} mb-1 break-words`}>{item.subtitle}</div>}
                {item.description && (
                  <p className={`mt-1 whitespace-pre-line ${baseTextSize} ${bodyColorClass} break-words`} style={baseInlineStyle}>
                    {formatDescription(item.description)}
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

    // Section title prefix for Academic/Legal
    let titlePrefix = '';
    if (config.archetype === 'academic') {
      titlePrefix =
        sectionKey === 'experience'
          ? 'I. '
          : sectionKey === 'education'
          ? 'II. '
          : sectionKey === 'projects'
          ? '§ III. '
          : '';
    } else if (config.archetype === 'legal') {
      titlePrefix =
        sectionKey === 'experience'
          ? '§ 1.0 '
          : sectionKey === 'education'
          ? '§ 2.0 '
          : sectionKey === 'projects'
          ? '§ 3.0 '
          : '';
    } else if (config.archetype === 'matrix') {
      titlePrefix = '> cat ';
    }

    return (
      <section key={sectionKey} className="mb-6 resume-section min-w-0" data-section-key={sectionKey}>
        <h2
          data-break-id={`header-${sectionKey}`}
          className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
          style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
        >
          {showIcons && sectionIcon}
          <span>{titlePrefix}{getSectionTitle(sectionKey, language, customSectionTitles)}</span>
        </h2>
        <div className={itemGap}>
          {sectionData.map((item: any) => {
            // Swiss Modernist 12-Column Gutter
            if (config.archetype === 'swiss') {
              return (
                <article
                  key={item.id}
                  data-break-id={`additional-${sectionKey}-${item.id}`}
                  className={`resume-card resume-break-avoid grid grid-cols-12 gap-4 border-t ${borderRuleColor} py-3.5 min-w-0 break-words`}
                >
                  <div className={`col-span-3 min-w-0 text-xs font-mono font-bold ${mutedColorClass} break-words`}>
                    {item.startDate ? `${item.startDate} — ${item.current ? (language === 'ar' ? 'الآن' : 'Present') : item.endDate}` : item.date || ''}
                    {item.location && <div className="text-[10px] font-sans mt-0.5 opacity-80 break-words">{item.location}</div>}
                  </div>
                  <div className="col-span-9 min-w-0 break-words">
                    <h3 className={`font-black ${headingColorClass} text-sm flex items-center gap-2 break-words`}>
                      <span className="w-2 h-2 rounded-xs inline-block shrink-0" style={{ backgroundColor: primaryColor }} />
                      <span className="break-words">{item.position || item.degree || item.title}</span>
                    </h3>
                    <div className="text-xs font-bold mt-0.5 break-words" style={{ color: primaryColor }}>
                      {item.company || item.institution || (item.url && item.url.replace(/^https?:\/\//, ''))}
                    </div>
                    {item.description && (
                      <p className={`mt-1.5 whitespace-pre-line ${baseTextSize} ${bodyColorClass} break-words`} style={baseInlineStyle}>
                        {item.description}
                      </p>
                    )}
                  </div>
                </article>
              );
            }

            if (sectionKey === 'experience') {
              return (
                <article
                  key={item.id}
                  data-break-id={`additional-exp-${item.id}`}
                  className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                    <h3 className={`font-extrabold text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>
                      {item.position}
                    </h3>
                    {style?.showDateBadges !== false ? (
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded shrink-0 self-start sm:self-auto whitespace-nowrap ${isDark ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-slate-100 text-slate-700 border border-slate-200'}`}
                        style={style?.accentColor ? dateBadgeStyle : undefined}
                      >
                        <bdi>{item.startDate}</bdi> — <bdi>{item.current ? (language === 'ar' ? 'الآن' : 'Present') : item.endDate}</bdi>
                      </span>
                    ) : (
                      <span className={`text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap ${mutedColorClass}`}>
                        <bdi>{item.startDate}</bdi> — <bdi>{item.current ? (language === 'ar' ? 'الآن' : 'Present') : item.endDate}</bdi>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-x-2 gap-y-0.5 text-xs font-semibold mt-0.5 mb-1.5 min-w-0" style={{ color: primaryColor }}>
                    <span className="break-words">{item.company}</span>
                    {item.location && <span className={`font-normal text-[11px] shrink-0 opacity-80 ${mutedColorClass} break-words`}>{item.location}</span>}
                  </div>
                  {item.description && (
                    <p className={`mt-1.5 whitespace-pre-line leading-relaxed ${baseTextSize} ${bodyColorClass} break-words`} style={baseInlineStyle}>
                      {formatDescription(item.description)}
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
                  className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                    <h3 className={`font-extrabold text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>
                      {item.degree} {item.field && `· ${item.field}`}
                    </h3>
                    {style?.showDateBadges !== false ? (
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded shrink-0 self-start sm:self-auto whitespace-nowrap ${isDark ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-slate-100 text-slate-700 border border-slate-200'}`}
                        style={style?.accentColor ? dateBadgeStyle : undefined}
                      >
                        <bdi>{item.startDate}</bdi> — <bdi>{item.current ? (language === 'ar' ? 'الآن' : 'Present') : item.endDate}</bdi>
                      </span>
                    ) : (
                      <span className={`text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap ${mutedColorClass}`}>
                        <bdi>{item.startDate}</bdi> — <bdi>{item.current ? (language === 'ar' ? 'الآن' : 'Present') : item.endDate}</bdi>
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-semibold mt-0.5 mb-1.5 min-w-0 break-words" style={{ color: primaryColor }}>
                    {item.institution}
                  </div>
                  {item.description && (
                    <p className={`mt-1.5 whitespace-pre-line leading-relaxed ${baseTextSize} ${bodyColorClass} break-words`} style={baseInlineStyle}>
                      {formatDescription(item.description)}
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
                className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                  <h3 className={`font-extrabold text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>
                    {item.title}
                  </h3>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold flex items-center gap-1 hover:underline break-all shrink-0 self-start sm:self-auto"
                      style={{ color: primaryColor }}
                    >
                      <ExternalLink className="inline h-3.5 w-3.5 shrink-0" />
                      <span className="break-all">{item.url.replace(/^https?:\/\//, '')}</span>
                    </a>
                  )}
                </div>
                {item.description && (
                  <p className={`mt-1.5 whitespace-pre-line ${baseTextSize} ${bodyColorClass} break-words`} style={baseInlineStyle}>
                    {formatDescription(item.description)}
                  </p>
                )}
                {item.technologies && item.technologies.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 min-w-0">
                    {item.technologies.map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className="rounded-full border px-2 py-0.5 text-[10px] font-semibold break-words"
                        style={{
                          borderColor: `${primaryColor}40`,
                          color: primaryColor,
                          backgroundColor: `${primaryColor}15`,
                        }}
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

  const hasSideContent = config.twoColumn && sideSections.length > 0;

  // Header Layout Override from customization controls
  const headerLayoutSetting = style?.headerLayout;

  return (
    <div
      dir={dir}
      className={`resume-paper w-full min-h-0 h-auto box-border min-w-0 break-words bg-transparent ${isDark ? 'text-slate-100' : 'text-slate-900'} ${config.shell.replace(/bg-\[[^\]]+\]|bg-[a-z0-9\/-]+|text-[a-z0-9\/-]+|font-sans|font-serif|font-mono/g, '')}`}
      style={{ ...marginStyle, ...baseInlineStyle }}
    >
      {/* 1. Terminal Window Bar (Matrix Archetype) */}
      {config.archetype === 'matrix' && (
        <div className="rounded-t-lg bg-slate-900 border border-slate-700 px-3 py-2 flex items-center justify-between mb-5 font-mono text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
            <span className="ms-2 font-bold text-slate-300">cvlyom@kernel:~ (x86_64)</span>
          </div>
          <span className="text-emerald-400 font-bold">[ONLINE]</span>
        </div>
      )}

      {/* 2. Newspaper Broadsheet Masthead */}
      {config.archetype === 'newspaper' && !headerLayoutSetting && (
        <div className={`text-center border-b-4 border-double ${isDark ? 'border-slate-700' : 'border-stone-900'} pb-4 mb-6 min-w-0 break-words`}>
          <div className={`flex justify-between text-[10px] uppercase tracking-widest font-serif border-b ${isDark ? 'border-slate-800 text-slate-400' : 'border-stone-800 text-stone-600'} pb-1 mb-3`}>
            <span>VOL. XXVI · ISSUE NO. 14</span>
            <span className={`font-bold ${headingColorClass}`}>THE CURRICULUM VITAE</span>
            <span>WORLD PROFESSIONAL EDITION</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-black font-serif uppercase tracking-tight break-words ${headingColorClass}`} style={nameInlineStyle}>
            {name}
          </h1>
          <p className="text-base font-serif italic mt-1 break-words" style={{ color: primaryColor }}>
            {title}
          </p>
        </div>
      )}

      {/* 3. Legal Memorandum Header */}
      {config.archetype === 'legal' && !headerLayoutSetting && (
        <div className={`border-2 ${isDark ? 'border-slate-700' : 'border-slate-900'} p-5 mb-6 text-center min-w-0 break-words`}>
          <div className={`text-[10px] font-bold uppercase tracking-widest ${mutedColorClass} mb-1`}>
            CURRICULUM VITAE ET STUDIORUM
          </div>
          <h1 className={`text-3xl font-black uppercase tracking-wider break-words ${headingColorClass}`} style={nameInlineStyle}>{name}</h1>
          <p className="text-sm font-semibold italic mt-1 break-words" style={{ color: primaryColor }}>
            {title}
          </p>
        </div>
      )}

      {/* 4. Hero Banner Layout Override (when user selects Banner Layout in Design Controls) */}
      {headerLayoutSetting === 'banner' && (
        <header
          className="mb-6 p-6 rounded-2xl text-white shadow-md min-w-0 break-words"
          style={{ backgroundColor: primaryColor }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 min-w-0">
            <div className="flex-1 min-w-0 break-words">
              <h1 className="text-3xl font-black tracking-tight text-white break-words" style={nameInlineStyle}>{name}</h1>
              <p className="mt-1 text-base font-bold text-white/90 break-words">{title}</p>
            </div>
            {showPhoto && (
              <img
                src={personalInfo.avatarUrl}
                alt={name}
                className={avatarStyleResult.className}
                style={avatarStyleResult.inlineStyle}
              />
            )}
          </div>
          <div className="mt-3.5 text-white/90">{contact}</div>
          {personalInfo.summary && (
            <p className={`mt-3.5 max-w-3xl whitespace-pre-line ${baseTextSize} text-white/95 break-words`} style={baseInlineStyle}>
              {personalInfo.summary}
            </p>
          )}
        </header>
      )}

      {/* 5. Centered Header Layout Override */}
      {headerLayoutSetting === 'centered' && (
        <header className={`mb-6 text-center border-b ${borderRuleColor} pb-5 min-w-0 break-words`}>
          {showPhoto && (
            <div className="flex justify-center mb-3">
              <img
                src={personalInfo.avatarUrl}
                alt={name}
                className={avatarStyleResult.className}
                style={avatarStyleResult.inlineStyle}
              />
            </div>
          )}
          <h1 className={`text-3xl font-black tracking-tight break-words ${headingColorClass}`} style={nameInlineStyle}>{name}</h1>
          <p className="mt-1 text-base font-bold break-words" style={{ color: primaryColor }}>
            {title}
          </p>
          <div className="mt-3 flex justify-center">{contact}</div>
          {personalInfo.summary && (
            <p className={`mt-3 max-w-2xl mx-auto whitespace-pre-line ${baseTextSize} ${bodyColorClass} break-words`} style={baseInlineStyle}>
              {personalInfo.summary}
            </p>
          )}
        </header>
      )}

      {/* 6. Split Header Layout Override */}
      {headerLayoutSetting === 'split' && (
        <header className={`mb-6 pb-5 border-b ${borderRuleColor} min-w-0 break-words`}>
          <div className="flex flex-wrap items-start justify-between gap-4 min-w-0">
            <div className="flex-1 min-w-0 break-words">
              <h1 className={`text-3xl font-black tracking-tight break-words ${headingColorClass}`} style={nameInlineStyle}>{name}</h1>
              <p className="mt-1 text-base font-bold break-words" style={{ color: primaryColor }}>
                {title}
              </p>
              {personalInfo.summary && (
                <p className={`mt-3 max-w-xl whitespace-pre-line ${baseTextSize} ${bodyColorClass} break-words`} style={baseInlineStyle}>
                  {personalInfo.summary}
                </p>
              )}
            </div>
            <div className="flex flex-col items-end gap-3 shrink-0">
              {showPhoto && (
                <img
                  src={personalInfo.avatarUrl}
                  alt={name}
                  className={avatarStyleResult.className}
                  style={avatarStyleResult.inlineStyle}
                />
              )}
              <div className="text-end">{contact}</div>
            </div>
          </div>
        </header>
      )}

      {/* 7. Default Archetype Header (when no layout override) */}
      {!headerLayoutSetting &&
        config.archetype !== 'newspaper' &&
        config.archetype !== 'legal' && (
          <header className={`${config.header} min-w-0 break-words`}>
            <div className="flex flex-wrap items-center justify-between gap-4 min-w-0">
              <div className="flex-1 min-w-0 break-words">
                <h1 className={`break-words ${headingColorClass} ${config.headerName}`} style={nameInlineStyle}>{name}</h1>
                <p className={`break-words ${config.headerTitle}`} style={{ color: primaryColor }}>
                  {title}
                </p>
              </div>
              {showPhoto && (
                <img
                  src={personalInfo.avatarUrl}
                  alt={name}
                  className={avatarStyleResult.className}
                  style={avatarStyleResult.inlineStyle}
                />
              )}
            </div>
            <div className="mt-3.5">{contact}</div>
            {personalInfo.summary && (
              <p
                className={`mt-3.5 max-w-3xl whitespace-pre-line ${baseTextSize} ${bodyColorClass} break-words`}
                style={baseInlineStyle}
              >
                {personalInfo.summary}
              </p>
            )}
          </header>
        )}

      {/* Contact & Summary for Newspaper & Legal when no layout override */}
      {!headerLayoutSetting &&
        (config.archetype === 'newspaper' || config.archetype === 'legal') && (
          <div className="mb-6 min-w-0 break-words">
            <div className={`border-b ${borderRuleColor} pb-3 mb-3`}>{contact}</div>
            {personalInfo.summary && (
              <p className={`whitespace-pre-line italic ${baseTextSize} ${bodyColorClass} break-words`} style={baseInlineStyle}>
                {personalInfo.summary}
              </p>
            )}
          </div>
        )}

      {/* Layout Columns: Word Columns Parity with Complete User Control */}
      {columnLayoutConfig.mode === 'single' ? (
        // Single Column: Always respect single column even if template naturally had side content
        <main className="w-full min-w-0 space-y-4">
          {orderedSections.map(renderSection)}
        </main>
      ) : (
        // Multi-Column Layouts (two-left-sidebar, two-right-sidebar, two-equal)
        (() => {
          const isLeftSidebar = columnLayoutConfig.mode === 'two-left-sidebar';
          const isRightSidebar = columnLayoutConfig.mode === 'two-right-sidebar';
          const isEqual = columnLayoutConfig.mode === 'two-equal';

          let leftList: string[] = [];
          let rightList: string[] = [];

          if (isEqual) {
            const split = splitSectionsForColumns(orderedSections, 'two-equal');
            leftList = split.leftSections;
            rightList = split.rightSections;
          } else if (isLeftSidebar) {
            // Sidebar on Left: 4 cols on Left, 8 cols on Right
            if (hasSideContent) {
              leftList = sideSections;
              rightList = mainSections;
            } else {
              const split = splitSectionsForColumns(orderedSections, 'two-left-sidebar');
              leftList = split.leftSections;
              rightList = split.rightSections;
            }
          } else {
            // isRightSidebar: Main on Left (8 cols), Sidebar on Right (4 cols)
            if (hasSideContent) {
              leftList = mainSections;
              rightList = sideSections;
            } else {
              const split = splitSectionsForColumns(orderedSections, 'two-right-sidebar');
              leftList = split.leftSections;
              rightList = split.rightSections;
            }
          }

          const leftSpan = isEqual ? 'col-span-6' : isLeftSidebar ? 'col-span-4' : 'col-span-8';
          const rightSpan = isEqual ? 'col-span-6' : isLeftSidebar ? 'col-span-8' : 'col-span-4';
          const leftIsSidebar = isLeftSidebar && hasSideContent;
          const rightIsSidebar = isRightSidebar && hasSideContent;

          return (
            <div className={`grid grid-cols-12 ${columnLayoutConfig.gapClass} min-w-0 break-words`}>
              <div className={`${leftSpan} min-w-0 space-y-4 ${leftIsSidebar ? `${sidebarClass} ${borderRuleColor}` : ''}`}>
                {leftList.map(renderSection)}
              </div>
              <div
                className={`${rightSpan} min-w-0 space-y-4 ${rightIsSidebar ? `${sidebarClass} ${borderRuleColor}` : ''} ${
                  columnLayoutConfig.divider !== 'none'
                    ? `ps-4 border-s ${columnLayoutConfig.dividerBorderClass}`
                    : ''
                }`}
              >
                {rightList.map(renderSection)}
              </div>
            </div>
          );
        })()
      )}
    </div>
  );
}

// 38 Distinct High-Fidelity Templates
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
