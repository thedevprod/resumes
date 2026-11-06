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
  Crown,
  Zap,
  Check,
  X,
  AlertTriangle,
  CreditCard,
  ArrowRight,
  FolderOpen,
  Calendar,
  Languages,
  Shield,
  UserX,
} from 'lucide-react';
import { OpenCookieSettingsButton } from '@/components/legal/OpenCookieSettingsButton';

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
  const [upgradeConsent, setUpgradeConsent] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState<string | null>(null);
  const [upgradeSuccessMessage, setUpgradeSuccessMessage] = useState<string | null>(null);
  const [refundMessage, setRefundMessage] = useState<string | null>(null);
  const [isRequestingRefund, setIsRequestingRefund] = useState(false);

  const [newResumeLang, setNewResumeLang] = useState<ResumeLanguage>('en');
  const [newResumeTemplate, setNewResumeTemplate] = useState<TemplateId>('modern');
  const [newResumeTitle, setNewResumeTitle] = useState('');
  const [createModelFilter, setCreateModelFilter] = useState<'all' | 'corporate' | 'tech' | 'creative'>('all');

  const planConfig = PLAN_CONFIGS[plan] || PLAN_CONFIGS.free;
  const maxResumes = planConfig.maxResumes;
  const isLimitReached = resumes.length >= maxResumes;

  // On mount: check for PayPal Checkout return
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token'); // PayPal v2 Orders returns ?token={ORDER_ID}
    const sessionId = params.get('session_id'); // Backwards compatibility
    const orderId = token || sessionId;
    const upgrade = params.get('upgrade');

    if (orderId && upgrade === 'success') {
      fetch('/api/paypal/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.plan) {
            setPlan(data.plan);
            setUpgradeSuccessMessage(
              `Payment successful! Your account is now upgraded to ${PLAN_CONFIGS[data.plan as PlanType]?.name || data.plan}.`
            );
            window.history.replaceState({}, '', '/dashboard');
          }
        })
        .catch((err) => console.error('Verification error:', err));
    }
  }, []);

  const handleStartCheckout = async (targetPlan: 'plus' | 'full') => {
    setIsCheckingOut(targetPlan);
    try {
      const res = await fetch('/api/paypal/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: targetPlan,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to start PayPal checkout');
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      alert(err.message || 'Error redirecting to PayPal payment');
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
      id: 'modern' as TemplateId,
      category: 'tech',
      name: 'Modern Executive',
      desc: 'Dual column layout with structured sidebar & proficiency meters',
      badge: 'Popular',
    },
    {
      id: 'tech' as TemplateId,
      category: 'tech',
      name: 'Developer Terminal',
      desc: 'Code comments, monospace accents & engineering aesthetic',
      badge: 'Tech',
    },
    {
      id: 'elegant' as TemplateId,
      category: 'corporate',
      name: 'Academic & Editorial',
      desc: 'Luxury serif typography with symmetrical divider ornaments',
      badge: 'Editorial',
    },
    {
      id: 'timeline' as TemplateId,
      category: 'creative',
      name: 'Visual Timeline',
      desc: 'Chronological timeline rail connecting career milestone nodes',
      badge: 'Timeline',
    },
    {
      id: 'startup' as TemplateId,
      category: 'tech',
      name: 'Startup & Product',
      desc: 'Bold header banner with high-impact metric badges',
      badge: 'Startup',
    },
    {
      id: 'classic' as TemplateId,
      category: 'corporate',
      name: 'Classic Corporate',
      desc: 'Single column layout with refined horizontal dividers',
      badge: 'Traditional',
    },
    {
      id: 'minimal' as TemplateId,
      category: 'creative',
      name: 'Clean Minimalist',
      desc: 'Typographic restraint with generous whitespace and clear flow',
      badge: 'Minimal',
    },
    {
      id: 'executive' as TemplateId,
      category: 'corporate',
      name: 'Executive Board',
      desc: 'Dual-tone header banner with strategic executive highlights',
      badge: 'Executive',
    },
    {
      id: 'compact' as TemplateId,
      category: 'tech',
      name: 'Compact Density',
      desc: 'High-density 1-page engineering format with inline metrics',
      badge: 'Compact',
    },
    {
      id: 'creative' as TemplateId,
      category: 'creative',
      name: 'Creative Portfolio',
      desc: 'Modern asymmetric accent pillar with vibrant skill tags',
      badge: 'Creative',
    },
    { id: 'editorial' as TemplateId, category: 'creative', name: 'Editorial', desc: 'Magazine-inspired serif hierarchy', badge: 'Editorial' },
    { id: 'swiss' as TemplateId, category: 'corporate', name: 'Swiss Grid', desc: 'Precise red-accent information grid', badge: 'Grid' },
    { id: 'monochrome' as TemplateId, category: 'creative', name: 'Monochrome', desc: 'High-contrast art direction', badge: 'Art' },
    { id: 'noir' as TemplateId, category: 'creative', name: 'Noir', desc: 'Dark leadership profile with gold accents', badge: 'Dark' },
    { id: 'academic' as TemplateId, category: 'corporate', name: 'Academic', desc: 'Formal research and education layout', badge: 'Formal' },
    { id: 'portfolio' as TemplateId, category: 'creative', name: 'Portfolio', desc: 'Cyan studio profile with framed projects', badge: 'Studio' },
    { id: 'ats' as TemplateId, category: 'corporate', name: 'ATS Focus', desc: 'Plain, searchable, hiring-system friendly', badge: 'ATS' },
    { id: 'bold' as TemplateId, category: 'creative', name: 'Bold Signal', desc: 'Orange editorial blocks and strong type', badge: 'Bold' },
    { id: 'zen' as TemplateId, category: 'creative', name: 'Zen', desc: 'Quiet whitespace and green details', badge: 'Zen' },
    { id: 'metrics' as TemplateId, category: 'tech', name: 'Metrics', desc: 'Indigo product profile with skill meters', badge: 'Metrics' },
    { id: 'orbit' as TemplateId, category: 'tech', name: 'Orbit', desc: 'Violet systems layout with modular cards', badge: 'Systems' },
    { id: 'newspaper' as TemplateId, category: 'creative', name: 'Newspaper', desc: 'Classic newsroom columns and rules', badge: 'News' },
    { id: 'architect' as TemplateId, category: 'creative', name: 'Architect', desc: 'Structured editorial portfolio', badge: 'Architect' },
    { id: 'consultant' as TemplateId, category: 'corporate', name: 'Consultant', desc: 'Teal advisory profile with side rail', badge: 'Advisory' },
    { id: 'healthcare' as TemplateId, category: 'corporate', name: 'Healthcare', desc: 'Calm clinical profile with clear cards', badge: 'Medical' },
    { id: 'legal' as TemplateId, category: 'corporate', name: 'Legal', desc: 'Formal serif counsel layout', badge: 'Legal' },
    { id: 'film' as TemplateId, category: 'creative', name: 'Film', desc: 'Dark red cinematic profile', badge: 'Cinema' },
    { id: 'product' as TemplateId, category: 'tech', name: 'Product', desc: 'Product manager profile with modular cards', badge: 'Product' },
    { id: 'research' as TemplateId, category: 'corporate', name: 'Research', desc: 'Focused publications and academic hierarchy', badge: 'Scholar' },
    { id: 'quiet' as TemplateId, category: 'creative', name: 'Quiet', desc: 'Soft, restrained whitespace layout', badge: 'Minimal' },
    { id: 'contrast' as TemplateId, category: 'creative', name: 'Contrast', desc: 'Black and lime high-impact layout', badge: 'High-Impact' },
    { id: 'cobalt' as TemplateId, category: 'tech', name: 'Cobalt', desc: 'Blue systems profile with side rail', badge: 'Systems' },
    { id: 'terracotta' as TemplateId, category: 'creative', name: 'Terracotta', desc: 'Warm studio resume with strong rules', badge: 'Studio' },
    { id: 'gridline' as TemplateId, category: 'tech', name: 'Gridline', desc: 'Monospaced technical information grid', badge: 'Mono' },
    { id: 'prism' as TemplateId, category: 'creative', name: 'Prism', desc: 'Creative gradient banner with dual column', badge: 'Vibrant' },
    { id: 'aurora' as TemplateId, category: 'tech', name: 'Aurora', desc: 'Nordic clean layout with soft emerald highlights', badge: 'Nordic' },
    { id: 'nexus' as TemplateId, category: 'tech', name: 'Nexus', desc: 'Connected nodes & data-dense tech layout', badge: 'Nodes' },
    { id: 'catalyst' as TemplateId, category: 'corporate', name: 'Catalyst', desc: 'High-impact operator format with bold metrics', badge: 'Operator' },
    { id: 'vanguard' as TemplateId, category: 'corporate', name: 'Vanguard', desc: 'Contemporary executive layout with bold left rail', badge: 'Leadership' },
    { id: 'summit' as TemplateId, category: 'corporate', name: 'Summit', desc: 'Executive alpine layout with structured dividers', badge: 'Executive' },
    { id: 'matrix' as TemplateId, category: 'tech', name: 'Matrix', desc: 'Cyber-terminal aesthetic with monospaced accents', badge: 'Terminal' },
    { id: 'harmony' as TemplateId, category: 'creative', name: 'Harmony', desc: 'Balanced wellness & educator profile', badge: 'Balanced' },
    { id: 'glacier' as TemplateId, category: 'creative', name: 'Glacier', desc: 'Crisp, cool minimalist layout with ice-blue accents', badge: 'Crisp' },
    { id: 'velvet' as TemplateId, category: 'creative', name: 'Velvet', desc: 'High-luxury boutique editorial profile', badge: 'Luxury' },
    { id: 'beacon' as TemplateId, category: 'tech', name: 'Beacon', desc: 'Product and engineering leadership layout', badge: 'Roadmap' },
    { id: 'ember' as TemplateId, category: 'creative', name: 'Ember', desc: 'High-energy warm layout with burnt-orange accents', badge: 'Warm' },
    { id: 'quantum' as TemplateId, category: 'tech', name: 'Quantum', desc: 'Deep-tech & AI research profile with formulaic clarity', badge: 'Deep-Tech' },
    { id: 'heritage' as TemplateId, category: 'corporate', name: 'Heritage', desc: 'Traditional Ivy-league style with classic double rules', badge: 'Prestige' },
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
    if (isLimitReached) {
      setShowUpgradeModal(true);
      return;
    }
    try {
      const res = await fetch(`/api/resumes/${id}/duplicate`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        if (data.planLimitReached) {
          setShowUpgradeModal(true);
          return;
        }
        throw new Error(data.error || 'Duplicate failed');
      }
      setResumes([data.resume, ...resumes]);
    } catch (err: any) {
      console.error('Duplicate error:', err);
      alert(err.message || 'Error duplicating resume');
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

  const handleDeleteAccount = async () => {
    setIsDeletingAccount(true);
    try {
      const res = await fetch('/api/user', { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to delete account');
      }
      alert('Your account, personal data, and resumes have been permanently deleted.');
      router.push('/');
      router.refresh();
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Error deleting account. Please contact support.');
    } finally {
      setIsDeletingAccount(false);
      setShowDeleteAccountModal(false);
    }
  };

  const handleSignOut = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  const handleRefundRequest = async () => {
    setIsRequestingRefund(true);
    setRefundMessage(null);
    try {
      const response = await fetch('/api/refunds', { method: 'POST' });
      const data = await response.json();
      setRefundMessage(
        response.ok && data.refunded
          ? `Refund approved: $${(data.refundAmountCents / 100).toFixed(2)}. ${data.reason}`
          : data.reason || data.error || 'Refund eligibility could not be determined.'
      );
      if (response.ok && data.refunded) router.refresh();
    } catch {
      setRefundMessage('Refund request failed. Please contact support.');
    } finally {
      setIsRequestingRefund(false);
    }
  };

  return (
    <div dir={uiDir} className="dashboard-shell min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex flex-col antialiased">
      {/* Top Navbar */}
      <header className="h-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="flex items-center gap-3.5">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/icon.png"
              alt="cvlyom - Multilingual Resume Builder logo"
              className="w-10 h-10 rounded-xl object-contain shadow-2xs border border-slate-200/80 transition-transform group-hover:scale-105"
            />
            <div>
              <span className="text-lg font-black tracking-tight text-slate-900 block leading-tight">cvlyom</span>
              <span className="text-[11px] font-bold text-blue-600 tracking-wider uppercase block">
                Dashboard • cvlyom.online
              </span>
            </div>
          </Link>
        </div>

        {/* User profile & actions */}
        <div className="flex items-center gap-3">
          {/* Plan Quota Pill */}
          {plan === 'full' ? (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-50 text-purple-900 border border-purple-200">
              <Crown className="w-3.5 h-3.5 text-purple-600" />
              <span>Full Plan (Unlimited Lifetime)</span>
            </div>
          ) : plan === 'plus' ? (
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-50 text-blue-900 border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5 text-blue-600" />
              <span>Plus ({resumes.length}/3) • Upgrade to Full</span>
            </button>
          ) : (
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors cursor-pointer shadow-2xs"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
              <span>Free Plan ({resumes.length}/1) • Upgrade</span>
            </button>
          )}

          {/* UI Language Switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <Globe2 className="w-3.5 h-3.5 text-slate-500 ms-1 hidden md:block" />
            {(['en', 'fr', 'ar'] as UILanguage[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setUiLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${uiLanguage === lang
                    ? 'bg-white text-blue-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                {lang === 'ar' ? 'العربية' : lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* User info dropdown/profile */}
          <div className="flex items-center gap-2.5 ps-2 border-s border-slate-200">
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name ? `${user.name} avatar` : 'User profile avatar'}
                className="w-9 h-9 rounded-xl object-cover border border-slate-200 shadow-2xs"
              />
            ) : (
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 font-black flex items-center justify-center text-xs">
                {user.name?.[0] || 'U'}
              </div>
            )}
            <div className="hidden lg:block text-start leading-tight">
              <div className="text-xs font-bold text-slate-900 truncate max-w-[140px]">
                {user.name || user.email}
              </div>
              <div className="text-[10px] text-slate-500 truncate max-w-[140px]">{user.email}</div>
            </div>

            <button
              onClick={handleSignOut}
              className="p-2 text-slate-400 hover:text-red-600 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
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
                <div className="text-xs text-amber-900">
                  You are currently using {resumes.length} of {maxResumes} allowed resume slots on your {planConfig.name} plan.
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-xs shrink-0 cursor-pointer transition-colors"
            >
              Upgrade Now
            </button>
          </div>
        )}

        {/* Dashboard Title & Create Action Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              My Resumes
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Manage your multilingual resumes, tailor profiles by role, and download print-ready vector PDFs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenCreateModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Resume</span>
            </button>
          </div>
        </div>

        {/* Overview Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Resumes</span>
            <div className="text-2xl font-black text-slate-900 flex items-baseline gap-1">
              <span>{resumes.length}</span>
              <span className="text-xs text-slate-500 font-semibold">/ {maxResumes >= 99 ? '∞' : maxResumes} slots</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Current Plan</span>
            <div className="text-xl font-black text-slate-900 capitalize flex items-center justify-between">
              <span>{planConfig.name}</span>
              {plan !== 'full' && (
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 underline cursor-pointer"
                >
                  Upgrade
                </button>
              )}
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Active Languages</span>
            <div className="text-sm font-black text-slate-900 pt-1 flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 text-xs">EN</span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs">AR (RTL)</span>
              <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200 text-xs">FR</span>
            </div>
          </div>
        </div>

        {/* Resumes Grid / Empty State */}
        {resumes.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 sm:p-14 border border-dashed border-slate-300 text-center max-w-2xl mx-auto space-y-5 shadow-xs">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-2xs">
              <FolderOpen className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">No resumes yet</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                Select from our 10 recruiter-tested models to build your first resume in Arabic, English, or French.
              </p>
            </div>
            <button
              onClick={handleOpenCreateModal}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Choose a Model & Start</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume) => {
              const langBadge =
                resume.language === 'ar'
                  ? { label: 'العربية (RTL)', class: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
                  : resume.language === 'fr'
                    ? { label: 'Français', class: 'bg-purple-50 text-purple-700 border-purple-200' }
                    : { label: 'English', class: 'bg-blue-50 text-blue-700 border-blue-200' };

              return (
                <div
                  key={resume.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card Header Preview Area */}
                  <div className="p-5 pb-3 border-b border-slate-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${langBadge.class}`}>
                        {langBadge.label}
                      </span>
                      <span className="text-[11px] font-bold text-slate-500 capitalize bg-slate-100 px-2 py-0.5 rounded-md">
                        {resume.templateId} Model
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-black text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                        {resume.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                        <Calendar className="w-3 h-3" />
                        <span>Updated {new Date(resume.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Toolbar */}
                  <div className="p-4 bg-slate-50/60 flex items-center justify-between gap-2 border-t border-slate-100">
                    <Link
                      href={`/editor/${resume.id}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-2xs transition-all cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Resume</span>
                    </Link>

                    <div className="flex items-center gap-1">
                      <a
                        href={`/render/${resume.id}?action=print`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 text-slate-600 hover:text-blue-600 rounded-lg hover:bg-white transition-colors cursor-pointer"
                        title="Export Vector PDF"
                      >
                        <Download className="w-4 h-4" />
                      </a>

                      <button
                        onClick={() => handleDuplicate(resume.id)}
                        className="p-2 text-slate-600 hover:text-emerald-600 rounded-lg hover:bg-white transition-colors cursor-pointer"
                        title="Duplicate Resume"
                      >
                        <Copy className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDelete(resume.id)}
                        className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-white transition-colors cursor-pointer"
                        title="Delete Resume"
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

        {/* Account & Data Privacy Card (GDPR & Algerian Law 18-07 Compliance) */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-600" />
                <h4 className="text-sm font-black text-slate-900">Privacy, Data Minimization & Rights</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  GDPR & Algerian Law 18-07
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
                You maintain complete ownership of your career data. cvlyom stores only necessary account information and zero third-party tracking pixels. You can permanently erase your account and all resumes at any time.
              </p>
              {refundMessage && (
                <p className="text-xs font-semibold text-slate-700 max-w-2xl" role="status">
                  {refundMessage}
                </p>
              )}
            </div>

            {!user.isGuest && (
              <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={handleRefundRequest}
                  disabled={isRequestingRefund}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isRequestingRefund ? 'Checking...' : 'Request refund'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowDeleteAccountModal(true)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <UserX className="w-3.5 h-3.5" />
                  <span>Delete Account & Resumes</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Dashboard Footer */}
      <footer className="mt-auto py-10 bg-white border-t border-slate-200 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/icon.png"
              alt="cvlyom - Multilingual Resume Builder logo"
              className="w-7 h-7 rounded-lg object-contain bg-slate-100 p-1 border border-slate-200"
            />
            <span className="font-black text-slate-900 text-sm tracking-tight">cvlyom</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">cvlyom.online</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-semibold text-slate-600">
            <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
            <Link href="/refund" className="hover:text-blue-600 transition-colors">Refund Policy</Link>
            <Link href="/cookies" className="hover:text-blue-600 transition-colors">Cookie Policy</Link>
            <OpenCookieSettingsButton variant="footer" className="text-slate-600 hover:text-blue-600" />
          </div>

          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} cvlyom. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Create Resume Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-black text-slate-900">Create New Resume</h3>
                <p className="text-xs text-slate-500">Configure language and starting architecture</p>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateResume} className="space-y-5">
              {/* Language Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">1. Document Language</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'en', label: 'English', dir: 'LTR' },
                    { id: 'ar', label: 'العربية', dir: 'RTL' },
                    { id: 'fr', label: 'Français', dir: 'LTR' },
                  ].map((lang) => (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => setNewResumeLang(lang.id as ResumeLanguage)}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center gap-1 cursor-pointer ${newResumeLang === lang.id
                          ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-2xs'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                    >
                      <span>{lang.label}</span>
                      <span className="text-[10px] text-slate-400 font-normal">({lang.dir})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Template Architecture Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 block">2. Select Resume Model</label>
                  <div className="flex gap-1 text-[11px] font-semibold">
                    {(['all', 'corporate', 'tech', 'creative'] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCreateModelFilter(cat)}
                        className={`px-2 py-0.5 rounded capitalize cursor-pointer ${createModelFilter === cat ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-900'
                          }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 max-h-56 overflow-y-auto p-1">
                  {filteredCreateModels.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setNewResumeTemplate(m.id)}
                      className={`p-3 rounded-xl border text-start transition-all cursor-pointer space-y-1 ${newResumeTemplate === m.id
                          ? 'border-blue-600 bg-blue-50/70 shadow-2xs'
                          : 'border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-900">{m.name}</span>
                        <span className="text-[10px] font-bold text-blue-600 px-1.5 py-0.5 bg-white rounded border border-blue-200">
                          {m.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{m.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Title Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">3. Resume Title (Optional)</label>
                <input
                  type="text"
                  value={newResumeTitle}
                  onChange={(e) => setNewResumeTitle(e.target.value)}
                  placeholder={newResumeLang === 'ar' ? 'سيرة ذاتية جديدة' : 'Senior Full-Stack Developer'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="px-5 py-2.5 rounded-xl text-xs font-black text-white bg-blue-600 hover:bg-blue-700 shadow-xs cursor-pointer"
                >
                  {isCreating ? 'Creating...' : 'Start Building'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 max-h-[95vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">One-Time Lifetime Access</span>
                <h3 className="text-2xl font-black text-slate-900">Upgrade Your cvlyom Account</h3>
              </div>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Free Tier */}
              <div className="p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-400 uppercase">Starter</span>
                  <div className="text-2xl font-black text-slate-900">$0</div>
                  <p className="text-xs text-slate-500">1 resume with unlimited vector PDF exports.</p>
                  <div className="pt-2 space-y-2 text-xs font-medium text-slate-600">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>1 Active Resume</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>All 35 Master Models</span>
                    </div>
                  </div>
                </div>
                <div className="pt-4 text-center">
                  <span className="text-xs font-bold text-slate-400">Current Plan</span>
                </div>
              </div>

              {/* Plus Plan ($9) */}
              <div className="p-6 rounded-2xl border-2 border-blue-600 space-y-4 flex flex-col justify-between relative shadow-lg shadow-blue-500/10">
                <div className="absolute -top-3 inset-x-0 mx-auto w-fit px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider">
                  Most Popular
                </div>
                <div className="space-y-3">
                  <span className="text-xs font-bold text-blue-600 uppercase">Career Boost</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-slate-900">$9</span>
                    <span className="text-xs text-slate-400">one-time</span>
                  </div>
                  <p className="text-xs text-slate-500">Manage up to 3 tailored resumes.</p>
                  <div className="pt-2 space-y-2 text-xs font-medium text-slate-600">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold text-slate-900">Up to 3 Resumes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>All 35 Master Models</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Lifetime Access</span>
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => handleStartCheckout('plus')}
                    disabled={!upgradeConsent || isCheckingOut === 'plus'}
                    className={`w-full py-2.5 rounded-xl text-xs font-black text-white shadow-xs transition-all ${upgradeConsent && isCheckingOut !== 'plus'
                        ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                        : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                      }`}
                  >
                    {isCheckingOut === 'plus' ? 'Opening PayPal...' : 'Pay with PayPal ($9)'}
                  </button>
                </div>
              </div>

              {/* Full Plan ($19) */}
              <div className="p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-xs font-bold text-purple-600 uppercase">Unlimited</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-slate-900">$19</span>
                    <span className="text-xs text-slate-400">one-time</span>
                  </div>
                  <p className="text-xs text-slate-500">Unlimited resumes & all future updates.</p>
                  <div className="pt-2 space-y-2 text-xs font-medium text-slate-600">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold text-slate-900">Unlimited Resumes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>All 35 Master Models</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Priority PDF Rendering</span>
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => handleStartCheckout('full')}
                    disabled={!upgradeConsent || isCheckingOut === 'full'}
                    className={`w-full py-2.5 rounded-xl text-xs font-black text-white shadow-xs transition-all ${upgradeConsent && isCheckingOut !== 'full'
                        ? 'bg-slate-900 hover:bg-slate-800 cursor-pointer'
                        : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                      }`}
                  >
                    {isCheckingOut === 'full' ? 'Opening PayPal...' : 'Pay with PayPal ($19)'}
                  </button>
                </div>
              </div>
            </div>

            {/* Payment security info */}
            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 font-medium">
              <span>🔒 Encrypted 256-bit checkout via PayPal</span>
              <span>•</span>
              <span>Supports PayPal, Visa, Mastercard, AMEX</span>
            </div>

            {/* Explicit Consent Box for Checkout */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs">
              <input
                type="checkbox"
                id="upgrade-consent-checkbox"
                checked={upgradeConsent}
                onChange={(e) => setUpgradeConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0"
              />
              <label htmlFor="upgrade-consent-checkbox" className="text-slate-600 leading-normal cursor-pointer select-none">
                I understand that this is a <strong className="text-slate-900">one-time lifetime payment</strong> with strictly zero recurring fees, and I agree to cvlyom&apos;s{' '}
                <Link href="/terms" target="_blank" className="text-blue-600 font-semibold underline hover:text-blue-700">Terms of Service</Link>{' '}
                and <Link href="/refund" target="_blank" className="text-blue-600 font-semibold underline hover:text-blue-700">14-Day Refund Policy</Link>.
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account & Data Modal (Right to be Forgotten) */}
      {showDeleteAccountModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-red-200 animate-in fade-in zoom-in-95">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 border border-red-200 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-black text-slate-900">Delete Account & All Data?</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                In compliance with your <strong>Right to be Forgotten (GDPR & Algerian Law No. 18-07)</strong>, proceeding will permanently erase:
              </p>
              <ul className="text-xs text-slate-600 list-disc list-inside space-y-1 ps-1">
                <li>Your cvlyom account ({user.email})</li>
                <li>All {resumes.length} saved resume drafts and customizations</li>
                <li>Uploaded avatar portrait images</li>
              </ul>
              <p className="text-xs font-bold text-red-600 pt-1">
                This action is immediate, permanent, and cannot be undone.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowDeleteAccountModal(false)}
                disabled={isDeletingAccount}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={isDeletingAccount}
                className="px-4 py-2 rounded-xl text-xs font-black text-white bg-red-600 hover:bg-red-700 shadow-xs cursor-pointer flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isDeletingAccount ? 'Deleting...' : 'Yes, Delete Everything'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
