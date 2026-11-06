'use client';

import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
  BookOpen,
  GraduationCap,
  Languages as LangIcon,
  FolderGit2,
  Sparkles,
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

export const ElegantTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#4338ca';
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <BookOpen className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <span className={`font-bold text-sm tracking-tight min-w-0 break-words ${headingColorClass}`}>{exp.position}</span>
                    <span className={`text-xs font-serif italic shrink-0 ${mutedColorClass}`}>
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs my-0.5 min-w-0 break-words">
                    <span className="font-semibold italic min-w-0 break-words" style={{ color: primaryColor }}>
                      {exp.company}
                    </span>
                    {exp.location && <span className={`font-serif shrink-0 ${mutedColorClass}`}>{exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p className={`whitespace-pre-line mt-1 break-words ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <span className={`font-bold text-sm min-w-0 break-words ${headingColorClass}`}>
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </span>
                    <span className={`text-xs font-serif italic shrink-0 ${mutedColorClass}`}>
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs italic my-0.5 min-w-0 break-words" style={{ color: primaryColor }}>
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest min-w-0 break-words`}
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest min-w-0 break-words`}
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
                    <div className="flex justify-between items-center text-xs font-serif font-bold min-w-0">
                      <span className={`min-w-0 break-words ${headingColorClass}`}>{lang.name}</span>
                      <span className={`text-[11px] font-sans font-semibold shrink-0 ${mutedColorClass}`}>{lang.proficiency}</span>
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex justify-between items-center min-w-0">
                    <span className={`font-bold font-serif text-sm flex items-center gap-1.5 min-w-0 break-words ${headingColorClass}`}>
                      <span className="min-w-0 break-words">{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 font-semibold shrink-0">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </span>
                  </div>
                  {proj.description && (
                    <p className={`mt-1 font-serif text-xs break-words ${bodyColorClass}`} style={baseInlineStyle}>
                      {proj.description}
                    </p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5 min-w-0 break-words">
                      {proj.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className={`text-[10px] font-sans px-2 py-0.5 rounded break-words ${badgeColorClass}`}
                        >
                          {tech}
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
              <section key={sec.id} data-section-key={`custom-${sec.id}`} className="mb-6 resume-section min-w-0 break-words">
                <h2
                  data-break-id={`header-custom-${sec.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest min-w-0 break-words`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{sec.title}</span>
                </h2>
                <div className={itemGap}>
                  {sec.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                      <div className="flex justify-between items-baseline min-w-0">
                        <span className={`font-bold text-sm font-serif min-w-0 break-words ${headingColorClass}`}>{item.title}</span>
                        {item.date && <span className={`text-xs font-serif italic shrink-0 ${mutedColorClass}`}>{item.date}</span>}
                      </div>
                      {item.subtitle && (
                        <div className={`text-xs font-semibold italic mt-0.5 min-w-0 break-words ${mutedColorClass}`}>{item.subtitle}</div>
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
      {/* Centered Symmetrical Header */}
      <header
        data-break-id="header-main"
        className={`text-center mb-6 pb-4 border-b-2 ${borderRuleColor} min-w-0 break-words ${
          style?.headerLayout === 'banner'
            ? 'p-4 rounded-xl text-white'
            : ''
        }`}
        style={style?.headerLayout === 'banner' ? { backgroundColor: primaryColor } : undefined}
      >
        {showPhoto && (
          <div className="flex justify-center mb-3">
            <img
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
              className={`w-20 h-20 object-cover shadow-sm ring-2 ${isDark ? 'ring-slate-700' : 'ring-slate-200'} shrink-0 ${photoBorderRadius}`}
            />
          </div>
        )}
        <h1 className={`text-3xl sm:text-4xl font-serif font-black tracking-wide uppercase break-words ${
          style?.headerLayout === 'banner' ? 'text-white' : headingColorClass
        }`}>
          {personalInfo.fullName}
        </h1>
        <div
          className={`text-xs sm:text-sm font-serif italic font-bold tracking-widest uppercase mt-1 break-words ${
            style?.headerLayout === 'banner' ? 'text-white/90' : ''
          }`}
          style={style?.headerLayout === 'banner' ? undefined : { color: primaryColor }}
        >
          {personalInfo.jobTitle}
        </div>

        {/* Ornate Divider with Diamond */}
        <div className={`flex items-center justify-center gap-3 my-2 ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
          <div className={`h-px w-16 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`} />
          <span className="text-[10px]">✦</span>
          <div className={`h-px w-16 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`} />
        </div>

        {/* Contact Links */}
        <div className={`flex flex-wrap items-center justify-center gap-4 text-xs font-serif min-w-0 break-words ${
          style?.headerLayout === 'banner' ? 'text-white/90' : mutedColorClass
        }`}>
          {personalInfo.email && (
            <span className="flex items-center gap-1.5 break-all min-w-0">
              <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: style?.headerLayout === 'banner' ? '#ffffff' : primaryColor }} />
              <span className="break-all">{personalInfo.email}</span>
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1.5 min-w-0">
              <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: style?.headerLayout === 'banner' ? '#ffffff' : primaryColor }} />
              <span dir="ltr" className="break-words">{personalInfo.phone}</span>
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: style?.headerLayout === 'banner' ? '#ffffff' : primaryColor }} />
              <span className="break-words">{personalInfo.location}</span>
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1.5 break-all min-w-0">
              <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: style?.headerLayout === 'banner' ? '#ffffff' : primaryColor }} />
              <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline break-all">
                {personalInfo.website.replace(/^https?:\/\//, '')}
              </a>
            </span>
          )}
        </div>

        {/* Summary Quote */}
        {personalInfo.summary && (
          <p className={`mt-3 text-xs sm:text-sm italic max-w-2xl mx-auto font-serif leading-relaxed whitespace-pre-line break-words ${
            style?.headerLayout === 'banner' ? 'text-white/95' : bodyColorClass
          }`}>
            "{personalInfo.summary}"
          </p>
        )}
      </header>

      {/* Ordered Sections */}
      <div className="min-w-0 break-words space-y-4">{sectionOrder.map((secKey) => renderSection(secKey))}</div>
    </div>
  );
};
