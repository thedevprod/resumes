'use client';

import React from 'react';
import {
  Award,
  Briefcase,
  BriefcaseBusiness,
  Calendar,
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
  ShieldCheck,
  Landmark,
  Compass,
} from 'lucide-react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { getDir } from '@/lib/utils/fonts';
import {
  getTemplateTheme,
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

// 52 Unique Global & ATS Master Template Variants
export type MasterTemplateVariant =
  // ATS & Global Standards (10)
  | 'harvard_ats'
  | 'stanford_tech'
  | 'mit_stem'
  | 'wharton_finance'
  | 'yale_legal'
  | 'columbia_exec'
  | 'canadian_standard'
  | 'sydney_metro'
  | 'europass_clean'
  | 'uk_chronological'
  // Executive & Leadership (9)
  | 'mckinsey_advisory'
  | 'vanguard_leadership'
  | 'summit_alpine'
  | 'catalyst_operator'
  | 'dubai_executive'
  | 'riyadh_vision'
  | 'zurich_wealth'
  | 'singapore_hub'
  | 'london_city'
  // Tech, AI & Engineering (10)
  | 'silicon_architect'
  | 'terminal_developer'
  | 'quantum_ai'
  | 'cobalt_cloud'
  | 'orbit_systems'
  | 'nexus_fullstack'
  | 'data_metrics'
  | 'gridline_spec'
  | 'cyber_matrix'
  | 'bengaluru_tech'
  // Creative, Portfolio & Media (9)
  | 'studio_creative'
  | 'vibrant_prism'
  | 'neo_brutalism'
  | 'paris_couture'
  | 'milan_architecture'
  | 'film_cinema'
  | 'terracotta_studio'
  | 'beirut_atelier'
  | 'amsterdam_digital'
  // Minimalist & Editorial (7)
  | 'swiss_grid'
  | 'tokyo_zen'
  | 'stockholm_nordic'
  | 'broadsheet_news'
  | 'monochrome_gallery'
  | 'noir_prestige'
  | 'quiet_restraint'
  // Academic, Healthcare, Legal & Specialty (7)
  | 'oxford_scholar'
  | 'cambridge_research'
  | 'clinical_physician'
  | 'legal_advocate'
  | 'healthcare_nursing'
  | 'heritage_diplomat'
  | 'startup_founder';

export interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
  pageSections?: string[];
  pageNumber?: number;
  showHeader?: boolean;
}

