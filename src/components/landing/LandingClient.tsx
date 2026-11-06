'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { translations, UILanguage } from '@/lib/i18n/translations';
import { getDir } from '@/lib/utils/fonts';
import { TemplateId } from '@/lib/types/resume';
import {
  Globe2,
  Sparkles,
  Zap,
  FileDown,
  Layers,
  ArrowRight,
  CheckCircle2,
  Eye,
  Sliders,
  Type,
  Maximize2,
  Palette,
  Check,
  ShieldCheck,
  ChevronRight,
  Code2,
  Crown,
  Layout,
  AlignLeft,
  Star,
  Lock,
  ArrowUpRight,
  Shield,
  RefreshCw,
} from 'lucide-react';
import { OpenCookieSettingsButton } from '@/components/legal/OpenCookieSettingsButton';

export const LandingClient: React.FC = () => {
  const router = useRouter();
  const [uiLanguage, setUiLanguage] = useState<UILanguage>('en');
  const [isLoadingGuest, setIsLoadingGuest] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'corporate' | 'tech' | 'creative'>('all');
  const [activePreviewModel, setActivePreviewModel] = useState<TemplateId>('modern');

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
      id: 'modern' as TemplateId,
      name: 'Modern Executive',
      category: 'corporate',
      tagline: 'Dual-column architecture with colored sidebar for contacts, skills, and metrics.',
      badge: 'Most Popular',
      color: 'from-blue-600 to-indigo-600',
      lightBg: 'bg-blue-50 border-blue-200 text-blue-700',
      features: ['2-Column Dynamic Grid', 'Skills Meter Bars', 'Profile Photo Support', 'ATS Compliant'],
    },
    {
      id: 'tech' as TemplateId,
      name: 'Developer Terminal',
      category: 'tech',
      tagline: 'Code-comment headers (// Experience), monospace accents, and tech stack tags.',
      badge: 'Developer Favorite',
      color: 'from-emerald-600 to-teal-700',
      lightBg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
      features: ['Monospace Tag Styling', 'Code Banner Aesthetics', 'GitHub & Repo Links', 'Fast Scannability'],
    },
    {
      id: 'elegant' as TemplateId,
      name: 'Academic & Editorial',
      category: 'corporate',
      tagline: 'Timeless luxury serif typography with symmetrical ornament dividers.',
      badge: 'Formal & Legal',
      color: 'from-indigo-600 to-purple-800',
      lightBg: 'bg-indigo-50 border-indigo-200 text-indigo-700',
      features: ['Centered Formal Header', 'Serif Typographic Scale', 'Diamond Section Rules', 'High Editorial Density'],
    },
    {
      id: 'timeline' as TemplateId,
      name: 'Visual Timeline',
      category: 'creative',
      tagline: 'Chronological timeline rail connecting career milestones and accomplishments.',
      badge: 'Dynamic Visual',
      color: 'from-teal-600 to-cyan-700',
      lightBg: 'bg-teal-50 border-teal-200 text-teal-700',
      features: ['Connected Timeline Track', 'Milestone Year Badges', 'Fluency Progress Bars', 'Storytelling Layout'],
    },
    {
      id: 'startup' as TemplateId,
      name: 'Startup & Product',
      category: 'tech',
      tagline: 'High-impact contrast header with metric badges and modern block cards.',
      badge: 'High Impact',
      color: 'from-amber-600 to-orange-700',
      lightBg: 'bg-amber-50 border-amber-200 text-amber-700',
      features: ['Bold Dark Header Banner', 'Key Impact Metric Chips', 'Dual Modular Cards', 'Product-Focused'],
    },
    {
      id: 'classic' as TemplateId,
      name: 'Classic Corporate',
      category: 'corporate',
      tagline: 'Traditional single-column typography with horizontal rules and maximum content density.',
      badge: 'Traditional',
      color: 'from-slate-700 to-slate-900',
      lightBg: 'bg-slate-100 border-slate-300 text-slate-800',
      features: ['Single-Column Flow', 'Maximum Word Density', 'ATS Universal Format', 'Classic Typography'],
    },
    {
      id: 'minimal' as TemplateId,
      name: 'Swiss Minimalist',
      category: 'creative',
      tagline: 'Generous whitespace, refined typographic scale, and zero visual clutter.',
      badge: 'Clean Aesthetic',
      color: 'from-zinc-700 to-zinc-950',
      lightBg: 'bg-zinc-100 border-zinc-300 text-zinc-800',
      features: ['Generous Whitespace', 'Restrained Hierarchy', 'Minimal Divider Rules', 'Contemporary Elegance'],
    },
    {
      id: 'executive' as TemplateId,
      name: 'Executive Board',
      category: 'corporate',
      tagline: 'Distinguished dual-tone banner with strategic leadership highlights.',
      badge: 'C-Suite & VP',
      color: 'from-blue-900 to-slate-900',
      lightBg: 'bg-blue-100 border-blue-300 text-blue-900',
      features: ['Executive Dual-Tone Bar', 'Strategic Summary Quote', 'Corporate Grid Structure', 'Board-Ready Presentation'],
    },
    {
      id: 'compact' as TemplateId,
      name: 'Compact Density',
      category: 'tech',
      tagline: 'Engineered single-page density format for detailed technical career histories.',
      badge: '1-Page Precision',
      color: 'from-sky-600 to-blue-700',
      lightBg: 'bg-sky-50 border-sky-200 text-sky-700',
      features: ['Space-Optimized Dividers', 'Inline Metrics & Tags', 'Zero Spillover Design', 'High Information Density'],
    },
    {
      id: 'creative' as TemplateId,
      name: 'Creative Portfolio',
      category: 'creative',
      tagline: 'Asymmetric colored accent pillar with modern project cards and vibrant badges.',
      badge: 'Design & Media',
      color: 'from-purple-600 to-pink-600',
      lightBg: 'bg-purple-50 border-purple-200 text-purple-700',
      features: ['Vibrant Gradient Pillar', 'Visual Project Blocks', 'Pill Skill Tags', 'Dynamic Modern Rhythm'],
    },
  ];

  const filteredModels = activeCategory === 'all'
    ? resumeModels
    : resumeModels.filter((m) => m.category === activeCategory);

  return (
    <div dir={uiDir} className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex flex-col selection:bg-blue-600 selection:text-white antialiased">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3.5 group cursor-pointer">
            <img
              src="/icon.png"
              alt="cvlyom - Multilingual Resume Builder logo"
              className="w-10 h-10 rounded-xl object-contain shadow-xs border border-slate-200/80 transition-transform group-hover:scale-105"
            />
            <div>
              <span className="text-xl font-black tracking-tight text-slate-900 block leading-tight">cvlyom</span>
              <span className="text-[11px] font-bold text-blue-600 tracking-wider uppercase block">
                cvlyom.online
              </span>
            </div>
          </Link>

          {/* Center Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#models" className="hover:text-blue-600 transition-colors">10 Resume Models</a>
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* UI Language Switcher */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80 text-xs">
              {(['en', 'fr', 'ar'] as UILanguage[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setUiLanguage(lang)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    uiLanguage === lang
                      ? 'bg-white text-blue-600 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {lang === 'ar' ? 'العربية' : lang.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Quick Guest Try */}
            <button
              onClick={() => handleGuestLogin()}
              disabled={isLoadingGuest}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl shadow-2xs transition-all cursor-pointer active:scale-95"
            >
              <Eye className="w-3.5 h-3.5 text-blue-600" />
              <span>{isLoadingGuest ? 'Opening...' : t.tryAsGuest}</span>
            </button>

            {/* Google Login CTA */}
            <Link
              href="/api/auth/google"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-all cursor-pointer active:scale-95"
            >
              <span>{t.loginWithGoogle}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-slate-200/60 bg-gradient-to-b from-white via-slate-50 to-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 text-center space-y-7">
          {/* Announcement Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/70 shadow-2xs">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>cvlyom 2.0 • 10 ATS-Engineered Models with Native Arabic, English & French</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 max-w-5xl mx-auto leading-[1.1]">
            {uiLanguage === 'ar' ? (
              <>
                ابنِ سيرتك الذاتية الاحترافية بـ{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600">
                  العربية والإنجليزية والفرنسية
                </span>{' '}
                بدقة متناهية
              </>
            ) : uiLanguage === 'fr' ? (
              <>
                Créez des CV percutants avec{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  mise en page intelligente
                </span>{' '}
                et export vectoriel instantané
              </>
            ) : (
              <>
                Build Recruiter-Approved Resumes in{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700">
                  Any Language
                </span>
                , in Seconds.
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {uiLanguage === 'ar'
              ? 'محرر تفاعلي فوري مع دعم كامل للاتجاه من اليمين لليسار، خطوط عربية راقية (Cairo, Tajawal, Amiri)، تقسيم صفحات ذكي، وتصدير PDF متقدم بدقة طباعة عالية.'
              : uiLanguage === 'fr'
              ? 'Concevez vos CV en arabe, anglais ou français avec RTL natif, typographies premium, découpe de pages intelligente et export PDF haute résolution.'
              : 'Effortlessly craft pixel-perfect resumes with native Arabic RTL, English, and French typography. 10 curated models, section-aware page breaks, and recruiter-ready PDF exports.'}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              href="/api/auth/google"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-black text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all cursor-pointer active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.loginWithGoogle}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => handleGuestLogin()}
              disabled={isLoadingGuest}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-xs transition-all cursor-pointer active:scale-95"
            >
              <Eye className="w-4 h-4 text-blue-600" />
              <span>{isLoadingGuest ? 'Loading...' : t.tryAsGuest}</span>
            </button>
          </div>

          {/* Form Consent Notice */}
          <p className="text-[11px] text-slate-500 text-center max-w-md mx-auto pt-2">
            By creating a resume or continuing, you agree to our{' '}
            <Link href="/terms" className="text-blue-600 underline font-semibold hover:text-blue-700">Terms of Service</Link>,{' '}
            <Link href="/privacy" className="text-blue-600 underline font-semibold hover:text-blue-700">Privacy Policy</Link>, and{' '}
            <Link href="/cookies" className="text-blue-600 underline font-semibold hover:text-blue-700">Cookie Policy</Link>.
          </p>

          {/* Trust Highlights Row */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              100% Free Starter Tier
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Native Arabic RTL & Ligatures
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Clean Section Page Breaks
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              High-Resolution Vector PDF
            </span>
          </div>

          {/* Interactive Hero Preview Showcase */}
          <div className="pt-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-xl shadow-slate-200/50">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="text-xs font-bold text-slate-500 ms-2">Live Studio Preview</span>
                </div>
                <div className="flex items-center gap-1 overflow-x-auto py-1">
                  {(['modern', 'tech', 'timeline', 'startup', 'elegant'] as TemplateId[]).map((mid) => (
                    <button
                      key={mid}
                      onClick={() => setActivePreviewModel(mid)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                        activePreviewModel === mid
                          ? 'bg-blue-600 text-white shadow-2xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {mid}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Preview Canvas Mock */}
              <div className="mt-4 p-6 bg-slate-50 rounded-xl border border-slate-200/70 text-start space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="h-6 w-48 bg-slate-800 rounded-sm font-bold" />
                    <div className="h-3.5 w-32 bg-blue-600 rounded-sm" />
                  </div>
                  <button
                    onClick={() => handleGuestLogin(activePreviewModel)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-2xs cursor-pointer"
                  >
                    <span>Use {activePreviewModel} Model</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 bg-white rounded-lg border border-slate-200/70 space-y-2">
                    <span className="text-[11px] font-bold text-slate-500 block uppercase">Experience</span>
                    <div className="h-2.5 w-full bg-slate-200 rounded-xs" />
                    <div className="h-2 w-4/5 bg-slate-100 rounded-xs" />
                    <div className="h-2 w-3/4 bg-slate-100 rounded-xs" />
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-slate-200/70 space-y-2">
                    <span className="text-[11px] font-bold text-slate-500 block uppercase">Core Skills</span>
                    <div className="h-2.5 w-full bg-slate-200 rounded-xs" />
                    <div className="h-2 w-5/6 bg-slate-100 rounded-xs" />
                    <div className="h-2 w-2/3 bg-slate-100 rounded-xs" />
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-slate-200/70 space-y-2">
                    <span className="text-[11px] font-bold text-slate-500 block uppercase">Languages</span>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] text-slate-500 font-semibold">
                        <span>Arabic</span>
                        <span>100%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-full" />
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500 font-semibold">
                        <span>English</span>
                        <span>85%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[85%]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Models Showcase Section */}
      <section id="models" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">
            Architectures for Every Career
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
            10 Curated, Recruiter-Approved Resume Models
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Every model dynamically adapts to Arabic RTL, English, and French, with customizable margins, line-heights, heading alignments, and page breaks.
          </p>

          {/* Category Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All 10 Models' },
              { id: 'corporate', label: 'Corporate & Executive' },
              { id: 'tech', label: 'Tech & Engineering' },
              { id: 'creative', label: 'Creative & Modern' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {filteredModels.map((model) => (
            <div
              key={model.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${model.lightBg}`}>
                    {model.badge}
                  </span>
                  <span className="text-xs font-bold text-slate-400 capitalize">{model.category}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                    {model.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{model.tagline}</p>
                </div>

                {/* Features List */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  {model.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-4 border-t border-slate-100">
                <button
                  onClick={() => handleGuestLogin(model.id)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-800 bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-200/80 hover:border-transparent transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <span>Build with {model.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Features Matrix */}
      <section id="features" className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Core Engine</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
              Engineered for Precision & Impact
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Every detail built to ensure your resume stands out to recruiters and clears Applicant Tracking Systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Native Arabic RTL & Ligatures</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Full bidirectional shaping for Arabic with Cairo, Tajawal, and Amiri fonts, paired seamlessly with English and French typography.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Layout className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Section-Aware Smart Page Breaks</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dynamic pagination algorithm detects page boundaries and cleanly offsets content so lines and job cards never split awkwardly.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <AlignLeft className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Flexible Alignment & Spacing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Custom left, center, or right section title alignment, granular line-height controls, and adjustable document margins.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Language Fluency Progress Bars</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Showcase language proficiency levels visually with interactive fill bars ranging from basic to native bilingual mastery.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <FileDown className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Instant Vector PDF Export</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Generate high-resolution vector PDFs with crisp fonts, selectable text for ATS bots, and exact color preservation.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Private, Secure & Hardened</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                No invasive tracking. Isolated user rows in encrypted cloud storage, anti-CSRF authentication, and secure magic-byte uploads.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Pricing Section */}
      <section id="pricing" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Honest Pricing</span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
            One-Time Lifetime Access. No Subscriptions.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Never worry about recurring monthly charges or hidden renewal fees. Pay once, own lifetime access.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Starter</span>
                <h3 className="text-2xl font-black text-slate-900">Free Tier</h3>
                <p className="text-xs text-slate-500">Perfect for building and downloading your primary resume.</p>
              </div>

              <div className="flex items-baseline gap-1 py-2">
                <span className="text-4xl font-black text-slate-900">$0</span>
                <span className="text-xs text-slate-500 font-semibold">/ lifetime</span>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs font-medium text-slate-700">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>1 Resume in Cloud Storage</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>All 10 Resume Models</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Unlimited High-Res PDF Exports</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Full Multilingual Support</span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-4 border-t border-slate-100">
              <Link
                href="/api/auth/google"
                className="w-full py-3 rounded-xl text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Plus Tier (Most Popular) */}
          <div className="bg-white rounded-2xl p-7 border-2 border-blue-600 shadow-xl shadow-blue-500/10 flex flex-col justify-between relative">
            <div className="absolute -top-3.5 inset-x-0 mx-auto w-fit px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider shadow-xs">
              ★ Most Popular
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">Career Boost</span>
                <h3 className="text-2xl font-black text-slate-900">Plus Plan</h3>
                <p className="text-xs text-slate-500">Manage tailored resumes for different roles and industries.</p>
              </div>

              <div className="flex items-baseline gap-1 py-2">
                <span className="text-4xl font-black text-slate-900">$9</span>
                <span className="text-xs text-slate-500 font-semibold">one-time payment</span>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs font-medium text-slate-700">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="font-bold text-slate-900">Manage up to 3 Resumes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>All 10 Models & Future Additions</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Unlimited High-Res PDF Exports</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Priority Rendering Engine</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Lifetime Access • No Subscriptions</span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-4 border-t border-slate-100">
              <Link
                href="/api/auth/google"
                className="w-full py-3 rounded-xl text-xs font-black text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Upgrade to Plus ($9)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Full Tier */}
          <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Unlimited</span>
                <h3 className="text-2xl font-black text-slate-900">Full Plan</h3>
                <p className="text-xs text-slate-500">For power users, consultants, and active job seekers.</p>
              </div>

              <div className="flex items-baseline gap-1 py-2">
                <span className="text-4xl font-black text-slate-900">$19</span>
                <span className="text-xs text-slate-500 font-semibold">one-time payment</span>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs font-medium text-slate-700">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="font-bold text-slate-900">Unlimited Resumes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>All 10 Models & Custom Fonts</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Highest Priority Cloud PDF Export</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>All Future Templates & Features</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Lifetime Access • No Subscriptions</span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-4 border-t border-slate-100">
              <Link
                href="/api/auth/google"
                className="w-full py-3 rounded-xl text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
              >
                <span>Get Full Lifetime ($19)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Questions & Answers</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Is the Free Plan truly free?</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Yes! You can design, customize, save, and download a complete resume in PDF format with zero watermarks on the Free Plan.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
              <h4 className="text-sm font-bold text-slate-900">How does Arabic RTL support work?</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                When you select Arabic as your resume language, the entire document layout flips cleanly to right-to-left (RTL), applying proper Arabic fonts (Cairo, Tajawal, Amiri) with native typography ligatures and bidirectional text handling.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Are the PDF files ATS-compatible?</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Absolutely. Our PDF generator outputs standard vector text streams, allowing Applicant Tracking Systems (ATS) and recruiters to parse your contact info, experience, and skills without image distortion.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Is payment a one-time purchase or recurring?</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                cvlyom strictly uses one-time payments for lifetime access. There are no recurring monthly or annual subscription charges.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
              <h4 className="text-sm font-bold text-slate-900">What is your refund policy?</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                We offer an unconditional 14-day money-back guarantee on all paid plans. If you encounter any technical difficulty or are unsatisfied, contact us via email at <a href="mailto:thedevmoses@gmail.com" className="text-blue-600 font-semibold hover:underline">thedevmoses@gmail.com</a> or WhatsApp at <a href="https://wa.me/213770722942" className="text-emerald-600 font-semibold hover:underline">+213 770 72 29 42</a>.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
              <h4 className="text-sm font-bold text-slate-900">How do you protect my data & privacy?</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                In strict compliance with GDPR and Algerian Law No. 18-07, we adhere to data minimization: we store only necessary account and resume data, use zero third-party tracking pixels, and provide a one-click &quot;Delete on Request&quot; button in your dashboard to permanently erase your account and all resumes anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 bg-slate-900 text-slate-400 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <img
                src="/icon.png"
                alt="cvlyom - Multilingual Resume Builder logo"
                className="w-8 h-8 rounded-xl object-contain bg-white/10 p-1 border border-slate-700 shadow-sm"
              />
              <div>
                <span className="font-black text-white text-base tracking-tight block">cvlyom</span>
                <span className="text-[11px] text-slate-500 font-medium">cvlyom.online • Professional Multilingual Resume Studio</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 font-semibold text-slate-300">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link>
              <Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
              <OpenCookieSettingsButton variant="footer" className="text-slate-300 hover:text-white" />
              <Link href="/dashboard" className="text-blue-400 hover:text-blue-300 transition-colors">Dashboard</Link>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-slate-500 text-[11px]">
            <div>
              <p>
                Support & Inquiries: <a href="mailto:thedevmoses@gmail.com" className="text-slate-400 hover:text-white underline">thedevmoses@gmail.com</a> • WhatsApp: <a href="https://wa.me/213770722942" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300">+213 770 72 29 42</a>
              </p>
              <p className="mt-1 text-slate-600">
                Web fonts licensed under SIL Open Font License 1.1 & Apache 2.0. Icons by Lucide (ISC). Compliant with GDPR & Algerian Law 18-07.
              </p>
            </div>
            <p className="text-slate-500 shrink-0">
              &copy; {new Date().getFullYear()} cvlyom. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
