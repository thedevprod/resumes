'use client';

import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Code2,
  Languages,
  FolderGit2,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { getDir } from '@/lib/utils/fonts';
import {
  getSectionTitle,
  isSectionHidden,
  getLanguageFillPercentage,
  renderSkillItems,
  getTemplateTheme,
  getContrastSafeColor,
  getColumnLayoutConfig,
  splitSectionsForColumns,
} from '@/lib/utils/templateHelpers';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

export const TechTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder: rawSectionOrder, customSectionTitles, hiddenSections } = customization;
  const sectionOrder = rawSectionOrder && rawSectionOrder.length > 0
    ? rawSectionOrder
    : ['personal', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'volunteer', 'awards', 'publications', 'custom'];
  const dir = getDir(language);

  const {
    isDark,
    primaryColor,
    headingColorClass,
    bodyColorClass,
    mutedColorClass,
    badgeColorClass,
    borderRuleColor,
    itemGap,
    textSizes,
    headerStyleResult,
    cardClassName,
    avatarStyleResult,
  } = getTemplateTheme(style, '#0284c7');

  const { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle, nameInlineStyle } = textSizes;
  const columnLayoutConfig = getColumnLayoutConfig(style);

  // For the dark terminal banner
  const terminalAccent = getContrastSafeColor(primaryColor, true);

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';
  const showIcons = style?.showIcons !== false;

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-5 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Terminal className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                    <span className={`font-bold font-mono text-xs sm:text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>{exp.position}</span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded shrink-0 self-start sm:self-auto whitespace-nowrap ${badgeColorClass}`}>
                      <bdi>{exp.startDate}</bdi> — <bdi>{exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}</bdi>
                    </span>
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-x-2 gap-y-0.5 text-xs font-mono font-semibold mt-0.5 mb-1.5 min-w-0">
                    <span className="font-bold min-w-0 break-words" style={{ color: primaryColor }}>
                      @{exp.company}
                    </span>
                    {exp.location && <span className={`font-normal text-[11px] shrink-0 opacity-80 ${mutedColorClass}`}>{exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p className={`whitespace-pre-line break-words leading-relaxed ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                    <span className={`font-bold font-mono text-xs sm:text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded shrink-0 self-start sm:self-auto whitespace-nowrap ${badgeColorClass}`}>
                      <bdi>{edu.startDate}</bdi> — <bdi>{edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}</bdi>
                    </span>
                  </div>
                  <div className="text-xs font-mono font-semibold mt-0.5 mb-1.5 min-w-0 break-words" style={{ color: primaryColor }}>
                    @{edu.institution}
                  </div>
                  {edu.description && (
                    <p className={`whitespace-pre-line break-words leading-relaxed ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Code2 className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="pt-1">
              {renderSkillItems(skills, style?.skillDisplay, primaryColor, mutedColorClass, isDark)}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" data-section-key="languages" data-break-id="section-languages" className="mb-5 resume-section resume-card resume-break-avoid min-w-0 break-words">
            <h2
              data-break-id="header-languages"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Languages className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono">
              {languages.map((lang) => {
                const percent = getLanguageFillPercentage(lang);
                return (
                  <div key={lang.id} className="space-y-1 min-w-0">
                    <div className="flex justify-between items-baseline min-w-0">
                      <span className={`text-xs font-bold min-w-0 break-words ${bodyColorClass}`}>{lang.name}</span>
                      <span className={`text-[10px] font-medium shrink-0 ${mutedColorClass}`}>{lang.proficiency}</span>
                    </div>
                    {style?.showLanguageBars !== false && (
                      <div className={`w-full rounded-full h-1.5 overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${percent}%`,
                            backgroundColor: primaryColor,
                          }}
                        />
                      </div>
                    )}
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>// {getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                    <span className={`font-bold font-mono text-xs sm:text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>{proj.title}</span>
                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono font-medium hover:underline flex items-center gap-1 shrink-0 self-start sm:self-auto"
                        style={{ color: primaryColor }}
                      >
                        <ExternalLink className="w-3 h-3 shrink-0" />
                        <span className="break-all">{proj.url.replace(/^https?:\/\//, '')}</span>
                      </a>
                    )}
                  </div>
                  {proj.description && (
                    <p className={`mt-1 whitespace-pre-line break-words leading-relaxed ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
                      {proj.description}
                    </p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2 min-w-0 font-mono">
                      {proj.technologies.map((t, i) => (
                        <span
                          key={i}
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded border max-w-full break-words ${
                            isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {t}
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
            {customSections.map((section) => (
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-5 resume-section min-w-0 break-words">
                <h2
                  data-break-id={`header-custom-${section.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} font-mono min-w-0 break-words`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>// {section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                        <span className={`font-bold font-mono text-xs sm:text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>{item.title}</span>
                        {item.date && (
                          <span className={`text-[11px] font-mono font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap ${mutedColorClass}`}>{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className={`text-xs font-mono font-semibold mt-0.5 mb-1 min-w-0 break-words ${mutedColorClass}`}>{item.subtitle}</div>
                      )}
                      {item.description && (
                        <p className={`whitespace-pre-line break-words leading-relaxed ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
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
      style={baseInlineStyle}
    >
      {/* Header Banner: Terminal Style Header */}
      <header
        data-break-id="header-main"
        className={`mb-6 p-5 rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-xs min-w-0 break-words ${
          style?.headerLayout === 'centered'
            ? 'text-center'
            : ''
        }`}
      >
        <div className={`flex flex-col ${style?.headerLayout === 'centered' ? 'items-center text-center' : 'sm:flex-row sm:items-center justify-between'} gap-4 min-w-0`}>
          <div className="flex items-center gap-4 min-w-0">
            {showPhoto && (
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={avatarStyleResult.className}
                style={avatarStyleResult.inlineStyle}
              />
            )}
            <div className="min-w-0 break-words">
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono mb-1">
                <Code2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">root@developer:~$ cat profile.json</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight font-mono text-white break-words" style={nameInlineStyle}>
                {personalInfo.fullName}
              </h1>
              <div className="text-xs font-mono font-bold mt-1 break-words" style={{ color: terminalAccent }}>
                {personalInfo.jobTitle}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Links */}
        <div className={`flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-slate-800/80 text-xs font-mono text-slate-300 font-medium min-w-0 break-words ${
          style?.headerLayout === 'centered' ? 'justify-center' : ''
        }`}>
          {personalInfo.email && (
            <span className="flex items-center gap-1.5 break-all min-w-0">
              {showIcons && <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: terminalAccent }} />}
              <span dir="ltr" className="break-all">{personalInfo.email}</span>
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1.5 min-w-0">
              {showIcons && <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: terminalAccent }} />}
              <span dir="ltr" className="break-words">{personalInfo.phone}</span>
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1.5 min-w-0">
              {showIcons && <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: terminalAccent }} />}
              <span className="break-words">{personalInfo.location}</span>
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1.5 break-all min-w-0">
              {showIcons && <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: terminalAccent }} />}
              <a dir="ltr" href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline break-all">
                {personalInfo.website.replace(/^https?:\/\//, '')}
              </a>
            </span>
          )}
        </div>

        {/* Summary */}
        {personalInfo.summary && (
          <p className="mt-3 pt-3 border-t border-slate-800/80 text-xs font-mono leading-relaxed text-slate-200 whitespace-pre-line break-words">
            {personalInfo.summary}
          </p>
        )}
      </header>

      {/* Sections with Multi-Column MS Word Support */}
      {columnLayoutConfig.isMultiColumn ? (
        (() => {
          const keys = sectionOrder.filter((k) => k !== 'personal');
          const { leftSections, rightSections } = splitSectionsForColumns(keys, columnLayoutConfig.mode);
          const isLeftSidebar = columnLayoutConfig.mode === 'two-left-sidebar';
          const isRightSidebar = columnLayoutConfig.mode === 'two-right-sidebar';
          const leftSpan = isLeftSidebar ? 'col-span-4' : isRightSidebar ? 'col-span-8' : 'col-span-6';
          const rightSpan = isLeftSidebar ? 'col-span-8' : isRightSidebar ? 'col-span-4' : 'col-span-6';

          return (
            <div className={`grid grid-cols-12 ${columnLayoutConfig.gapClass} min-w-0 break-words`}>
              <div className={`${leftSpan} min-w-0 space-y-4`}>
                {leftSections.map((secKey) => (
                  <React.Fragment key={secKey}>
                    {renderSection(secKey)}
                  </React.Fragment>
                ))}
              </div>
              <div className={`${rightSpan} min-w-0 space-y-4 ${columnLayoutConfig.divider !== 'none' ? `ps-4 border-s ${columnLayoutConfig.dividerBorderClass}` : ''}`}>
                {rightSections.map((secKey) => (
                  <React.Fragment key={secKey}>
                    {renderSection(secKey)}
                  </React.Fragment>
                ))}
              </div>
            </div>
          );
        })()
      ) : (
        <div className="space-y-4 min-w-0 break-words">
          {sectionOrder
            .filter((k) => k !== 'personal')
            .map((k) => (
              <React.Fragment key={k}>
                {renderSection(k)}
              </React.Fragment>
            ))}
        </div>
      )}
    </div>
  );
};
