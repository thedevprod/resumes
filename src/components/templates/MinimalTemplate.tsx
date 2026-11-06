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
  isDarkPaper,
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

  const isDark = isDarkPaper(style);
  const headingColorClass = isDark ? 'text-white' : 'text-slate-950';
  const bodyColorClass = isDark ? 'text-slate-200' : 'text-slate-800';
  const mutedColorClass = isDark ? 'text-slate-400' : 'text-slate-600';
  const badgeColorClass = isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-200/80 text-slate-800';
  const borderRuleColor = isDark ? 'border-slate-800' : 'border-slate-300';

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
  const cardClassName = getCardClasses(style?.cardStyle, undefined, isDark);

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-5 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <span className={`font-bold text-sm min-w-0 break-words ${headingColorClass}`}>{exp.position}</span>
                    <span className={`text-xs font-mono font-semibold shrink-0 ${mutedColorClass}`}>
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs mb-1 min-w-0 break-words">
                    <span className={`font-bold min-w-0 break-words ${headingColorClass}`}>{exp.company}</span>
                    {exp.location && <span className={`shrink-0 ${mutedColorClass}`}>, {exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p className={`whitespace-pre-line break-words ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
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
          <section key="education" data-section-key="education" className="mb-5 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <span className={`font-bold text-sm min-w-0 break-words ${headingColorClass}`}>
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </span>
                    <span className={`text-xs font-mono font-semibold shrink-0 ${mutedColorClass}`}>
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs mb-1 min-w-0 break-words">
                    <span className={`font-semibold min-w-0 break-words ${mutedColorClass}`}>{edu.institution}</span>
                  </div>
                  {edu.description && (
                    <p className={`whitespace-pre-line break-words ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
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
          <section key="skills" data-section-key="skills" data-break-id="section-skills" className="mb-5 resume-section resume-card resume-break-avoid min-w-0 break-words">
            <h2
              data-break-id="header-skills"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="min-w-0 break-words">
              {renderSkillItems(skills, style?.skillDisplay, primaryColor, mutedColorClass, isDark)}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" data-section-key="languages" className="mb-5 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-languages"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0 break-words">
              {languages.map((lang) => {
                const percent = getLanguageFillPercentage(lang);
                return (
                  <div key={lang.id} data-break-id={`lang-${lang.id}`} className={`space-y-1 resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                    <div className="flex justify-between items-center text-xs font-bold min-w-0">
                      <span className={`min-w-0 break-words ${headingColorClass}`}>{lang.name}</span>
                      <span className={`text-[11px] font-semibold shrink-0 ${mutedColorClass}`}>{lang.proficiency}</span>
                    </div>
                    <div className={`w-full rounded-full h-1.5 overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${percent}%`,
                          backgroundColor: primaryColor,
                        }}
                      />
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
          <section key="projects" data-section-key="projects" className="mb-5 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex justify-between items-center min-w-0">
                    <span className={`font-bold text-sm flex items-center gap-1.5 min-w-0 break-words ${headingColorClass}`}>
                      <span className="min-w-0 break-words">{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-400 font-semibold shrink-0">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </span>
                  </div>
                  {proj.description && (
                    <p className={`mt-1 break-words ${baseTextSize} ${bodyColorClass}`}>{proj.description}</p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className={`text-[11px] font-mono mt-1 min-w-0 break-words ${mutedColorClass}`}>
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
          <div key="custom" className="space-y-4 min-w-0 break-words">
            {customSections.map((section) => (
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-5 resume-section min-w-0 break-words">
                <h2
                  data-break-id={`header-custom-${section.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
                  style={headerStyleResult.inlineStyle}
                >
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                      <div className="flex justify-between items-baseline flex-wrap min-w-0">
                        <span className={`font-bold text-sm min-w-0 break-words ${headingColorClass}`}>{item.title}</span>
                        {item.date && (
                          <span className={`text-xs font-mono shrink-0 ${mutedColorClass}`}>{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && <div className={`text-xs mb-0.5 min-w-0 break-words ${mutedColorClass}`}>{item.subtitle}</div>}
                      {item.description && (
                        <p className={`whitespace-pre-line break-words ${baseTextSize} ${bodyColorClass}`}>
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
      className={`resume-paper w-full min-h-[297mm] min-w-0 break-words bg-transparent box-border text-start ${isDark ? 'text-slate-100' : 'text-slate-800'}`}
      style={marginStyle}
    >
      {/* Minimalist Asymmetric Header */}
      <header
        data-break-id="header-main"
        className={`pb-6 mb-6 border-b ${borderRuleColor} flex justify-between items-start gap-4 flex-wrap sm:flex-nowrap min-w-0 break-words ${
          style?.headerLayout === 'centered'
            ? 'flex-col items-center text-center'
            : style?.headerLayout === 'banner'
            ? 'p-4 rounded-xl text-white'
            : ''
        }`}
        style={style?.headerLayout === 'banner' ? { backgroundColor: primaryColor } : undefined}
      >
        <div className="min-w-0 break-words flex-1">
          <h1 className={`text-3xl sm:text-4xl font-light tracking-tight break-words ${
            style?.headerLayout === 'banner' ? 'text-white' : headingColorClass
          }`}>
            {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
          </h1>
          <p className="text-xs font-semibold tracking-widest uppercase mt-1 break-words" style={{ color: primaryColor }}>
            {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
          </p>
          {personalInfo.summary && (
            <p className={`mt-3 max-w-xl whitespace-pre-line break-words ${
              style?.headerLayout === 'banner' ? 'text-white/95' : bodyColorClass
            } ${baseTextSize}`} style={baseInlineStyle}>
              {personalInfo.summary}
            </p>
          )}
        </div>

        {/* Minimal Contact Box */}
        <div className={`text-xs font-medium space-y-1 shrink-0 text-start sm:text-end min-w-0 break-words ${
          style?.headerLayout === 'banner' ? 'text-white/90' : mutedColorClass
        }`}>
          {showPhoto && (
            <div className="mb-2 flex sm:justify-end">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={`w-20 h-20 object-cover shrink-0 ${photoBorderRadius}`}
              />
            </div>
          )}
          {personalInfo.email && <div className="break-all">{personalInfo.email}</div>}
          {personalInfo.phone && <div dir="ltr" className="break-words">{personalInfo.phone}</div>}
          {personalInfo.location && <div className="break-words">{personalInfo.location}</div>}
          {personalInfo.website && (
            <div className="break-all">
              <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline font-semibold text-blue-500">
                {personalInfo.website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Sections */}
      <div className="space-y-4 min-w-0 break-words">
        {sectionOrder
          .filter((k) => k !== 'personal')
          .map((k) => renderSection(k))}
      </div>
    </div>
  );
};
