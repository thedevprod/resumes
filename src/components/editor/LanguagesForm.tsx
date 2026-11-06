'use client';

import React from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { Plus, Trash2, Award } from 'lucide-react';
import { LanguageItem } from '@/lib/types/resume';

export const getLanguageFillPercentage = (lang: LanguageItem): number => {
  if (lang.level !== undefined && lang.level !== null) {
    // If level is 1..5, scale to 20..100; if already > 5 treat as percentage
    return lang.level <= 5 ? Math.round(lang.level * 20) : Math.min(100, Math.max(10, lang.level));
  }
  const prof = (lang.proficiency || '').toLowerCase().trim();
  if (
    prof.includes('native') ||
    prof.includes('mother') ||
    prof.includes('bilingual') ||
    prof.includes('أم') ||
    prof.includes('أصلية') ||
    prof.includes('maternelle')
  ) {
    return 100;
  }
  if (
    prof.includes('fluent') ||
    prof.includes('c2') ||
    prof.includes('c1') ||
    prof.includes('متقدم') ||
    prof.includes('طلاقة') ||
    prof.includes('courant')
  ) {
    return 85;
  }
  if (
    prof.includes('intermediate') ||
    prof.includes('b2') ||
    prof.includes('b1') ||
    prof.includes('متوسط') ||
    prof.includes('intermédiaire')
  ) {
    return 65;
  }
  if (
    prof.includes('basic') ||
    prof.includes('elementary') ||
    prof.includes('a2') ||
    prof.includes('a1') ||
    prof.includes('مبتدئ') ||
    prof.includes('débutant')
  ) {
    return 40;
  }
  return 75;
};

export const LanguagesForm: React.FC = () => {
  const { content, addLanguageItem, updateLanguageItem, removeLanguageItem, uiLanguage, customization } =
    useResumeStore();
  const { languages } = content;
  const t = translations[uiLanguage];
  const primaryColor = customization.style?.primaryColor || '#1e40af';

  const presets = [
    { label: uiLanguage === 'ar' ? 'مبتدئ' : 'Basic', level: 2, percent: 40 },
    { label: uiLanguage === 'ar' ? 'متوسط' : 'Intermediate', level: 3, percent: 65 },
    { label: uiLanguage === 'ar' ? 'طلاقة' : 'Fluent', level: 4, percent: 85 },
    { label: uiLanguage === 'ar' ? 'اللغة الأم' : 'Native', level: 5, percent: 100 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-blue-600" />
          <span className="font-medium">
            {uiLanguage === 'ar'
              ? 'حدد مستوى إتقان اللغة لعرض شريط التقدم التفاعلي (Fill Bar) في السيرة الذاتية.'
              : 'Set proficiency level to display visual fill progress bars in your resume.'}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {languages.map((lang) => {
          const currentPercent = getLanguageFillPercentage(lang);

          return (
            <div
              key={lang.id}
              className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-3 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                    {t.fields.languageName}
                  </label>
                  <input
                    type="text"
                    value={lang.name}
                    onChange={(e) => updateLanguageItem(lang.id, { name: e.target.value })}
                    placeholder="English / العربية / Français"
                    className="w-full px-2.5 py-1 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white font-medium"
                  />
                </div>

                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                    {t.fields.proficiency}
                  </label>
                  <input
                    type="text"
                    value={lang.proficiency}
                    onChange={(e) => updateLanguageItem(lang.id, { proficiency: e.target.value })}
                    placeholder="Native / Fluent / Intermediate"
                    className="w-full px-2.5 py-1 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-500 bg-white"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => removeLanguageItem(lang.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition-colors self-end mb-0.5"
                  title={t.actions.remove}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Interactive Fill Bar & Level Selector */}
              <div className="pt-2 border-t border-slate-100 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-700">
                    {uiLanguage === 'ar' ? 'مستوى الإتقان (شريط التقدم):' : 'Proficiency Fill Level:'}
                  </span>
                  <span className="font-mono font-bold text-blue-600">{currentPercent}%</span>
                </div>

                {/* Visual Progress Bar Track */}
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{
                      width: `${currentPercent}%`,
                      backgroundColor: primaryColor,
                    }}
                  />
                </div>

                {/* Level Quick Presets & Slider */}
                <div className="flex items-center justify-between gap-1 pt-1 flex-wrap">
                  <div className="flex items-center gap-1">
                    {presets.map((p) => (
                      <button
                        type="button"
                        key={p.percent}
                        onClick={() =>
                          updateLanguageItem(lang.id, {
                            level: p.level,
                            proficiency: lang.proficiency || p.label,
                          })
                        }
                        className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
                          currentPercent === p.percent
                            ? 'bg-blue-600 text-white shadow-2xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  {/* Range Slider for fine-grained 10% - 100% control */}
                  <div className="flex items-center gap-1.5 min-w-[120px]">
                    <input
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      value={currentPercent}
                      onChange={(e) => updateLanguageItem(lang.id, { level: parseInt(e.target.value, 10) })}
                      className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={addLanguageItem}
        className="w-full py-2.5 px-3 border border-dashed border-blue-400 bg-blue-50/50 hover:bg-blue-50 text-blue-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>{t.actions.addLanguage}</span>
      </button>
    </div>
  );
};
