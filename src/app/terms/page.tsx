import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileCheck, CheckCircle2, CreditCard, AlertCircle } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service | EdgeCV Studio',
  description: 'Terms of Service and subscription policy for EdgeCV Studio Multilingual Resume Builder.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Header */}
      <header className="h-16 border-b border-slate-800/80 px-6 sm:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-sm font-bold text-slate-300 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to EdgeCV Studio</span>
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white text-xs shadow-md">
            CV
          </div>
          <span className="font-bold text-white text-sm">EdgeCV Studio</span>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 w-full space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-4">
            <FileCheck className="w-3.5 h-3.5" />
            <span>User Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Terms of Service</h1>
          <p className="text-sm text-slate-400 mt-2">Effective date: November 2026</p>
        </div>

        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-slate-300 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using EdgeCV Studio (&quot;the Service&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              2. Subscription Plans & Payments
            </h2>
            <p>
              EdgeCV Studio provides three service tiers:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1.5 text-slate-400 ps-2">
              <li><strong className="text-slate-200">Free Tier ($0):</strong> Allows 1 resume with full editing and vector PDF export capabilities.</li>
              <li><strong className="text-slate-200">Plus Tier ($4.99/month):</strong> Allows creation and management of up to 3 active resumes with unlimited PDF downloads and all premium templates.</li>
              <li><strong className="text-slate-200">Full Tier ($9.99/month):</strong> Provides unlimited resume creation, unlimited downloads, priority rendering, and all current and future models.</li>
            </ul>
            <p className="mt-3 text-slate-300">
              Payments are processed securely via our billing partner, Stripe. Subscriptions renew automatically each billing cycle unless cancelled prior to the renewal date in your account settings.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              3. User Responsibilities & Acceptable Use
            </h2>
            <p>
              You are responsible for safeguarding your account credentials and for all activities that occur under your account. You agree not to:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400 ps-2">
              <li>Use the Service to generate false, fraudulent, or unlawful documents.</li>
              <li>Attempt to reverse-engineer or circumvent platform resource limits or security measures.</li>
              <li>Interfere with the normal operation of our rendering engines or databases.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Intellectual Property</h2>
            <p>
              You retain all ownership and copyright rights to the personal content and text you input into your resumes. EdgeCV Studio retains all rights to the platform design, templates, source code, and branding.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">5. Disclaimer of Warranties & Limitation of Liability</h2>
            <p>
              EdgeCV Studio is provided &quot;as is&quot; without warranties of any kind. We do not guarantee that using our resume templates guarantees job offers, interviews, or employment outcomes. In no event shall EdgeCV Studio be liable for indirect or consequential damages.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">6. Modifications to Service</h2>
            <p>
              We reserve the right to modify or discontinue any part of the Service with reasonable notice to active subscribers.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="h-16 border-t border-slate-800/80 px-6 sm:px-12 flex items-center justify-between text-xs text-slate-500">
        <div>© 2026 EdgeCV Studio. All rights reserved.</div>
        <div className="flex gap-4">
          <Link href="/terms" className="text-blue-400 font-semibold">Terms of Service</Link>
          <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}