interface VariantConfig {
  archetype:
    | 'standard'
    | 'newspaper'
    | 'swiss'
    | 'terminal'
    | 'quantum'
    | 'noir'
    | 'couture'
    | 'brutalist'
    | 'academic'
    | 'medical'
    | 'diplomatic'
    | 'gradient';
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

export const masterVariants: Record<MasterTemplateVariant, VariantConfig> = {
  // ATS & Global Standards
  harvard_ats: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-slate-900 pb-3 mb-4 text-center',
    headerName: 'text-3xl font-black uppercase tracking-normal',
    headerTitle: 'mt-0.5 text-sm font-semibold tracking-wide text-slate-700',
    section: 'mb-4',
    card: 'pb-2.5 mb-2.5 border-b border-slate-100 last:border-0',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0f172a',
  },
  stanford_tech: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-slate-200 pb-3.5 mb-4',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-blue-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1e40af',
  },
  mit_stem: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-teal-800 pb-3 mb-4',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-teal-700 font-mono',
    section: 'mb-4',
    card: 'py-2 border-b border-teal-50 last:border-0',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0f766e',
  },
  wharton_finance: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-double border-blue-950 pb-3.5 mb-4 text-center',
    headerName: 'text-3xl font-black tracking-tight text-blue-950',
    headerTitle: 'mt-0.5 text-sm font-bold uppercase tracking-widest text-blue-800',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1e3a8a',
  },
  yale_legal: {
    archetype: 'standard',
    shell: 'bg-white text-slate-950',
    header: 'border-b border-stone-800 pb-3 mb-4 text-center',
    headerName: 'text-3xl font-black tracking-normal',
    headerTitle: 'mt-0.5 text-sm italic text-stone-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-stone-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#18181b',
  },
  columbia_exec: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-slate-700 pb-4 mb-4',
    headerName: 'text-3xl font-black tracking-tight text-slate-900',
    headerTitle: 'mt-0.5 text-sm font-bold uppercase tracking-wider text-slate-600',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#334155',
  },
  canadian_standard: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-red-800 pb-3 mb-4',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-red-800',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#991b1b',
  },
  sydney_metro: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-sky-200 pb-3.5 mb-4',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-sky-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0284c7',
  },
  europass_clean: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-blue-200 pb-4 mb-4',
    headerName: 'text-3xl font-black tracking-tight text-blue-900',
    headerTitle: 'mt-0.5 text-sm font-bold text-blue-600',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-blue-50/50 p-4 rounded-xl border border-blue-100',
    defaultColor: '#2563eb',
  },
  uk_chronological: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-slate-300 pb-3 mb-4 text-center',
    headerName: 'text-3xl font-black tracking-normal text-slate-900',
    headerTitle: 'mt-0.5 text-sm font-medium italic text-slate-600',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#374151',
  },

  // Executive & Leadership
  mckinsey_advisory: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-teal-800 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight text-teal-950',
    headerTitle: 'mt-0.5 text-sm font-bold text-teal-700 tracking-wider uppercase',
    section: 'mb-4',
    card: 'py-2 border-b border-teal-50 last:border-0',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-teal-50/50 p-4 rounded-xl border border-teal-100',
    defaultColor: '#0f766e',
  },
  vanguard_leadership: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-blue-950 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight text-blue-950',
    headerTitle: 'mt-0.5 text-sm font-bold uppercase tracking-widest text-blue-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-slate-50 p-4 rounded-xl border border-slate-200',
    defaultColor: '#1e3a8a',
  },
  summit_alpine: {
    archetype: 'standard',
    shell: 'bg-[#faf8f2] text-stone-950',
    header: 'border-y-2 border-stone-800 py-3 mb-4 text-center',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm italic text-stone-700',
    section: 'mb-4',
    card: 'py-2 border-b border-stone-200 last:border-0',
    muted: 'text-stone-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1c1917',
  },
  catalyst_operator: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-s-4 border-orange-500 ps-4 py-1 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-orange-600',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'bg-orange-50/50 p-4 rounded-xl border border-orange-100',
    defaultColor: '#ea580c',
  },
  dubai_executive: {
    archetype: 'diplomatic',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-emerald-800 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight text-emerald-950',
    headerTitle: 'mt-0.5 text-sm font-bold text-emerald-700 tracking-wider',
    section: 'mb-4',
    card: 'py-2.5 border-b border-emerald-50 last:border-0',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-emerald-50/40 p-4 rounded-xl border border-emerald-100',
    defaultColor: '#047857',
  },
  riyadh_vision: {
    archetype: 'diplomatic',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-emerald-900 pb-4 mb-5 text-center',
    headerName: 'text-3xl font-black tracking-tight text-emerald-950',
    headerTitle: 'mt-0.5 text-sm font-bold text-emerald-800 uppercase tracking-widest',
    section: 'mb-4',
    card: 'py-2.5',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-slate-50 p-4 rounded-xl border border-emerald-200',
    defaultColor: '#065f46',
  },
  zurich_wealth: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-slate-900 pb-4 mb-5 text-center',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold tracking-widest uppercase text-slate-600',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1e293b',
  },
  singapore_hub: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-blue-800 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-blue-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'bg-blue-50/50 p-4 rounded-xl border border-blue-100',
    defaultColor: '#1d4ed8',
  },
  london_city: {
    archetype: 'standard',
    shell: 'bg-white text-slate-950',
    header: 'border-b-2 border-slate-900 pb-3 mb-4 text-center',
    headerName: 'text-3xl font-black tracking-normal text-slate-950',
    headerTitle: 'mt-0.5 text-sm font-semibold tracking-wider uppercase text-slate-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0f172a',
  },

  // Tech, AI & Engineering
  silicon_architect: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-indigo-200 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-indigo-700 font-mono',
    section: 'mb-4',
    card: 'py-2.5',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'bg-indigo-50/40 p-4 rounded-xl border border-indigo-100',
    defaultColor: '#4f46e5',
  },
  terminal_developer: {
    archetype: 'terminal',
    shell: 'bg-[#0d1117] text-slate-100 font-mono',
    header: 'border-b border-emerald-500/40 pb-3 mb-4',
    headerName: 'text-3xl font-black text-emerald-400',
    headerTitle: 'mt-0.5 text-sm text-slate-300 font-mono',
    section: 'mb-4',
    card: 'bg-slate-900/60 p-3 rounded-lg border border-slate-800 mb-2.5',
    muted: 'text-slate-400',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'bg-slate-950/80 p-4 rounded-xl border border-slate-800',
    defaultColor: '#10b981',
    isDark: true,
  },
  quantum_ai: {
    archetype: 'quantum',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-cyan-200 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight text-slate-900',
    headerTitle: 'mt-0.5 text-sm font-bold text-cyan-600 font-mono',
    section: 'mb-4',
    card: 'py-2.5',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'bg-cyan-50/40 p-4 rounded-xl border border-cyan-100',
    defaultColor: '#06b6d4',
  },
  cobalt_cloud: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-blue-700 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-blue-600 font-mono',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-blue-50/50 p-4 rounded-xl border border-blue-100',
    defaultColor: '#2563eb',
  },
  orbit_systems: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-violet-200 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-violet-700 font-mono',
    section: 'mb-4',
    card: 'py-2.5',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'bg-violet-50/40 p-4 rounded-xl border border-violet-100',
    defaultColor: '#7c3aed',
  },
  nexus_fullstack: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-sky-200 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-sky-600 font-mono',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'bg-sky-50/40 p-4 rounded-xl border border-sky-100',
    defaultColor: '#0284c7',
  },
  data_metrics: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-indigo-200 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-indigo-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-indigo-50/40 p-4 rounded-xl border border-indigo-100',
    defaultColor: '#4338ca',
  },
  gridline_spec: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-slate-800 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight font-mono',
    headerTitle: 'mt-0.5 text-sm font-bold text-slate-700 font-mono',
    section: 'mb-4',
    card: 'py-2 border-b border-slate-100 last:border-0',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'p-3 rounded-lg border border-slate-200',
    defaultColor: '#334155',
  },
  cyber_matrix: {
    archetype: 'terminal',
    shell: 'bg-[#0f172a] text-slate-100 font-mono',
    header: 'border-b border-emerald-500 pb-3 mb-4',
    headerName: 'text-3xl font-black text-emerald-400',
    headerTitle: 'mt-0.5 text-sm text-emerald-300 font-mono',
    section: 'mb-4',
    card: 'bg-slate-900 p-3 rounded-lg border border-slate-800 mb-2',
    muted: 'text-slate-400',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-slate-950 p-4 rounded-xl border border-slate-800',
    defaultColor: '#10b981',
    isDark: true,
  },
  bengaluru_tech: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-blue-200 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-blue-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'bg-slate-50 p-4 rounded-xl border border-slate-200',
    defaultColor: '#1d4ed8',
  },

  // Creative, Portfolio & Media
  studio_creative: {
    archetype: 'gradient',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-purple-200 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-purple-700',
    section: 'mb-4',
    card: 'py-2.5',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 text-white p-4 rounded-xl border border-slate-800',
    defaultColor: '#8b5cf6',
  },
  vibrant_prism: {
    archetype: 'gradient',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-pink-200 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight text-pink-950',
    headerTitle: 'mt-0.5 text-sm font-bold text-pink-600',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-pink-50/40 p-4 rounded-xl border border-pink-100',
    defaultColor: '#ec4899',
  },
  neo_brutalism: {
    archetype: 'brutalist',
    shell: 'bg-white text-slate-950',
    header: 'border-4 border-slate-950 p-4 mb-5 bg-amber-50',
    headerName: 'text-3xl font-black uppercase tracking-tight',
    headerTitle: 'mt-1 text-sm font-black uppercase text-orange-600',
    section: 'mb-5',
    card: 'border-2 border-slate-950 p-3 mb-3 bg-white shadow-[2px_2px_0px_rgba(0,0,0,1)]',
    muted: 'text-slate-700',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'border-2 border-slate-950 p-4 bg-orange-50/60 shadow-[3px_3px_0px_rgba(0,0,0,1)]',
    defaultColor: '#f97316',
  },
  paris_couture: {
    archetype: 'couture',
    shell: 'bg-white text-slate-950',
    header: 'border-b border-slate-300 pb-5 mb-6 text-center',
    headerName: 'text-3xl font-black tracking-wide',
    headerTitle: 'mt-1 text-xs uppercase tracking-widest text-slate-600',
    section: 'mb-5',
    card: 'py-2.5',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0f172a',
  },
  milan_architecture: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-sky-800 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-sky-700 font-mono',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-sky-50/40 p-4 rounded-xl border border-sky-100',
    defaultColor: '#0369a1',
  },
  film_cinema: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-red-800 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight text-red-950',
    headerTitle: 'mt-0.5 text-sm font-bold text-red-700 uppercase tracking-wider',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-red-50/30 p-4 rounded-xl border border-red-100',
    defaultColor: '#b91c1c',
  },
  terracotta_studio: {
    archetype: 'standard',
    shell: 'bg-[#faf6f0] text-stone-900',
    header: 'border-b-2 border-orange-900/60 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight text-orange-950',
    headerTitle: 'mt-0.5 text-sm font-bold text-orange-800',
    section: 'mb-4',
    card: 'py-2 border-b border-orange-100/60 last:border-0',
    muted: 'text-stone-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#c2410c',
  },
  beirut_atelier: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-amber-300 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight text-amber-950',
    headerTitle: 'mt-0.5 text-sm font-bold text-amber-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-amber-50/40 p-4 rounded-xl border border-amber-100',
    defaultColor: '#d97706',
  },
  amsterdam_digital: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-blue-600 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-blue-600',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-blue-50/50 p-4 rounded-xl border border-blue-100',
    defaultColor: '#3b82f6',
  },

  // Minimalist & Editorial
  swiss_grid: {
    archetype: 'swiss',
    shell: 'bg-white text-slate-950',
    header: 'border-b-4 border-slate-950 pb-4 mb-5',
    headerName: 'text-4xl font-black leading-none tracking-tight',
    headerTitle: 'text-xs font-black uppercase tracking-widest mt-1 text-red-600',
    section: 'mb-5',
    card: 'border-t border-slate-200 py-3',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#dc2626',
  },
  tokyo_zen: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-green-200 pb-4 mb-5',
    headerName: 'text-3xl font-light tracking-wide text-slate-800',
    headerTitle: 'mt-0.5 text-xs font-semibold tracking-wider uppercase text-green-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-500',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#15803d',
  },
  stockholm_nordic: {
    archetype: 'standard',
    shell: 'bg-[#f4fbfb] text-slate-900',
    header: 'border-b border-cyan-200 pb-4 mb-5',
    headerName: 'text-3xl font-bold tracking-tight text-slate-800',
    headerTitle: 'mt-0.5 text-sm font-medium text-cyan-800',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0284c7',
  },
  broadsheet_news: {
    archetype: 'newspaper',
    shell: 'bg-[#faf8f5] text-stone-950',
    header: 'border-y-4 border-double border-stone-900 py-3 mb-5 text-center',
    headerName: 'text-4xl font-black uppercase tracking-tight',
    headerTitle: 'mt-1 text-sm italic text-stone-700',
    section: 'mb-4',
    card: 'border-b border-stone-300 pb-2.5 mb-2.5 last:border-0',
    muted: 'text-stone-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1c1917',
  },
  monochrome_gallery: {
    archetype: 'standard',
    shell: 'bg-white text-black',
    header: 'border-b-2 border-black pb-3 mb-4',
    headerName: 'text-3xl font-black uppercase tracking-tight',
    headerTitle: 'mt-0.5 text-xs font-bold uppercase tracking-widest text-neutral-600',
    section: 'mb-4',
    card: 'border-b border-neutral-200 pb-2 mb-2 last:border-0',
    muted: 'text-neutral-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#000000',
  },
  noir_prestige: {
    archetype: 'noir',
    shell: 'bg-[#0f172a] text-slate-100',
    header: 'border-b border-amber-500/40 pb-4 mb-5',
    headerName: 'text-3xl font-black text-amber-300 tracking-tight',
    headerTitle: 'mt-0.5 text-xs uppercase tracking-widest text-amber-200/80',
    section: 'mb-4',
    card: 'bg-slate-900/60 p-3 rounded-lg border border-slate-800 mb-2',
    muted: 'text-slate-400',
    twoColumn: true,
    invertSidebar: false,
    sidebar: 'bg-slate-950 p-4 rounded-xl border border-slate-800',
    defaultColor: '#d97706',
    isDark: true,
  },
  quiet_restraint: {
    archetype: 'standard',
    shell: 'bg-white text-slate-800',
    header: 'pb-3 mb-4',
    headerName: 'text-3xl font-light tracking-wide text-slate-900',
    headerTitle: 'mt-0.5 text-xs font-medium uppercase tracking-widest text-slate-500',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-500',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#334155',
  },

  // Academic, Healthcare, Legal & Specialty
  oxford_scholar: {
    archetype: 'academic',
    shell: 'bg-white text-slate-950',
    header: 'border-b-2 border-blue-900 pb-3 mb-4 text-center',
    headerName: 'text-3xl font-black tracking-normal text-blue-950',
    headerTitle: 'mt-0.5 text-sm font-semibold tracking-wide uppercase text-blue-800',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1e3a8a',
  },
  cambridge_research: {
    archetype: 'academic',
    shell: 'bg-white text-slate-950',
    header: 'border-b-2 border-sky-900 pb-3 mb-4 text-center',
    headerName: 'text-3xl font-black tracking-tight text-sky-950',
    headerTitle: 'mt-0.5 text-sm font-semibold text-sky-800',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0369a1',
  },
  clinical_physician: {
    archetype: 'medical',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-cyan-700 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight text-cyan-950',
    headerTitle: 'mt-0.5 text-sm font-bold text-cyan-700',
    section: 'mb-4',
    card: 'py-2.5 border-b border-cyan-50 last:border-0',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0891b2',
  },
  legal_advocate: {
    archetype: 'standard',
    shell: 'bg-white text-slate-950',
    header: 'border-b-2 border-double border-red-950 pb-3 mb-4 text-center',
    headerName: 'text-3xl font-black tracking-normal text-red-950',
    headerTitle: 'mt-0.5 text-sm italic font-semibold text-red-800',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-stone-700',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#7f1d1d',
  },
  healthcare_nursing: {
    archetype: 'medical',
    shell: 'bg-white text-slate-900',
    header: 'border-b-2 border-sky-600 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-sky-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#0284c7',
  },
  heritage_diplomat: {
    archetype: 'diplomatic',
    shell: 'bg-white text-slate-950',
    header: 'border-y-2 border-slate-800 py-3 mb-4 text-center',
    headerName: 'text-3xl font-black tracking-normal text-slate-950',
    headerTitle: 'mt-0.5 text-sm font-semibold tracking-widest uppercase text-slate-700',
    section: 'mb-4',
    card: 'py-2',
    muted: 'text-slate-600',
    twoColumn: false,
    sidebar: '',
    defaultColor: '#1e293b',
  },
  startup_founder: {
    archetype: 'standard',
    shell: 'bg-white text-slate-900',
    header: 'border-b border-indigo-200 pb-4 mb-5',
    headerName: 'text-3xl font-black tracking-tight',
    headerTitle: 'mt-0.5 text-sm font-bold text-indigo-600',
    section: 'mb-4',
    card: 'py-2.5',
    muted: 'text-slate-600',
    twoColumn: true,
    invertSidebar: true,
    sidebar: 'bg-indigo-50/40 p-4 rounded-xl border border-indigo-100',
    defaultColor: '#6366f1',
  },
};

