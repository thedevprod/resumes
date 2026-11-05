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
} from 'lucide-react';

export const ResumeEditor: React.FC = () => {
  const { uiLanguage } = useResumeStore();
  const t = translations[uiLanguage];
  const uiDir = getDir(uiLanguage);

  // Hook for 800ms debounced auto-save to Cloudflare D1
  useAutoSave(800);

  const [activeTab, setActiveTab] = useState<'content' | 'reorder' | 'theme'>('content');
  const [activeSection, setActiveSection] = useState<string>('personal');
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');

  const navItems = [
    { id: 'personal', label: t.sections.personal, icon: User },
    { id: 'experience', label: t.sections.experience, icon: Briefcase },
    { id: 'education', label: t.sections.education, icon: GraduationCap },
    { id: 'skills', label: t.sections.skills, icon: Code2 },
    { id: 'languages', label: t.sections.languages, icon: Languages },
    { id: 'projects', label: t.sections.projects, icon: FolderGit2 },
    { id: 'custom', label: t.sections.custom, icon: Sparkles },
  ];

  return (
    <div dir={uiDir} className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <EditorHeader />

      {/* Mobile Toggle: Editor vs Preview */}
      <div className="lg:hidden flex border-b border-slate-200 bg-white">
        <button
          onClick={() => setMobileView('editor')}
          className={`flex-1 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 border-b-2 ${
            mobileView === 'editor'
              ? 'border-blue-600 text-blue-600 bg-blue-50/30'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <PenTool className="w-4 h-4" />
          <span>Editor</span>
        </button>
        <button
          onClick={() => setMobileView('preview')}
          className={`flex-1 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 border-b-2 ${
            mobileView === 'preview'
              ? 'border-blue-600 text-blue-600 bg-blue-50/30'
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
          className={`w-full lg:w-[480px] xl:w-[540px] border-e border-slate-200 bg-white flex flex-col shrink-0 ${
            mobileView === 'preview' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Top Mode Tabs: Content vs Reorder vs Theme */}
          <div className="flex border-b border-slate-200 bg-slate-50/70 p-1.5 gap-1 text-xs font-bold">
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'content'
                  ? 'bg-white text-blue-600 shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Content</span>
            </button>
            <button
              onClick={() => setActiveTab('reorder')}
              className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'reorder'
                  ? 'bg-white text-blue-600 shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <MoveVertical className="w-3.5 h-3.5" />
              <span>{t.sectionOrder}</span>
            </button>
            <button
              onClick={() => setActiveTab('theme')}
              className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'theme'
                  ? 'bg-white text-blue-600 shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{t.themeCustomization}</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5">
            {activeTab === 'content' && (
              <div className="space-y-5">
                {/* Section selection pills */}
                <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-thin">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveSection(item.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                          activeSection === item.id
                            ? 'bg-blue-600 text-white shadow-2xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Section forms */}
                <div className="pt-2">
                  {activeSection === 'personal' && <PersonalInfoForm />}
                  {activeSection === 'experience' && <ExperienceForm />}
                  {activeSection === 'education' && <EducationForm />}
                  {activeSection === 'skills' && <SkillsForm />}
                  {activeSection === 'languages' && <LanguagesForm />}
                  {activeSection === 'projects' && <ProjectsForm />}
                  {activeSection === 'custom' && <CustomSectionsForm />}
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

