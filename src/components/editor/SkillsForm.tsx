'use client';

import React from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { Plus, Trash2, Code2 } from 'lucide-react';

export const SkillsForm: React.FC = () => {
  const { content, addSkill, updateSkill, removeSkill, uiLanguage } = useResumeStore();
  const { skills } = content;
  const t = translations[uiLanguage];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="p-3 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-2 relative"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                placeholder="e.g. Next.js / TypeScript"
                className="w-full px-2 py-1 text-xs font-semibold border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 bg-white"
              />
              <button
                type="button"
                onClick={() => removeSkill(skill.id)}
                className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors shrink-0"
                title={t.actions.remove}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 text-[11px] text-slate-600">
              <span>{t.fields.skillLevel}:</span>
              <div className="flex items-center gap-1.5 flex-1 max-w-[120px]">
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={skill.level || 3}
                  onChange={(e) => updateSkill(skill.id, { level: Number(e.target.value) })}
                  className="w-full accent-blue-600 cursor-pointer h-1.5"
                />
                <span className="font-bold text-slate-800 text-xs w-4 text-center">{skill.level || 3}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addSkill}
        className="w-full py-2.5 px-3 border border-dashed border-blue-400 bg-blue-50/50 hover:bg-blue-50 text-blue-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>{t.actions.addSkill}</span>
      </button>
    </div>
  );
};

