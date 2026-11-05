'use client';

import React from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { Plus, Trash2, GraduationCap } from 'lucide-react';

export const EducationForm: React.FC = () => {
  const { content, addEducation, updateEducation, removeEducation, uiLanguage } = useResumeStore();
  const { education } = content;
  const t = translations[uiLanguage];

  return (
    <div className="space-y-4">
      {education.map((edu, index) => (
        <div
          key={edu.id}
          className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-3 relative"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
              <span>{edu.degree || `Degree #${index + 1}`}</span>
              {edu.institution && <span className="text-slate-400 font-normal">at {edu.institution}</span>}
            </span>
            <button
              type="button"
              onClick={() => removeEducation(edu.id)}
              className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors"
              title={t.actions.remove}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.institution}</label>
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                placeholder="University / College"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.degree}</label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                placeholder="Bachelor of Science"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.fieldOfStudy}</label>
              <input
                type="text"
                value={edu.field}
                onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                placeholder="Computer Science"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.endDate}</label>
              <input
                type="text"
                value={edu.endDate}
                onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                placeholder="2018-05"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.description}</label>
            <textarea
              rows={2}
              value={edu.description || ''}
              onChange={(e) => updateEducation(edu.id, { description: e.target.value })}
              placeholder="Honors, Thesis, GPA or Awards..."
              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white font-sans"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addEducation}
        className="w-full py-2.5 px-3 border border-dashed border-blue-400 bg-blue-50/50 hover:bg-blue-50 text-blue-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>{t.actions.addEducation}</span>
      </button>
    </div>
  );
};

