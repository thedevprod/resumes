import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Cookie, Shield, CheckCircle2, SlidersHorizontal, Lock, Check } from 'lucide-react';
import { OpenCookieSettingsButton } from '@/components/legal/OpenCookieSettingsButton';

export const metadata = {
  title: 'Cookie Policy | cvlyom',
  description: 'Detailed Cookie Policy, strictly necessary cookies, and consent management for cvlyom (cvlyom.online).',
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between antialiased">
      {/* Header */}
      <header className="h-20 border-b border-slate-800/80 px-6 sm:px-12 flex items-center justify-between sticky top-0 bg-slate-950/90 backdrop-blur-md z-30">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-bold text-slate-300 hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to cvlyom</span>
        </Link>
        <div className="flex items-center gap-2.5">
          <img
            src="/icon.png"
            alt="cvlyom - Multilingual Resume Builder logo"
            className="w-8 h-8 rounded-xl object-contain shadow-md"
          />
          <span className="font-black text-white text-base tracking-tight">cvlyom</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 w-full space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-4">
            <Cookie className="w-3.5 h-3.5" />
            <span>ePrivacy & Data Transparency</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Cookie Policy</h1>
          <p className="text-sm text-slate-400 mt-2">
            Last Updated: November 2026 • Host: cvlyom.online
          </p>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-10 space-y-8 text-sm text-slate-300 leading-relaxed">
          {/* Section 1 */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" />
              1. What Are Cookies?
            </h2>
            <p>
              Cookies are small text files stored securely on your browser or device when you visit a web application. They help the platform recognize your authenticated session, remember your UI settings, and protect against malicious cyber attacks such as Cross-Site Request Forgery (CSRF).
            </p>
          </div>

          {/* Section 2: Interactive Settings Launcher */}
          <div className="p-4 rounded-xl bg-slate-950 border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-white">Your Current Cookie Preferences</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                You can view, alter, or revoke your cookie choices at any moment.
              </p>
            </div>
            <OpenCookieSettingsButton />
          </div>

          {/* Section 3: Cookie Categories */}
          <div>
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              2. Categories of Cookies We Use
            </h2>

            <div className="space-y-4">
              {/* Category A */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">A. Strictly Necessary Cookies (Essential)</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                    Always Required
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  These cookies are indispensable for the core functionality of cvlyom. Without them, you cannot log in, access your saved resumes, or safely export PDFs.
                </p>
                <div className="text-xs text-slate-300 pt-1 space-y-1 font-mono">
                  <div>• <strong className="text-slate-100">auth_token:</strong> Encrypted JWT session token (HttpOnly, Secure, SameSite=Lax).</div>
                  <div>• <strong className="text-slate-100">auth_csrf:</strong> Cryptographic token verifying that requests originate from you.</div>
                </div>
              </div>

              {/* Category B */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">B. Functional & Preference Cookies</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400">
                    User Controlled
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Remembers your interface language selection (Arabic, English, French) and template preview zoom levels so you don&apos;t have to reconfigure them each time you open the editor.
                </p>
              </div>

              {/* Category C */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">C. Tracking & Advertising Cookies</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-400">
                    None (Zero Trackers)
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  cvlyom <strong>does NOT use third-party advertising cookies, retargeting pixels, or behavioral tracking brokers</strong>. We believe in complete respect for user dignity and privacy.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: Browser Controls */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-400" />
              3. Managing Cookies via Your Browser
            </h2>
            <p>
              In addition to our on-site Cookie Consent controls, most modern web browsers allow you to manage or block cookies through their settings:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-300 ps-2 text-xs">
              <li>Google Chrome: Settings → Privacy and Security → Third-party cookies</li>
              <li>Mozilla Firefox: Settings → Privacy & Security → Enhanced Tracking Protection</li>
              <li>Apple Safari: Settings → Safari → Advanced → Block All Cookies</li>
            </ul>
            <p className="mt-2 text-xs text-slate-400">
              Please note that disabling strictly necessary session cookies will prevent you from signing in to your cvlyom account.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800/80 px-6 sm:px-12 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>&copy; {new Date().getFullYear()} cvlyom (cvlyom.online). All rights reserved.</div>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          <Link href="/refund" className="hover:text-slate-300 transition-colors">Refund Policy</Link>
          <Link href="/cookies" className="text-blue-400 font-bold">Cookie Policy</Link>
          <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}

