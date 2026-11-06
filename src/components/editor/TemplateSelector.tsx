'use client';

import React, { useState, useMemo } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { TemplateId } from '@/lib/types/resume';
import {
  Layout,
  Search,
  Check,
  Sparkles,
  Columns,
  SquareDashedBottom,
  Terminal,
  FileText,
  Clock,
  Briefcase,
  Compass,
  Palette,
  Newspaper,
  BookOpen,
} from 'lucide-react';

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  category: 'executive' | 'tech' | 'creative' | 'minimal' | 'specialty';
  archetype: string;
  desc: string;
  tags: string[];
  previewClass: string;
  accentDefault: string;
  isDark?: boolean;
}

export const TEMPLATES_CATALOG: TemplateMeta[] = [
  // 1. Core 10 Models
  {
    id: 'modern',
    name: 'Modern Tech',
    category: 'tech',
    archetype: 'Left Sidebar',
    desc: 'Dual-column layout with a left sidebar for skills, photo, and contact details.',
    tags: ['Sidebar', 'Dual Column', 'Clean Sans'],
    previewClass: 'border-s-6 border-s-blue-600 bg-slate-50',
    accentDefault: '#1e40af',
  },
  {
    id: 'classic',
    name: 'Classic Corporate',
    category: 'executive',
    archetype: 'Single Column',
    desc: 'Timeless single-column architecture with clean section dividers and formal spacing.',
    tags: ['Traditional', 'Corporate', 'Formal'],
    previewClass: 'border-t-4 border-t-slate-900 bg-white',
    accentDefault: '#0f172a',
  },
  {
    id: 'executive',
    name: 'Executive Leadership',
    category: 'executive',
    archetype: 'Dual-Tone Banner',
    desc: 'Prestige header block with executive summary and structured leadership milestones.',
    tags: ['Leadership', 'Banner Hero', 'C-Suite'],
    previewClass: 'bg-slate-900 text-white border-b-2 border-amber-400',
    accentDefault: '#0f172a',
    isDark: true,
  },
  {
    id: 'compact',
    name: 'Compact Density',
    category: 'minimal',
    archetype: 'High-Density 1-Page',
    desc: 'Optimized space efficiency for senior professionals fitting 10+ years on one page.',
    tags: ['Dense', '1-Page', 'Space-Saver'],
    previewClass: 'border-b-4 border-b-sky-600 bg-slate-50',
    accentDefault: '#0284c7',
  },
  {
    id: 'creative',
    name: 'Creative Studio',
    category: 'creative',
    archetype: 'Vibrant Pillar',
    desc: 'Vibrant accent pillar with elevated skill badges and dynamic visual balance.',
    tags: ['Pillar', 'Creative', 'Portfolio'],
    previewClass: 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white',
    accentDefault: '#7c3aed',
  },
  {
    id: 'tech',
    name: 'Developer Terminal',
    category: 'tech',
    archetype: 'CLI Monospace',
    desc: 'Terminal aesthetics with monospaced code prompts, comments, and tech tags.',
    tags: ['Terminal', 'Monospace', 'Dev'],
    previewClass: 'bg-slate-950 text-emerald-400 border-s-4 border-emerald-500 font-mono',
    accentDefault: '#10b981',
    isDark: true,
  },
  {
    id: 'elegant',
    name: 'Academic & Editorial',
    category: 'creative',
    archetype: 'Symmetrical Serif',
    desc: 'Refined serif typography with symmetrical rules and distinguished academic hierarchy.',
    tags: ['Serif', 'Symmetrical', 'Luxury'],
    previewClass: 'border-y border-indigo-700 bg-stone-50',
    accentDefault: '#4338ca',
  },
  {
    id: 'timeline',
    name: 'Visual Timeline',
    category: 'creative',
    archetype: 'Chronological Rail',
    desc: 'Connected vertical timeline track with milestone nodes for each career chapter.',
    tags: ['Timeline', 'Connected Dots', 'Story'],
    previewClass: 'border-s-4 border-s-teal-600 bg-white',
    accentDefault: '#0d9488',
  },
  {
    id: 'startup',
    name: 'Startup & Product',
    category: 'tech',
    archetype: 'Metric Cards',
    desc: 'High-energy layout with modular cards, metric highlights, and modern badges.',
    tags: ['Venture', 'Product', 'Badges'],
    previewClass: 'bg-slate-900 border-t-4 border-t-orange-500 text-white',
    accentDefault: '#f97316',
    isDark: true,
  },
  {
    id: 'minimal',
    name: 'Clean Minimalist',
    category: 'minimal',
    archetype: 'Whitespace Art',
    desc: 'Restrained elegance focusing purely on typography, content, and breathable margins.',
    tags: ['Minimal', 'Whitespace', 'Pure'],
    previewClass: 'border border-slate-300 bg-white',
    accentDefault: '#334155',
  },

  // 2. Specialty & Editorial Archetypes
  {
    id: 'newspaper',
    name: 'Newspaper Broadsheet',
    category: 'specialty',
    archetype: 'Masthead Broadsheet',
    desc: 'Front-page newsroom aesthetic with masthead, issue date line, and double border rules.',
    tags: ['Masthead', 'Journalism', 'Serif'],
    previewClass: 'border-y-4 border-double border-stone-900 bg-[#faf8f5]',
    accentDefault: '#1c1917',
  },
  {
    id: 'swiss',
    name: 'Swiss Modernist',
    category: 'minimal',
    archetype: '12-Column Gutter',
    desc: 'Strict Swiss International Style: left date rail, bold sans headers, stark contrast.',
    tags: ['Swiss Style', 'Grid Gutter', 'Modernist'],
    previewClass: 'border-t-4 border-slate-950 bg-white',
    accentDefault: '#dc2626',
  },
  {
    id: 'matrix',
    name: 'Matrix Cyber',
    category: 'tech',
    archetype: 'Window Shell',
    desc: 'Dark terminal environment complete with window controls, kernel tags, and green accents.',
    tags: ['Cyber', 'Terminal Bar', 'Hacker'],
    previewClass: 'bg-[#0d1117] text-emerald-400 border border-emerald-500/40 font-mono',
    accentDefault: '#10b981',
    isDark: true,
  },
  {
    id: 'noir',
    name: 'Noir Executive',
    category: 'executive',
    archetype: 'Dark Gold Luxury',
    desc: 'Deep obsidian canvas with warm amber accents and dark luxury leadership framing.',
    tags: ['Dark Mode', 'Gold Accent', 'Prestige'],
    previewClass: 'bg-slate-950 text-amber-400 border-s-4 border-amber-400',
    accentDefault: '#f59e0b',
    isDark: true,
  },
  {
    id: 'academic',
    name: 'Academic Scholar',
    category: 'specialty',
    archetype: 'Roman Numerals',
    desc: 'Curriculum Vitae structure with Roman section numbering, publication list rules, and serif type.',
    tags: ['University', 'Publications', 'Roman'],
    previewClass: 'border-y border-slate-400 bg-[#fcfbf9]',
    accentDefault: '#1e3a8a',
  },
  {
    id: 'legal',
    name: 'Legal Counsel',
    category: 'executive',
    archetype: 'Jurisprudence Box',
    desc: 'Formal counsel format with § section marks, legal memorandum box, and authoritative tone.',
    tags: ['Law', 'Section Marks', 'Memorandum'],
    previewClass: 'border-2 border-slate-900 bg-[#fafafa]',
    accentDefault: '#0f172a',
  },
  {
    id: 'prism',
    name: 'Prism Gradient',
    category: 'creative',
    archetype: 'Gradient Hero',
    desc: 'Vibrant indigo-to-pink gradient hero header with modern elevated cards.',
    tags: ['Gradient', 'Hero Banner', 'Elevated'],
    previewClass: 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white',
    accentDefault: '#6366f1',
  },
  {
    id: 'editorial',
    name: 'Magazine Editorial',
    category: 'creative',
    archetype: 'Publishing Serif',
    desc: 'Large editorial masthead with italic subtitles and fine dividing rules.',
    tags: ['Magazine', 'Serif', 'Literary'],
    previewClass: 'border-b-4 border-double border-stone-800 bg-stone-50',
    accentDefault: '#292524',
  },
  {
    id: 'monochrome',
    name: 'Monochrome High-Contrast',
    category: 'minimal',
    archetype: 'Gallery Exhibition',
    desc: 'Museum gallery aesthetic in stark black and white with ultra-clean lines.',
    tags: ['Black & White', 'Gallery', 'Stark'],
    previewClass: 'border-y-2 border-black bg-white text-black',
    accentDefault: '#000000',
  },
  {
    id: 'portfolio',
    name: 'Design Portfolio',
    category: 'creative',
    archetype: 'Framed Projects',
    desc: 'Cyan and dark slate studio profile highlighting showcase project cards.',
    tags: ['Showcase', 'Cyan', 'Studio'],
    previewClass: 'bg-slate-900 border-b-4 border-cyan-400 text-cyan-300',
    accentDefault: '#0891b2',
    isDark: true,
  },
  {
    id: 'ats',
    name: 'ATS Maximum Compatibility',
    category: 'minimal',
    archetype: 'Parser-Optimized',
    desc: 'Zero-decoration, high-contrast, linear single-column format scoring 100% on automated hiring systems.',
    tags: ['ATS 100%', 'No Slop', 'Machine-Readable'],
    previewClass: 'border-b-2 border-black bg-white text-black',
    accentDefault: '#0f172a',
  },
  {
    id: 'bold',
    name: 'Bold Signal',
    category: 'creative',
    archetype: 'Heavy Accent',
    desc: 'Orange editorial blocks and strong heavyweight headline hierarchy.',
    tags: ['Heavyweight', 'Orange', 'High Impact'],
    previewClass: 'border-s-6 border-orange-500 bg-orange-50/50',
    accentDefault: '#ea580c',
  },
  {
    id: 'zen',
    name: 'Zen Minimalist',
    category: 'minimal',
    archetype: 'Kyoto Whitespace',
    desc: 'Quiet whitespace, soft stone canvas, and delicate emerald accent lines.',
    tags: ['Quiet', 'Delicate', 'Green'],
    previewClass: 'border-s-2 border-emerald-500 bg-stone-50',
    accentDefault: '#059669',
  },
  {
    id: 'metrics',
    name: 'Data & Metrics',
    category: 'tech',
    archetype: 'Quantified KPI',
    desc: 'Product & growth engineering profile with skill meters and quantifiable achievements.',
    tags: ['KPIs', 'Numbers', 'Product'],
    previewClass: 'bg-indigo-950 border-b-4 border-indigo-400 text-white',
    accentDefault: '#4f46e5',
    isDark: true,
  },
  {
    id: 'orbit',
    name: 'Orbit Inverted',
    category: 'tech',
    archetype: 'Right Sidebar',
    desc: 'Asymmetric inverted layout: main career history on the left, skills & contact in right rail.',
    tags: ['Right Sidebar', 'Inverted', 'Violet'],
    previewClass: 'border-e-4 border-e-violet-500 bg-white',
    accentDefault: '#8b5cf6',
  },
  {
    id: 'architect',
    name: 'Architect & Spatial',
    category: 'creative',
    archetype: 'Structured Blocks',
    desc: 'Geometric structural layout with stone textures and heavy framing.',
    tags: ['Architecture', 'Geometric', 'Stone'],
    previewClass: 'border-s-8 border-stone-900 bg-[#faf9f6]',
    accentDefault: '#1c1917',
  },
  {
    id: 'consultant',
    name: 'Strategy Consultant',
    category: 'executive',
    archetype: 'Advisory Rail',
    desc: 'McKinsey/Bain advisory layout with structured competency clusters.',
    tags: ['Consulting', 'Teal', 'Advisory'],
    previewClass: 'border-b-4 border-teal-700 bg-white',
    accentDefault: '#0f766e',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Clinical',
    category: 'specialty',
    archetype: 'Medical Clinical',
    desc: 'Calm, trust-inspiring teal-green profile for doctors, nurses, and researchers.',
    tags: ['Medical', 'Clinical', 'Credentials'],
    previewClass: 'border-b-4 border-teal-500 bg-teal-50/30',
    accentDefault: '#0d9488',
  },
  {
    id: 'film',
    name: 'Cinematic Red',
    category: 'creative',
    archetype: 'Dark Cinema',
    desc: 'Deep zinc darkroom profile with crimson red director highlights.',
    tags: ['Cinema', 'Crimson', 'Dark Mode'],
    previewClass: 'bg-zinc-950 border-s-4 border-red-500 text-zinc-200',
    accentDefault: '#dc2626',
    isDark: true,
  },
  {
    id: 'product',
    name: 'Product Manager',
    category: 'tech',
    archetype: 'Feature Cards',
    desc: 'Modular cards layout designed specifically for PMs and agile team leads.',
    tags: ['PM', 'Agile', 'Modular'],
    previewClass: 'border border-blue-200 bg-slate-50',
    accentDefault: '#2563eb',
  },
  {
    id: 'research',
    name: 'Research Fellow',
    category: 'specialty',
    archetype: 'Publication Citations',
    desc: 'Rigorous peer-reviewed publication structure with formal metadata rows.',
    tags: ['Publications', 'Grants', 'Fellow'],
    previewClass: 'border-b-2 border-slate-700 bg-white',
    accentDefault: '#334155',
  },
  {
    id: 'quiet',
    name: 'Quiet Whisper',
    category: 'minimal',
    archetype: 'Soft Neutral',
    desc: 'Soft, restrained off-white tones with minimal contrast for maximum reading comfort.',
    tags: ['Soft', 'Subtle', 'Neutral'],
    previewClass: 'border-s border-slate-400 bg-[#faf9f7]',
    accentDefault: '#475569',
  },
  {
    id: 'contrast',
    name: 'High Contrast Neon',
    category: 'creative',
    archetype: 'Industrial Neon',
    desc: 'Stark black header with electric lime accents and razor-sharp typographic rules.',
    tags: ['Neon', 'Electric Lime', 'Industrial'],
    previewClass: 'bg-black text-lime-400 border-b-4 border-lime-400',
    accentDefault: '#84cc16',
    isDark: true,
  },
  {
    id: 'cobalt',
    name: 'Cobalt Systems',
    category: 'tech',
    archetype: 'Navy Systems Rail',
    desc: 'Deep cobalt blue systems engineering layout with structured architecture blocks.',
    tags: ['Cobalt', 'DevOps', 'Blue'],
    previewClass: 'border-b-4 border-blue-700 bg-[#f8faff]',
    accentDefault: '#1d4ed8',
  },
  {
    id: 'terracotta',
    name: 'Terracotta Studio',
    category: 'creative',
    archetype: 'Artisan Warmth',
    desc: 'Warm Mediterranean terracotta clay borders on cream paper.',
    tags: ['Terracotta', 'Clay', 'Artisan'],
    previewClass: 'border-s-8 border-orange-700 bg-[#fffaf7]',
    accentDefault: '#c2410c',
  },
  {
    id: 'gridline',
    name: 'Gridline Blueprint',
    category: 'tech',
    archetype: 'Schematic Grid',
    desc: 'Cyan blueprint aesthetic with monospaced metadata and technical border rules.',
    tags: ['Blueprint', 'Cyan', 'Schematic'],
    previewClass: 'border border-cyan-500 bg-white font-mono',
    accentDefault: '#0e7490',
  },

  // 3. New Contemporary Archetypes
  {
    id: 'aurora',
    name: 'Aurora Nordic',
    category: 'minimal',
    archetype: 'Nordic Clean',
    desc: 'Crisp Scandinavian design with refreshing mint-emerald accents and breathable cards.',
    tags: ['Nordic', 'Emerald', 'Clean'],
    previewClass: 'border-s-4 border-teal-500 bg-[#f7faf9]',
    accentDefault: '#0d9488',
  },
  {
    id: 'nexus',
    name: 'Nexus Cloud',
    category: 'tech',
    archetype: 'Cloud Connected',
    desc: 'Connected network nodes aesthetic with sky-blue accents and technical tags.',
    tags: ['Cloud', 'Network', 'Sky Blue'],
    previewClass: 'border border-sky-400 bg-slate-50',
    accentDefault: '#0284c7',
  },
  {
    id: 'catalyst',
    name: 'Catalyst Growth',
    category: 'executive',
    archetype: 'Growth Operator',
    desc: 'Bold impact format with high-contrast headline bars for startup operators.',
    tags: ['Growth', 'Operator', 'Impact'],
    previewClass: 'border-b-4 border-orange-500 bg-white',
    accentDefault: '#f97316',
  },
  {
    id: 'vanguard',
    name: 'Vanguard Navy',
    category: 'executive',
    archetype: 'Solid Navy Pillar',
    desc: 'Commanding navy left rail spanning the document for authoritative corporate presence.',
    tags: ['Pillar Rail', 'Navy', 'Executive'],
    previewClass: 'border-s-6 border-blue-950 bg-slate-50',
    accentDefault: '#1e3a8a',
  },
  {
    id: 'summit',
    name: 'Summit Alpine',
    category: 'executive',
    archetype: 'Crest Dividers',
    desc: 'Prestigious alpine layout with warm parchment tones and crest-like section dividers.',
    tags: ['Alpine', 'Parchment', 'Prestige'],
    previewClass: 'border-y-2 border-stone-800 bg-[#faf8f5]',
    accentDefault: '#1c1917',
  },
  {
    id: 'harmony',
    name: 'Harmony Wellness',
    category: 'creative',
    archetype: 'Soft Curves',
    desc: 'Gentle rounded card styling, soft sage tones, and empathetic typographic spacing.',
    tags: ['Wellness', 'Sage Green', 'Gentle'],
    previewClass: 'border-s-4 border-emerald-600 bg-[#fcfaf7]',
    accentDefault: '#059669',
  },
  {
    id: 'glacier',
    name: 'Glacier Pure',
    category: 'minimal',
    archetype: 'Crystalline Ice',
    desc: 'Ultra-crisp ice-blue highlights on snow-white canvas with laser-fine line dividers.',
    tags: ['Glacier', 'Ice Blue', 'Laser Clean'],
    previewClass: 'border-b-4 border-sky-300 bg-white',
    accentDefault: '#0284c7',
  },
  {
    id: 'velvet',
    name: 'Velvet Haute',
    category: 'creative',
    archetype: 'Luxury Boutique',
    desc: 'Haute-couture editorial layout with plum-magenta accents and double fine rules.',
    tags: ['Haute Couture', 'Velvet', 'Luxury'],
    previewClass: 'border-s-4 border-fuchsia-800 bg-[#faf9fa]',
    accentDefault: '#86198f',
  },
  {
    id: 'beacon',
    name: 'Beacon Engineering',
    category: 'tech',
    archetype: 'Engineering Lead',
    desc: 'Staff/Principal engineer format with systems architecture blocks and leadership tags.',
    tags: ['Principal Dev', 'Blue', 'Systems'],
    previewClass: 'border-2 border-blue-600 bg-blue-50/40',
    accentDefault: '#2563eb',
  },
  {
    id: 'ember',
    name: 'Ember Radiant',
    category: 'creative',
    archetype: 'Radiant Orange',
    desc: 'Warm orange gradient banner with radiant badges and high-energy personal brand styling.',
    tags: ['Radiant', 'Warm Amber', 'Gradient'],
    previewClass: 'bg-gradient-to-r from-orange-500 to-amber-500 text-white',
    accentDefault: '#ea580c',
  },
  {
    id: 'quantum',
    name: 'Quantum Lab',
    category: 'tech',
    archetype: 'Deep Tech Lab',
    desc: 'Deep-tech research and AI engineering layout with violet accents and formulaic clarity.',
    tags: ['Deep Tech', 'AI Research', 'Violet'],
    previewClass: 'border-b-4 border-violet-600 bg-slate-50',
    accentDefault: '#7c3aed',
  },
  {
    id: 'heritage',
    name: 'Heritage Ivy',
    category: 'specialty',
    archetype: 'Ivy League Classic',
    desc: 'Traditional Ivy-League serif CV on antique linen paper with double horizontal rules.',
    tags: ['Ivy League', 'Antique Paper', 'Traditional'],
    previewClass: 'border-y-4 border-double border-stone-800 bg-[#faf8f2]',
    accentDefault: '#1e3a8a',
  },
];

