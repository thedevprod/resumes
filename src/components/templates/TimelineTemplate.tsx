'use client';

import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
  Milestone,
  GraduationCap,
  Sparkles,
  Languages as LangIcon,
  FolderGit2,
} from 'lucide-react';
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

export const TimelineTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#0d9488';
  const dir = getDir(language);

  const isDark = isDarkPaper(style);
  const headingColorClass = isDark ? 'text-white' : 'text-slate-950';
  const bodyColorClass = isDark ? 'text-slate-200' : 'text-slate-800';
  const mutedColorClass = isDark ? 'text-slate-400' : 'text-slate-600';
  const badgeColorClass = isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-200/80 text-slate-800';
  const borderRuleColor = isDark ? 'border-slate-800' : 'border-slate-200';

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
  const showIcons = style?.showIcons !== false;
  const headerStyleResult = getHeaderStyles(style, primaryColor);
  const cardClassName = getCardClasses(style?.cardStyle, undefined, isDark);

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-6 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Milestone className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            {/* Timeline Rail */}
            <div className={`relative ${dir === 'rtl' ? 'border-r-2 pr-4 mr-2' : 'border-l-2 pl-4 ml-2'} ${borderRuleColor} ${itemGap} min-w-0 break-words`}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={`relative resume-card resume-break-avoid min-w-0 break-words pb-2 ${cardClassName}`}>
                  {/* Timeline Node Dot */}
                  <div
                    className={`absolute ${dir === 'rtl' ? '-right-[23px]' : '-left-[23px]'} top-1 w-3.5 h-3.5 rounded-full border-2 ${isDark ? 'border-slate-900' : 'border-white'} shadow-xs`}
                    style={{ backgroundColor: primaryColor }}
                  />
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <span className={`font-bold text-sm min-w-0 break-words ${headingColorClass}`}>{exp.position}</span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${badgeColorClass}`}>
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold mt-0.5 mb-1 min-w-0 break-words" style={{ color: primaryColor }}>
                    {exp.company} {exp.location && <span className={`font-normal shrink-0 ${mutedColorClass}`}>• {exp.location}</span>}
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
          <section key="education" data-section-key="education" className="mb-6 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={`relative ${dir === 'rtl' ? 'border-r-2 pr-4 mr-2' : 'border-l-2 pl-4 ml-2'} ${borderRuleColor} ${itemGap} min-w-0 break-words`}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`relative resume-card resume-break-avoid min-w-0 break-words pb-2 ${cardClassName}`}>
                  <div
                    className={`absolute ${dir === 'rtl' ? '-right-[23px]' : '-left-[23px]'} top-1 w-3.5 h-3.5 rounded-full border-2 ${isDark ? 'border-slate-900' : 'border-white'} shadow-xs`}
                    style={{ backgroundColor: primaryColor }}
                  />
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <span className={`font-bold text-sm min-w-0 break-words ${headingColorClass}`}>
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${badgeColorClass}`}>
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold mt-0.5 mb-1 min-w-0 break-words" style={{ color: primaryColor }}>
                    {edu.institution}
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
          <section key="skills" data-section-key="skills" data-break-id="section-skills" className="mb-6 resume-section resume-card resume-break-avoid min-w-0 break-words">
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
          <section key="languages" data-section-key="languages" className="mb-6 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-languages"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <LangIcon className="w-4 h-4 shrink-0" />}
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
          <section key="projects" data-section-key="projects" className="mb-6 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex justify-between items-center min-w-0">
                    <span className={`font-bold text-sm flex items-center gap-1.5 min-w-0 break-words ${headingColorClass}`}>
                      <span className="min-w-0 break-words">{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-teal-500 hover:text-teal-400 font-semibold shrink-0">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </span>
                  </div>
                  {proj.description && (
                    <p className={`mt-1 break-words ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'custom':
        if (!customSections || customSections.length === 0) return null;
        return (
          <>
            {customSections.map((sec) => (
              <section key={sec.id} data-section-key={`custom-${sec.id}`} className="mb-6 resume-section min-w-0 break-words">
                <h2
                  data-break-id={`header-custom-${sec.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{sec.title}</span>
                </h2>
                <div className={itemGap}>
                  {sec.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                      <div className="flex justify-between items-baseline min-w-0">
                        <span className={`font-bold text-sm min-w-0 break-words ${headingColorClass}`}>{item.title}</span>
                        {item.date && <span className={`text-xs shrink-0 ${mutedColorClass}`}>{item.date}</span>}
                      </div>
                      {item.subtitle && (
                        <div className={`text-xs font-semibold mt-0.5 min-w-0 break-words ${mutedColorClass}`}>{item.subtitle}</div>
                      )}
                      {item.description && (
                        <p className={`mt-1 break-words ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div
      dir={dir}
      className={`w-full min-w-0 break-words bg-transparent box-border text-start ${isDark ? 'text-slate-100' : 'text-slate-900'}`}
      style={{ ...marginStyle, ...baseInlineStyle }}
    >
      {/* Header Banner */}
      <header
        data-break-id="header-main"
        className={`mb-6 pb-4 border-b ${borderRuleColor} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 min-w-0 break-words ${
          style?.headerLayout === 'centered'
            ? 'sm:flex-col sm:text-center sm:justify-center'
            : style?.headerLayout === 'banner'
            ? 'p-4 rounded-xl text-white'
            : ''
        }`}
        style={style?.headerLayout === 'banner' ? { backgroundColor: primaryColor } : undefined}
      >
        <div className="flex items-center gap-4 min-w-0">
          {showPhoto && (
            <img
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
              className={`w-16 h-16 object-cover shadow-sm ring-2 ${isDark ? 'ring-slate-700' : 'ring-slate-200'} shrink-0 ${photoBorderRadius}`}
            />
          )}
          <div className="min-w-0 break-words">
            <h1 className={`text-2xl sm:text-3xl font-black tracking-tight break-words ${
              style?.headerLayout === 'banner' ? 'text-white' : headingColorClass
            }`}>
              {personalInfo.fullName}
            </h1>
            <div className={`text-sm font-bold mt-0.5 break-words ${
              style?.headerLayout === 'banner' ? 'text-white/90' : ''
            }`} style={style?.headerLayout === 'banner' ? undefined : { color: primaryColor }}>
              {personalInfo.jobTitle}
            </div>
            <div className={`flex flex-wrap items-center gap-3 mt-2 text-xs font-medium min-w-0 break-words ${
              style?.headerLayout === 'banner' ? 'text-white/90' : mutedColorClass
            }`}>
              {personalInfo.email && (
                <span className="flex items-center gap-1 break-all min-w-0">
                  <Mail className="w-3 h-3 shrink-0" style={{ color: style?.headerLayout === 'banner' ? '#ffffff' : primaryColor }} />
                  <span className="break-all">{personalInfo.email}</span>
                </span>
              )}
              {personalInfo.phone && (
                <span className="flex items-center gap-1 min-w-0">
                  <Phone className="w-3 h-3 shrink-0" style={{ color: style?.headerLayout === 'banner' ? '#ffffff' : primaryColor }} />
                  <span dir="ltr" className="break-words">{personalInfo.phone}</span>
                </span>
              )}
              {personalInfo.location && (
                <span className="flex items-center gap-1 min-w-0">
                  <MapPin className="w-3 h-3 shrink-0" style={{ color: style?.headerLayout === 'banner' ? '#ffffff' : primaryColor }} />
                  <span className="break-words">{personalInfo.location}</span>
                </span>
              )}
              {personalInfo.website && (
                <span className="flex items-center gap-1 break-all min-w-0">
                  <Globe className="w-3 h-3 shrink-0" style={{ color: style?.headerLayout === 'banner' ? '#ffffff' : primaryColor }} />
                  <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline break-all">
                    {personalInfo.website.replace(/^https?:\/\//, '')}
                  </a>
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <div className={`mb-6 p-3 rounded-xl border text-xs leading-relaxed resume-break-avoid whitespace-pre-line break-words ${
          isDark ? 'bg-slate-800/40 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200/80 text-slate-700'
        }`}>
          {personalInfo.summary}
        </div>
      )}

      {/* Ordered Sections */}
      <div className="min-w-0 break-words space-y-4">{sectionOrder.map((secKey) => renderSection(secKey))}</div>
    </div>
  );
};
