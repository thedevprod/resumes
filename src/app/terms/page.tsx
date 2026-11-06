import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileCheck, CheckCircle2, CreditCard, AlertCircle, Scale, Shield, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service | cvlyom',
  description: 'Terms of Service, one-time payment policy, and user agreement for cvlyom (cvlyom.online) Multilingual Resume Builder.',
};

export default function TermsPage() {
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
            <FileCheck className="w-3.5 h-3.5" />
            <span>User Agreement & One-Time Payment Terms</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Terms of Service</h1>
          <p className="text-sm text-slate-400 mt-2">
            Effective Date: November 2026 • Host: cvlyom.online
          </p>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-10 space-y-8 text-sm text-slate-300 leading-relaxed">
          {/* Section 1 */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing, browsing, or using cvlyom (&quot;the Platform&quot;, &quot;the Service&quot;), available at <strong>cvlyom.online</strong>, you agree to comply with and be bound by these Terms of Service. If you do not agree with any part of these terms, you must discontinue use of the platform immediately.
            </p>
          </div>

          {/* Section 2: Pricing & One-Time Purchases */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              2. Transparent One-Time Pricing — Strictly No Subscriptions
            </h2>
            <p>
              cvlyom rejects recurring billing traps. All paid upgrades are strictly <strong>one-time lifetime purchases</strong>:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block">Free Plan</span>
                <div className="text-2xl font-black text-white">$0</div>
                <p className="text-xs text-slate-400">1 resume with full editing and vector PDF export with zero watermarks.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-blue-500/30 space-y-2">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block">Plus Plan</span>
                <div className="text-2xl font-black text-white">$9 <span className="text-xs text-slate-400 font-normal">one-time</span></div>
                <p className="text-xs text-slate-400">Manage up to 3 active resumes with unlimited PDF downloads and all 35 master models.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/30 space-y-2">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider block">Full Plan</span>
                <div className="text-2xl font-black text-white">$19 <span className="text-xs text-slate-400 font-normal">one-time</span></div>
                <p className="text-xs text-slate-400">Unlimited resumes, lifetime access, priority rendering, and all future templates.</p>
              </div>
            </div>
            <p className="text-slate-300 text-xs">
              <strong>No hidden rebilling:</strong> You will never be charged a monthly, quarterly, or annual fee. Transactions are processed securely via PayPal.
            </p>
          </div>

          {/* Section 3: Intellectual Property & Licensing */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              3. Intellectual Property, Fonts & Photos
            </h2>
            <ul className="list-disc list-inside space-y-2 text-slate-300 ps-2">
              <li>
                <strong className="text-white">Your Content:</strong> You retain 100% complete ownership and copyright of all resume text, biographical details, career history, and portrait photos you enter or upload. We claim zero rights to your personal resume data.
              </li>
              <li>
                <strong className="text-white">Generated PDFs:</strong> You have unlimited commercial and personal rights to publish, share, and distribute the PDF files you generate on cvlyom.
              </li>
              <li>
                <strong className="text-white">Platform Assets:</strong> The cvlyom website, source code, interactive editor, and official logo are the intellectual property of cvlyom.
              </li>
              <li>
                <strong className="text-white">Font Licensing:</strong> Web typography utilized in our templates (Cairo, Tajawal, Amiri, Almarai, Changa, Inter, Roboto, Merriweather, Playfair Display, JetBrains Mono, Outfit) are licensed under open-source licenses, primarily the SIL Open Font License (OFL 1.1) and Apache 2.0.
              </li>
              <li>
                <strong className="text-white">Icon Licensing:</strong> UI icons are provided by Lucide and licensed under the ISC Open Source License.
              </li>
            </ul>
          </div>

          {/* Section 4: Acceptable Use */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              4. User Responsibilities & Acceptable Use
            </h2>
            <p>
              When using cvlyom, you agree to:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-300 ps-2">
              <li>Provide accurate career and contact information that belongs to you or that you are authorized to represent.</li>
              <li>Refrain from attempting to circumvent plan quotas or reverse-engineer the API.</li>
              <li>Refrain from using automated bots, scrapers, or excessive traffic generators that degrade service availability for other users.</li>
            </ul>
          </div>

          {/* Section 5: Disclaimers & No Unsupported Claims */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-teal-400" />
              5. Disclaimer of Warranties & Employment Outcomes
            </h2>
            <p>
              cvlyom provides resume authoring, formatting, and PDF generation tools &quot;as is&quot;. While our templates are designed according to ATS and typography standards, <strong>cvlyom does not guarantee job placement, interview offers, or hiring outcomes</strong>. Employment decisions rest solely between you and prospective employers.
            </p>
          </div>

          {/* Section 6: Governing Law & Support Contact */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Scale className="w-4 h-4 text-blue-400" />
              6. Governing Law, Local Laws & Dispute Resolution
            </h2>
            <p>
              These Terms of Service are governed by and construed in accordance with applicable electronic commerce regulations and Algerian law, in harmony with international consumer standards. Any disputes shall first be resolved through friendly informal negotiation.
            </p>
            <div className="mt-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">
              <strong>Support and Inquiries:</strong><br />
              Email: <a href="mailto:thedevmoses@gmail.com" className="text-blue-400 hover:underline">thedevmoses@gmail.com</a><br />
              WhatsApp: <a href="https://wa.me/213770722942" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">+213 770 72 29 42</a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800/80 px-6 sm:px-12 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>&copy; {new Date().getFullYear()} cvlyom (cvlyom.online). All rights reserved.</div>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/terms" className="text-blue-400 font-bold">Terms of Service</Link>
          <Link href="/refund" className="hover:text-slate-300 transition-colors">Refund Policy</Link>
          <Link href="/cookies" className="hover:text-slate-300 transition-colors">Cookie Policy</Link>
          <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}
