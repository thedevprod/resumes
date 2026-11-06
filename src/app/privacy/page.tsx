import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield, Lock, FileText, CheckCircle2, UserX, Database, HelpCircle, Scale } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | cvlyom',
  description: 'Comprehensive Privacy Policy, Data Minimization, GDPR and Algerian Law 18-07 compliance for cvlyom (cvlyom.online).',
};

export default function PrivacyPage() {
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
            <Shield className="w-3.5 h-3.5" />
            <span>Privacy & Data Protection Compliance</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-slate-400 mt-2">
            Last Updated: November 2026 • Compliant with GDPR (EU 2016/679) & Algerian Law No. 18-07
          </p>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-10 space-y-8 text-sm text-slate-300 leading-relaxed">
          {/* Data Controller Notice */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Scale className="w-4 h-4 text-blue-400" />
              1. Data Controller & Governing Law
            </h2>
            <p>
              cvlyom (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), operated at <strong>cvlyom.online</strong>, is the data controller responsible for your personal data.
              We adhere strictly to international privacy standards, including the <strong>General Data Protection Regulation (GDPR - Regulation EU 2016/679)</strong>, the <strong>California Consumer Privacy Act (CCPA)</strong>, and <strong>Law No. 18-07 of June 10, 2018 (Republic of Algeria)</strong> relating to the protection of individuals in the processing of personal data, overseen by the National Authority for the Protection of Personal Data (ANPDP).
            </p>
            <div className="mt-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">
              <strong>Official Contact for Data Protection & Legal Queries:</strong><br />
              Email: <a href="mailto:thedevmoses@gmail.com" className="text-blue-400 hover:underline">thedevmoses@gmail.com</a><br />
              WhatsApp / Direct Support: <a href="https://wa.me/213770722942" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">+213 770 72 29 42</a>
            </div>
          </div>

          {/* Data Minimization */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              2. Data Minimization — Only Necessary Data Collected
            </h2>
            <p>
              Under our strict data minimization policy, cvlyom collects and processes only the information that is strictly required to provide our resume drafting, storage, and PDF rendering services:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-2 text-slate-300 ps-2">
              <li>
                <strong className="text-slate-100">Account Credentials:</strong> If you sign in via Google OAuth, we receive your email address, full name, and avatar URL to create your authentication token. We do not receive or store your Google password.
              </li>
              <li>
                <strong className="text-slate-100">Resume Content:</strong> Professional titles, work history, education history, skills, languages, projects, and avatar photos that you explicitly type or upload into the resume editor.
              </li>
              <li>
                <strong className="text-slate-100">Billing Data:</strong> For one-time plan upgrades (Plus or Full), payments are processed securely by PayPal. We do NOT store credit card numbers, CVVs, or financial accounts on our servers.
              </li>
              <li>
                <strong className="text-slate-100">Technical Session Cookies:</strong> HttpOnly secure session cookies required solely for user authentication and CSRF token protection.
              </li>
            </ul>
            <p className="mt-3 text-slate-400 text-xs">
              <strong>What we NEVER do:</strong> We do not track you across third-party websites, we do not run behavioral advertising beacons, and we never sell, broker, or monetize your resume data or contact information to recruiters, advertisers, or third parties.
            </p>
          </div>

          {/* Purpose & Legal Basis */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
              3. Purpose & Legal Grounds for Processing
            </h2>
            <p>
              We process your data under the following lawful bases:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-300 ps-2">
              <li><strong>Performance of a Contract:</strong> To generate your vector PDF documents, save your resume drafts, and provide your purchased plan features.</li>
              <li><strong>Explicit Consent:</strong> When you upload a profile photo or input voluntary personal details into your resume templates.</li>
              <li><strong>Compliance with Legal Obligations:</strong> To generate transaction receipts and comply with applicable tax and electronic commerce laws.</li>
            </ul>
          </div>

          {/* Delete on Request */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <UserX className="w-4 h-4 text-red-400" />
              4. &quot;Delete on Request&quot; — Right to Erasure & Deletion
            </h2>
            <p>
              You have the unconditional right to be forgotten. You can permanently delete your entire account, all associated resumes, and uploaded profile photos at any time:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1.5 text-slate-300 ps-2">
              <li>
                <strong>Direct Dashboard Deletion:</strong> Sign in, navigate to your Dashboard, click on <em>&quot;Account & Privacy&quot;</em>, and select <em>&quot;Delete Account & All Resumes&quot;</em>. This immediately purges all database records and terminates your active session.
              </li>
              <li>
                <strong>Email / Direct Request:</strong> You may also request complete data deletion by emailing <a href="mailto:thedevmoses@gmail.com" className="text-blue-400 hover:underline">thedevmoses@gmail.com</a> or messaging WhatsApp at <a href="https://wa.me/213770722942" className="text-emerald-400 hover:underline">+213 770 72 29 42</a> with your registered account email. All data will be expunged within 24 hours of identity verification.
              </li>
            </ul>
          </div>

          {/* Tracking & Analytics */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-400" />
              5. Tracking, Cookies & Third-Party Auditing
            </h2>
            <p>
              cvlyom operates with complete transparency regarding tracking technologies:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-300 ps-2">
              <li><strong>No Third-Party Ad Pixels:</strong> We do not load Facebook Pixels, Google Tag Manager, or commercial data brokers.</li>
              <li><strong>Strictly Necessary Cookies:</strong> We only use essential encrypted authentication cookies.</li>
              <li><strong>Cookie Consent Banner:</strong> You can review, accept, or reject optional preferences anytime via our on-screen banner or by clicking &quot;Cookie Settings&quot; in the footer.</li>
            </ul>
          </div>

          {/* User Rights */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2">6. Your Rights Under Algerian Law 18-07 & GDPR</h2>
            <p>
              Regardless of your geographical location, cvlyom grants you the full spectrum of modern privacy rights:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-300 ps-2">
              <li><strong>Right of Access:</strong> Request a copy of all personal information we hold about you.</li>
              <li><strong>Right to Rectification:</strong> Edit or correct any inaccurate resume or profile data at any time via the editor.</li>
              <li><strong>Right to Data Portability:</strong> Export your data anytime in high-resolution vector PDF and standard format.</li>
              <li><strong>Right to Object & Restrict:</strong> Withdraw consent or restrict specific processing operations.</li>
              <li><strong>Right to Lodge a Complaint:</strong> File a grievance with the Algerian National Authority for Personal Data Protection (ANPDP) or your local regulatory authority.</li>
            </ul>
          </div>

          {/* Security */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2">7. Data Security & Storage</h2>
            <p>
              All communications are encrypted using modern Transport Layer Security (TLS 1.3 / HTTPS). Database storage utilizes encrypted SQLite/D1 structures and Cloudflare edge isolation. We perform regular penetration testing and vulnerability reviews to protect our systems from unauthorized access.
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
          <Link href="/cookies" className="hover:text-slate-300 transition-colors">Cookie Policy</Link>
          <Link href="/privacy" className="text-blue-400 font-bold">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}
