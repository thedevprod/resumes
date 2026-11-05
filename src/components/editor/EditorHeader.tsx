'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations, UILanguage } from '@/lib/i18n/translations';
import { ResumeLanguage } from '@/lib/types/resume';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Globe2,
  FileText,
  Lock,
  Sparkles,
} from 'lucide-react';
import { isRTL } from '@/lib/utils/fonts';

export const EditorHeader: React.FC = () => {
  const {
    resumeId,
    isGuest,
    title,
    setTitle,
    language,
    setLanguage,
    uiLanguage,
    setUiLanguage,
    saveStatus,
    triggerSave,
  } = useResumeStore();

  const [isExporting, setIsExporting] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const t = translations[uiLanguage];
  const uiRtl = isRTL(uiLanguage);

  const handleExportPdf = async () => {
    // If guest, block download and show Google Sign-in modal
    if (isGuest || resumeId === 'guest') {
      setShowSignInModal(true);
      return;
    }

    if (!resumeId) return;
    setIsExporting(true);

    try {
      await triggerSave();

      const response = await fetch(`/api/resumes/${resumeId}/pdf`);
      const contentType = response.headers.get('content-type');

      if (contentType && contentType.includes('application/pdf')) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${title || 'resume'}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        const data = await response.json();
        if (data.isGuest) {
          setShowSignInModal(true);
        } else if (data.renderUrl) {
          window.open(data.renderUrl, '_blank');
        } else {
          window.open(`/render/${resumeId}?action=print`, '_blank');
        }
      }
    } catch (err) {
      console.error('PDF export trigger error:', err);
      window.open(`/render/${resumeId}?action=print`, '_blank');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <header className="h-16 border-b border-slate-200 bg-white px-4 flex items-center justify-between gap-4 sticky top-0 z-30 shadow-xs">
        {/* Left: Back & Title */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={isGuest ? '/' : '/dashboard'}
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1 text-xs font-semibold"
            title={isGuest ? 'Back to Home' : t.dashboard}
          >
            {uiRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span className="hidden sm:inline">{isGuest ? 'Home' : t.dashboard}</span>
          </Link>

          <div className="h-5 w-px bg-slate-200 hidden sm:block" />

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.newResume}
            className="text-sm sm:text-base font-bold text-slate-900 border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-hidden px-1.5 py-1 rounded transition-colors truncate max-w-[180px] sm:max-w-[280px]"
          />
        </div>

        {/* Center: Save Status or Guest Warning */}
        <div className="hidden md:flex items-center gap-2 text-xs font-medium">
          {isGuest ? (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200/80 text-amber-800 px-3 py-1 rounded-full text-xs font-semibold">
              <Lock className="w-3.5 h-3.5 text-amber-600" />
              <span>Guest Preview Mode (Not Saved)</span>
              <a
                href="/api/auth/google"
                className="ms-1 text-blue-600 hover:text-blue-700 underline font-bold"
              >
                Sign in to save
              </a>
            </div>
          ) : (
            <>
              {saveStatus === 'saving' && (
                <span className="inline-flex items-center gap-1.5 text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{t.saving}</span>
                </span>
              )}
              {saveStatus === 'saved' && (
                <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.saved}</span>
                </span>
              )}
              {saveStatus === 'error' && (
                <span className="inline-flex items-center gap-1.5 text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{t.saveError}</span>
                </span>
              )}
            </>
          )}
        </div>

        {/* Right: Language switchers & Actions */}
        <div className="flex items-center gap-2.5">
          {/* Document Language Selector (Controls resume direction & fonts) */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <FileText className="w-3.5 h-3.5 text-slate-500 ms-1 hidden sm:block" />
            <span className="text-[11px] font-semibold text-slate-600 hidden lg:inline me-1">
              Doc:
            </span>
            {(['en', 'fr', 'ar'] as ResumeLanguage[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-all ${
                  language === lang
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
                title={`Set resume document language to ${lang.toUpperCase()}`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* UI Interface Language Selector (Controls editor UI translation) */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <Globe2 className="w-3.5 h-3.5 text-slate-500 ms-1 hidden sm:block" />
            <span className="text-[11px] font-semibold text-slate-600 hidden lg:inline me-1">
              UI:
            </span>
            {(['en', 'fr', 'ar'] as UILanguage[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setUiLanguage(lang)}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-all ${
                  uiLanguage === lang
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
                title={`Switch UI language to ${lang === 'ar' ? 'العربية' : lang === 'fr' ? 'Français' : 'English'}`}
              >
                {lang === 'ar' ? 'عربي' : lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Export PDF Button */}
          <button
            onClick={handleExportPdf}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 rounded-lg shadow-sm transition-all"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.generatingPdf}</span>
              </>
            ) : (
              <>
                {isGuest ? <Lock className="w-3.5 h-3.5" /> : <Download className="w-4 h-4" />}
                <span>{t.downloadPdf}</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Guest Lock Modal */}
      {showSignInModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Sign in to Save & Download</h3>
              <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                You are currently in <strong>Guest Preview</strong> mode. Sign in with your Google account to download high-resolution A4 PDFs and store your resumes securely on Cloudflare D1.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href="/api/auth/google"
                className="w-full py-3 px-4 rounded-xl font-bold text-xs bg-blue-600 hover:bg-blue-700 text-white shadow-md flex items-center justify-center gap-2 transition-all"
              >
                <svg className="w-4 h-4 bg-white rounded-full p-0.5" viewBox="0 0 24 24">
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
                <span>Continue with Google</span>
              </a>

              <button
                type="button"
                onClick={() => setShowSignInModal(false)}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Keep editing as guest
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
