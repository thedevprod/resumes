'use client';

import React from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { Plus, Trash2 } from 'lucide-react';

export const LanguagesForm: React.FC = () => {
  const { content, addLanguageItem, updateLanguageItem, removeLanguageItem, uiLanguage } = useResumeStore();
  const { languages } = content;
  const t = translations[uiLanguage];

  return (
    <div className="space-y-4">
      <div className="space-y-2.5">
        {languages.map((lang) => (
          <div
            key={lang.id}
            className="p-3 bg-white border border-slate-200 rounded-xl shadow-2xs flex items-center gap-3"
          >
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">{t.fields.languageName}</label>
              <input
                type="text"
                value={lang.name}
                onChange={(e) => updateLanguageItem(lang.id, { name: e.target.value })}
                placeholder="English / العربية / Français"
                className="w-full px-2.5 py-1 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 bg-white font-medium"
              />
            </div>

            <div className="flex-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">{t.fields.proficiency}</label>
              <input
                type="text"
                value={lang.proficiency}
                onChange={(e) => updateLanguageItem(lang.id, { proficiency: e.target.value })}
                placeholder="Native / Fluent / Intermediate"
                className="w-full px-2.5 py-1 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>

            <button
              type="button"
              onClick={() => removeLanguageItem(lang.id)}
              className="p-1.5 text-slate-400 hover:text-rose-600 rounded transition-colors self-end mb-0.5"
              title={t.actions.remove}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addLanguageItem}
        className="w-full py-2.5 px-3 border border-dashed border-blue-400 bg-blue-50/50 hover:bg-blue-50 text-blue-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>{t.actions.addLanguage}</span>
      </button>
    </div>
  );
};

