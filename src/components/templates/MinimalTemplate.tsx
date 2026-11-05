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
  const primaryColor = style?.primaryColor || '#0f172a';
  const dir = getDir(language);

  const itemGap = style?.density === 'compact' ? 'space-y-2' : style?.density === 'spacious' ? 'space-y-4' : 'space-y-3';
  const baseTextSize = style?.fontSize === 'sm' ? 'text-xs' : style?.fontSize === 'lg' ? 'text-base' : 'text-sm';
  const headingTextSize =
    style?.headingSize === 'sm'
      ? 'text-xs font-bold'
      : style?.headingSize === 'lg'
      ? 'text-sm font-black'
      : style?.headingSize === 'xl'
      ? 'text-base font-black'
      : 'text-xs font-bold';

  const marginPadding =
    style?.pageMargin === 'compact' ? 'p-6 sm:p-7' : style?.pageMargin === 'spacious' ? 'p-10 sm:p-12' : 'p-8 sm:p-10';

  const photoBorderRadius =
    style?.photoShape === 'square'
      ? 'rounded-none'
      : style?.photoShape === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-full';

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';

  const renderSection = (sectionKey: string) => {
    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" className="mb-4">
            <h2 className={`${headingTextSize} tracking-widest uppercase text-slate-400 mb-2`}>
              {language === 'ar' ? 'الخبرة المهنية' : language === 'fr' ? 'Expérience' : 'Experience'}
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} className="border-s-2 ps-3" style={{ borderColor: primaryColor }}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-black text-slate-900 text-sm">{exp.position}</span>
                    <span className="text-xs text-slate-400">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700">{exp.company} {exp.location && `• ${exp.location}`}</div>
                  {exp.description && (
                    <p className={`text-slate-600 mt-1 whitespace-pre-line ${baseTextSize}`}>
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
            <h2 className={`${headingTextSize} tracking-widest uppercase text-slate-400 mb-2`}>
              {language === 'ar' ? 'التعليم' : language === 'fr' ? 'Formation' : 'Education'}
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} className="border-s-2 ps-3" style={{ borderColor: primaryColor }}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-black text-slate-900 text-sm">{edu.degree} {edu.field && `in ${edu.field}`}</span>
                    <span className="text-xs text-slate-400">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600">{edu.institution}</div>
                  {edu.description && (
                    <p className={`text-slate-600 mt-0.5 ${baseTextSize}`}>{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'skills':
        if (!skills || skills.length === 0) return null;
        return (
          <section key="skills" className="mb-4">
            <h2 className={`${headingTextSize} tracking-widest uppercase text-slate-400 mb-1.5`}>
              {language === 'ar' ? 'المهارات' : language === 'fr' ? 'Compétences' : 'Skills'}
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed">
              {skills.map((s) => s.name).join(' • ')}
            </p>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" className="mb-4">
            <h2 className={`${headingTextSize} tracking-widest uppercase text-slate-400 mb-1.5`}>
              {language === 'ar' ? 'اللغات' : language === 'fr' ? 'Langues' : 'Languages'}
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed">
              {languages.map((l) => `${l.name} (${l.proficiency})`).join(' • ')}
            </p>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" className="mb-4">
            <h2 className={`${headingTextSize} tracking-widest uppercase text-slate-400 mb-2`}>
              {language === 'ar' ? 'المشاريع' : language === 'fr' ? 'Projets' : 'Projects'}
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} className="border-s-2 ps-3" style={{ borderColor: primaryColor }}>
                  <div className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                    <span>{proj.title}</span>
                    {proj.url && (
                      <span className="text-[11px] font-normal text-slate-400">({proj.url.replace(/^https?:\/\//, '')})</span>
                    )}
                  </div>
                  {proj.description && (
                    <p className={`text-slate-600 mt-0.5 ${baseTextSize}`}>{proj.description}</p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <p className="text-[11px] text-slate-500 mt-0.5">{proj.technologies.join(', ')}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'custom':
        if (!customSections || customSections.length === 0) return null;
        return (
          <div key="custom" className="space-y-4">
            {customSections.map((section) => (
              <section key={section.id} className="mb-4">
                <h2 className={`${headingTextSize} tracking-widest uppercase text-slate-400 mb-2`}>
                  {section.title}
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} className="border-s-2 ps-3" style={{ borderColor: primaryColor }}>
                      <div className="flex justify-between items-baseline">
                        <span className="font-black text-slate-900 text-sm">{item.title}</span>
                        {item.date && (
                          <span className="text-xs text-slate-400">{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className="text-xs text-slate-600 italic">{item.subtitle}</div>
                      )}
                      {item.description && (
                        <p className={`text-slate-600 mt-0.5 ${baseTextSize}`}>
                          {item.description}
                        </p>
                      )}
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
      className={`resume-paper w-full min-h-[297mm] ${marginPadding} bg-white text-slate-800 shadow-md font-sans`}
    >
      {/* Minimal Header */}
      <header className="mb-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
          </h1>
          <p className="text-sm font-bold text-slate-600 mt-0.5">
            {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
          </p>

          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2.5 text-xs text-slate-500">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span dir="ltr">• {personalInfo.phone}</span>}
            {personalInfo.location && <span>• {personalInfo.location}</span>}
            {personalInfo.website && (
              <span>• {personalInfo.website.replace(/^https?:\/\//, '')}</span>
            )}
          </div>

          {personalInfo.summary && (
            <p className={`mt-3 text-slate-600 max-w-2xl ${baseTextSize}`}>
              {personalInfo.summary}
            </p>
          )}
        </div>

        {showPhoto && (
          <img
            src={personalInfo.avatarUrl}
            alt={personalInfo.fullName}
            className={`w-20 h-20 object-cover border border-slate-200 shrink-0 ${photoBorderRadius}`}
          />
        )}
      </header>

      {/* Sections */}
      <div className="space-y-4">
        {sectionOrder
          .filter((k) => k !== 'personal')
          .map((key) => renderSection(key))}
      </div>
    </div>
  );
};
