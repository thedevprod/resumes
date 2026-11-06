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
  Award,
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

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-6 resume-section">
            <h2
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Milestone className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            {/* Timeline Rail */}
            <div className={`relative ${dir === 'rtl' ? 'border-r-2 pr-4 mr-2' : 'border-l-2 pl-4 ml-2'} border-slate-200 ${itemGap}`}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className="relative resume-card resume-break-avoid pb-2">
                  {/* Timeline Node Dot */}
                  <div
                    className={`absolute ${dir === 'rtl' ? '-right-[23px]' : '-left-[23px]'} top-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-xs`}
                    style={{ backgroundColor: primaryColor }}
                  />
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-950 text-sm">{exp.position}</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold mt-0.5 mb-1" style={{ color: primaryColor }}>
                    {exp.company} {exp.location && <span className="text-slate-500 font-normal">• {exp.location}</span>}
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
          <section key="education" data-section-key="education" className="mb-6 resume-section">
            <h2
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            {/* Timeline Rail */}
            <div className={`relative ${dir === 'rtl' ? 'border-r-2 pr-4 mr-2' : 'border-l-2 pl-4 ml-2'} border-slate-200 ${itemGap}`}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className="relative resume-card resume-break-avoid pb-1">
                  {/* Node Dot */}
                  <div
                    className={`absolute ${dir === 'rtl' ? '-right-[23px]' : '-left-[23px]'} top-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-xs bg-slate-400`}
                  />
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-950 text-sm">{edu.degree}</span>
                    <span className="text-xs text-slate-600 font-medium">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-slate-700 mt-0.5">
                    <span className="font-bold" style={{ color: primaryColor }}>{edu.institution}</span>
                    {edu.field && <span> • {edu.field}</span>}
                  </div>
                  {edu.description && (
                    <p className={`text-slate-700 mt-1 ${baseTextSize}`} style={baseInlineStyle}>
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
          <section key="skills" data-section-key="skills" data-break-id="section-skills" className="mb-6 resume-section resume-card resume-break-avoid">
            <h2
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Award className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {skills.map((skill) => (
                <div key={skill.id} className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                  <div className="text-xs font-bold text-slate-900 truncate">{skill.name}</div>
                  {skill.level && (
                    <div className="mt-1 h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${skill.level * 20}%`, backgroundColor: primaryColor }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" data-section-key="languages" className="mb-6 resume-section">
            <h2
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <LangIcon className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {languages.map((lang) => {
                const percent = getLanguageFillPercentage(lang);
                return (
                  <div key={lang.id} data-break-id={`lang-${lang.id}`} className="p-2.5 rounded-lg border border-slate-200 bg-white space-y-1 resume-card resume-break-avoid">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-slate-900">{lang.name}</span>
                      <span className="text-[11px] text-slate-600">{lang.proficiency}</span>
                    </div>
                    {/* Fill Bar */}
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${percent}%`, backgroundColor: primaryColor }}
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
          <section key="projects" data-section-key="projects" className="mb-6 resume-section">
            <h2
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 resume-card resume-break-avoid">
                  <div className="flex items-center justify-between flex-wrap">
                    <span className="font-bold text-slate-950 text-sm">{proj.title}</span>
                    {proj.url && (
                      <span className="text-[11px] text-teal-700 flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" />
                        <span>{proj.url}</span>
                      </span>
                    )}
                  </div>
                  {proj.description && (
                    <p className={`text-slate-800 mt-1 ${baseTextSize}`} style={baseInlineStyle}>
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
              <section key={sec.id} data-section-key={`custom-${sec.id}`} className="mb-6 resume-section">
                <h2
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{sec.title}</span>
                </h2>
                <div className={itemGap}>
                  {sec.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className="p-2.5 rounded-lg border border-slate-200 bg-white resume-card resume-break-avoid">
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-slate-950 text-sm">{item.title}</span>
                        {item.date && <span className="text-xs text-slate-600">{item.date}</span>}
                      </div>
                      {item.subtitle && (
                        <div className="text-xs font-semibold text-slate-700 mt-0.5">{item.subtitle}</div>
                      )}
                      {item.description && (
                        <p className={`text-slate-800 mt-1 ${baseTextSize}`} style={baseInlineStyle}>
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
      className="w-full bg-white text-slate-900 box-border text-start"
      style={{ ...marginStyle, ...baseInlineStyle }}
    >
      {/* Header Banner */}
      <header className="mb-6 pb-4 border-b border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {showPhoto && (
            <img
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
              className={`w-16 h-16 object-cover shadow-sm ring-2 ring-slate-200 ${photoBorderRadius}`}
            />
          )}
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              {personalInfo.fullName}
            </h1>
            <div className="text-sm font-bold mt-0.5" style={{ color: primaryColor }}>
              {personalInfo.jobTitle}
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-600 font-medium">
              {personalInfo.email && (
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-slate-500" />
                  <span>{personalInfo.email}</span>
                </span>
              )}
              {personalInfo.phone && (
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-500" />
                  <span>{personalInfo.phone}</span>
                </span>
              )}
              {personalInfo.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-500" />
                  <span>{personalInfo.location}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-6 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed resume-break-avoid">
          {personalInfo.summary}
        </div>
      )}

      {/* Ordered Sections */}
      <div>{sectionOrder.map((secKey) => renderSection(secKey))}</div>
    </div>
  );
};

