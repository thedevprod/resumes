'use client';

import React from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { Plus, Trash2, Sparkles } from 'lucide-react';

export const CustomSectionsForm: React.FC = () => {
  const {
    content,
    addCustomSection,
    updateCustomSectionTitle,
    removeCustomSection,
    addCustomItem,
    updateCustomItem,
    removeCustomItem,
    uiLanguage,
  } = useResumeStore();
  const { customSections } = content;
  const t = translations[uiLanguage];

  return (
    <div className="space-y-6">
      {customSections.map((section) => (
        <div
          key={section.id}
          className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-4"
        >
          {/* Section Header */}
          <div className="flex items-center justify-between gap-3 pb-2 border-b border-slate-100">
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                {t.fields.sectionTitle}
              </label>
              <input
                type="text"
                value={section.title}
                onChange={(e) => updateCustomSectionTitle(section.id, e.target.value)}
                placeholder="e.g. Certifications & Honors"
                className="w-full px-2.5 py-1 text-sm font-bold border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
            <button
              type="button"
              onClick={() => removeCustomSection(section.id)}
              className="p-1.5 text-slate-400 hover:text-rose-600 rounded transition-colors self-end"
              title={t.actions.remove}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Section Items */}
          <div className="space-y-3 ps-2 border-s-2 border-blue-200">
            {section.items.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2 relative"
              >
                <div className="flex justify-between items-center gap-2">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateCustomItem(section.id, item.id, { title: e.target.value })}
                    placeholder={t.fields.itemTitle}
                    className="w-full px-2 py-1 text-xs font-semibold border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => removeCustomItem(section.id, item.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 rounded shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={item.subtitle || ''}
                    onChange={(e) => updateCustomItem(section.id, item.id, { subtitle: e.target.value })}
                    placeholder={t.fields.itemSubtitle}
                    className="w-full px-2 py-1 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 bg-white"
                  />
                  <input
                    type="text"
                    value={item.date || ''}
                    onChange={(e) => updateCustomItem(section.id, item.id, { date: e.target.value })}
                    placeholder={t.fields.date}
                    className="w-full px-2 py-1 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 bg-white"
                  />
                </div>

                <textarea
                  rows={2}
                  value={item.description}
                  onChange={(e) => updateCustomItem(section.id, item.id, { description: e.target.value })}
                  placeholder={t.fields.description}
                  className="w-full px-2 py-1 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 bg-white font-sans leading-relaxed"
                />
              </div>
            ))}

            <button
              type="button"
              onClick={() => addCustomItem(section.id)}
              className="py-1.5 px-3 border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-lg flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.actions.addCustomItem}</span>
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addCustomSection}
        className="w-full py-2.5 px-3 border border-dashed border-blue-400 bg-blue-50/50 hover:bg-blue-50 text-blue-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>{t.actions.addCustomSection}</span>
      </button>
    </div>
  );
};

