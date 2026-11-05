import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield, Lock, FileText, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | EdgeCV Studio',
  description: 'Privacy Policy and data protection terms for EdgeCV Studio Multilingual Resume Builder.',
};

export default function PrivacyPage() {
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
            <Shield className="w-3.5 h-3.5" />
            <span>Privacy & Data Protection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-slate-400 mt-2">Last updated: November 2026</p>
        </div>

        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-slate-300 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              1. Information We Collect
            </h2>
            <p>
              When you use EdgeCV Studio, we collect only the essential information needed to provide you with resume building, rendering, and account services:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400 ps-2">
              <li><strong className="text-slate-200">Account Information:</strong> Your name, email address, and profile photo provided via authentication (such as Google Sign-In).</li>
              <li><strong className="text-slate-200">Resume Content:</strong> Employment history, educational qualifications, skills, contact information, profile photos, and customizations you input into your resumes.</li>
              <li><strong className="text-slate-200">Payment Information:</strong> For paid subscriptions (Plus and Full plans), transactions are processed securely via Stripe. We do not store or process your credit card numbers on our servers.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              2. How We Use Your Information
            </h2>
            <p>
              We use your data solely to deliver the resume creation and export tools you request:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400 ps-2">
              <li>To store, synchronize, and update your resumes in your account.</li>
              <li>To generate downloadable high-resolution vector PDF resumes.</li>
              <li>To manage your plan subscription limits and feature access.</li>
              <li>We never sell, rent, or monetize your resume content or personal details to third parties or recruiters without your explicit instruction.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4 text-purple-400" />
              3. Data Retention & Deletion
            </h2>
            <p>
              You maintain complete ownership of your data at all times. You can delete individual resumes or delete your entire account directly from your dashboard. Upon deletion, your resumes and associated customizations are permanently erased from our databases.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Security</h2>
            <p>
              We implement industry-standard encryption protocols (TLS/HTTPS in transit and encrypted data storage at rest) to safeguard your sensitive career and identity data against unauthorized access.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">5. Contact Us</h2>
            <p>
              If you have any questions or requests regarding your personal information, please reach out to our team at{' '}
              <a href="mailto:support@edgecv.studio" className="text-blue-400 hover:underline">support@edgecv.studio</a>.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="h-16 border-t border-slate-800/80 px-6 sm:px-12 flex items-center justify-between text-xs text-slate-500">
        <div>© 2026 EdgeCV Studio. All rights reserved.</div>
        <div className="flex gap-4">
          <Link href="/terms" className="hover:text-slate-300">Terms of Service</Link>
          <Link href="/privacy" className="text-blue-400 font-semibold">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}
