import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink, Briefcase, GraduationCap, Code2, Languages, FolderGit2, Sparkles } from 'lucide-react';
import { getDir } from '@/lib/utils/fonts';
import {
  getSectionTitle,
  isSectionHidden,
  getDensityGap,
  getTextSizes,
  getHeaderStyles,
  getMarginStyle,
} from '@/lib/utils/templateHelpers';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

export const ClassicTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#1e40af';
  const dir = getDir(language);

  const itemGap = getDensityGap(style?.density);
  const { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle } = getTextSizes(
    style?.fontSize,
    style?.headingSize,
    style?.customFontSizePx,
    style?.customHeadingSizePx
  );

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
          <section key="experience" className="mb-5">
            <h2
              className={`${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Briefcase className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} className="relative">
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-950 text-sm">{exp.position}</span>
                    <span className="text-xs text-slate-700 font-semibold">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-700 mb-1">
                    <span className="font-bold" style={{ color: primaryColor }}>{exp.company}</span>
                    {exp.location && <span className="font-medium text-slate-600">{exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p className={`text-slate-800 whitespace-pre-line leading-relaxed ${baseTextSize}`} style={baseInlineStyle}>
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
          <section key="education" className="mb-5">
            <h2
              className={`${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-950 text-sm">
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </span>
                    <span className="text-xs text-slate-700 font-semibold">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-700 mb-1" style={{ color: primaryColor }}>
                    {edu.institution}
                  </div>
                  {edu.description && (
                    <p className={`text-slate-800 whitespace-pre-line ${baseTextSize}`} style={baseInlineStyle}>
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
          <section key="skills" className="mb-5">
            <h2
              className={`${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Code2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="flex flex-wrap gap-2 text-xs">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-2.5 py-1 rounded bg-slate-100 text-slate-900 border border-slate-300 font-bold"
                >
                  {skill.name}
                  {skill.level && <span className="ms-1 text-slate-600 font-semibold">({skill.level}/5)</span>}
                </span>
              ))}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" className="mb-5">
            <h2
              className={`${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Languages className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="flex flex-wrap gap-4 text-xs">
              {languages.map((lang) => (
                <div key={lang.id} className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-950">{lang.name}:</span>
                  <span className="text-slate-700 font-medium">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" className="mb-5">
            <h2
              className={`${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-950 text-sm flex items-center gap-1.5">
                      <span>{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-blue-700 hover:text-blue-900 font-semibold">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </span>
                  </div>
                  {proj.description && (
                    <p className={`text-slate-800 mt-0.5 leading-relaxed ${baseTextSize}`} style={baseInlineStyle}>
                      {proj.description}
                    </p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {proj.technologies.map((tech, idx) => (
                        <span key={idx} className="text-[10px] text-slate-700 font-bold px-1.5 py-0.2 rounded bg-slate-100 border border-slate-200">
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
          <div key="custom" className="space-y-4">
            {customSections.map((section) => (
              <section key={section.id} className="mb-5">
                <h2
                  className={`${headingTextSize} ${headerStyleResult.className}`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id}>
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-bold text-slate-950 text-sm">{item.title}</span>
                        {item.date && (
                          <span className="text-xs text-slate-700 font-semibold">{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className="text-xs font-bold text-slate-700 mb-0.5">{item.subtitle}</div>
                      )}
                      {item.description && (
                        <p className={`text-slate-800 whitespace-pre-line leading-relaxed ${baseTextSize}`} style={baseInlineStyle}>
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
      className="resume-paper w-full min-h-[297mm] bg-white text-slate-900 shadow-md"
      style={marginStyle}
    >
      {/* Centered Classic Header */}
      <header className="text-center pb-5 mb-5 border-b-2 border-slate-300">
        {showPhoto && (
          <div className="flex justify-center mb-3">
            <img
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName}
              className={`w-24 h-24 object-cover border-2 shadow-sm ${photoBorderRadius}`}
              style={{ borderColor: primaryColor }}
            />
          </div>
        )}
        <h1 className="text-3xl font-black text-slate-950 tracking-tight">
          {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
        </h1>
        <p className="text-sm font-bold tracking-wide uppercase mt-1" style={{ color: primaryColor }}>
          {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
        </p>

        {/* Contact Line */}
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-xs text-slate-800 font-medium mt-3">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-slate-700 shrink-0" />
              <span>{personalInfo.email}</span>
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-slate-700 shrink-0" />
              <span dir="ltr">{personalInfo.phone}</span>
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-700 shrink-0" />
              <span>{personalInfo.location}</span>
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-slate-700 shrink-0" />
              <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline font-semibold text-blue-700">
                {personalInfo.website.replace(/^https?:\/\//, '')}
              </a>
            </span>
          )}
        </div>

        {personalInfo.summary && (
          <p className={`mt-3 text-slate-800 max-w-2xl mx-auto italic leading-relaxed ${baseTextSize}`} style={baseInlineStyle}>
            {personalInfo.summary}
          </p>
        )}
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
