import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { getDir } from '@/lib/utils/fonts';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder } = customization;
  const primaryColor = style.primaryColor || '#0f172a';
  const dir = getDir(language);

  const itemGap = style.density === 'compact' ? 'space-y-2' : style.density === 'spacious' ? 'space-y-4' : 'space-y-3';
  const baseTextSize = style.fontSize === 'sm' ? 'text-xs' : style.fontSize === 'lg' ? 'text-base' : 'text-sm';

  const renderSection = (sectionKey: string) => {
    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" className="mb-4">
            <h2 className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-2">
              {language === 'ar' ? 'الخبرة المهنية' : language === 'fr' ? 'Expérience' : 'Experience'}
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} className="border-s-2 ps-3" style={{ borderColor: primaryColor }}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900 text-sm">{exp.position}</span>
                    <span className="text-xs text-slate-400">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700">{exp.company} {exp.location && `• ${exp.location}`}</div>
                  {exp.description && (
                    <p className={`text-slate-600 mt-1 whitespace-pre-line leading-relaxed ${baseTextSize}`}>
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'education':
        if (!education || education.length === 0) return null;
        return (
          <section key="education" className="mb-4">
            <h2 className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-2">
              {language === 'ar' ? 'التعليم' : language === 'fr' ? 'Formation' : 'Education'}
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} className="border-s-2 ps-3" style={{ borderColor: `${primaryColor}60` }}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900 text-sm">{edu.degree}</span>
                    <span className="text-xs text-slate-400">{edu.startDate} — {edu.endDate}</span>
                  </div>
                  <div className="text-xs text-slate-700">{edu.institution} {edu.field && `(${edu.field})`}</div>
                </div>
              ))}
            </div>
          </section>
        );

      case 'skills':
        if (!skills || skills.length === 0) return null;
        return (
          <section key="skills" className="mb-4">
            <h2 className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-2">
              {language === 'ar' ? 'المهارات' : language === 'fr' ? 'Compétences' : 'Skills'}
            </h2>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {skills.map((s) => (
                <span key={s.id} className="px-2 py-0.5 rounded bg-slate-100 font-medium text-slate-800">
                  {s.name}
                </span>
              ))}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" className="mb-4">
            <h2 className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-2">
              {language === 'ar' ? 'اللغات' : language === 'fr' ? 'Langues' : 'Languages'}
            </h2>
            <div className="flex flex-wrap gap-3 text-xs">
              {languages.map((l) => (
                <span key={l.id} className="text-slate-700">
                  <strong className="text-slate-900">{l.name}:</strong> {l.proficiency}
                </span>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" className="mb-4">
            <h2 className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-2">
              {language === 'ar' ? 'المشاريع' : language === 'fr' ? 'Projets' : 'Projects'}
            </h2>
            <div className={itemGap}>
              {projects.map((p) => (
                <div key={p.id}>
                  <div className="font-bold text-slate-900 text-sm">{p.title}</div>
                  <p className={`text-slate-600 mt-0.5 leading-relaxed ${baseTextSize}`}>{p.description}</p>
                </div>
              ))}
            </div>
          </section>
        );

      case 'custom':
        if (!customSections || customSections.length === 0) return null;
        return (
          <div key="custom" className="space-y-4">
            {customSections.map((sec) => (
              <section key={sec.id} className="mb-4">
                <h2 className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-2">{sec.title}</h2>
                <div className={itemGap}>
                  {sec.items.map((it) => (
                    <div key={it.id}>
                      <div className="font-bold text-slate-900 text-sm">{it.title}</div>
                      {it.description && <p className={`text-slate-600 ${baseTextSize}`}>{it.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      dir={dir}
      className="resume-paper w-full min-h-[297mm] p-10 bg-white text-slate-800 shadow-md font-sans"
    >
      <header className="pb-6 mb-6 border-b border-slate-200 flex justify-between items-start flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
            {personalInfo.fullName || 'Full Name'}
          </h1>
          <p className="text-sm font-semibold mt-1" style={{ color: primaryColor }}>
            {personalInfo.jobTitle || 'Professional Title'}
          </p>
        </div>
        <div className="text-xs text-slate-500 space-y-1 text-end">
          {personalInfo.email && <div className="flex items-center gap-1.5 justify-end"><Mail className="w-3 h-3" />{personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center gap-1.5 justify-end" dir="ltr"><Phone className="w-3 h-3" />{personalInfo.phone}</div>}
          {personalInfo.location && <div className="flex items-center gap-1.5 justify-end"><MapPin className="w-3 h-3" />{personalInfo.location}</div>}
        </div>
      </header>

      {personalInfo.summary && (
        <div className="mb-6">
          <p className={`text-slate-600 leading-relaxed ${baseTextSize}`}>{personalInfo.summary}</p>
        </div>
      )}

      <div className="space-y-4">
        {sectionOrder.filter((k) => k !== 'personal').map((k) => renderSection(k))}
      </div>
    </div>
  );
};

