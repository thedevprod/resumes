'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SessionUser } from '@/lib/auth';
import { Resume } from '@/lib/db/schema';
import { translations, UILanguage } from '@/lib/i18n/translations';
import { ResumeLanguage, TemplateId } from '@/lib/types/resume';
import { getDir, isRTL } from '@/lib/utils/fonts';
import { PlanType, PLAN_CONFIGS } from '@/lib/stripe';
import {
  Plus,
  FileText,
  Copy,
  Trash2,
  ExternalLink,
  Edit3,
  Download,
  LogOut,
  Globe2,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Layers,
  UserCheck,
  Crown,
  Zap,
  Check,
  X,
  AlertTriangle,
  CreditCard,
  Mail,
  MessageCircle,
  Building2,
} from 'lucide-react';

interface DashboardClientProps {
  user: SessionUser;
  initialResumes: Resume[];
  initialPlan?: PlanType;
}

export const DashboardClient: React.FC<DashboardClientProps> = ({
  user,
  initialResumes,
  initialPlan = 'free',
}) => {
  const router = useRouter();
  const [resumes, setResumes] = useState<Resume[]>(initialResumes);
  const [plan, setPlan] = useState<PlanType>(initialPlan);
  const [uiLanguage, setUiLanguage] = useState<UILanguage>('en');
  const [isCreating, setIsCreating] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState<string | null>(null);
  const [upgradeSuccessMessage, setUpgradeSuccessMessage] = useState<string | null>(null);

  const [newResumeLang, setNewResumeLang] = useState<ResumeLanguage>('en');
  const [newResumeTemplate, setNewResumeTemplate] = useState<TemplateId>('modern');
  const [newResumeTitle, setNewResumeTitle] = useState('');
  const [createModelFilter, setCreateModelFilter] = useState<'all' | 'corporate' | 'tech' | 'creative'>('all');

  const planConfig = PLAN_CONFIGS[plan] || PLAN_CONFIGS.free;
  const maxResumes = planConfig.maxResumes;
  const isLimitReached = resumes.length >= maxResumes;

  // On mount: check for Stripe Checkout return
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');
    const upgrade = params.get('upgrade');

    if (sessionId && upgrade === 'success') {
      fetch('/api/stripe/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.plan) {
            setPlan(data.plan);
            setUpgradeSuccessMessage(
              `Payment successful! Your account is now upgraded to ${PLAN_CONFIGS[data.plan as PlanType]?.name || data.plan}.`
            );
            // Clean URL query params without full page reload
            window.history.replaceState({}, '', '/dashboard');
          }
        })
        .catch((err) => console.error('Verification error:', err));
    }
  }, []);

  const handleStartCheckout = async (targetPlan: 'plus' | 'full') => {
    setIsCheckingOut(targetPlan);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: targetPlan,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to start Stripe checkout');
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      alert(err.message || 'Error redirecting to Stripe payment');
      setIsCheckingOut(null);
    }
  };

  const handleOpenCreateModal = () => {
    if (isLimitReached) {
      setShowUpgradeModal(true);
    } else {
      setShowCreateModal(true);
    }
  };

  const modelsList = [
    {
      id: 'modern',
      category: 'tech',
      name: 'Modern Tech',
      desc: 'Dual column layout with structured sidebar & tech badges',
      previewClass: 'border-s-4 border-s-blue-600',
    },
    {
      id: 'classic',
      category: 'corporate',
      name: 'Classic Corporate',
      desc: 'Timeless single column layout with refined horizontal dividers',
      previewClass: 'border-t-4 border-t-blue-600',
    },
    {
      id: 'executive',
      category: 'corporate',
      name: 'Executive Leadership',
      desc: 'Dual-tone header banner with strategic executive highlights',
      previewClass: 'bg-slate-800 border-b-2 border-blue-400',
    },
    {
      id: 'compact',
      category: 'tech',
      name: 'Compact Density',
      desc: 'High-density 1-page engineering format with inline metrics',
      previewClass: 'border-b-4 border-b-sky-600',
    },
    {
      id: 'creative',
      category: 'creative',
      name: 'Creative Portfolio',
      desc: 'Modern asymmetric accent pillar with vibrant skill tags',
      previewClass: 'bg-gradient-to-r from-purple-600 to-indigo-700',
    },
    {
      id: 'minimal',
      category: 'creative',
      name: 'Clean Minimalist',
      desc: 'High-impact typographic layout with generous whitespace',
      previewClass: 'border border-slate-300',
    },
  ];

  const filteredCreateModels =
    createModelFilter === 'all'
      ? modelsList
      : modelsList.filter((m) => m.category === createModelFilter);

  const t = translations[uiLanguage];
  const uiDir = getDir(uiLanguage);

  const handleCreateResume = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      const res = await fetch('/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newResumeTitle || undefined,
          language: newResumeLang,
          templateId: newResumeTemplate,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (res.status === 403 && data.planLimitReached) {
          setShowCreateModal(false);
          setShowUpgradeModal(true);
          return;
        }
        throw new Error(data.error || 'Failed to create resume');
      }

      router.push(`/editor/${data.resume.id}`);
    } catch (err: any) {
      console.error('Error creating resume:', err);
      alert(err.message || 'Error creating resume');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      const res = await fetch(`/api/resumes/${id}/duplicate`, { method: 'POST' });
      if (!res.ok) throw new Error('Duplicate failed');
      const data = await res.json();
      setResumes([data.resume, ...resumes]);
    } catch (err) {
      console.error('Duplicate error:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this resume?')) return;

    try {
      const res = await fetch(`/api/resumes/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setResumes(resumes.filter((r) => r.id !== id));
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const handleSignOut = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  return (
    <div dir={uiDir} className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Top Navbar */}
      <header className="h-16 border-b border-slate-200 bg-white px-4 sm:px-8 flex items-center justify-between sticky top-0 z-20 shadow-2xs">
        <div className="flex items-center gap-3">
          <img
            src="/icon.png"
            alt="cvlyom logo"
            className="w-9 h-9 rounded-xl object-contain shadow-xs"
          />
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-slate-900 leading-none">
              {t.appName}
            </h1>
            <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">
              Professional Resume Studio • cvlyom.online
            </span>
          </div>
        </div>

        {/* User profile & actions */}
        <div className="flex items-center gap-3">
          {/* Plan Pill */}
          {plan === 'business' ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-900 border border-emerald-200">
              <Building2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Business & Teams (Unlimited)</span>
            </div>
          ) : plan === 'full' ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-purple-50 text-purple-900 border border-purple-200">
              <Crown className="w-3.5 h-3.5 text-purple-600" />
              <span>Full Plan (Lifetime • Unlimited)</span>
            </div>
          ) : plan === 'plus' ? (
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-900 border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5 text-blue-600" />
              <span>Plus ({resumes.length}/3) • Upgrade to Full</span>
            </button>
          ) : (
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors cursor-pointer shadow-2xs"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
              <span>Free Plan ({resumes.length}/1) • Upgrade</span>
            </button>
          )}

          {/* UI Language Switcher */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
            <Globe2 className="w-3.5 h-3.5 text-slate-500 ms-1 hidden sm:block" />
            {(['en', 'fr', 'ar'] as UILanguage[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setUiLanguage(lang)}
                className={`px-2 py-0.5 rounded font-semibold transition-all ${
                  uiLanguage === lang
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'ar' ? 'العربية' : lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* User info */}
          <div className="flex items-center gap-2 ps-2 border-s border-slate-200">
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name || 'User'}
                className="w-8 h-8 rounded-full object-cover border border-slate-300"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">
                {user.name?.[0] || 'U'}
              </div>
            )}
            <div className="hidden md:block text-start">
              <div className="text-xs font-bold text-slate-900 truncate max-w-[140px]">
                {user.name || user.email}
              </div>
              <div className="text-[10px] text-slate-500 truncate max-w-[140px]">{user.email}</div>
            </div>

            <button
              onClick={handleSignOut}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
              title={t.signOut}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* Upgrade Success Notification */}
        {upgradeSuccessMessage && (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 p-4 rounded-2xl flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-sm font-bold">{upgradeSuccessMessage}</span>
            </div>
            <button
              onClick={() => setUpgradeSuccessMessage(null)}
              className="p-1 text-emerald-700 hover:text-emerald-950 rounded-lg hover:bg-emerald-100/60"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Quota Limit Warning Banner */}
        {isLimitReached && (
          <div className="bg-amber-50 border border-amber-300 text-amber-950 p-4 rounded-2xl flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap shadow-xs">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <div className="text-xs font-black uppercase tracking-wider text-amber-800">Plan Quota Reached</div>
                <div className="text-sm font-bold text-amber-950">
                  You have used {resumes.length} of {maxResumes} resumes allowed on your {planConfig.name} plan.
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-4 py-2 text-xs font-black text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-xs transition-colors shrink-0 cursor-pointer"
            >
              Upgrade for More Resumes
            </button>
          </div>
        )}

        {/* Production User Welcome Banner */}
        <div className="bg-linear-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/20 text-blue-200 border border-blue-400/30">
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              <span>Professional Studio • Cloud Library & Instant Vector PDF</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight">
              {uiLanguage === 'ar' ? `مرحباً بك، ${user.name || 'مستخدم'}` : `Welcome back, ${user.name || 'User'}`}
            </h2>
            <p className="text-xs text-blue-200 max-w-xl">
              {uiLanguage === 'ar'
                ? 'أنشئ وعدّل سيرتك الذاتية بسهولة مع حفظ تلقائي في مكتبتك السحابية وتصدير بجودة A4 عالية الدقة.'
                : 'Create and manage your multilingual resumes with instant preview, cloud auto-save, and high-res PDF export.'}
            </p>
          </div>

          <button
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{t.newResume}</span>
          </button>
        </div>

        {/* Section Header: My Resumes + Create Button */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">{t.myResumes}</h2>
            <p className="text-xs text-slate-500">
              {resumes.length} / {maxResumes === Infinity ? 'Unlimited' : maxResumes} document(s) used
            </p>
          </div>

          <button
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{t.newResume}</span>
          </button>
        </div>

        {/* Resumes Grid */}
        {resumes.length === 0 ? (
          <div className="text-center py-16 px-6 bg-white border border-dashed border-slate-300 rounded-3xl max-w-lg mx-auto space-y-5 shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto shadow-inner">
              <FileText className="w-8 h-8 stroke-[1.75]" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold text-slate-900">{t.noResumesYet}</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                {uiLanguage === 'ar'
                  ? 'لم تقم بإنشاء أي سيرة ذاتية حتى الآن. ابدأ الآن باختيار لغة ونموذج تصميم مناسب لمجالك المهني!'
                  : uiLanguage === 'fr'
                  ? "Vous n'avez aucun CV pour le moment. Commencez dès maintenant en choisissant un modèle adapté à votre profil !"
                  : 'You have not created any resumes yet. Start fresh by choosing a tailored model and your preferred language!'}
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition-all shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>{t.createYourFirst}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {resumes.map((resume) => {
              const resumeDir = getDir(resume.language as ResumeLanguage);
              const isArabic = resume.language === 'ar';

              return (
                <div
                  key={resume.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group hover:border-blue-300"
                >
                  <div className="space-y-3">
                    {/* Badges */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          isArabic
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 font-cairo'
                            : resume.language === 'fr'
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                            : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}
                      >
                        {resume.language.toUpperCase()} • {resumeDir.toUpperCase()}
                      </span>

                      <span className="text-[10px] font-semibold text-slate-500 capitalize bg-slate-100 px-2 py-0.5 rounded-md">
                        {resume.templateId}
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <h3
                        dir={resumeDir}
                        className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1"
                      >
                        {resume.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {t.lastUpdated}: {new Date(resume.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-1 text-xs font-semibold">
                    <Link
                      href={`/editor/${resume.id}`}
                      className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{t.edit}</span>
                    </Link>

                    <div className="flex items-center gap-1">
                      {/* Duplicate */}
                      <button
                        onClick={() => handleDuplicate(resume.id)}
                        className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                        title={t.duplicate}
                      >
                        <Copy className="w-4 h-4" />
                      </button>

                      {/* Download PDF via render route */}
                      <a
                        href={`/render/${resume.id}?action=print`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors"
                        title={t.downloadPdf}
                      >
                        <Download className="w-4 h-4" />
                      </a>

                      {/* Delete */}
                      <button
                        onClick={() => handleDelete(resume.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-slate-100 rounded-lg transition-colors"
                        title={t.delete}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Create Resume Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{t.newResume}</h3>
                <p className="text-xs text-slate-500">Choose your document language and resume model to begin editing</p>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm p-1 rounded-lg hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateResume} className="space-y-5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Resume Title</label>
                <input
                  type="text"
                  value={newResumeTitle}
                  onChange={(e) => setNewResumeTitle(e.target.value)}
                  placeholder="e.g. Lead Full-Stack Cloud Architect (2026)"
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                />
              </div>

              {/* Document Language Choice */}
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Document Language & Direction</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'en', label: 'English', sub: 'LTR • Latin Font' },
                    { id: 'fr', label: 'Français', sub: 'LTR • Latin Font' },
                    { id: 'ar', label: 'العربية', sub: 'RTL • الخط العربي' },
                  ].map((l) => (
                    <button
                      type="button"
                      key={l.id}
                      onClick={() => setNewResumeLang(l.id as ResumeLanguage)}
                      className={`p-3 rounded-xl border text-start transition-all cursor-pointer ${
                        newResumeLang === l.id
                          ? 'border-blue-600 bg-blue-50/70 text-blue-900 ring-2 ring-blue-500/20 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <div className="font-extrabold text-xs">{l.label}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{l.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Template Choice with Theme Filters */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block font-bold text-slate-700">Select Resume Model</label>
                  <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[10px] font-bold">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'corporate', label: 'Corporate' },
                      { id: 'tech', label: 'Tech' },
                      { id: 'creative', label: 'Creative' },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCreateModelFilter(cat.id as any)}
                        className={`px-2 py-0.5 rounded-md transition-all cursor-pointer ${
                          createModelFilter === cat.id
                            ? 'bg-white text-blue-700 shadow-2xs font-black'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {filteredCreateModels.map((tmpl) => (
                    <button
                      type="button"
                      key={tmpl.id}
                      onClick={() => setNewResumeTemplate(tmpl.id as TemplateId)}
                      className={`p-3 rounded-xl border text-start transition-all cursor-pointer ${
                        newResumeTemplate === tmpl.id
                          ? 'border-blue-600 bg-blue-50/70 text-blue-950 ring-2 ring-blue-500/20 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <div className={`h-12 w-full rounded-md mb-2 shadow-2xs ${tmpl.previewClass}`} />
                      <div className="font-extrabold text-xs text-slate-900">{tmpl.name}</div>
                      <div className="text-[10px] text-slate-500 line-clamp-2 mt-0.5 leading-snug">
                        {tmpl.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="px-5 py-2 font-black text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  {isCreating ? 'Creating...' : 'Create & Open Model'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upgrade Subscription Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-5xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in fade-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="text-center max-w-xl mx-auto mb-6">
              <div className="flex justify-center mb-3">
                <img src="/icon.png" alt="cvlyom" className="w-12 h-12 rounded-2xl object-contain shadow-xs" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Strict One-Time Purchase • Lifetime Access</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Upgrade Your cvlyom Account
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Pay once with zero recurring monthly or yearly fees. Enjoy lifetime access to your resumes, premium templates, and high-resolution PDF exports.
              </p>
            </div>

            {/* Plans Grid: 4 Tiers */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* 1. Free Tier */}
              <div
                className={`rounded-2xl p-5 border flex flex-col justify-between transition-all ${
                  plan === 'free'
                    ? 'border-slate-300 bg-slate-50/80 ring-1 ring-slate-200'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Free</span>
                    {plan === 'free' && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1 my-3">
                    <span className="text-3xl font-black text-slate-950">$0</span>
                    <span className="text-xs text-slate-500 font-medium">/forever</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-4">Perfect for crafting and downloading 1 great resume.</p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span><strong>1 Active Resume</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Unlimited PDF Downloads</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Arabic & Latin Typography</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Vector A4 PDF Fidelity</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-200">
                  <button
                    disabled
                    className="w-full py-2.5 rounded-xl font-bold text-xs bg-slate-100 text-slate-500 text-center"
                  >
                    {plan === 'free' ? 'Your Current Plan' : 'Free Included'}
                  </button>
                </div>
              </div>

              {/* 2. Plus Tier */}
              <div
                className={`rounded-2xl p-5 border-2 flex flex-col justify-between transition-all relative ${
                  plan === 'plus'
                    ? 'border-blue-600 bg-blue-50/40 shadow-md ring-2 ring-blue-500/20'
                    : 'border-blue-400/80 bg-white hover:border-blue-600 shadow-sm'
                }`}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider shadow-sm whitespace-nowrap">
                  Most Popular
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1 mt-1">
                    <span className="text-xs font-black text-blue-700 uppercase tracking-wider">Plus Tier</span>
                    {plan === 'plus' && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1 my-3">
                    <span className="text-3xl font-black text-slate-950">$19</span>
                    <span className="text-xs text-blue-600 font-bold">one-time</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-4">
                    Target different roles with up to 3 specialized resumes.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 stroke-[2.5]" />
                      <span><strong>Up to 3 Active Resumes</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 stroke-[2.5]" />
                      <span>Unlimited PDF Downloads</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 stroke-[2.5]" />
                      <span>All 6 Premium Models</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 stroke-[2.5]" />
                      <span>Full Customization Controls</span>
                    </li>
                    <li className="flex items-center gap-2 text-emerald-700 font-semibold">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>Lifetime Access (No Subscriptions)</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={plan === 'plus' || isCheckingOut !== null}
                    onClick={() => handleStartCheckout('plus')}
                    className={`w-full py-2.5 rounded-xl font-black text-xs transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer ${
                      plan === 'plus'
                        ? 'bg-blue-100 text-blue-800 cursor-default'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>
                      {isCheckingOut === 'plus'
                        ? 'Connecting to Stripe...'
                        : plan === 'plus'
                        ? 'Current Active Plan'
                        : 'Upgrade to Plus ($19)'}
                    </span>
                  </button>
                </div>
              </div>

              {/* 3. Full Tier */}
              <div
                className={`rounded-2xl p-5 border-2 flex flex-col justify-between transition-all relative ${
                  plan === 'full'
                    ? 'border-purple-600 bg-purple-50/40 shadow-md ring-2 ring-purple-500/20'
                    : 'border-purple-300 bg-white hover:border-purple-500 shadow-sm'
                }`}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-black uppercase tracking-wider shadow-sm whitespace-nowrap">
                  Best Value
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1 mt-1">
                    <span className="text-xs font-black text-purple-700 uppercase tracking-wider">Full Tier</span>
                    {plan === 'full' && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1 my-3">
                    <span className="text-3xl font-black text-slate-950">$39</span>
                    <span className="text-xs text-purple-600 font-bold">one-time</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-4">
                    Unlimited resumes and lifetime access to every new model and feature.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[2.5]" />
                      <span><strong>Unlimited Resumes</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[2.5]" />
                      <span>Unlimited PDF Downloads</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[2.5]" />
                      <span>All Current & Future Models</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[2.5]" />
                      <span>Priority High-Res Rendering</span>
                    </li>
                    <li className="flex items-center gap-2 text-emerald-700 font-semibold">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>Lifetime Access (No Subscriptions)</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={plan === 'full' || isCheckingOut !== null}
                    onClick={() => handleStartCheckout('full')}
                    className={`w-full py-2.5 rounded-xl font-black text-xs transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer ${
                      plan === 'full'
                        ? 'bg-purple-100 text-purple-800 cursor-default'
                        : 'bg-purple-600 hover:bg-purple-700 text-white'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>
                      {isCheckingOut === 'full'
                        ? 'Connecting to Stripe...'
                        : plan === 'full'
                        ? 'Current Active Plan'
                        : 'Upgrade to Full ($39)'}
                    </span>
                  </button>
                </div>
              </div>

              {/* 4. Business & Teams Tier */}
              <div
                className={`rounded-2xl p-5 border-2 flex flex-col justify-between transition-all relative ${
                  plan === 'business'
                    ? 'border-emerald-600 bg-emerald-50/40 shadow-md ring-2 ring-emerald-500/20'
                    : 'border-emerald-300 bg-white hover:border-emerald-500 shadow-sm'
                }`}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-black uppercase tracking-wider shadow-sm whitespace-nowrap">
                  Organizations
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1 mt-1">
                    <span className="text-xs font-black text-emerald-700 uppercase tracking-wider">Business</span>
                    {plan === 'business' && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1 my-3">
                    <span className="text-3xl font-black text-slate-950">Custom</span>
                    <span className="text-xs text-emerald-600 font-bold">tailored</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-4">
                    For recruitment agencies, universities, and enterprise teams.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span><strong>Multi-Seat Team Access</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>Custom Corporate Templates</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>Bulk Resume Generation & Export</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>Dedicated Account Manager</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>Priority SLA & VIP Support</span>
                    </li>
                  </ul>
                </div>

                {/* Direct Support Contact Buttons */}
                <div className="mt-6 pt-3 border-t border-slate-100 space-y-2">
                  <a
                    href="mailto:thedevmoses@gmail.com?subject=cvlyom%20Business%20Inquiry"
                    className="w-full py-2 px-2.5 rounded-xl font-bold text-[11px] bg-slate-900 hover:bg-slate-800 text-white transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span className="truncate">thedevmoses@gmail.com</span>
                  </a>

                  <a
                    href="https://wa.me/213770722942?text=Hello%20cvlyom%20team%2C%20I%20am%20interested%20in%20the%20cvlyom%20Business%20plan"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 px-2.5 rounded-xl font-bold text-[11px] bg-emerald-600 hover:bg-emerald-700 text-white transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp: +213770722942</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Modal Bottom Security Notice */}
            <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Safe & encrypted one-time payment processed directly by Stripe. No recurring billing, no renewals.</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-6 px-4 sm:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img src="/icon.png" alt="cvlyom" className="w-6 h-6 rounded-lg object-contain" />
            <span className="font-bold text-slate-700">cvlyom</span>
            <span>•</span>
            <span>Universal Multilingual Resume Maker</span>
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <a href="mailto:thedevmoses@gmail.com" className="hover:text-slate-900 transition-colors">
              Business: thedevmoses@gmail.com
            </a>
            <span>•</span>
            <a
              href="https://wa.me/213770722942?text=Hello%20cvlyom%20team"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
            >
              WhatsApp: +213770722942
            </a>
            <span>•</span>
            <Link href="/privacy" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-slate-900 transition-colors">
              Terms of Service
            </Link>
            <span>•</span>
            <span>© 2026 cvlyom.online</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

