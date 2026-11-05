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
  Printer,
  Sparkles,
} from 'lucide-react';
import { isRTL } from '@/lib/utils/fonts';

export const EditorHeader: React.FC = () => {
  const {
    resumeId,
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
  const t = translations[uiLanguage];
  const uiRtl = isRTL(uiLanguage);

  const handleExportPdf = async () => {
    if (!resumeId) return;
    setIsExporting(true);

    try {
      // First ensure any pending state is saved
      await triggerSave();

      const response = await fetch(`/api/resumes/${resumeId}/pdf`);
      const contentType = response.headers.get('content-type');

      if (contentType && contentType.includes('application/pdf')) {
        // Direct PDF from Cloudflare Browser Rendering Puppeteer!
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
        // Fallback or renderUrl
        const data = await response.json();
        if (data.renderUrl) {
          window.open(data.renderUrl, '_blank');
        } else {
          // Open print view directly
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
    <header className="h-16 border-b border-slate-200 bg-white px-4 flex items-center justify-between gap-4 sticky top-0 z-30 shadow-xs">
      {/* Left: Back & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <Link
          href="/dashboard"
          className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1 text-xs font-semibold"
          title={t.dashboard}
        >
          {uiRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
          <span className="hidden sm:inline">{t.dashboard}</span>
        </Link>

        <div className="h-5 w-px bg-slate-200 hidden sm:block" />

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t.newResume}
          className="text-sm sm:text-base font-bold text-slate-900 border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-hidden px-1.5 py-1 rounded transition-colors truncate max-w-[200px] sm:max-w-[320px]"
        />
      </div>

      {/* Center: Save Status */}
      <div className="hidden md:flex items-center gap-2 text-xs font-medium">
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
              <Download className="w-4 h-4" />
              <span>{t.downloadPdf}</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};

