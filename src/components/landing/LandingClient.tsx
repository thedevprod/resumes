'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { translations, UILanguage } from '@/lib/i18n/translations';
import { getDir } from '@/lib/utils/fonts';
import {
  Globe2,
  Sparkles,
  Zap,
  ShieldCheck,
  FileDown,
  Layers,
  ArrowRight,
  Database,
  Cloud,
  CheckCircle2,
  Code2,
} from 'lucide-react';

export const LandingClient: React.FC = () => {
  const router = useRouter();
  const [uiLanguage, setUiLanguage] = useState<UILanguage>('en');
  const [isLoading, setIsLoading] = useState(false);

  const t = translations[uiLanguage];
  const uiDir = getDir(uiLanguage);

  const handleDemoLogin = async (demoUser: 'demo' | 'bob' = 'demo') => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/auth/demo?user=${demoUser}`, { method: 'POST' });
      if (res.ok) {
        router.push('/dashboard');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div dir={uiDir} className="min-h-screen bg-slate-900 text-white font-sans flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Top Navbar */}
      <header className="h-20 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md px-6 sm:px-12 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-blue-500/30">
            E
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-white block">EdgeCV</span>
            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider block">
              Multilingual Cloudflare Suite
            </span>
          </div>
        </div>

        {/* UI Language Switcher & Quick Demo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700 text-xs">
            <Globe2 className="w-3.5 h-3.5 text-slate-400 ms-1 hidden sm:block" />
            {(['en', 'fr', 'ar'] as UILanguage[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setUiLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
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
            onClick={() => handleDemoLogin('demo')}
            disabled={isLoading}
            className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md shadow-blue-600/30 transition-all flex items-center gap-1.5"
          >
            <span>{t.demoLogin}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center px-6 py-16 sm:py-24 max-w-5xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-xs">
          <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
          <span>Cloudflare D1 • R2 Storage • Browser Rendering Puppeteer</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight max-w-4xl">
          {uiLanguage === 'ar' ? (
            <>
              سيرتك الذاتية المهنية بـ <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400">العربية والإنجليزية والفرنسية</span> على الحوسبة الطرفية
            </>
          ) : uiLanguage === 'fr' ? (
            <>
              Créez des CV multilingues avec <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-400">aperçu instantané</span> sur Cloudflare Edge
            </>
          ) : (
            <>
              Interactive Multilingual Resumes with <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-400">Sub-Second Edge Rendering</span>
            </>
          )}
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
          {t.tagline}. Fully decoupled interface and document language, variable Arabic typography (Cairo/Tajawal), native RTL layout, and zero-egress PDF generation.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          {/* Quick Demo Login */}
          <button
            onClick={() => handleDemoLogin('demo')}
            disabled={isLoading}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-500 text-white shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" />
            <span>{isLoading ? 'Connecting...' : t.demoLogin}</span>
          </button>

          {/* Google OAuth Login */}
          <a
            href="/api/auth/google"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all flex items-center justify-center gap-2.5 shadow-xs"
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

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 text-start w-full">
          <div className="p-6 bg-slate-800/50 border border-slate-700/60 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Globe2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">True RTL & BiDi Typography</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Native Arabic bidirectional layout with Cairo and Tajawal glyphs, fully decoupled from interface language.
            </p>
          </div>

          <div className="p-6 bg-slate-800/50 border border-slate-700/60 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Cloudflare D1 & Drizzle</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Serverless SQLite querying with Drizzle ORM, 800ms debounced autosave, and strict user row isolation.
            </p>
          </div>

          <div className="p-6 bg-slate-800/50 border border-slate-700/60 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <FileDown className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Browser Rendering PDF</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Puppeteer binding generating pixel-perfect A4 documents at 1240 x 1754 with font networkidle0 wait condition.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-800 text-center text-xs text-slate-500">
        <p>Built for Cloudflare Pages & Workers • Next.js App Router • Tailwind CSS • Drizzle ORM</p>
      </footer>
    </div>
  );
};

