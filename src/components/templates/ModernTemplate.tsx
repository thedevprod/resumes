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
} from 'lucide-react';
import { getDir } from '@/lib/utils/fonts';
import {
  getSectionTitle,
  isSectionHidden,
  getLanguageFillPercentage,
  renderSkillItems,
  getTemplateTheme,
  splitSectionsForColumns,
} from '@/lib/utils/templateHelpers';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder: rawSectionOrder, customSectionTitles, hiddenSections } = customization;
  const sectionOrder = rawSectionOrder && rawSectionOrder.length > 0
    ? rawSectionOrder
    : ['personal', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'volunteer', 'awards', 'publications', 'custom'];
  const dir = getDir(language);

  const {
    isDark,
    primaryColor,
    accentColor,
    headingColorClass,
    bodyColorClass,
    mutedColorClass,
    badgeColorClass,
    dateBadgeStyle,
    borderRuleColor,
    itemGap,
    textSizes,
    headerStyleResult,
    cardClassName,
    avatarStyleResult,
    columnLayoutConfig,
    formatDescription,
  } = getTemplateTheme(style, '#1e40af');

  const { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle, nameInlineStyle } = textSizes;

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';
  const showIcons = style?.showIcons !== false;

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-4 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Briefcase className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={`relative resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                    <h3 className={`font-extrabold text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>{exp.position}</h3>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded shrink-0 self-start sm:self-auto whitespace-nowrap ${badgeColorClass}`}
                      style={style?.accentColor ? dateBadgeStyle : undefined}
                    >
                      <bdi>{exp.startDate}</bdi> — <bdi>{exp.current ? (language === 'ar' ? 'الآن' : language === 'fr' ? 'Présent' : 'Present') : exp.endDate}</bdi>
                    </span>
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-x-2 gap-y-0.5 text-xs font-semibold mt-0.5 mb-1.5 min-w-0">
                    <span className="font-bold min-w-0 break-words" style={{ color: primaryColor }}>{exp.company}</span>
                    {exp.location && <span className={`font-normal text-[11px] shrink-0 opacity-80 ${mutedColorClass}`}>{exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p
                      className={`whitespace-pre-line break-words leading-relaxed ${baseTextSize} ${bodyColorClass}`}
                      style={baseInlineStyle}
                    >
                      {formatDescription(exp.description)}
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
          <section key="education" data-section-key="education" className="mb-4 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                    <h3 className={`font-extrabold text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </h3>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded shrink-0 self-start sm:self-auto whitespace-nowrap ${badgeColorClass}`}
                      style={style?.accentColor ? dateBadgeStyle : undefined}
                    >
                      <bdi>{edu.startDate}</bdi> — <bdi>{edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}</bdi>
                    </span>
                  </div>
                  <div className="text-xs font-semibold mt-0.5 mb-1.5 min-w-0 break-words" style={{ color: primaryColor }}>
                    {edu.institution}
                  </div>
                  {edu.description && (
                    <p
                      className={`whitespace-pre-line break-words leading-relaxed ${baseTextSize} ${bodyColorClass}`}
                      style={baseInlineStyle}
                    >
                      {formatDescription(edu.description)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" data-section-key="projects" className="mb-4 resume-section min-w-0 break-words">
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
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                    <h3 className={`font-extrabold text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>{proj.title}</h3>
                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-medium hover:underline flex items-center gap-1 shrink-0 self-start sm:self-auto"
                        style={{ color: primaryColor }}
                      >
                        <ExternalLink className="w-3 h-3 shrink-0" />
                        <span className="break-all">{proj.url.replace(/^https?:\/\//, '')}</span>
                      </a>
                    )}
                  </div>
                  {proj.description && (
                    <p
                      className={`mt-1 whitespace-pre-line break-words leading-relaxed ${baseTextSize} ${bodyColorClass}`}
                      style={baseInlineStyle}
                    >
                      {formatDescription(proj.description)}
                    </p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2 min-w-0">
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
          <div key="custom" className="space-y-4 min-w-0 break-words">
            {customSections.map((section) => (
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-4 resume-section min-w-0 break-words">
                <h2
                  data-break-id={`header-custom-${section.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-2 gap-y-1 min-w-0">
                        <span className={`font-extrabold text-sm min-w-0 break-words leading-snug ${headingColorClass}`}>{item.title}</span>
                        {item.date && (
                          <span className={`text-xs font-semibold shrink-0 self-start sm:self-auto whitespace-nowrap ${mutedColorClass}`}>{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className={`text-xs font-semibold mt-0.5 mb-1 min-w-0 break-words ${mutedColorClass}`}>{item.subtitle}</div>
                      )}
                      {item.description && (
                        <p
                          className={`whitespace-pre-line break-words leading-relaxed ${baseTextSize} ${bodyColorClass}`}
                          style={baseInlineStyle}
                        >
                          {formatDescription(item.description)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        );

      case 'skills':
        if (!skills || skills.length === 0) return null;
        return (
          <section key="skills" data-section-key="skills" className="mb-4 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-skills"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Code2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="mt-2 min-w-0 break-words">
              {renderSkillItems(skills, style?.skillDisplay, primaryColor, mutedColorClass, isDark)}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" data-section-key="languages" className="mb-4 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-languages"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Languages className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="space-y-2.5 text-xs min-w-0 break-words">
              {languages.map((lang) => {
                const percent = getLanguageFillPercentage(lang);
                return (
                  <div key={lang.id} className="space-y-1 min-w-0">
                    <div className="flex justify-between items-baseline min-w-0">
                      <span className={`font-semibold min-w-0 break-words ${bodyColorClass}`}>{lang.name}</span>
                      <span className={`text-[10px] font-medium shrink-0 ${mutedColorClass}`}>{lang.proficiency}</span>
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

      default:
        return null;
    }
  };

  const renderSidebarContent = () => (
    <aside
      className={`h-full min-w-0 break-words p-4 sm:p-5 flex flex-col justify-start gap-6 rounded-lg ${
        isDark
          ? 'bg-white/[0.02] border border-white/10'
          : style?.paperTone && style.paperTone !== 'white'
          ? 'bg-black/[0.02] border border-black/[0.08]'
          : 'bg-slate-50/70 border border-slate-200'
      }`}
      style={{
        borderColor: `${primaryColor}25`,
      }}
    >
      {/* Avatar Photo */}
      {showPhoto && (
        <div className="flex justify-center mb-1">
          <img
            src={personalInfo.avatarUrl}
            alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
            className={avatarStyleResult.className}
            style={avatarStyleResult.inlineStyle}
          />
        </div>
      )}

      {/* Contact Details */}
      {!isSectionHidden('personal', hiddenSections) && (
        <div className="min-w-0 break-words">
          <h3
            className={`resume-section-header text-xs font-black uppercase tracking-wider ${headerStyleResult.className} min-w-0 break-words`}
            style={{ ...headerStyleResult.inlineStyle, borderColor: `${primaryColor}30` }}
          >
            {getSectionTitle('personal', language, customSectionTitles)}
          </h3>
          <ul className={`space-y-2 text-xs min-w-0 break-words ${mutedColorClass}`}>
            {personalInfo.email && (
              <li className="flex items-center gap-2 break-all min-w-0">
                <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                <span dir="ltr" className="break-all">{personalInfo.email}</span>
              </li>
            )}
            {personalInfo.phone && (
              <li className="flex items-center gap-2 min-w-0">
                <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                <span dir="ltr" className="break-words">{personalInfo.phone}</span>
              </li>
            )}
            {personalInfo.location && (
              <li className="flex items-center gap-2 min-w-0">
                <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                <span className="break-words">{personalInfo.location}</span>
              </li>
            )}
            {personalInfo.website && (
              <li className="flex items-center gap-2 break-all min-w-0">
                <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                <a dir="ltr" href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline break-all">
                  {personalInfo.website.replace(/^https?:\/\//, '')}
                </a>
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Skills Section */}
      {skills && skills.length > 0 && !isSectionHidden('skills', hiddenSections) && (
        <div data-break-id="sidebar-skills" className="resume-card resume-break-avoid min-w-0 break-words">
          <h3
            data-break-id="header-skills"
            className={`resume-section-header text-xs font-black uppercase tracking-wider ${headerStyleResult.className} min-w-0 break-words`}
            style={{ ...headerStyleResult.inlineStyle, borderColor: `${primaryColor}30` }}
          >
            {showIcons && <Code2 className="w-3.5 h-3.5 shrink-0" />}
            <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
          </h3>
          {renderSkillItems(skills, style?.skillDisplay, primaryColor, mutedColorClass, isDark)}
        </div>
      )}

      {/* Languages Section */}
      {languages && languages.length > 0 && !isSectionHidden('languages', hiddenSections) && (
        <div data-break-id="sidebar-languages" className="resume-card resume-break-avoid min-w-0 break-words">
          <h3
            data-break-id="header-languages"
            className={`resume-section-header text-xs font-black uppercase tracking-wider ${headerStyleResult.className} min-w-0 break-words`}
            style={{ ...headerStyleResult.inlineStyle, borderColor: `${primaryColor}30` }}
          >
            {showIcons && <Languages className="w-3.5 h-3.5 shrink-0" />}
            <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
          </h3>
          <div className="space-y-2.5 text-xs min-w-0 break-words">
            {languages.map((lang) => {
              const percent = getLanguageFillPercentage(lang);
              return (
                <div key={lang.id} className="space-y-1 min-w-0">
                  <div className="flex justify-between items-baseline min-w-0">
                    <span className={`font-semibold min-w-0 break-words ${bodyColorClass}`}>{lang.name}</span>
                    <span className={`text-[10px] font-medium shrink-0 ${mutedColorClass}`}>{lang.proficiency}</span>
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
        </div>
      )}
    </aside>
  );

  const renderMainHeader = () => (
    <header
      data-break-id="header-main"
      className={`mb-5 pb-4 border-b ${borderRuleColor} min-w-0 break-words ${
        style?.headerLayout === 'centered'
          ? 'text-center'
          : style?.headerLayout === 'banner'
          ? 'p-5 rounded-2xl text-white shadow-sm'
          : ''
      }`}
      style={
        style?.headerLayout === 'banner'
          ? { backgroundColor: primaryColor }
          : undefined
      }
    >
      {style?.headerLayout === 'split' ? (
        <div className="flex flex-wrap justify-between items-baseline gap-2 min-w-0">
          <h1 className={`text-2xl sm:text-3xl font-black tracking-tight leading-tight break-words ${headingColorClass}`} style={nameInlineStyle}>
            {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
          </h1>
          <p className="text-sm sm:text-base font-bold break-words" style={{ color: primaryColor }}>
            {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
          </p>
        </div>
      ) : (
        <>
          <h1
            className={`text-2xl sm:text-3xl font-black tracking-tight leading-tight break-words ${
              style?.headerLayout === 'banner' ? 'text-white' : headingColorClass
            }`}
            style={nameInlineStyle}
          >
            {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
          </h1>
          <p
            className={`text-sm sm:text-base font-bold mt-1 break-words ${
              style?.headerLayout === 'banner' ? 'text-white/90' : ''
            }`}
            style={style?.headerLayout === 'banner' ? undefined : { color: primaryColor }}
          >
            {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
          </p>
        </>
      )}
      {personalInfo.summary && (
        <p
          className={`mt-3 whitespace-pre-line break-words leading-relaxed ${style?.headerLayout === 'banner' ? 'text-white/90' : bodyColorClass} ${baseTextSize}`}
          style={baseInlineStyle}
        >
          {personalInfo.summary}
        </p>
      )}
    </header>
  );

  // Single Column Mode: Full word layout parity
  if (columnLayoutConfig.mode === 'single') {
    return (
      <div
        dir={dir}
        className={`resume-paper w-full min-h-0 h-auto space-y-5 min-w-0 break-words bg-transparent ${isDark ? 'text-slate-100' : 'text-slate-800'}`}
      >
        <header
          data-break-id="header-main"
          className={`pb-4 border-b ${borderRuleColor} min-w-0 break-words ${
            style?.headerLayout === 'centered'
              ? 'text-center'
              : style?.headerLayout === 'banner'
              ? 'p-5 rounded-2xl text-white shadow-sm'
              : ''
          }`}
          style={
            style?.headerLayout === 'banner'
              ? { backgroundColor: primaryColor }
              : undefined
          }
        >
          <div className={`flex ${style?.headerLayout === 'centered' ? 'flex-col items-center' : 'items-center gap-5'} min-w-0`}>
            {showPhoto && (
              <div className="shrink-0 mb-2">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                  className={avatarStyleResult.className}
                  style={avatarStyleResult.inlineStyle}
                />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h1
                className={`text-2xl sm:text-3xl font-black tracking-tight leading-tight break-words ${
                  style?.headerLayout === 'banner' ? 'text-white' : headingColorClass
                }`}
                style={nameInlineStyle}
              >
                {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
              </h1>
              <p
                className={`text-sm sm:text-base font-bold mt-1 break-words ${
                  style?.headerLayout === 'banner' ? 'text-white/90' : ''
                }`}
                style={style?.headerLayout === 'banner' ? undefined : { color: primaryColor }}
              >
                {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {personalInfo.email && (
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                    <span dir="ltr" className="break-all">{personalInfo.email}</span>
                  </span>
                )}
                {personalInfo.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                    <span dir="ltr">{personalInfo.phone}</span>
                  </span>
                )}
                {personalInfo.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                    <span>{personalInfo.location}</span>
                  </span>
                )}
                {personalInfo.website && (
                  <span className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                    <a dir="ltr" href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline">
                      {personalInfo.website.replace(/^https?:\/\//, '')}
                    </a>
                  </span>
                )}
              </div>
            </div>
          </div>
          {personalInfo.summary && (
            <p
              className={`mt-3 whitespace-pre-line break-words leading-relaxed ${style?.headerLayout === 'banner' ? 'text-white/90' : bodyColorClass} ${baseTextSize}`}
              style={baseInlineStyle}
            >
              {personalInfo.summary}
            </p>
          )}
        </header>

        <div className="space-y-4 min-w-0 break-words">
          {sectionOrder
            .filter((k) => k !== 'personal')
            .map((k) => (
              <React.Fragment key={k}>
                {renderSection(k)}
              </React.Fragment>
            ))}
        </div>
      </div>
    );
  }

  // Multi-Column Layouts (two-left-sidebar, two-right-sidebar, two-equal)
  const isLeftSidebar = columnLayoutConfig.mode === 'two-left-sidebar';
  const isEqual = columnLayoutConfig.mode === 'two-equal';

  const leftSpan = isEqual ? 'col-span-6' : isLeftSidebar ? 'col-span-4' : 'col-span-8';
  const rightSpan = isEqual ? 'col-span-6' : isLeftSidebar ? 'col-span-8' : 'col-span-4';
  const mainSections = sectionOrder.filter((k) => k !== 'personal' && k !== 'skills' && k !== 'languages');

  return (
    <div
      dir={dir}
      className={`resume-paper w-full min-h-0 h-auto grid grid-cols-12 ${columnLayoutConfig.gapClass} min-w-0 break-words bg-transparent ${isDark ? 'text-slate-100' : 'text-slate-800'}`}
    >
      <div className={`${leftSpan} min-w-0`}>
        {isLeftSidebar || isEqual ? (
          renderSidebarContent()
        ) : (
          <main className="min-w-0 break-words flex flex-col justify-start">
            {renderMainHeader()}
            <div className="space-y-4 min-w-0 break-words">
              {mainSections.map((k) => (
                <React.Fragment key={k}>
                  {renderSection(k)}
                </React.Fragment>
              ))}
            </div>
          </main>
        )}
      </div>

      <div
        className={`${rightSpan} min-w-0 ${
          columnLayoutConfig.divider !== 'none'
            ? `ps-4 border-s ${columnLayoutConfig.dividerBorderClass}`
            : ''
        }`}
      >
        {isLeftSidebar || isEqual ? (
          <main className="min-w-0 break-words flex flex-col justify-start">
            {renderMainHeader()}
            <div className="space-y-4 min-w-0 break-words">
              {mainSections.map((k) => (
                <React.Fragment key={k}>
                  {renderSection(k)}
                </React.Fragment>
              ))}
            </div>
          </main>
        ) : (
          renderSidebarContent()
        )}
      </div>
    </div>
  );
};
