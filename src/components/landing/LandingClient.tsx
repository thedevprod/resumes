'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { translations, UILanguage } from '@/lib/i18n/translations';
import { getDir } from '@/lib/utils/fonts';
import {
  Globe2,
  Sparkles,
  Zap,
  FileDown,
  Layers,
  ArrowRight,
  Database,
  CheckCircle2,
  Eye,
  Sliders,
  Type,
  Maximize2,
  Palette,
  Check,
} from 'lucide-react';

export const LandingClient: React.FC = () => {
  const router = useRouter();
  const [uiLanguage, setUiLanguage] = useState<UILanguage>('en');
  const [isLoadingGuest, setIsLoadingGuest] = useState(false);
  const [selectedModel, setSelectedModel] = useState<'modern' | 'classic' | 'minimal'>('modern');

  const t = translations[uiLanguage];
  const uiDir = getDir(uiLanguage);

  const handleGuestLogin = async (templateId?: string) => {
    setIsLoadingGuest(true);
    try {
      await fetch('/api/auth/guest', { method: 'POST' });
      const query = templateId ? `?template=${templateId}` : '';
      router.push(`/editor/guest${query}`);
    } catch (err) {
      console.error(err);
      const query = templateId ? `?template=${templateId}` : '';
      router.push(`/editor/guest${query}`);
    } finally {
      setIsLoadingGuest(false);
    }
  };

  const resumeModels = [
    {
      id: 'modern' as const,
      name: t.templateModern,
      category: 'Executive & Tech',
      tagline: 'Dual-column layout with sidebar for skills, photo, and quick-scan contact data.',
      accent: 'from-blue-600 to-indigo-600',
      bgTag: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      features: ['2-Column Dynamic Grid', 'Accent Colored Sidebar', 'Skill Proficiency Meters', 'ATS Optimized'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex gap-2.5 overflow-hidden text-[9px] shadow-inner select-none">
          <div className="w-1/3 bg-slate-800/80 rounded-lg p-2 flex flex-col justify-between border-e border-slate-700/50">
            <div className="space-y-1.5">
              <div className="w-9 h-9 rounded-full bg-blue-500/30 border border-blue-400/40 mx-auto" />
              <div className="h-1.5 w-12 bg-blue-400 rounded-sm mx-auto" />
              <div className="h-1 w-16 bg-slate-600 rounded-sm mx-auto" />
              <div className="pt-2 space-y-1">
                <div className="h-1 w-full bg-slate-700 rounded-sm" />
                <div className="h-1 w-3/4 bg-slate-700 rounded-sm" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="h-1 w-10 bg-blue-400 rounded-sm" />
              <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-4/5" />
              </div>
            </div>
          </div>
          <div className="flex-1 p-1 space-y-2">
            <div className="space-y-1 border-b border-slate-800 pb-2">
              <div className="h-2.5 w-24 bg-white rounded-sm font-bold" />
              <div className="h-1.5 w-16 bg-blue-400 rounded-sm" />
              <div className="h-1 w-full bg-slate-600 rounded-sm" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-14 bg-slate-400 rounded-sm" />
              <div className="h-1 w-full bg-slate-700 rounded-sm" />
              <div className="h-1 w-5/6 bg-slate-700 rounded-sm" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'classic' as const,
      name: t.templateClassic,
      category: 'Corporate, Finance & Law',
      tagline: 'Timeless single-column typography with clean horizontal section dividers.',
      accent: 'from-emerald-600 to-teal-600',
      bgTag: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      features: ['Centered Formal Header', 'Serif / Sans Pairings', 'Horizontal Section Bars', 'Maximum Content Density'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex flex-col justify-between overflow-hidden text-[9px] shadow-inner select-none">
          <div className="text-center space-y-1.5 border-b border-slate-800 pb-2.5">
            <div className="h-2.5 w-28 bg-white rounded-sm mx-auto font-bold" />
            <div className="h-1.5 w-20 bg-emerald-400 rounded-sm mx-auto" />
            <div className="flex justify-center gap-2 pt-0.5">
              <div className="h-1 w-10 bg-slate-600 rounded-sm" />
              <div className="h-1 w-10 bg-slate-600 rounded-sm" />
              <div className="h-1 w-10 bg-slate-600 rounded-sm" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="space-y-1">
              <div className="h-1.5 w-20 bg-emerald-400 rounded-sm border-b border-emerald-500/40 pb-1" />
              <div className="h-1 w-full bg-slate-700 rounded-sm" />
              <div className="h-1 w-4/5 bg-slate-700 rounded-sm" />
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-16 bg-emerald-400 rounded-sm border-b border-emerald-500/40 pb-1" />
              <div className="h-1 w-full bg-slate-700 rounded-sm" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'minimal' as const,
      name: t.templateMinimal,
      category: 'Creative, Design & Tech',
      tagline: 'High-contrast minimalist layout focusing on impactful achievements and skills.',
      accent: 'from-purple-600 to-pink-600',
      bgTag: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      features: ['Minimalist Left Line Accents', 'Uncluttered Breathing Room', 'Modern High-Contrast', 'Universal ATS Parsing'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex flex-col justify-between overflow-hidden text-[9px] shadow-inner select-none">
          <div className="space-y-1 border-b border-slate-800 pb-2">
            <div className="h-3 w-28 bg-white rounded-sm" />
            <div className="h-1.5 w-20 bg-purple-400 rounded-sm" />
            <div className="h-1 w-40 bg-slate-600 rounded-sm" />
          </div>
          <div className="space-y-2">
            <div className="border-s-2 border-purple-500 ps-2 space-y-1">
              <div className="h-1.5 w-24 bg-white rounded-sm" />
              <div className="h-1 w-full bg-slate-700 rounded-sm" />
              <div className="h-1 w-3/4 bg-slate-700 rounded-sm" />
            </div>
            <div className="border-s-2 border-purple-500 ps-2 space-y-1">
              <div className="h-1.5 w-20 bg-white rounded-sm" />
              <div className="h-1 w-full bg-slate-700 rounded-sm" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'executive' as const,
      name: 'Executive Leadership',
      category: 'C-Suite, Directors & VPs',
      tagline: 'Distinguished dual-tone banner layout with strategic leadership highlights.',
      accent: 'from-slate-700 to-slate-900',
      bgTag: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
      features: ['Dual-Tone Executive Header', 'Strategic Mission Quote', 'Corporate Career Grid', 'High-Impact Board Ready'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex flex-col justify-between overflow-hidden text-[9px] shadow-inner select-none">
          <div className="bg-slate-800 p-2 rounded-lg space-y-1 border-b border-blue-400/40">
            <div className="h-2.5 w-28 bg-white rounded-sm font-bold" />
            <div className="h-1.5 w-20 bg-blue-300 rounded-sm" />
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="h-1.5 w-16 bg-slate-400 rounded-sm" />
            <div className="border-s-2 border-slate-500 ps-1.5 space-y-1">
              <div className="h-1 w-full bg-slate-700 rounded-sm" />
              <div className="h-1 w-3/4 bg-slate-700 rounded-sm" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'compact' as const,
      name: 'Compact Density',
      category: 'Engineering & Data Science',
      tagline: 'High-density 1-page engineering format engineered to maximize content impact.',
      accent: 'from-sky-600 to-cyan-600',
      bgTag: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      features: ['Single-Page Density Engine', 'Inline Tech & Metrics', 'Space-Efficient Dividers', 'Zero Page Spillover'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex flex-col justify-between overflow-hidden text-[9px] shadow-inner select-none">
          <div className="flex justify-between items-center border-b border-sky-500 pb-1.5">
            <div className="h-2.5 w-24 bg-white rounded-sm font-bold" />
            <div className="h-1.5 w-16 bg-sky-400 rounded-sm" />
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-14 bg-sky-400 rounded-sm" />
            <div className="h-1 w-full bg-slate-700 rounded-sm" />
            <div className="h-1 w-5/6 bg-slate-700 rounded-sm" />
            <div className="flex gap-1 pt-1">
              <div className="h-2 w-8 bg-slate-800 rounded-xs" />
              <div className="h-2 w-8 bg-slate-800 rounded-xs" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'creative' as const,
      name: 'Creative Portfolio',
      category: 'Design, Product & Media',
      tagline: 'Asymmetric colored pillar with vibrant tags and graphic project showcases.',
      accent: 'from-purple-600 to-pink-600',
      bgTag: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      features: ['Gradient Accent Pillar', 'Modern Skill Badges', 'Showcase Project Cards', 'Dynamic Visual Rhythm'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex gap-2 overflow-hidden text-[9px] shadow-inner select-none">
          <div className="w-1/3 bg-gradient-to-b from-purple-700 to-indigo-900 rounded-lg p-1.5 space-y-1">
            <div className="w-6 h-6 rounded-full bg-white/20 mx-auto" />
            <div className="h-1.5 w-10 bg-white/80 rounded-xs mx-auto" />
            <div className="h-1 w-12 bg-white/50 rounded-xs mx-auto" />
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="h-2.5 w-20 bg-white rounded-sm font-bold" />
            <div className="h-1.5 w-14 bg-purple-400 rounded-sm" />
            <div className="h-1 w-full bg-slate-700 rounded-sm" />
            <div className="p-1.5 rounded bg-slate-800/80 border border-slate-700">
              <div className="h-1.5 w-16 bg-white/80 rounded-xs mb-1" />
              <div className="h-1 w-full bg-slate-700 rounded-xs" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'tech' as const,
      name: 'Developer Terminal',
      category: 'Software, DevOps & Cloud',
      tagline: 'Code-comment section headers, monospace tags, and crisp engineering aesthetic.',
      accent: 'from-emerald-600 to-teal-700',
      bgTag: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      features: ['Monospace Tag Accents', 'Code Header Banner', 'Skill Proficiency Meters', 'Project GitHub Badges'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex flex-col justify-between overflow-hidden text-[9px] shadow-inner select-none font-mono">
          <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 space-y-1">
            <div className="text-[8px] text-emerald-400">// profile.json</div>
            <div className="h-2.5 w-28 bg-white rounded-xs" />
            <div className="h-1.5 w-20 bg-sky-400 rounded-xs" />
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="text-[8px] text-emerald-400">// experience</div>
            <div className="h-1 w-full bg-slate-700 rounded-xs" />
            <div className="h-1 w-3/4 bg-slate-700 rounded-xs" />
          </div>
        </div>
      ),
    },
    {
      id: 'elegant' as const,
      name: 'Academic & Editorial',
      category: 'Legal, Research & Academia',
      tagline: 'Timeless luxury serif typography with centered symmetrical divider ornaments.',
      accent: 'from-indigo-600 to-purple-800',
      bgTag: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      features: ['Centered Formal Header', 'Serif Typographic Scale', 'Ornate Diamond Dividers', 'High Editorial Density'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex flex-col justify-between overflow-hidden text-[9px] shadow-inner select-none text-center">
          <div className="space-y-1 pb-1.5 border-b border-slate-800">
            <div className="h-2.5 w-32 bg-white rounded-xs mx-auto" />
            <div className="h-1.5 w-20 bg-indigo-400 rounded-xs mx-auto italic" />
            <div className="text-[8px] text-slate-500">✦ ✦ ✦</div>
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-20 bg-indigo-300 rounded-xs mx-auto" />
            <div className="h-1 w-full bg-slate-700 rounded-xs" />
            <div className="h-1 w-4/5 bg-slate-700 rounded-xs mx-auto" />
          </div>
        </div>
      ),
    },
    {
      id: 'timeline' as const,
      name: 'Visual Timeline',
      category: 'Product, Design & Operations',
      tagline: 'Chronological timeline rail connecting milestone nodes for dynamic career storytelling.',
      accent: 'from-teal-600 to-cyan-700',
      bgTag: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
      features: ['Connected Timeline Nodes', 'Milestone Year Pills', 'Language Fill Progress Bars', 'Clean Visual Flow'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex flex-col justify-between overflow-hidden text-[9px] shadow-inner select-none">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400/30" />
            <div className="space-y-1">
              <div className="h-2 w-24 bg-white rounded-xs" />
              <div className="h-1.5 w-16 bg-teal-400 rounded-xs" />
            </div>
          </div>
          <div className="border-s-2 border-teal-500/50 ps-2.5 space-y-2 my-1">
            <div className="space-y-0.5">
              <div className="h-1.5 w-20 bg-white rounded-xs" />
              <div className="h-1 w-full bg-slate-700 rounded-xs" />
            </div>
            <div className="space-y-0.5">
              <div className="h-1.5 w-16 bg-white rounded-xs" />
              <div className="h-1 w-3/4 bg-slate-700 rounded-xs" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'startup' as const,
      name: 'Startup & Product',
      category: 'Founders, Product & Growth',
      tagline: 'Bold dark-mode header banner with high-impact metric badges and modern card blocks.',
      accent: 'from-orange-600 to-amber-700',
      bgTag: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      features: ['Gradient Header Banner', 'Impact Metric Badges', 'Dual Card Blocks', 'Modern High Contrast'],
      previewMockup: (
        <div className="w-full h-48 bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex flex-col justify-between overflow-hidden text-[9px] shadow-inner select-none">
          <div className="bg-slate-950 p-2 rounded-lg border border-orange-500/40 space-y-1">
            <div className="h-2 w-24 bg-white rounded-xs" />
            <div className="h-1.5 w-16 bg-orange-400 rounded-xs" />
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <div className="p-1.5 rounded bg-slate-800/80 border border-slate-700 space-y-1">
              <div className="h-1.5 w-12 bg-white rounded-xs" />
              <div className="h-1 w-full bg-slate-700 rounded-xs" />
            </div>
            <div className="p-1.5 rounded bg-slate-800/80 border border-slate-700 space-y-1">
              <div className="h-1.5 w-12 bg-white rounded-xs" />
              <div className="h-1 w-full bg-slate-700 rounded-xs" />
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div dir={uiDir} className="min-h-screen bg-slate-950 text-white font-sans flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Top Navbar */}
      <header className="h-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-6 sm:px-12 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <img
            src="/icon.png"
            alt="cvlyom logo"
            className="w-10 h-10 rounded-xl object-contain shadow-lg shadow-blue-500/20 ring-1 ring-white/10"
          />
          <div>
            <span className="text-lg font-black tracking-tight text-white block">cvlyom</span>
            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider block">
              Professional Resume Studio • cvlyom.online
            </span>
          </div>
        </div>

        {/* UI Language Switcher & Try as Guest */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            <Globe2 className="w-3.5 h-3.5 text-slate-400 ms-1 hidden sm:block" />
            {(['en', 'fr', 'ar'] as UILanguage[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setUiLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  uiLanguage === lang
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {lang === 'ar' ? 'العربية' : lang.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleGuestLogin()}
            disabled={isLoadingGuest}
            className="px-4 py-2 text-xs font-black text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            <span>{isLoadingGuest ? 'Opening...' : t.tryAsGuest}</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center px-6 py-16 sm:py-24 max-w-5xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-xs">
          <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
          <span>Interactive Builder • Studio Typography • High-Resolution Vector PDF</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight max-w-4xl">
          {uiLanguage === 'ar' ? (
            <>
              سيرتك الذاتية المهنية بـ <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-indigo-300 to-emerald-400">العربية والإنجليزية والفرنسية</span> بدقة متناهية
            </>
          ) : uiLanguage === 'fr' ? (
            <>
              Créez des CV multilingues avec <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-400">aperçu instantané</span> et export PDF haute fidélité
            </>
          ) : (
            <>
              Craft Professional Multilingual Resumes with <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-indigo-300 to-emerald-400">Instant Vector PDF Precision</span>
            </>
          )}
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
          {t.tagline}. Fully decoupled interface and document language, variable bilingual typography (Cairo, Tajawal, Amiri, Inter), card-based section editor, and customizable page margins.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full max-w-md">
          {/* Try as Guest Button */}
          <button
            onClick={() => handleGuestLogin()}
            disabled={isLoadingGuest}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-black text-sm bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <Eye className="w-4 h-4" />
            <span>{isLoadingGuest ? 'Opening Editor...' : t.tryAsGuest}</span>
          </button>

          {/* Google OAuth Login */}
          <a
            href="/api/auth/google"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 transition-all flex items-center justify-center gap-2.5 shadow-xs"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{t.loginWithGoogle}</span>
          </a>
        </div>

        <p className="text-xs text-slate-400">
          {uiLanguage === 'ar'
            ? 'يمكن للزائر تجربة جميع النماذج والقوالب فوراً • يلزم تسجيل الدخول عبر Google لحفظ السير في السحابة وتنزيل ملفات PDF'
            : 'Guests can freely experiment with models & live preview • Sign in with Google to save to cloud library & export PDFs'}
        </p>
      </section>

      {/* Resume Models & Templates Showcase Section */}
      <section className="px-6 py-16 bg-slate-900/60 border-y border-slate-800/80">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-black uppercase tracking-wider text-blue-400">
              Curated Layouts
            </span>
            <h2 className="text-3xl font-black text-white tracking-tight">
              {uiLanguage === 'ar' ? 'نماذج وتصاميم السيرة الذاتية المتاحة' : 'Professional Resume Models & Templates'}
            </h2>
            <p className="text-sm text-slate-400">
              {uiLanguage === 'ar'
                ? 'اختر من بين تشكيلة النماذج المصممة وفق أفضل معايير أنظمة التوظيف (ATS) مع دعم كامل للغات متعددة.'
                : 'Select from our curated models engineered for ATS compatibility, international recruiters, and bilingual typography.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resumeModels.map((model) => (
              <div
                key={model.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 space-y-5 flex flex-col justify-between transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div className="space-y-4">
                  {/* Model preview miniaturization */}
                  {model.previewMockup}

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-black text-white text-base">{model.name}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${model.bgTag}`}>
                        {model.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {model.tagline}
                    </p>
                  </div>

                  {/* Bullet features */}
                  <ul className="space-y-1.5 pt-2 text-xs text-slate-300 border-t border-slate-800/80">
                    {model.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleGuestLogin(model.id)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-black text-white bg-slate-800 hover:bg-blue-600 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <span>Build with this Model</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="px-6 py-16 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-start">
          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Globe2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Bilingual RTL & LTR Core</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Native Arabic RTL bidirectional layout with variable typography (Cairo, Tajawal, Amiri) alongside English & French LTR.
            </p>
          </div>

          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Sliders className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Comprehensive Layout Controls</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Adjust text line-height, letter spacing, font scales, page margins (10mm to 20mm), and paper format (A4 / US Letter) with live feedback.
            </p>
          </div>

          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <FileDown className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">High-Precision Vector PDF</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Generate crisp, vector-sharp PDF files with perfect print fidelity, custom margins, and professional typography ready for employers.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="h-16 border-t border-slate-800/80 flex items-center justify-between px-6 sm:px-12 text-xs text-slate-500">
        <div className="flex items-center gap-2.5">
          <img src="/icon.png" alt="cvlyom" className="w-6 h-6 rounded-lg object-contain" />
          <span className="font-bold text-slate-300">cvlyom</span>
          <span>•</span>
          <span>Universal Multilingual Resume Maker</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-slate-300 transition-colors">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link href="/terms" className="hover:text-slate-300 transition-colors">
            Terms of Service
          </Link>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">© 2026 cvlyom.online. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};
