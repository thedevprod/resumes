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
  const primaryColor = style?.primaryColor || '#1e40af';
  const dir = getDir(language);

  const itemGap = style?.density === 'compact' ? 'space-y-2' : style?.density === 'spacious' ? 'space-y-4' : 'space-y-3';
  const baseTextSize = style?.fontSize === 'sm' ? 'text-xs' : style?.fontSize === 'lg' ? 'text-base' : 'text-sm';
  const headingTextSize =
    style?.headingSize === 'sm'
      ? 'text-xs font-bold'
      : style?.headingSize === 'lg'
      ? 'text-base font-black'
      : style?.headingSize === 'xl'
      ? 'text-lg font-black'
      : 'text-sm font-bold';

  const marginPadding =
    style?.pageMargin === 'compact' ? 'p-6 sm:p-7' : style?.pageMargin === 'spacious' ? 'p-10 sm:p-12' : 'p-8 sm:p-10';

  const photoBorderRadius =
    style?.photoShape === 'square'
      ? 'rounded-none'
      : style?.photoShape === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-full';

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';

  const getHeaderStyleClasses = () => {
    switch (style?.headerStyle) {
      case 'left-accent':
        return 'border-s-4 ps-2.5 mb-2.5 uppercase tracking-wider font-bold';
      case 'filled':
        return 'px-3 py-1 rounded-md text-white mb-2.5 uppercase tracking-wider font-bold inline-block';
      case 'minimal':
        return 'mb-2 uppercase tracking-wider font-bold';
      case 'underlined':
      default:
        return 'border-b-2 pb-1 mb-2.5 uppercase tracking-wider font-bold';
    }
  };

  const getHeaderInlineStyle = () => {
    switch (style?.headerStyle) {
      case 'left-accent':
        return { color: primaryColor, borderColor: primaryColor };
      case 'filled':
        return { backgroundColor: primaryColor, color: '#ffffff' };
      case 'minimal':
        return { color: primaryColor };
      case 'underlined':
      default:
        return { color: primaryColor, borderColor: primaryColor };
    }
  };

  const renderSection = (sectionKey: string) => {
    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" className="mb-4">
            <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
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
                    <p className={`text-slate-700 whitespace-pre-line ${baseTextSize}`}>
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
            <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
              {language === 'ar' ? 'التعليم والمؤهلات' : language === 'fr' ? 'Formation' : 'Education'}
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-900 text-sm">
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs text-slate-700 italic mb-1">{edu.institution}</div>
                  {edu.description && (
                    <p className={`text-slate-700 whitespace-pre-line ${baseTextSize}`}>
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
            <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
              {language === 'ar' ? 'المهارات' : language === 'fr' ? 'Compétences' : 'Skills & Expertise'}
            </h2>
            <div className="flex flex-wrap gap-2 text-xs">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 font-medium"
                >
                  {skill.name} {skill.level && `(${skill.level}/5)`}
                </span>
              ))}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" className="mb-4">
            <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
              {language === 'ar' ? 'اللغات' : language === 'fr' ? 'Langues' : 'Languages'}
            </h2>
            <div className="flex flex-wrap gap-4 text-xs text-slate-700">
              {languages.map((lang) => (
                <div key={lang.id} className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-900">{lang.name}:</span>
                  <span className="italic">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" className="mb-4">
            <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
              {language === 'ar' ? 'المشاريع' : language === 'fr' ? 'Projets' : 'Projects'}
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                    {proj.url && (
                      <a href={proj.url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline">
                        {proj.url.replace(/^https?:\/\//, '')}
                      </a>
                    )}
                  </div>
                  {proj.description && (
                    <p className={`text-slate-700 mt-0.5 ${baseTextSize}`}>{proj.description}</p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="text-[11px] text-slate-500 mt-1">
                      <span className="font-semibold">{language === 'ar' ? 'التقنيات: ' : 'Tech: '}</span>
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
            {customSections.map((section) => (
              <section key={section.id} className="mb-4">
                <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
                  {section.title}
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id}>
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-bold text-slate-900 text-sm">{item.title}</span>
                        {item.date && (
                          <span className="text-xs font-medium text-slate-500">{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className="text-xs text-slate-600 italic mb-0.5">{item.subtitle}</div>
                      )}
                      {item.description && (
                        <p className={`text-slate-700 mt-0.5 ${baseTextSize}`}>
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
      {/* Centered Classic Header */}
      <header className="text-center pb-5 mb-5 border-b border-slate-300">
        {showPhoto && (
          <div className="flex justify-center mb-3">
            <img
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName}
              className={`w-24 h-24 object-cover border-2 shadow-xs ${photoBorderRadius}`}
              style={{ borderColor: primaryColor }}
            />
          </div>
        )}

        <h1 className="text-3xl font-black tracking-tight text-slate-900">
          {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
        </h1>
        <p className="text-base font-bold mt-1" style={{ color: primaryColor }}>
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
          <p className={`mt-3 text-slate-600 max-w-2xl mx-auto text-justify ${baseTextSize}`}>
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
