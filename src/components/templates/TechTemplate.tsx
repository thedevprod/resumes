'use client';

import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
  Terminal,
  Cpu,
  GraduationCap,
  Languages as LangIcon,
  FolderGit2,
  Sparkles,
  Code2,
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
} from '@/lib/utils/templateHelpers';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

export const TechTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#0284c7';
  const dir = getDir(language);

  const itemGap = getDensityGap(style?.density);
  const { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle } = getTextSizes(style);
  const marginStyle = getMarginStyle(style);

  const photoBorderRadius =
    style?.photoShape === 'square'
      ? 'rounded-none'
      : style?.photoShape === 'rounded'
      ? 'rounded-xl'
      : 'rounded-full';

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';
  const showIcons = style?.showIcons !== false;
  const headerStyleResult = getHeaderStyles(style, primaryColor);
  const cardClassName = getCardClasses(style?.cardStyle, 'p-2.5 rounded-lg border border-slate-200/90 bg-slate-50/50');

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-5 resume-section">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Terminal className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={`resume-card resume-break-avoid ${cardClassName}`}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <span className="font-bold text-slate-950 font-mono text-xs">{exp.position}</span>
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-700 mt-1 mb-1.5 font-medium">
                    <span className="font-bold" style={{ color: primaryColor }}>{exp.company}</span>
                    {exp.location && <span className="text-slate-500 font-mono text-[11px]">{exp.location}</span>}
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`resume-card resume-break-avoid ${cardClassName}`}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-950 font-mono text-xs">{edu.degree}</span>
                    <span className="text-[11px] text-slate-600 font-mono">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700 mt-0.5">
                    <span style={{ color: primaryColor }}>{edu.institution}</span>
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
          <section key="skills" data-section-key="skills" data-break-id="section-skills" className="mb-5 resume-section resume-card resume-break-avoid">
            <h2
              data-break-id="header-skills"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Cpu className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="mt-2">
              {renderSkillItems(skills, style?.skillDisplay, primaryColor, 'font-mono text-slate-700')}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" data-section-key="languages" className="mb-5 resume-section">
            <h2
              data-break-id="header-languages"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <LangIcon className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {languages.map((lang) => {
                const percent = getLanguageFillPercentage(lang);
                return (
                  <div key={lang.id} data-break-id={`lang-${lang.id}`} className={`space-y-1 resume-card resume-break-avoid ${cardClassName}`}>
                    <div className="flex justify-between items-center text-xs font-mono font-bold">
                      <span className="text-slate-950">{lang.name}</span>
                      <span className="text-[11px] font-semibold text-slate-600">
                        {lang.proficiency} ({percent}%)
                      </span>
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
          <section key="projects" data-section-key="projects" className="mb-5 resume-section">
            <h2
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={`resume-card resume-break-avoid ${cardClassName}`}>
                  <div className="flex items-center justify-between flex-wrap">
                    <span className="font-bold text-slate-950 font-mono text-xs">{proj.title}</span>
                    {proj.url && (
                      <span className="text-[10px] text-blue-600 font-mono flex items-center gap-1">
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
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {proj.technologies.map((tech, i) => (
                        <span key={i} className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-200 text-slate-700">
                          #{tech}
                        </span>
                      ))}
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
          <>
            {customSections.map((sec) => (
              <section key={sec.id} data-section-key={`custom-${sec.id}`} className="mb-5 resume-section">
                <h2
                  data-break-id={`header-custom-${sec.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>// {sec.title}</span>
                </h2>
                <div className={itemGap}>
                  {sec.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`resume-card resume-break-avoid ${cardClassName}`}>
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-slate-950 font-mono text-xs">{item.title}</span>
                        {item.date && <span className="text-[11px] text-slate-600 font-mono">{item.date}</span>}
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
      {/* Header Banner: Terminal Style Header */}
      <header
        data-break-id="header-main"
        className={`mb-6 p-4 rounded-xl border border-slate-300 text-white shadow-xs ${
          style?.headerLayout === 'centered'
            ? 'text-center bg-slate-900'
            : style?.headerLayout === 'banner'
            ? 'bg-slate-900 border-emerald-500/40'
            : 'bg-slate-900'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {showPhoto && (
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={`w-16 h-16 object-cover border-2 border-slate-700 ${photoBorderRadius}`}
              />
            )}
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono mb-1">
                <Code2 className="w-3.5 h-3.5" />
                <span>root@developer:~$ cat profile.json</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight font-mono text-white">
                {personalInfo.fullName}
              </h1>
              <div className="text-xs font-mono font-bold mt-1" style={{ color: primaryColor }}>
                {personalInfo.jobTitle}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info Pills */}
        <div className="flex flex-wrap gap-2.5 mt-3 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-300">
          {personalInfo.email && (
            <span className="flex items-center gap-1.5">
              {showIcons && <Mail className="w-3 h-3" style={{ color: primaryColor }} />}
              <span>{personalInfo.email}</span>
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1.5">
              {showIcons && <Phone className="w-3 h-3" style={{ color: primaryColor }} />}
              <span>{personalInfo.phone}</span>
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1.5">
              {showIcons && <MapPin className="w-3 h-3" style={{ color: primaryColor }} />}
              <span>{personalInfo.location}</span>
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1.5">
              {showIcons && <Globe className="w-3 h-3" style={{ color: primaryColor }} />}
              <span>{personalInfo.website}</span>
            </span>
          )}
        </div>

        {/* Summary */}
        {personalInfo.summary && (
          <p className="mt-2.5 text-xs text-slate-300 font-mono leading-relaxed border-t border-slate-800/80 pt-2">
            &gt; {personalInfo.summary}
          </p>
        )}
      </header>

      {/* Ordered Sections */}
      <div>{sectionOrder.map((secKey) => renderSection(secKey))}</div>
    </div>
  );
};

