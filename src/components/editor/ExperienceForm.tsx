'use client';

import React from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { Plus, Trash2, Briefcase } from 'lucide-react';

export const ExperienceForm: React.FC = () => {
  const { content, addExperience, updateExperience, removeExperience, uiLanguage } = useResumeStore();
  const { workExperience } = content;
  const t = translations[uiLanguage];

  return (
    <div className="space-y-4">
      {workExperience.map((exp, index) => (
        <div
          key={exp.id}
          className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-3 relative group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-blue-600" />
              <span>{exp.position || `Role #${index + 1}`}</span>
              {exp.company && <span className="text-slate-400 font-normal">at {exp.company}</span>}
            </span>
            <button
              type="button"
              onClick={() => removeExperience(exp.id)}
              className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors"
              title={t.actions.remove}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.position}</label>
              <input
                type="text"
                value={exp.position}
                onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                placeholder="Senior Engineer"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.company}</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                placeholder="Acme Corp"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.startDate}</label>
              <input
                type="text"
                value={exp.startDate}
                onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                placeholder="2021-03"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.endDate}</label>
              <input
                type="text"
                disabled={exp.current}
                value={exp.endDate}
                onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                placeholder="2024-01"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white disabled:bg-slate-100 disabled:text-slate-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id={`current-${exp.id}`}
              checked={exp.current}
              onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
              className="rounded text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer"
            />
            <label htmlFor={`current-${exp.id}`} className="text-xs text-slate-700 cursor-pointer select-none">
              {t.fields.currentJob}
            </label>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.description}</label>
            <textarea
              rows={3}
              value={exp.description}
              onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
              placeholder="• Architected microservices and scalable cloud systems..."
              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white font-sans leading-relaxed"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addExperience}
        className="w-full py-2.5 px-3 border border-dashed border-blue-400 bg-blue-50/50 hover:bg-blue-50 text-blue-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>{t.actions.addExperience}</span>
      </button>
    </div>
  );
};

