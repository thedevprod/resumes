'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { useAutoSave } from '@/lib/hooks/useAutoSave';
import { translations } from '@/lib/i18n/translations';
import { getDir } from '@/lib/utils/fonts';
import { EditorHeader } from './EditorHeader';
import { PersonalInfoForm } from './PersonalInfoForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { LanguagesForm } from './LanguagesForm';
import { ProjectsForm } from './ProjectsForm';
import { CustomSectionsForm } from './CustomSectionsForm';
import { SectionReorder } from './SectionReorder';
import { ThemeCustomizer } from './ThemeCustomizer';
import { TemplateSelector } from './TemplateSelector';
import { TEMPLATE_PRESETS } from '@/lib/data/templatePresets';
import { EditorPreview } from './EditorPreview';
import {
  User,
  Briefcase,
  GraduationCap,
  Code2,
  Languages,
  FolderGit2,
  Sparkles,
  SlidersHorizontal,
  MoveVertical,
  Eye,
  PenTool,
  ChevronDown,
  Edit2,
  Check,
  X,
  Layout,
} from 'lucide-react';

export const ResumeEditor: React.FC = () => {
  const { uiLanguage, content, customization, setCustomSectionTitle, triggerSave } = useResumeStore();
  const t = translations[uiLanguage];
  const uiDir = getDir(uiLanguage);

  // Hook for 800ms debounced auto-save
  useAutoSave(800);

  const [activeTab, setActiveTab] = useState<'content' | 'templates' | 'theme' | 'reorder'>('content');
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');

  // Keyboard navigation shortcuts (Ctrl+S, Alt+1/2/3/4)
  React.useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // 1. Ctrl + S / Cmd + S -> Save resume immediately
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        triggerSave();
        return;
      }

      // 2. Alt + 1/2/3/4 -> Switch between constructor tabs
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        if (e.key === '1') {
          e.preventDefault();
          setActiveTab('content');
        } else if (e.key === '2') {
          e.preventDefault();
          setActiveTab('templates');
        } else if (e.key === '3') {
          e.preventDefault();
          setActiveTab('theme');
        } else if (e.key === '4') {
          e.preventDefault();
          setActiveTab('reorder');
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [triggerSave]);

  // Track which section cards are open/expanded (card accordion view)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    personal: true,
    experience: false,
    education: false,
    skills: false,
    languages: false,
    projects: false,
    custom: false,
  });

  // Inline editing state for section titles
  const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
  const [editTitleValue, setEditTitleValue] = useState<string>('');

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleExpandAll = () => {
    setExpandedSections({
      personal: true,
      experience: true,
      education: true,
      skills: true,
      languages: true,
      projects: true,
      custom: true,
    });
  };

  const handleCollapseAll = () => {
    setExpandedSections({
      personal: false,
      experience: false,
      education: false,
      skills: false,
      languages: false,
      projects: false,
      custom: false,
    });
  };

  const startEditingTitle = (e: React.MouseEvent, id: string, currentTitle: string) => {
    e.stopPropagation();
    setEditingTitleId(id);
    setEditTitleValue(customization.customSectionTitles?.[id] || currentTitle);
  };

  const saveEditingTitle = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setCustomSectionTitle(id, editTitleValue.trim());
    setEditingTitleId(null);
  };

  const cancelEditingTitle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingTitleId(null);
  };

  const sectionCards = [
    {
      id: 'personal',
      defaultLabel: t.sections.personal,
      icon: User,
      iconBg: 'bg-blue-500/10 text-blue-600',
      countLabel: content.personalInfo.fullName || 'Contact, summary & photo',
      component: <PersonalInfoForm />,
    },
    {
      id: 'experience',
      defaultLabel: t.sections.experience,
      icon: Briefcase,
      iconBg: 'bg-emerald-500/10 text-emerald-600',
      countLabel: `${content.workExperience.length} ${t.sections.experience.toLowerCase()}`,
      component: <ExperienceForm />,
    },
    {
      id: 'education',
      defaultLabel: t.sections.education,
      icon: GraduationCap,
      iconBg: 'bg-purple-500/10 text-purple-600',
      countLabel: `${content.education.length} ${t.sections.education.toLowerCase()}`,
      component: <EducationForm />,
    },
    {
      id: 'skills',
      defaultLabel: t.sections.skills,
      icon: Code2,
      iconBg: 'bg-indigo-500/10 text-indigo-600',
      countLabel: `${content.skills.length} ${t.sections.skills.toLowerCase()}`,
      component: <SkillsForm />,
    },
    {
      id: 'languages',
      defaultLabel: t.sections.languages,
      icon: Languages,
      iconBg: 'bg-amber-500/10 text-amber-600',
      countLabel: `${content.languages.length} ${t.sections.languages.toLowerCase()}`,
      component: <LanguagesForm />,
    },
    {
      id: 'projects',
      defaultLabel: t.sections.projects,
      icon: FolderGit2,
      iconBg: 'bg-sky-500/10 text-sky-600',
      countLabel: `${content.projects.length} ${t.sections.projects.toLowerCase()}`,
      component: <ProjectsForm />,
    },
    {
      id: 'custom',
      defaultLabel: t.sections.custom,
      icon: Sparkles,
      iconBg: 'bg-rose-500/10 text-rose-600',
      countLabel: `${content.customSections.length} ${t.sections.custom.toLowerCase()}`,
      component: <CustomSectionsForm />,
    },
  ];

  return (
    <div dir={uiDir} className="studio-shell h-screen max-h-screen flex flex-col bg-slate-50 font-sans overflow-hidden">
      <EditorHeader />

      {/* Mobile Toggle: Editor vs Preview */}
      <div className="lg:hidden flex border-b border-slate-200 bg-white sticky top-16 z-20 shadow-2xs shrink-0">
        <button
          onClick={() => setMobileView('editor')}
          className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
            mobileView === 'editor'
              ? 'border-blue-600 text-blue-600 bg-blue-50/40'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <PenTool className="w-4 h-4" />
          <span>Editor & Builder</span>
        </button>
        <button
          onClick={() => setMobileView('preview')}
          className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
            mobileView === 'preview'
              ? 'border-blue-600 text-blue-600 bg-blue-50/40'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Eye className="w-4 h-4" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* Screen-Fixed Dual Pane Container */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Left Side: Form Constructor & Customization Panel */}
        <div
          className={`w-full lg:w-[490px] xl:w-[560px] border-e border-slate-200 bg-white flex flex-col shrink-0 h-full overflow-hidden ${
            mobileView === 'preview' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Top Mode Tabs: Content vs Templates vs Design vs Reorder */}
          <div className="flex border-b border-slate-200 bg-slate-50/80 p-2 gap-1 text-xs font-bold shrink-0">
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 py-2 px-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'content'
                  ? 'bg-white text-blue-600 shadow-xs font-black ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <PenTool className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Content</span>
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`flex-1 py-2 px-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'templates'
                  ? 'bg-white text-blue-600 shadow-xs font-black ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Layout className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Templates</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full font-mono bg-blue-100 text-blue-700 font-bold">{TEMPLATE_PRESETS.length}</span>
            </button>
            <button
              onClick={() => setActiveTab('theme')}
              className={`flex-1 py-2 px-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'theme'
                  ? 'bg-white text-blue-600 shadow-xs font-black ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Design</span>
            </button>
            <button
              onClick={() => setActiveTab('reorder')}
              className={`flex-1 py-2 px-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'reorder'
                  ? 'bg-white text-blue-600 shadow-xs font-black ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <MoveVertical className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Order</span>
            </button>
          </div>

          {/* Independent Vertical Scroll Area for Left Panel */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5">
            {activeTab === 'content' && (
              <div className="space-y-4">
                {/* Section Cards Controls Header */}
                <div className="flex items-center justify-between px-1">
                  <div>
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-800">
                      Resume Sections
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Click any card to open fields • Click pencil to rename section
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={handleExpandAll}
                      className="px-2.5 py-1 text-[11px] text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                    >
                      {t.expandAll}
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      type="button"
                      onClick={handleCollapseAll}
                      className="px-2.5 py-1 text-[11px] text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                    >
                      {t.collapseAll}
                    </button>
                  </div>
                </div>

                {/* Section Cards List */}
                <div className="space-y-3">
                  {sectionCards.map((card) => {
                    const Icon = card.icon;
                    const isOpen = expandedSections[card.id];
                    const customTitle = customization.customSectionTitles?.[card.id];
                    const displayTitle = customTitle?.trim() || card.defaultLabel;
                    const isEditing = editingTitleId === card.id;

                    return (
                      <div
                        key={card.id}
                        className={`rounded-2xl border transition-all overflow-hidden ${
                          isOpen
                            ? 'border-blue-500 bg-white shadow-md ring-2 ring-blue-500/10'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        {/* Interactive Card Header */}
                        <div
                          role="button"
                          tabIndex={0}
                          aria-expanded={isOpen}
                          onClick={() => toggleSection(card.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              toggleSection(card.id);
                            }
                          }}
                          className="w-full p-4 flex items-center justify-between gap-3 text-start transition-colors cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 rounded-2xl"
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
                            >
                              <Icon className="w-5 h-5 stroke-[2.2]" />
                            </div>

                            {/* Title area: Editable or Static */}
                            <div className="min-w-0 flex-1">
                              {isEditing ? (
                                <div
                                  className="flex items-center gap-1.5"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <input
                                    type="text"
                                    value={editTitleValue}
                                    onChange={(e) => setEditTitleValue(e.target.value)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') saveEditingTitle(e as any, card.id);
                                      if (e.key === 'Escape') cancelEditingTitle(e as any);
                                    }}
                                    className="px-2 py-0.5 text-xs font-black border border-blue-500 rounded bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full max-w-[200px]"
                                    autoFocus
                                  />
                                  <button
                                    type="button"
                                    onClick={(e) => saveEditingTitle(e, card.id)}
                                    className="p-1 rounded bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                                    title="Save title"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={cancelEditingTitle}
                                    className="p-1 rounded bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer"
                                    title="Cancel"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-2 group">
                                  <h3 className="text-sm font-black text-slate-900 tracking-tight truncate">
                                    {displayTitle}
                                  </h3>
                                  {customTitle && (
                                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-50 text-amber-700 border border-amber-200/60 shrink-0">
                                      Custom
                                    </span>
                                  )}
                                  <button
                                    type="button"
                                    onClick={(e) => startEditingTitle(e, card.id, card.defaultLabel)}
                                    className="p-1 text-slate-400 hover:text-blue-600 rounded hover:bg-slate-100 transition-colors opacity-70 group-hover:opacity-100 cursor-pointer"
                                    title="Rename this section"
                                  >
                                    <Edit2 className="w-3 h-3" />
                                  </button>
                                </div>
                              )}
                              <p className="text-[11px] font-medium text-slate-500 truncate mt-0.5">
                                {card.countLabel}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                                isOpen
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              {isOpen ? 'Editing' : 'Open'}
                            </span>
                            <div
                              className={`p-1 text-slate-400 rounded-lg transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-blue-600' : ''
                              }`}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </div>
                          </div>
                        </div>

                        {/* Card Expanded Content: Inputs Form */}
                        {isOpen && (
                          <div className="border-t border-slate-100 p-4 sm:p-5 bg-slate-50/40">
                            {card.component}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'templates' && <TemplateSelector />}

            {activeTab === 'theme' && <ThemeCustomizer />}

            {activeTab === 'reorder' && <SectionReorder />}
          </div>
        </div>

        {/* Right Side: Live Document Preview (Fixed Scroll Pane) */}
        <div
          className={`flex-1 h-full overflow-hidden flex flex-col ${
            mobileView === 'editor' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <EditorPreview />
        </div>
      </div>
    </div>
  );
};
