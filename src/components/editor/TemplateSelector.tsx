'use client';

import React, { useState, useMemo } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { TemplateId } from '@/lib/types/resume';
import {
  Layout,
  Search,
  Check,
  Sparkles,
  FileText,
  Briefcase,
  Terminal,
  Palette,
  Columns,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import {
  TEMPLATE_PRESETS,
  getTemplatePreset,
  TemplatePresetConfig,
} from '@/lib/data/templatePresets';

export const TemplateSelector: React.FC = () => {
  const {
    templateId,
    setTemplateId,
    resetToTemplateDefaults,
    personaGender,
    loadPersona,
    language,
  } = useResumeStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeTemplate = useMemo(() => {
    return getTemplatePreset(templateId as string);
  }, [templateId]);

  const categories = useMemo(() => {
    const counts: Record<string, number> = {
      all: TEMPLATE_PRESETS.length,
      ats: 0,
      executive: 0,
      tech: 0,
      creative: 0,
      minimal: 0,
      specialty: 0,
    };

    TEMPLATE_PRESETS.forEach((t) => {
      if (counts[t.category] !== undefined) {
        counts[t.category]++;
      }
    });

    return [
      { id: 'all', label: 'All Models', count: counts.all, icon: Layout },
      { id: 'ats', label: 'ATS Standards', count: counts.ats, icon: FileText },
      { id: 'executive', label: 'Executive', count: counts.executive, icon: Briefcase },
      { id: 'tech', label: 'Tech & CLI', count: counts.tech, icon: Terminal },
      { id: 'creative', label: 'Creative', count: counts.creative, icon: Palette },
      { id: 'minimal', label: 'Minimalist', count: counts.minimal, icon: Columns },
      { id: 'specialty', label: 'Academic & Global', count: counts.specialty, icon: BookOpen },
    ];
  }, []);

  const filteredTemplates = useMemo(() => {
    return TEMPLATE_PRESETS.filter((tmpl) => {
      const matchesCategory =
        selectedCategory === 'all' || tmpl.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase().trim();
      const inName = tmpl.name.toLowerCase().includes(query);
      const inArchetype = tmpl.archetype.toLowerCase().includes(query);
      const inDesc = tmpl.desc.toLowerCase().includes(query);
      const inTags = tmpl.tags.some((tag) => tag.toLowerCase().includes(query));

      return inName || inArchetype || inDesc || inTags;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-5 pb-10">
      {/* 1. Header with Active Indicator */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-800 text-white p-5 rounded-2xl shadow-sm border border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-400/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-black tracking-tight">Master Template Catalog</h2>
              <p className="text-[11px] text-slate-300">
                {TEMPLATE_PRESETS.length} Global Standards & Creative Archetypes with Auto-Tuned Controls
              </p>
            </div>
          </div>
          <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-blue-600/30 text-blue-300 border border-blue-500/40 font-bold">
            {TEMPLATE_PRESETS.length} Curated
          </span>
        </div>

        {/* Currently Applied Template Banner with Quick Reset */}
        <div className="mt-4 pt-3.5 border-t border-slate-700/80 flex items-center justify-between text-xs flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-[11px]">Active Template:</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] uppercase font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30 font-mono">
              {activeTemplate.archetype}
            </span>
            <span className="font-black text-white">{activeTemplate.name}</span>
          </div>
          <button
            type="button"
            onClick={resetToTemplateDefaults}
            className="flex items-center gap-1.5 text-[11px] text-blue-300 hover:text-white bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold border border-white/10"
            title="Reset controls to designer presets for this template"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Restore Defaults</span>
          </button>
        </div>
      </div>

      {/* 1b. Alternating Persona Profile Card */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-3.5 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-slate-800">
              Demo Persona (Alternates on Template Pick)
            </span>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600 font-mono">
            {language.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => loadPersona('female')}
            className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
              personaGender === 'female'
                ? 'bg-purple-50/80 border-purple-400 text-purple-950 ring-2 ring-purple-400/20 shadow-xs'
                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <img
              src="/women.webp"
              alt="Woman persona avatar"
              className="w-9 h-9 rounded-full object-cover shrink-0 border border-purple-300/60 shadow-2xs"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-bold truncate">Woman Profile</span>
                {personaGender === 'female' && <Check className="w-3 h-3 text-purple-600 shrink-0" />}
              </div>
              <p className="text-[10px] text-slate-500 truncate">
                {language === 'ar' ? 'مريم السعدي (تصميم)' : language === 'fr' ? 'Sarah M. (Design)' : 'Sarah J. (Design & UX)'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => loadPersona('male')}
            className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
              personaGender === 'male'
                ? 'bg-blue-50/80 border-blue-400 text-blue-950 ring-2 ring-blue-400/20 shadow-xs'
                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <img
              src="/men.webp"
              alt="Man persona avatar"
              className="w-9 h-9 rounded-full object-cover shrink-0 border border-blue-300/60 shadow-2xs"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-bold truncate">Man Profile</span>
                {personaGender === 'male' && <Check className="w-3 h-3 text-blue-600 shrink-0" />}
              </div>
              <p className="text-[10px] text-slate-500 truncate">
                {language === 'ar' ? 'أحمد المنصوري (سحابة)' : language === 'fr' ? 'Julien L. (Cloud)' : 'David M. (Cloud & Lead)'}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* 2. Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, archetype (e.g. harvard, terminal, silicon, swiss, editorial)..."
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
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  selectedCategory === cat.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Showing <strong className="text-slate-800">{filteredTemplates.length}</strong> templates
        </span>
        <span className="text-[11px] text-blue-600 font-semibold">
          Clicking a template automatically sets its curated theme & controls
        </span>
      </div>

      {/* 5. Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {filteredTemplates.map((tmpl) => {
          const isSelected = templateId === tmpl.id || (activeTemplate && activeTemplate.id === tmpl.id);
          const defaultColor = tmpl.defaultStyle.primaryColor || '#1e40af';

          return (
            <div
              key={tmpl.id}
              onClick={() => setTemplateId(tmpl.id)}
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

                {/* Name & Description */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="text-xs font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                      {tmpl.name}
                    </h3>
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 border border-white shadow-2xs"
                      style={{ backgroundColor: defaultColor }}
                      title={`Default Accent: ${defaultColor}`}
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
                  {tmpl.tags.slice(0, 3).map((tag, idx) => (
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
                  {isSelected ? 'Applied ✓' : 'Apply Preset →'}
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
