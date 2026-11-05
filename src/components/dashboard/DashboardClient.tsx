'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SessionUser } from '@/lib/auth';
import { Resume } from '@/lib/db/schema';
import { translations, UILanguage } from '@/lib/i18n/translations';
import { ResumeLanguage, TemplateId } from '@/lib/types/resume';
import { getDir, isRTL } from '@/lib/utils/fonts';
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
} from 'lucide-react';

interface DashboardClientProps {
  user: SessionUser;
  initialResumes: Resume[];
}

export const DashboardClient: React.FC<DashboardClientProps> = ({ user, initialResumes }) => {
  const router = useRouter();
  const [resumes, setResumes] = useState<Resume[]>(initialResumes);
  const [uiLanguage, setUiLanguage] = useState<UILanguage>('en');
  const [isCreating, setIsCreating] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newResumeLang, setNewResumeLang] = useState<ResumeLanguage>('en');
  const [newResumeTemplate, setNewResumeTemplate] = useState<TemplateId>('modern');
  const [newResumeTitle, setNewResumeTitle] = useState('');
  const [createModelFilter, setCreateModelFilter] = useState<'all' | 'corporate' | 'tech' | 'creative'>('all');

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

      if (!res.ok) throw new Error('Failed to create resume');
      const data = await res.json();
      router.push(`/editor/${data.resume.id}`);
    } catch (err) {
      console.error('Error creating resume:', err);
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
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black shadow-sm">
            E
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-slate-900 leading-none">
              {t.appName}
            </h1>
            <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">
              Professional Resume Studio • Instant PDF Export
            </span>
          </div>
        </div>

        {/* User profile & actions */}
        <div className="flex items-center gap-3">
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
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-xl shadow-md transition-all shrink-0"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{t.newResume}</span>
          </button>
        </div>

        {/* Section Header: My Resumes + Create Button */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">{t.myResumes}</h2>
            <p className="text-xs text-slate-500">{resumes.length} document(s) saved in your library</p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{t.newResume}</span>
          </button>
        </div>

        {/* Resumes Grid */}
        {resumes.length === 0 ? (
          <div className="text-center py-16 px-4 bg-white border border-dashed border-slate-300 rounded-2xl max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">{t.noResumesYet}</h3>
              <p className="text-xs text-slate-500 mt-1">Start by creating an Arabic, English or French resume.</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors"
            >
              {t.createYourFirst}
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
    </div>
  );
};

