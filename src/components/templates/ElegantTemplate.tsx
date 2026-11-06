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
  Award,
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
  const cardClassName = getCardClasses(style?.cardStyle, 'pb-3 border-b border-slate-200/60 last:border-0 resume-card resume-break-avoid');

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-6 resume-section">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <BookOpen className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={cardClassName}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-950 text-sm tracking-tight">{exp.position}</span>
                    <span className="text-xs text-slate-600 font-serif italic">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-700 my-0.5">
                    <span className="font-semibold italic" style={{ color: primaryColor }}>
                      {exp.company}
                    </span>
                    {exp.location && <span className="text-slate-500 font-serif">{exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p className={`text-slate-800 whitespace-pre-line mt-1 ${baseTextSize}`} style={baseInlineStyle}>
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
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={cardClassName}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-950 text-sm">{edu.degree}</span>
                    <span className="text-xs text-slate-600 font-serif italic">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700 italic mt-0.5">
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
          <section key="skills" data-section-key="skills" data-break-id="section-skills" className="mb-6 resume-section resume-card resume-break-avoid">
            <h2
              data-break-id="header-skills"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Award className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="mt-2">
              {renderSkillItems(skills, style?.skillDisplay, primaryColor, 'font-serif text-slate-800')}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" data-section-key="languages" className="mb-6 resume-section">
            <h2
              data-break-id="header-languages"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <LangIcon className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {languages.map((lang) => {
                const percent = getLanguageFillPercentage(lang);
                return (
                  <div key={lang.id} data-break-id={`lang-${lang.id}`} className={`p-2.5 rounded-lg border border-slate-200/80 bg-white space-y-1 ${cardClassName}`}>
                    <div className="flex justify-between items-center text-xs font-serif">
                      <span className="font-bold text-slate-900">{lang.name}</span>
                      <span className="text-slate-600 italic">{lang.proficiency}</span>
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
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={cardClassName}>
                  <div className="flex items-center justify-between flex-wrap">
                    <span className="font-bold text-slate-950 text-sm font-serif">{proj.title}</span>
                    {proj.url && (
                      <span className="text-[11px] text-indigo-700 flex items-center gap-1">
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
                  data-break-id={`header-custom-${sec.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} tracking-widest`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{sec.title}</span>
                </h2>
                <div className={itemGap}>
                  {sec.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={cardClassName}>
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-slate-950 text-sm font-serif">{item.title}</span>
                        {item.date && <span className="text-xs text-slate-600 font-serif italic">{item.date}</span>}
                      </div>
                      {item.subtitle && (
                        <div className="text-xs font-semibold text-slate-700 italic mt-0.5">{item.subtitle}</div>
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
      {/* Centered Symmetrical Header */}
      <header
        data-break-id="header-main"
        className={`text-center mb-6 pb-4 border-b-2 border-slate-200 ${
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
              className={`w-20 h-20 object-cover shadow-sm ring-2 ring-slate-200 ${photoBorderRadius}`}
            />
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-wide text-slate-950 uppercase">
          {personalInfo.fullName}
        </h1>
        <div
          className="text-xs sm:text-sm font-serif italic font-bold tracking-widest uppercase mt-1"
          style={{ color: primaryColor }}
        >
          {personalInfo.jobTitle}
        </div>

        {/* Ornate Divider with Diamond */}
        <div className="flex items-center justify-center gap-3 my-2 text-slate-400">
          <div className="h-px w-16 bg-slate-300" />
          <span className="text-[10px]">✦</span>
          <div className="h-px w-16 bg-slate-300" />
        </div>

        {/* Contact Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 font-serif">
          {personalInfo.email && (
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              <span>{personalInfo.email}</span>
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              <span>{personalInfo.phone}</span>
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              <span>{personalInfo.location}</span>
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>{personalInfo.website}</span>
            </span>
          )}
        </div>

        {/* Summary Quote */}
        {personalInfo.summary && (
          <p className="mt-3 text-xs sm:text-sm text-slate-700 italic max-w-2xl mx-auto font-serif leading-relaxed">
            "{personalInfo.summary}"
          </p>
        )}
      </header>

      {/* Ordered Sections */}
      <div>{sectionOrder.map((secKey) => renderSection(secKey))}</div>
    </div>
  );
};