export const TemplateSelector: React.FC = () => {
  const { templateId, setTemplateId, customization, updateStyle } = useResumeStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Templates', count: TEMPLATES_CATALOG.length },
    { id: 'executive', label: 'Executive & Formal', count: TEMPLATES_CATALOG.filter((t) => t.category === 'executive').length },
    { id: 'tech', label: 'Tech & Terminal', count: TEMPLATES_CATALOG.filter((t) => t.category === 'tech').length },
    { id: 'creative', label: 'Creative & Studio', count: TEMPLATES_CATALOG.filter((t) => t.category === 'creative').length },
    { id: 'minimal', label: 'Minimal & ATS', count: TEMPLATES_CATALOG.filter((t) => t.category === 'minimal').length },
    { id: 'specialty', label: 'Specialty & Editorial', count: TEMPLATES_CATALOG.filter((t) => t.category === 'specialty').length },
  ];

  const filteredTemplates = useMemo(() => {
    return TEMPLATES_CATALOG.filter((tmpl) => {
      const matchesCategory = selectedCategory === 'all' || tmpl.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        tmpl.name.toLowerCase().includes(q) ||
        tmpl.archetype.toLowerCase().includes(q) ||
        tmpl.desc.toLowerCase().includes(q) ||
        tmpl.tags.some((tag) => tag.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleSelectTemplate = (id: TemplateId, defaultAccent: string) => {
    setTemplateId(id);
    // If user has not yet customized primary color, suggest the template's signature accent
    if (!customization.style?.primaryColor || customization.style.primaryColor === '#1e40af') {
      updateStyle({ primaryColor: defaultAccent });
    }
  };

  const activeTemplate = TEMPLATES_CATALOG.find((t) => t.id === templateId) || TEMPLATES_CATALOG[0];

  return (
    <div className="space-y-5 pb-10">
      {/* 1. Header with Active Indicator */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-2xl shadow-sm border border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-400/30 flex items-center justify-center">
              <Layout className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-black tracking-tight">Template Gallery</h2>
              <p className="text-[11px] text-slate-300">
                48 Distinct Architectural Layouts & Document Archetypes
              </p>
            </div>
          </div>
          <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-blue-600/30 text-blue-300 border border-blue-500/40 font-bold">
            {TEMPLATES_CATALOG.length} Models
          </span>
        </div>

        {/* Currently Applied Template Banner */}
        <div className="mt-4 pt-3.5 border-t border-slate-700/80 flex items-center justify-between text-xs">
          <span className="text-slate-400 text-[11px]">Currently Active:</span>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md text-[10px] uppercase font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30">
              {activeTemplate.archetype}
            </span>
            <span className="font-black text-white">{activeTemplate.name}</span>
          </div>
        </div>
      </div>

      {/* 2. Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, archetype (e.g. terminal, swiss, sidebar, masthead)..."
          className="w-full ps-10 pe-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute end-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 font-bold cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {/* 3. Category Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                selectedCategory === cat.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* 4. Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Showing <strong className="text-slate-800">{filteredTemplates.length}</strong> templates
        </span>
        <span className="text-[11px]">Instant live preview on click</span>
      </div>

      {/* 5. Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {filteredTemplates.map((tmpl) => {
          const isSelected = templateId === tmpl.id;

          return (
            <div
              key={tmpl.id}
              onClick={() => handleSelectTemplate(tmpl.id, tmpl.accentDefault)}
              className={`group relative rounded-2xl border text-start transition-all cursor-pointer overflow-hidden p-3.5 flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/40 ring-2 ring-blue-500/20 shadow-md'
                  : 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-xs'
              }`}
            >
              {/* Card Header: Preview Mockup Banner */}
              <div>
                <div
                  className={`w-full h-14 rounded-xl mb-3 shadow-2xs flex items-center justify-between px-3 transition-transform group-hover:scale-[1.01] ${tmpl.previewClass}`}
                >
                  <span className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-black/20 backdrop-blur-xs text-white">
                    {tmpl.archetype}
                  </span>
                  {isSelected && (
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xs">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  )}
                </div>

                {/* Name & Archetype */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="text-xs font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                      {tmpl.name}
                    </h3>
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 border border-white shadow-2xs"
                      style={{ backgroundColor: tmpl.accentDefault }}
                      title={`Default Accent: ${tmpl.accentDefault}`}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                    {tmpl.desc}
                  </p>
                </div>
              </div>

              {/* Tags & Action Row */}
              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1 flex-wrap">
                  {tmpl.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span
                  className={`text-[10px] font-bold ${
                    isSelected ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'
                  }`}
                >
                  {isSelected ? 'Applied ✓' : 'Select →'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-6 space-y-2">
          <p className="text-xs font-bold text-slate-700">No templates found matching &quot;{searchQuery}&quot;</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="text-xs text-blue-600 font-bold hover:underline cursor-pointer"
          >
            Reset search and filters
          </button>
        </div>
      )}
    </div>
  );
};

