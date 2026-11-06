import React from 'react';
import Link from 'next/link';
import { ArrowLeft, RefreshCw, CheckCircle2, HelpCircle, Clock, CreditCard, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Refund Policy | cvlyom',
  description: '14-Day Money-Back Guarantee and transparent Refund Policy for cvlyom (cvlyom.online).',
};

export default function RefundPage() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-4">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>14-Day Money-Back Guarantee</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Refund Policy</h1>
          <p className="text-sm text-slate-400 mt-2">
            Last Updated: November 2026 • Host: cvlyom.online
          </p>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-10 space-y-8 text-sm text-slate-300 leading-relaxed">
          {/* Section 1: Overview */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              1. Our Commitment to Fair Customer Satisfaction
            </h2>
            <p>
              At cvlyom, we stand behind the quality of our multilingual resume studio. Because our Plus ($9) and Full ($19) plans are one-time payments with no recurring subscription fees, we want you to feel completely confident when upgrading.
            </p>
            <p className="mt-2">
              We offer a straightforward <strong>14-Day Money-Back Guarantee</strong> for all one-time paid plans.
            </p>
          </div>

          {/* Section 2: Eligibility */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              2. Refund Eligibility
            </h2>
            <p>
              You are eligible for a full refund within 14 days of your purchase under the following circumstances:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1.5 text-slate-300 ps-2">
              <li>
                <strong className="text-white">Technical Issues:</strong> You encountered a PDF rendering failure, export error, or template bug that our support team could not resolve for you.
              </li>
              <li>
                <strong className="text-white">Accidental Duplicate Charges:</strong> You were charged more than once for the same upgrade due to a network glitch.
              </li>
              <li>
                <strong className="text-white">General Dissatisfaction:</strong> The platform features did not meet your expectations, provided the request is made within 14 days of the initial transaction.
              </li>
            </ul>
          </div>

          {/* Section 3: How to Request */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-purple-400" />
              3. How to Request a Refund
            </h2>
            <p>
              Requesting a refund is simple and fast. Contact our support team with your checkout email address and transaction ID:
            </p>
            <div className="mt-3 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-200">
                <span className="font-bold">Email Support:</span>
                <a href="mailto:thedevmoses@gmail.com" className="text-blue-400 hover:underline">thedevmoses@gmail.com</a>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <span className="font-bold">WhatsApp Direct:</span>
                <a href="https://wa.me/213770722942" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">+213 770 72 29 42</a>
              </div>
              <p className="text-slate-400 pt-1">
                Please include the email address used during PayPal checkout and a brief note explaining the issue so we can improve our service.
              </p>
            </div>
          </div>

          {/* Section 4: Processing Times */}
          <div>
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              4. Processing Time & Payment Method
            </h2>
            <p>
              Once your refund request is approved:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-300 ps-2">
              <li>Refunds are initiated immediately via our payment processor, PayPal.</li>
              <li>Funds typically appear on your original payment source within <strong>3 to 5 business days</strong>, depending on PayPal and your card issuer&apos;s processing schedule.</li>
              <li>Upon refund completion, your account plan returns to the Free tier. Any existing resumes exceeding the Free quota (1 resume) will remain in read-only status.</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800/80 px-6 sm:px-12 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>&copy; {new Date().getFullYear()} cvlyom (cvlyom.online). All rights reserved.</div>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          <Link href="/refund" className="text-emerald-400 font-bold">Refund Policy</Link>
          <Link href="/cookies" className="hover:text-slate-300 transition-colors">Cookie Policy</Link>
          <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}