export const MasterTemplate: React.FC<TemplateProps & { variant: MasterTemplateVariant }> = ({
  content,
  customization,
  language,
  variant,
  pageSections,
  pageNumber = 1,
  showHeader = pageNumber === 1,
}) => {
  const config = masterVariants[variant] || masterVariants.harvard_ats;
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } =
    content;
  const { style, sectionOrder: rawSectionOrder, customSectionTitles, hiddenSections } =
    customization;
  const dir = getDir(language);

  // Dynamic Studio Controls Integration
  const theme = getTemplateTheme(style, config.defaultColor);
  const primaryColor = theme.primaryColor;
  const accentColor = theme.accentColor;
  const isDark = Boolean(config.isDark || theme.isDark);
  const isOffWhite = Boolean(style?.paperTone && style.paperTone !== 'white' && !isDark);

  const {
    baseTextSize,
    headingTextSize,
    baseInlineStyle,
    headingInlineStyle,
    nameInlineStyle,
  } = theme.textSizes;

  const subheadingTextSize =
    style?.fontSize === 'sm' ? 'text-xs' : style?.fontSize === 'lg' ? 'text-base' : 'text-sm';
  const nameTextSize =
    style?.headingSize === 'sm'
      ? 'text-lg sm:text-xl'
      : style?.headingSize === 'lg'
      ? 'text-2xl sm:text-3xl'
      : style?.headingSize === 'xl'
      ? 'text-3xl sm:text-4xl'
      : 'text-xl sm:text-2xl';

  const bodyColorClass = theme.bodyColorClass;
  const headingColorClass = theme.headingColorClass;
  const mutedColorClass = theme.mutedColorClass;
  const headerStyleResult = theme.headerStyleResult;
  const cardClassName = theme.cardClassName;
  const avatarStyleResult = theme.avatarStyleResult;
  const columnLayoutConfig = theme.columnLayoutConfig;

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';

  // Dynamic Section Gap & Card Gap based on Studio Density & Custom Gap
  const sectionGapPx =
    style?.customSectionGapPx !== undefined && style.customSectionGapPx !== null
      ? style.customSectionGapPx
      : style?.density === 'compact'
      ? 10
      : style?.density === 'spacious'
      ? 24
      : 16;

  const cardGapPx = Math.max(6, Math.round(sectionGapPx * 0.65));

  // Date Badge Component with Studio Pill / Plain-Text Toggle
  const renderDateBadge = (startDate?: string, endDate?: string, isCurrent?: boolean) => {
    if (!startDate && !endDate) return null;
    const dateContent = (
      <>
        {startDate && <bdi>{startDate}</bdi>}
        {startDate && (endDate || isCurrent) && ' — '}
        {isCurrent ? (
          <bdi>{language === 'ar' ? 'الآن' : language === 'fr' ? 'Présent' : 'Present'}</bdi>
        ) : (
          endDate && <bdi>{endDate}</bdi>
        )}
      </>
    );

    if (style?.showDateBadges === false) {
      return (
        <span className={`text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap opacity-85 ${mutedColorClass}`}>
          {dateContent}
        </span>
      );
    }

    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border shrink-0 self-start sm:self-auto whitespace-nowrap shadow-2xs ${
          isDark
            ? 'bg-slate-800/90 text-slate-200 border-slate-700'
            : 'bg-slate-100/90 text-slate-700 border-slate-200/90'
        }`}
      >
        <Calendar className="w-3 h-3 opacity-60 shrink-0" />
        <span>{dateContent}</span>
      </span>
    );
  };

  // Content Paragraph & Bullet Lines Renderer with Subtle Whitespace Gap
  const renderFormattedDescription = (text?: string) => {
    if (!text) return null;
    const formatted = formatDescriptionBullets(text, style?.bulletStyle);
    const lines = formatted.split('\n');

    if (lines.length <= 1) {
      return (
        <p
          className={`whitespace-pre-line break-words leading-relaxed py-0.5 ${baseTextSize} ${bodyColorClass}`}
          style={baseInlineStyle}
        >
          {formatted}
        </p>
      );
    }

    return (
      <div className={`space-y-1 py-1 ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
        {lines.map((line, idx) => {
          if (!line.trim()) {
            return <div key={idx} className="h-1" />;
          }
          return (
            <div key={idx} className="leading-relaxed min-w-0 break-words py-0.5">
              {line}
            </div>
          );
        })}
      </div>
    );
  };

  const showIcons = style?.showIcons !== false;
  const skillDisplay = style?.skillDisplay || 'pills';

  const sectionOrder =
    rawSectionOrder && rawSectionOrder.length > 0
      ? rawSectionOrder
      : [
          'personal',
          'experience',
          'education',
          'skills',
          'languages',
          'projects',
          'certifications',
          'volunteer',
          'awards',
          'publications',
          'custom',
        ];

  const allOrderedSections = sectionOrder.filter((k) => k !== 'personal');
  const orderedSections =
    pageSections && pageSections.length > 0
      ? pageSections.filter((k) => k !== 'personal')
      : allOrderedSections;

  const name = personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name');
  const title = personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title');

  // Contact details component with bidirectional isolation and anti-squish wrapping
  const contact = (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs min-w-0 break-normal [word-break:normal] ${mutedColorClass}`}>
      {personalInfo.email && (
        <div className="inline-flex items-center gap-1.5 min-w-0 shrink-0">
          {showIcons && <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <span dir="ltr" className="break-all">{personalInfo.email}</span>
        </div>
      )}
      {personalInfo.phone && (
        <div className="inline-flex items-center gap-1.5 min-w-0 shrink-0">
          {showIcons && <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <span dir="ltr">{personalInfo.phone}</span>
        </div>
      )}
      {personalInfo.location && (
        <div className="inline-flex items-center gap-1.5 min-w-0 shrink-0">
          {showIcons && <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: primaryColor }} />}
          <span className="whitespace-normal break-normal">{personalInfo.location}</span>
        </div>
      )}
      {personalInfo.website && (
        <div className="inline-flex items-center gap-1.5 min-w-0 shrink-0">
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

  // Skills Section
  const skillsBlock =
    skills && skills.length > 0 && !isSectionHidden('skills', hiddenSections) ? (
      <section
        key="skills"
        className="resume-section min-w-0 break-words"
        data-section-key="skills"
        style={{ marginBottom: `${sectionGapPx}px` }}
      >
        <h2
          data-break-id="header-skills"
          className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
          style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
        >
          {showIcons && <Code2 className="h-4 w-4 shrink-0" />}
          <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
        </h2>
        <div className="mt-2 min-w-0 break-words">
          {renderSkillItems(skills, skillDisplay, primaryColor, config.muted, isDark)}
        </div>
      </section>
    ) : null;

  // Languages Section
  const languagesBlock =
    languages && languages.length > 0 && !isSectionHidden('languages', hiddenSections) ? (
      <section
        key="languages"
        className="resume-section min-w-0 break-words"
        data-section-key="languages"
        style={{ marginBottom: `${sectionGapPx}px` }}
      >
        <h2
          data-break-id="header-languages"
          className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
          style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
        >
          {showIcons && <Languages className="h-4 w-4 shrink-0" />}
          <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
        </h2>
        <div className="space-y-2 text-xs min-w-0 break-words mt-2">
          {languages.map((lang) => {
            const percent = getLanguageFillPercentage(lang);
            return (
              <div key={lang.id} className="space-y-1 min-w-0 resume-card resume-break-avoid">
                <div className="flex justify-between items-baseline min-w-0">
                  <span className={`font-semibold min-w-0 break-words ${bodyColorClass}`}>{lang.name}</span>
                  <span className={`text-[10px] font-medium shrink-0 ${mutedColorClass}`}>{lang.proficiency}</span>
                </div>
                {style?.showLanguageBars !== false && (
                  <div className={`w-full rounded-full h-1.5 overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${percent}%`,
                        backgroundColor: primaryColor,
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    ) : null;

  // Render individual sections with dynamic density spacing & formatted line breathing room
  const renderSection = (key: string) => {
    switch (key) {
      case 'skills':
        return skillsBlock;

      case 'languages':
        return languagesBlock;

      case 'experience':
        if (!workExperience || workExperience.length === 0 || isSectionHidden('experience', hiddenSections))
          return null;
        return (
          <section
            key="experience"
            className="resume-section min-w-0 break-words"
            data-section-key="experience"
            style={{ marginBottom: `${sectionGapPx}px` }}
          >
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Briefcase className="h-4 w-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className="mt-2 min-w-0 break-words flex flex-col" style={{ gap: `${cardGapPx}px` }}>
              {workExperience.map((item) => (
                <div key={item.id} className={`resume-card min-w-0 break-words ${config.card} ${cardClassName}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 min-w-0">
                    <h3 className={`font-extrabold ${subheadingTextSize} ${headingColorClass} min-w-0 break-normal [word-break:normal]`}>
                      {item.position}
                    </h3>
                    {renderDateBadge(item.startDate, item.endDate, item.current)}
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-2 text-xs font-semibold mb-1 min-w-0 pt-0.5">
                    <span className="font-bold min-w-0 break-normal [word-break:normal]" style={{ color: primaryColor }}>
                      {item.company}
                    </span>
                    {item.location && <span className={`text-[11px] opacity-80 shrink-0 ${mutedColorClass}`}>{item.location}</span>}
                  </div>
                  {renderFormattedDescription(item.description)}
                </div>
              ))}
            </div>
          </section>
        );

      case 'education':
        if (!education || education.length === 0 || isSectionHidden('education', hiddenSections))
          return null;
        return (
          <section
            key="education"
            className="resume-section min-w-0 break-words"
            data-section-key="education"
            style={{ marginBottom: `${sectionGapPx}px` }}
          >
            <h2
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="h-4 w-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className="mt-2 min-w-0 break-words flex flex-col" style={{ gap: `${cardGapPx}px` }}>
              {education.map((item) => (
                <div key={item.id} className={`resume-card min-w-0 break-words ${config.card} ${cardClassName}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 min-w-0">
                    <h3 className={`font-extrabold ${subheadingTextSize} ${headingColorClass} min-w-0 break-normal [word-break:normal]`}>
                      {item.institution}
                    </h3>
                    {renderDateBadge(item.startDate, item.endDate)}
                  </div>
                  <div className="text-xs font-semibold mb-1 min-w-0 break-normal [word-break:normal] pt-0.5" style={{ color: primaryColor }}>
                    {item.degree} {item.field && `• ${item.field}`}
                  </div>
                  {renderFormattedDescription(item.description)}
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0 || isSectionHidden('projects', hiddenSections))
          return null;
        return (
          <section
            key="projects"
            className="resume-section min-w-0 break-words"
            data-section-key="projects"
            style={{ marginBottom: `${sectionGapPx}px` }}
          >
            <h2
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="h-4 w-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className="mt-2 min-w-0 break-words flex flex-col" style={{ gap: `${cardGapPx}px` }}>
              {projects.map((item) => (
                <div key={item.id} className={`resume-card min-w-0 break-words ${config.card} ${cardClassName}`}>
                  <div className="flex items-center justify-between gap-2 min-w-0">
                    <h3 className={`font-extrabold ${subheadingTextSize} ${headingColorClass} min-w-0 break-words`}>
                      {item.title}
                    </h3>
                    {item.url && (
                      <a
                        dir="ltr"
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs flex items-center gap-1 hover:underline shrink-0"
                        style={{ color: primaryColor }}
                      >
                        <span className="break-all">{item.url.replace(/^https?:\/\//, '')}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  {renderFormattedDescription(item.description)}
                </div>
              ))}
            </div>
          </section>
        );

      case 'custom':
        if (!customSections || customSections.length === 0) return null;
        return (
          <div key="custom" className="min-w-0 break-words flex flex-col" style={{ gap: `${sectionGapPx}px` }}>
            {customSections.map((sec) => (
              <section
                key={sec.id}
                className="resume-section min-w-0 break-words"
                style={{ marginBottom: `${sectionGapPx}px` }}
              >
                <h2
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="h-4 w-4 shrink-0" />}
                  <span>{sec.title}</span>
                </h2>
                <div className="mt-2 min-w-0 break-words flex flex-col" style={{ gap: `${cardGapPx}px` }}>
                  {sec.items.map((item) => (
                    <div key={item.id} className={`resume-card min-w-0 break-words ${config.card} ${cardClassName}`}>
                      <div className="flex justify-between items-baseline min-w-0 gap-1">
                        <h3 className={`font-bold ${subheadingTextSize} ${headingColorClass} min-w-0 break-words`}>
                          {item.title}
                        </h3>
                        {item.date && renderDateBadge(item.date)}
                      </div>
                      {item.subtitle && (
                        <div className={`text-xs font-semibold mt-0.5 mb-1 ${mutedColorClass}`}>{item.subtitle}</div>
                      )}
                      {renderFormattedDescription(item.description)}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  // Header Component with Studio Controls Alignment & Banner Modes
  const effectiveHeaderLayout = style?.headerLayout || style?.personalInfoLayout;
  const hasUserHeaderChoice = Boolean(effectiveHeaderLayout);

  const isCentered = hasUserHeaderChoice
    ? effectiveHeaderLayout === 'centered'
    : config.header.includes('text-center');

  const isBanner = hasUserHeaderChoice
    ? effectiveHeaderLayout === 'banner'
    : config.archetype === 'gradient';

  const isSplit = effectiveHeaderLayout === 'split';
  const isCompactInline = effectiveHeaderLayout === 'compact-inline';

  // Personal Info Text Direction (Override or inherit from document language)
  const headerDir =
    style?.personalInfoDirection && style.personalInfoDirection !== 'auto'
      ? style.personalInfoDirection
      : dir;

  // Resolve header container classes: If user chose non-centered, strip template text-center
  const resolvedHeaderClass = isBanner
    ? 'p-5 sm:p-6 rounded-2xl text-white shadow-xs'
    : isCentered
    ? `${config.header.includes('text-center') ? config.header : `${config.header} text-center`}`
    : config.header.replace(/\btext-center\b/g, 'text-start');

  const headerContent = (
    <header
      dir={headerDir}
      data-break-id="header-main"
      className={`min-w-0 break-words ${resolvedHeaderClass}`}
      style={
        isBanner
          ? {
              backgroundColor: primaryColor,
              backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${accentColor})`,
            }
          : undefined
      }
    >
      {isCentered ? (
        // Centered Header Layout: Everything balanced along vertical center axis
        <div className="flex flex-col items-center text-center w-full min-w-0">
          {showPhoto && (
            <div className="shrink-0 mb-3">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={avatarStyleResult.className}
                style={avatarStyleResult.inlineStyle}
              />
            </div>
          )}
          <h1
            className={`${nameTextSize} font-black tracking-tight leading-tight break-normal [word-break:normal] [hyphens:none] ${
              isBanner ? 'text-white' : headingColorClass
            }`}
            style={nameInlineStyle}
          >
            {name}
          </h1>
          <p
            className={`text-sm sm:text-base font-bold mt-1 break-normal [word-break:normal] ${
              isBanner ? 'text-white/90' : ''
            }`}
            style={isBanner ? undefined : { color: primaryColor }}
          >
            {title}
          </p>
          <div className="mt-3 flex justify-center w-full">{contact}</div>
        </div>
      ) : isSplit ? (
        // Split Header Layout: Name & title prominently displayed on one side, profile photo on the other.
        <div className="w-full min-w-0 space-y-2.5">
          <div className="flex items-start justify-between gap-4 w-full min-w-0">
            <div className="min-w-0 flex-1">
              <h1
                className={`${nameTextSize} font-black tracking-tight leading-tight break-normal [word-break:normal] [hyphens:none] ${
                  isBanner ? 'text-white' : headingColorClass
                }`}
                style={nameInlineStyle}
              >
                {name}
              </h1>
              <p
                className={`text-sm sm:text-base font-bold mt-1 break-normal [word-break:normal] ${
                  isBanner ? 'text-white/90' : ''
                }`}
                style={isBanner ? undefined : { color: primaryColor }}
              >
                {title}
              </p>
            </div>
            {showPhoto && (
              <div className="shrink-0">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                  className={avatarStyleResult.className}
                  style={avatarStyleResult.inlineStyle}
                />
              </div>
            )}
          </div>
          <div className="w-full pt-1 min-w-0">{contact}</div>
        </div>
      ) : isCompactInline ? (
        // Compact Inline Layout: Ultra-efficient high-density single line flow
        <div className="w-full min-w-0 flex items-center gap-4">
          {showPhoto && (
            <div className="shrink-0">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={avatarStyleResult.className}
                style={avatarStyleResult.inlineStyle}
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1">
              <h1
                className={`${nameTextSize} font-black tracking-tight break-normal [word-break:normal] [hyphens:none] ${
                  isBanner ? 'text-white' : headingColorClass
                }`}
                style={nameInlineStyle}
              >
                {name}
              </h1>
              <span className={`text-sm font-bold ${isBanner ? 'text-white/90' : ''}`} style={isBanner ? undefined : { color: primaryColor }}>
                • {title}
              </span>
            </div>
            <div className="mt-1.5">{contact}</div>
          </div>
        </div>
      ) : (
        // Classic & Standard Layout: Avatar alongside text. If photo is hidden or absent, text expands to 100% full width.
        <div className="flex items-center gap-5 min-w-0">
          {showPhoto && (
            <div className="shrink-0 mb-1">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={avatarStyleResult.className}
                style={avatarStyleResult.inlineStyle}
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h1
              className={`${nameTextSize} font-black tracking-tight leading-tight break-normal [word-break:normal] [hyphens:none] ${
                isBanner ? 'text-white' : headingColorClass
              }`}
              style={nameInlineStyle}
            >
              {name}
            </h1>
            <p
              className={`text-sm sm:text-base font-bold mt-1 break-normal [word-break:normal] ${
                isBanner ? 'text-white/90' : ''
              }`}
              style={isBanner ? undefined : { color: primaryColor }}
            >
              {title}
            </p>
            <div className="mt-2.5">{contact}</div>
          </div>
        </div>
      )}

      {personalInfo.summary && (
        <div
          className={`mt-3 whitespace-pre-line break-words leading-relaxed ${
            isBanner ? 'text-white/90' : bodyColorClass
          } ${baseTextSize} py-0.5`}
          style={baseInlineStyle}
        >
          {renderFormattedDescription(personalInfo.summary)}
        </div>
      )}
    </header>
  );

  // Strip hardcoded background classes from template shell so paperTone can shine through without conflict
  const sanitizedShell = config.shell
    .replace(/\bbg-\[[^\]]+\]/g, '')
    .replace(/\bbg-[a-z0-9\/-]+/g, '')
    .trim();

  // Column Section Division: Use intelligent multi-column partitioning
  return (
    <div
      dir={dir}
      className={`resume-paper w-full min-h-0 h-auto min-w-0 break-words ${sanitizedShell} bg-transparent ${
        isDark ? 'text-slate-100' : 'text-slate-900'
      }`}
      style={{
        lineHeight: theme.textSizes.baseInlineStyle.lineHeight,
        '--line-height': theme.textSizes.baseInlineStyle.lineHeight,
      } as React.CSSProperties}
    >
      {showHeader && headerContent}

      {/* Page Columns Architecture with Full Studio Suite Control */}
      {(() => {
        const split = splitSectionsForColumns(
          orderedSections,
          columnLayoutConfig.mode,
          customization.sectionColumns
        );
        const { fullSections, col1Sections, col2Sections, col3Sections } = split;

        // Render full-width spanning sections at top
        const fullContent = fullSections.length > 0 && (
          <div
            className="w-full min-w-0 flex flex-col"
            style={{ gap: `${sectionGapPx}px`, marginBottom: `${sectionGapPx}px` }}
          >
            {fullSections.map(renderSection)}
          </div>
        );

        if (!columnLayoutConfig.isMultiColumn) {
          // Single Column Layout: All sections render sequentially, filling 100% width
          return (
            <main
              className="w-full min-w-0 flex flex-col"
              style={{ gap: `${sectionGapPx}px` }}
            >
              {orderedSections.map(renderSection)}
            </main>
          );
        }

        // Multi-Column Flow Mode (Newspaper / Magazine continuous column flow within page)
        if (columnLayoutConfig.flowMode === 'continuous-flow') {
          const flowItems = orderedSections.filter((k) => !fullSections.includes(k));
          const numCols = columnLayoutConfig.colCount || 2;
          const chunkSize = Math.ceil(flowItems.length / numCols);
          return (
            <div className="w-full min-w-0">
              {fullContent}
              <div
                className={`grid ${columnLayoutConfig.gapClass} min-w-0 break-words`}
                style={{ gridTemplateColumns: columnLayoutConfig.gridTemplateColumns }}
              >
                {Array.from({ length: numCols }).map((_, cIdx) => {
                  const items = flowItems.slice(cIdx * chunkSize, (cIdx + 1) * chunkSize);
                  return (
                    <div
                      key={cIdx}
                      className={`min-w-0 flex flex-col ${
                        cIdx > 0 && columnLayoutConfig.divider !== 'none'
                          ? `ps-4 border-s ${columnLayoutConfig.dividerBorderClass}`
                          : ''
                      }`}
                      style={{ gap: `${sectionGapPx}px` }}
                    >
                      {items.map(renderSection)}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        }

        // Vertical Multi-Column with Precision Sizing & Dedicated Placement
        const isLeftSidebar = columnLayoutConfig.mode === 'two-left-sidebar';
        const isRightSidebar = columnLayoutConfig.mode === 'two-right-sidebar';

        return (
          <div className="w-full min-w-0">
            {fullContent}
            <div
              className={`grid ${columnLayoutConfig.gapClass} min-w-0 break-words`}
              style={{ gridTemplateColumns: columnLayoutConfig.gridTemplateColumns }}
            >
              {/* Column 1 */}
              <div
                className={`min-w-0 flex flex-col ${
                  isLeftSidebar && config.sidebar ? config.sidebar : ''
                }`}
                style={{ gap: `${sectionGapPx}px` }}
              >
                {col1Sections.map(renderSection)}
              </div>

              {/* Column 2 */}
              <div
                className={`min-w-0 flex flex-col ${
                  isRightSidebar && config.sidebar ? config.sidebar : ''
                } ${
                  columnLayoutConfig.divider !== 'none'
                    ? `ps-4 border-s ${columnLayoutConfig.dividerBorderClass}`
                    : ''
                }`}
                style={{ gap: `${sectionGapPx}px` }}
              >
                {col2Sections.map(renderSection)}
              </div>

              {/* Column 3 (if 3-column layout) */}
              {columnLayoutConfig.colCount === 3 && (
                <div
                  className={`min-w-0 flex flex-col ${
                    columnLayoutConfig.divider !== 'none'
                      ? `ps-4 border-s ${columnLayoutConfig.dividerBorderClass}`
                      : ''
                  }`}
                  style={{ gap: `${sectionGapPx}px` }}
                >
                  {col3Sections.map(renderSection)}
                </div>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
};

// 52 Master Global Template Components
// 1. ATS & Global Standards
export const HarvardAtsTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="harvard_ats" />;
export const StanfordTechTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="stanford_tech" />;
export const MitStemTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="mit_stem" />;
export const WhartonFinanceTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="wharton_finance" />;
export const YaleLegalTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="yale_legal" />;
export const ColumbiaExecTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="columbia_exec" />;
export const CanadianStandardTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="canadian_standard" />;
export const SydneyMetroTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="sydney_metro" />;
export const EuropassCleanTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="europass_clean" />;
export const UkChronologicalTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="uk_chronological" />;

// 2. Executive & Leadership
export const MckinseyAdvisoryTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="mckinsey_advisory" />;
export const VanguardLeadershipTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="vanguard_leadership" />;
export const SummitAlpineTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="summit_alpine" />;
export const CatalystOperatorTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="catalyst_operator" />;
export const DubaiExecutiveTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="dubai_executive" />;
export const RiyadhVisionTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="riyadh_vision" />;
export const ZurichWealthTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="zurich_wealth" />;
export const SingaporeHubTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="singapore_hub" />;
export const LondonCityTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="london_city" />;

// 3. Tech, AI & Engineering
export const SiliconArchitectTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="silicon_architect" />;
export const TerminalDeveloperTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="terminal_developer" />;
export const QuantumAiTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="quantum_ai" />;
export const CobaltCloudTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="cobalt_cloud" />;
export const OrbitSystemsTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="orbit_systems" />;
export const NexusFullstackTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="nexus_fullstack" />;
export const DataMetricsTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="data_metrics" />;
export const GridlineSpecTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="gridline_spec" />;
export const CyberMatrixTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="cyber_matrix" />;
export const BengaluruTechTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="bengaluru_tech" />;

// 4. Creative, Portfolio & Media
export const StudioCreativeTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="studio_creative" />;
export const VibrantPrismTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="vibrant_prism" />;
export const NeoBrutalismTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="neo_brutalism" />;
export const ParisCoutureTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="paris_couture" />;
export const MilanArchitectureTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="milan_architecture" />;
export const FilmCinemaTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="film_cinema" />;
export const TerracottaStudioTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="terracotta_studio" />;
export const BeirutAtelierTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="beirut_atelier" />;
export const AmsterdamDigitalTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="amsterdam_digital" />;

// 5. Minimalist & Editorial
export const SwissGridTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="swiss_grid" />;
export const TokyoZenTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="tokyo_zen" />;
export const StockholmNordicTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="stockholm_nordic" />;
export const BroadsheetNewsTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="broadsheet_news" />;
export const MonochromeGalleryTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="monochrome_gallery" />;
export const NoirPrestigeTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="noir_prestige" />;
export const QuietRestraintTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="quiet_restraint" />;

// 6. Academic, Healthcare, Legal & Specialty
export const OxfordScholarTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="oxford_scholar" />;
export const CambridgeResearchTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="cambridge_research" />;
export const ClinicalPhysicianTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="clinical_physician" />;
export const LegalAdvocateTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="legal_advocate" />;
export const HealthcareNursingTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="healthcare_nursing" />;
export const HeritageDiplomatTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="heritage_diplomat" />;
export const StartupFounderTemplate: React.FC<TemplateProps> = (props) => <MasterTemplate {...props} variant="startup_founder" />;

// Backward-Compatibility Aliases (so any legacy references map cleanly)
export const ModernTemplate = StanfordTechTemplate;
export const ClassicTemplate = HarvardAtsTemplate;
export const MinimalTemplate = TokyoZenTemplate;
export const ExecutiveTemplate = VanguardLeadershipTemplate;
export const CompactTemplate = MitStemTemplate;
export const CreativeTemplate = StudioCreativeTemplate;
export const TechTemplate = SiliconArchitectTemplate;
export const ElegantTemplate = ParisCoutureTemplate;
export const TimelineTemplate = BroadsheetNewsTemplate;
export const StartupTemplate = StartupFounderTemplate;
export const AtsTemplate = HarvardAtsTemplate;
export const SwissTemplate = SwissGridTemplate;
export const MonochromeTemplate = MonochromeGalleryTemplate;
export const NoirTemplate = NoirPrestigeTemplate;
export const AcademicTemplate = OxfordScholarTemplate;
export const PortfolioTemplate = StudioCreativeTemplate;
export const BoldTemplate = NeoBrutalismTemplate;
export const ZenTemplate = TokyoZenTemplate;
export const MetricsTemplate = DataMetricsTemplate;
export const OrbitTemplate = OrbitSystemsTemplate;
export const NewspaperTemplate = BroadsheetNewsTemplate;
export const ArchitectTemplate = MilanArchitectureTemplate;
export const ConsultantTemplate = MckinseyAdvisoryTemplate;
export const HealthcareTemplate = ClinicalPhysicianTemplate;
export const LegalTemplate = LegalAdvocateTemplate;
export const FilmTemplate = FilmCinemaTemplate;
export const ProductTemplate = SiliconArchitectTemplate;
export const ResearchTemplate = CambridgeResearchTemplate;
export const QuietTemplate = QuietRestraintTemplate;
export const ContrastTemplate = GridlineSpecTemplate;
export const CobaltTemplate = CobaltCloudTemplate;
export const TerracottaTemplate = TerracottaStudioTemplate;
export const GridlineTemplate = GridlineSpecTemplate;
export const PrismTemplate = VibrantPrismTemplate;
export const AuroraTemplate = StockholmNordicTemplate;
export const NexusTemplate = NexusFullstackTemplate;
export const CatalystTemplate = CatalystOperatorTemplate;
export const SummitTemplate = SummitAlpineTemplate;
export const VanguardTemplate = VanguardLeadershipTemplate;
export const MatrixTemplate = TerminalDeveloperTemplate;
export const HarmonyTemplate = TokyoZenTemplate;
export const GlacierTemplate = StockholmNordicTemplate;
export const VelvetTemplate = ParisCoutureTemplate;
export const BeaconTemplate = SiliconArchitectTemplate;
export const EmberTemplate = TerracottaStudioTemplate;
export const QuantumTemplate = QuantumAiTemplate;
export const HeritageTemplate = HeritageDiplomatTemplate;
export const EditorialTemplate = BroadsheetNewsTemplate;
