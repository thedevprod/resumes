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
  ChevronUp,
  ChevronsUpDown,
} from 'lucide-react';

export const ResumeEditor: React.FC = () => {
  const { uiLanguage, content } = useResumeStore();
  const t = translations[uiLanguage];
  const uiDir = getDir(uiLanguage);

  // Hook for 800ms debounced auto-save
  useAutoSave(800);

  const [activeTab, setActiveTab] = useState<'content' | 'reorder' | 'theme'>('content');
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');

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

  const sectionCards = [
    {
      id: 'personal',
      label: t.sections.personal,
      icon: User,
      iconBg: 'bg-blue-500/10 text-blue-600',
      countLabel: content.personalInfo.fullName || 'Contact, summary & photo',
      component: <PersonalInfoForm />,
    },
    {
      id: 'experience',
      label: t.sections.experience,
      icon: Briefcase,
      iconBg: 'bg-emerald-500/10 text-emerald-600',
      countLabel: `${content.workExperience.length} ${t.sections.experience.toLowerCase()}`,
      component: <ExperienceForm />,
    },
    {
      id: 'education',
      label: t.sections.education,
      icon: GraduationCap,
      iconBg: 'bg-purple-500/10 text-purple-600',
      countLabel: `${content.education.length} ${t.sections.education.toLowerCase()}`,
      component: <EducationForm />,
    },
    {
      id: 'skills',
      label: t.sections.skills,
      icon: Code2,
      iconBg: 'bg-indigo-500/10 text-indigo-600',
      countLabel: `${content.skills.length} ${t.sections.skills.toLowerCase()}`,
      component: <SkillsForm />,
    },
    {
      id: 'languages',
      label: t.sections.languages,
      icon: Languages,
      iconBg: 'bg-amber-500/10 text-amber-600',
      countLabel: `${content.languages.length} ${t.sections.languages.toLowerCase()}`,
      component: <LanguagesForm />,
    },
    {
      id: 'projects',
      label: t.sections.projects,
      icon: FolderGit2,
      iconBg: 'bg-sky-500/10 text-sky-600',
      countLabel: `${content.projects.length} ${t.sections.projects.toLowerCase()}`,
      component: <ProjectsForm />,
    },
    {
      id: 'custom',
      label: t.sections.custom,
      icon: Sparkles,
      iconBg: 'bg-rose-500/10 text-rose-600',
      countLabel: `${content.customSections.length} ${t.sections.custom.toLowerCase()}`,
      component: <CustomSectionsForm />,
    },
  ];

  return (
    <div dir={uiDir} className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <EditorHeader />

      {/* Mobile Toggle: Editor vs Preview */}
      <div className="lg:hidden flex border-b border-slate-200 bg-white sticky top-16 z-20 shadow-2xs">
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

      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Form Editor & Controls */}
        <div
          className={`w-full lg:w-[490px] xl:w-[560px] border-e border-slate-200 bg-white flex flex-col shrink-0 ${
            mobileView === 'preview' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Top Mode Tabs: Content vs Theme vs Reorder */}
          <div className="flex border-b border-slate-200 bg-slate-50/80 p-2 gap-1.5 text-xs font-bold sticky top-0 z-10">
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === 'content'
                  ? 'bg-white text-blue-600 shadow-xs font-black ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <PenTool className="w-4 h-4" />
              <span>Resume Content</span>
            </button>
            <button
              onClick={() => setActiveTab('theme')}
              className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === 'theme'
                  ? 'bg-white text-blue-600 shadow-xs font-black ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{t.themeCustomization}</span>
            </button>
            <button
              onClick={() => setActiveTab('reorder')}
              className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === 'reorder'
                  ? 'bg-white text-blue-600 shadow-xs font-black ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <MoveVertical className="w-4 h-4" />
              <span>{t.sectionOrder}</span>
            </button>
          </div>

          {/* Tab Content */}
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
                      Click any card to reveal and edit its fields
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={handleExpandAll}
                      className="px-2.5 py-1 text-[11px] text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      {t.expandAll}
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      type="button"
                      onClick={handleCollapseAll}
                      className="px-2.5 py-1 text-[11px] text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors"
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
                        <button
                          type="button"
                          onClick={() => toggleSection(card.id)}
                          className="w-full p-4 flex items-center justify-between gap-3 text-start transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
                            >
                              <Icon className="w-5 h-5 stroke-[2.2]" />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-sm font-black text-slate-900 tracking-tight truncate">
                                {card.label}
                              </h3>
                              <p className="text-[11px] font-medium text-slate-500 truncate">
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
                        </button>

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

            {activeTab === 'reorder' && <SectionReorder />}

            {activeTab === 'theme' && <ThemeCustomizer />}
          </div>
        </div>

        {/* Right Side: Live Interactive Preview */}
        <div className={`flex-1 ${mobileView === 'editor' ? 'hidden lg:flex' : 'flex'}`}>
          <EditorPreview />
        </div>
      </div>
    </div>
  );
};
