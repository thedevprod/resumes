import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import { getDir } from '@/lib/utils/fonts';
import {
  getSectionTitle,
  isSectionHidden,
  getDensityGap,
  getTextSizes,
  getHeaderStyles,
  getMarginStyle,
  getLanguageFillPercentage,
  getCardClasses,
  renderSkillItems,
} from '@/lib/utils/templateHelpers';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#0f172a';
  const dir = getDir(language);

  const itemGap = getDensityGap(style?.density);
  const { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle } = getTextSizes(style);
  const marginStyle = getMarginStyle(style);

  const photoBorderRadius =
    style?.photoShape === 'square'
      ? 'rounded-none'
      : style?.photoShape === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-full';

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';
  const headerStyleResult = getHeaderStyles(
    { ...style, headerStyle: style?.headerStyle || 'minimal' },
    primaryColor
  );
  const cardClassName = getCardClasses(style?.cardStyle, 'resume-card resume-break-avoid');

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-5 resume-section">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={cardClassName}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-950 text-sm">{exp.position}</span>
                    <span className="text-xs text-slate-700 font-mono font-semibold">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs text-slate-800 mb-1">
                    <span className="font-bold text-slate-950">{exp.company}</span>
                    {exp.location && <span>, {exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p className={`text-slate-800 whitespace-pre-line ${baseTextSize}`} style={baseInlineStyle}>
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
          <section key="education" data-section-key="education" className="mb-5 resume-section">
            <h2
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={cardClassName}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-950 text-sm">
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </span>
                    <span className="text-xs text-slate-700 font-mono font-semibold">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-800 mb-1">{edu.institution}</div>
                  {edu.description && (
                    <p className={`text-slate-800 whitespace-pre-line ${baseTextSize}`} style={baseInlineStyle}>{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'skills':
        if (!skills || skills.length === 0) return null;
        return (
          <section key="skills" data-section-key="skills" data-break-id="section-skills" className="mb-5 resume-section resume-card resume-break-avoid">
            <h2
              data-break-id="header-skills"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={headerStyleResult.inlineStyle}
            >
              <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="mt-2">
              {renderSkillItems(skills, style?.skillDisplay, primaryColor)}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" data-section-key="languages" className="mb-5 resume-section">
            <h2
              data-break-id="header-languages"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={headerStyleResult.inlineStyle}
            >
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
              {languages.map((lang) => {
                const percent = getLanguageFillPercentage(lang);
                return (
                  <div key={lang.id} data-break-id={`lang-${lang.id}`} className={`p-2 rounded border border-slate-200 space-y-1 ${cardClassName}`}>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900">{lang.name}</span>
                      <span className="text-slate-500 text-[11px] font-medium">{lang.proficiency}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: primaryColor }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" data-section-key="projects" className="mb-5 resume-section">
            <h2
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={headerStyleResult.inlineStyle}
            >
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={cardClassName}>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <span>{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-600">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </span>
                  </div>
                  {proj.description && (
                    <p className={`text-slate-700 mt-0.5 ${baseTextSize}`}>{proj.description}</p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="text-[11px] text-slate-500 font-mono mt-1">
                      {proj.technologies.join(' · ')}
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
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-5 resume-section">
                <h2
                  data-break-id={`header-custom-${section.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
                  style={headerStyleResult.inlineStyle}
                >
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={cardClassName}>
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-bold text-slate-900 text-sm">{item.title}</span>
                        {item.date && (
                          <span className="text-xs text-slate-500 font-mono">{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && <div className="text-xs text-slate-600 mb-0.5">{item.subtitle}</div>}
                      {item.description && (
                        <p className={`text-slate-700 whitespace-pre-line ${baseTextSize}`}>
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
      className="resume-paper w-full min-h-[297mm] bg-white text-slate-800 shadow-md"
      style={marginStyle}
    >
      {/* Minimalist Asymmetric Header */}
      <header
        data-break-id="header-main"
        className={`pb-6 mb-6 border-b border-slate-300 flex justify-between items-start gap-4 flex-wrap sm:flex-nowrap ${
          style?.headerLayout === 'centered'
            ? 'flex-col items-center text-center'
            : style?.headerLayout === 'banner'
            ? 'p-4 rounded-xl text-white'
            : ''
        }`}
        style={style?.headerLayout === 'banner' ? { backgroundColor: primaryColor } : undefined}
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-slate-950">
            {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
          </h1>
          <p className="text-xs font-semibold tracking-widest uppercase mt-1" style={{ color: primaryColor }}>
            {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
          </p>
          {personalInfo.summary && (
            <p className={`mt-3 text-slate-800 max-w-xl ${baseTextSize}`} style={baseInlineStyle}>
              {personalInfo.summary}
            </p>
          )}
        </div>

        {/* Minimal Contact Box */}
        <div className="text-xs text-slate-800 font-medium space-y-1 shrink-0 text-start sm:text-end">
          {showPhoto && (
            <div className="mb-2 flex sm:justify-end">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={`w-20 h-20 object-cover ${photoBorderRadius}`}
              />
            </div>
          )}
          {personalInfo.email && <div className="break-all">{personalInfo.email}</div>}
          {personalInfo.phone && <div dir="ltr">{personalInfo.phone}</div>}
          {personalInfo.location && <div>{personalInfo.location}</div>}
          {personalInfo.website && (
            <div>
              <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline font-semibold text-blue-700">
                {personalInfo.website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Sections */}
      <div className="space-y-4">
        {sectionOrder
          .filter((k) => k !== 'personal')
          .map((k) => renderSection(k))}
      </div>
    </div>
  );
};
