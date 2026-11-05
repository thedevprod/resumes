'use client';

import React from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { ArrowUp, ArrowDown, GripVertical, CheckCircle2 } from 'lucide-react';

export const SectionReorder: React.FC = () => {
  const { customization, moveSection, uiLanguage } = useResumeStore();
  const t = translations[uiLanguage];
  const { sectionOrder } = customization;

  const getSectionTitle = (key: string) => {
    switch (key) {
      case 'personal':
        return t.sections.personal;
      case 'experience':
        return t.sections.experience;
      case 'education':
        return t.sections.education;
      case 'skills':
        return t.sections.skills;
      case 'languages':
        return t.sections.languages;
      case 'projects':
        return t.sections.projects;
      case 'custom':
        return t.sections.custom;
      default:
        return key;
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-xs text-slate-500 mb-2">
        Reorder sections to change how they appear on your generated resume and PDF.
      </div>

      <div className="space-y-2">
        {sectionOrder.map((sectionKey, index) => {
          const isFirst = index === 0;
          const isLast = index === sectionOrder.length - 1;

          return (
            <div
              key={sectionKey}
              className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl shadow-2xs hover:border-slate-300 transition-all"
            >
              <div className="flex items-center gap-2.5">
                <GripVertical className="w-4 h-4 text-slate-400" />
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="text-xs font-bold text-slate-800">
                  {getSectionTitle(sectionKey)}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={isFirst}
                  onClick={() => moveSection(index, 'up')}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  title={t.moveUp}
                >
                  <ArrowUp className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  disabled={isLast}
                  onClick={() => moveSection(index, 'down')}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  title={t.moveDown}
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

