import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import { getDir } from '@/lib/utils/fonts';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

export const ClassicTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder } = customization;
  const primaryColor = style.primaryColor || '#1e40af';
  const dir = getDir(language);

  const itemGap = style.density === 'compact' ? 'space-y-2' : style.density === 'spacious' ? 'space-y-4' : 'space-y-3';
  const baseTextSize = style.fontSize === 'sm' ? 'text-xs' : style.fontSize === 'lg' ? 'text-base' : 'text-sm';

  const renderSection = (sectionKey: string) => {
    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" className="mb-4">
            <h2
              className="text-sm font-bold uppercase tracking-wider pb-1 mb-2 border-b-2"
              style={{ color: primaryColor, borderColor: primaryColor }}
            >
              {language === 'ar' ? 'الخبرات المهنية' : language === 'fr' ? 'Expériences Professionnelles' : 'Professional Experience'}
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-900 text-sm">{exp.position}</span>
                    <span className="text-xs font-medium text-slate-500">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : language === 'fr' ? 'Présent' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-700 italic mb-1">
                    <span>{exp.company}</span>
                    {exp.location && <span>{exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p className={`text-slate-700 whitespace-pre-line leading-relaxed ${baseTextSize}`}>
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
            <h2
              className="text-sm font-bold uppercase tracking-wider pb-1 mb-2 border-b-2"
              style={{ color: primaryColor, borderColor: primaryColor }}
            >
              {language === 'ar' ? 'المؤهلات التعليمية' : language === 'fr' ? 'Formation' : 'Education'}
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-900 text-sm">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </span>
                    <span className="text-xs text-slate-500">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs text-slate-700 italic">{edu.institution}</div>
                  {edu.description && (
                    <p className={`text-slate-600 mt-1 leading-relaxed ${baseTextSize}`}>
                      {edu.description}
                    </p>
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
            <h2
              className="text-sm font-bold uppercase tracking-wider pb-1 mb-2 border-b-2"
              style={{ color: primaryColor, borderColor: primaryColor }}
            >
              {language === 'ar' ? 'المهارات التقنية والمهنية' : language === 'fr' ? 'Compétences' : 'Skills & Technologies'}
            </h2>
            <div className="flex flex-wrap gap-2 text-xs">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-2 py-1 rounded bg-slate-100 text-slate-800 font-medium border border-slate-200"
                >
                  {skill.name} {skill.level ? `(${skill.level}/5)` : ''}
                </span>
              ))}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" className="mb-4">
            <h2
              className="text-sm font-bold uppercase tracking-wider pb-1 mb-2 border-b-2"
              style={{ color: primaryColor, borderColor: primaryColor }}
            >
              {language === 'ar' ? 'اللغات' : language === 'fr' ? 'Langues' : 'Languages'}
            </h2>
            <div className="flex flex-wrap gap-4 text-xs">
              {languages.map((lang) => (
                <div key={lang.id} className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-900">{lang.name}:</span>
                  <span className="text-slate-600">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" className="mb-4">
            <h2
              className="text-sm font-bold uppercase tracking-wider pb-1 mb-2 border-b-2"
              style={{ color: primaryColor, borderColor: primaryColor }}
            >
              {language === 'ar' ? 'المشاريع' : language === 'fr' ? 'Projets' : 'Projects'}
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                    {proj.url && (
                      <a href={proj.url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline">
                        <ExternalLink className="w-3 h-3 inline" />
                      </a>
                    )}
                  </div>
                  <p className={`text-slate-700 mt-0.5 leading-relaxed ${baseTextSize}`}>
                    {proj.description}
                  </p>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="text-xs text-slate-500 mt-1">
                      <span className="font-medium text-slate-700">{language === 'ar' ? 'التقنيات: ' : 'Tech: '}</span>
                      {proj.technologies.join(', ')}
                    </div>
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
            {customSections.map((sec) => (
              <section key={sec.id} className="mb-4">
                <h2
                  className="text-sm font-bold uppercase tracking-wider pb-1 mb-2 border-b-2"
                  style={{ color: primaryColor, borderColor: primaryColor }}
                >
                  {sec.title}
                </h2>
                <div className={itemGap}>
                  {sec.items.map((item) => (
                    <div key={item.id}>
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-slate-900 text-sm">{item.title}</span>
                        {item.date && <span className="text-xs text-slate-500">{item.date}</span>}
                      </div>
                      {item.subtitle && <div className="text-xs text-slate-600 italic">{item.subtitle}</div>}
                      {item.description && (
                        <p className={`text-slate-700 mt-0.5 leading-relaxed ${baseTextSize}`}>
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
      className="resume-paper w-full min-h-[297mm] p-10 bg-white text-slate-800 shadow-md font-sans"
    >
      {/* Centered Classic Header */}
      <header className="text-center pb-5 mb-5 border-b border-slate-300">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
        </h1>
        <p className="text-base font-semibold mt-1" style={{ color: primaryColor }}>
          {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
        </p>

        {/* Contact bar */}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 mt-3 text-xs text-slate-600">
          {personalInfo.email && (
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="inline-flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              <span dir="ltr">{personalInfo.phone}</span>
            </span>
          )}
          {personalInfo.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {personalInfo.location}
            </span>
          )}
          {personalInfo.website && (
            <span className="inline-flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />
              <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline">
                {personalInfo.website.replace(/^https?:\/\//, '')}
              </a>
            </span>
          )}
        </div>

        {personalInfo.summary && (
          <p className={`mt-3 text-slate-600 max-w-2xl mx-auto leading-relaxed text-justify ${baseTextSize}`}>
            {personalInfo.summary}
          </p>
        )}
      </header>

      {/* Render sections in specified sectionOrder */}
      <div className="space-y-4">
        {sectionOrder
          .filter((k) => k !== 'personal')
          .map((key) => renderSection(key))}
      </div>
    </div>
  );
};

