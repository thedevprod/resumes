'use client';

import React from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { Plus, Trash2, FolderGit2 } from 'lucide-react';

export const ProjectsForm: React.FC = () => {
  const { content, addProject, updateProject, removeProject, uiLanguage } = useResumeStore();
  const { projects } = content;
  const t = translations[uiLanguage];

  return (
    <div className="space-y-4">
      {projects.map((proj, index) => (
        <div
          key={proj.id}
          className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs space-y-3 relative"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <FolderGit2 className="w-3.5 h-3.5 text-blue-600" />
              <span>{proj.title || `Project #${index + 1}`}</span>
            </span>
            <button
              type="button"
              onClick={() => removeProject(proj.id)}
              className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors"
              title={t.actions.remove}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.projectTitle}</label>
              <input
                type="text"
                value={proj.title}
                onChange={(e) => updateProject(proj.id, { title: e.target.value })}
                placeholder="EdgeCV Multilingual"
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.projectUrl}</label>
              <input
                type="text"
                value={proj.url || ''}
                onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                placeholder="https://github.com/..."
                className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.description}</label>
            <textarea
              rows={2}
              value={proj.description}
              onChange={(e) => updateProject(proj.id, { description: e.target.value })}
              placeholder="High-throughput multilingual resume builder..."
              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white font-sans leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.fields.technologies}</label>
            <input
              type="text"
              value={(proj.technologies || []).join(', ')}
              onChange={(e) =>
                updateProject(proj.id, {
                  technologies: e.target.value
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              placeholder="Next.js, Cloudflare D1, Tailwind CSS, TypeScript"
              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 bg-white"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addProject}
        className="w-full py-2.5 px-3 border border-dashed border-blue-400 bg-blue-50/50 hover:bg-blue-50 text-blue-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>{t.actions.addProject}</span>
      </button>
    </div>
  );
};

