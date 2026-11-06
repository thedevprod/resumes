'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cookie, Shield, Check, X, SlidersHorizontal, Info } from 'lucide-react';

interface CookiePreferences {
  necessary: boolean; // Always true
  preferences: boolean;
  analytics: boolean;
  timestamp: string;
}

const STORAGE_KEY = 'cvlyom_cookie_consent_v1';

export const CookieConsentBanner: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [prefs, setPrefs] = useState<CookiePreferences>({
    necessary: true,
    preferences: true,
    analytics: false,
    timestamp: '',
  });

  useEffect(() => {
    if (pathname?.startsWith('/render')) return;
    // Check if user already gave consent
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // Delay display slightly for smooth page load
      const timer = setTimeout(() => setIsOpen(true), 1200);
      return () => clearTimeout(timer);
    } else {
      try {
        const parsed = JSON.parse(stored);
        setPrefs(parsed);
      } catch {}
    }

    // Global listener for "Cookie Settings" button in footers
    const handleOpenModal = () => {
      setShowPreferences(true);
      setIsOpen(true);
    };

    window.addEventListener('open_cookie_preferences', handleOpenModal);
    return () => window.removeEventListener('open_cookie_preferences', handleOpenModal);
  }, []);

  const saveConsent = (updated: CookiePreferences) => {
    const consentPayload: CookiePreferences = {
      ...updated,
      necessary: true,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consentPayload));
    setPrefs(consentPayload);
    setIsOpen(false);
    setShowPreferences(false);

    // Dispatch event for any interested scripts
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('cookie_consent_saved', { detail: consentPayload }));
    }
  };

  const handleAcceptAll = () => {
    saveConsent({
      necessary: true,
      preferences: true,
      analytics: true,
      timestamp: '',
    });
  };

  const handleEssentialOnly = () => {
    saveConsent({
      necessary: true,
      preferences: false,
      analytics: false,
      timestamp: '',
    });
  };

  if (!isOpen || pathname?.startsWith('/render')) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent banner"
      className="print:hidden fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:max-w-xl z-50 bg-white/95 backdrop-blur-md border border-slate-300/90 shadow-2xl rounded-2xl p-5 text-slate-900 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
    >
      {!showPreferences ? (
        /* Simple Banner */
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
              <Cookie className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <span>We respect your privacy</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  GDPR & Algerian Law 18-07
                </span>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                cvlyom uses strictly necessary session cookies to keep you signed in, remember your resume draft, and prevent CSRF. We do not sell your data or use third-party tracking brokers.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500">
              <Link href="/cookies" className="hover:text-blue-600 underline underline-offset-2">
                Cookie Policy
              </Link>
              <span>•</span>
              <Link href="/privacy" className="hover:text-blue-600 underline underline-offset-2">
                Privacy Policy
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPreferences(true)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Customize</span>
              </button>
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition-colors cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Detailed Preferences Modal View */
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-600" />
              <h4 className="text-sm font-black text-slate-900">Manage Cookie Preferences</h4>
            </div>
            <button
              type="button"
              onClick={() => setShowPreferences(false)}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800"
              aria-label="Close preferences"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pe-1 text-xs">
            {/* Category 1: Strictly Necessary */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">1. Strictly Necessary (Required)</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-700">
                  Always Active
                </span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Essential for authentication, secure login session tokens (JWT), CSRF security, and basic platform navigation. Cannot be disabled.
              </p>
            </div>

            {/* Category 2: Functional Preferences */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">2. Functional & UI Preferences</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prefs.preferences}
                    onChange={(e) => setPrefs({ ...prefs, preferences: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Stores your chosen UI language (Arabic, English, French) and resume editor zoom level across page visits.
              </p>
            </div>

            {/* Category 3: Privacy-Friendly Analytics */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">3. Anonymous Performance Analytics</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prefs.analytics}
                    onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Allows us to count visits and monitor page load latencies to improve PDF rendering reliability without storing personal identifiers.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleEssentialOnly}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Reject Non-Essential
            </button>
            <button
              type="button"
              onClick={() => saveConsent(prefs)}
              className="px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition-colors cursor-pointer"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

