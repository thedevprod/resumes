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
  Award,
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

export const ExecutiveTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#0f172a'; // Corporate Dark Slate default
  const accentColor = style?.accentColor || '#0284c7';
  const dir = getDir(language);

  const itemGap = getDensityGap(style?.density);
  const { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle } = getTextSizes(style);
  const marginStyle = getMarginStyle(style);

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';
  const photoBorderRadius =
    style?.photoShape === 'square'
      ? 'rounded-none'
      : style?.photoShape === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-full';

  const showIcons = style?.showIcons !== false;
  const headerStyleResult = getHeaderStyles(style, primaryColor);

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-5 resume-section">
            <h2
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Briefcase className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className="relative border-s-2 ps-3.5 resume-card resume-break-avoid" style={{ borderColor: `${primaryColor}25` }}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <h3 className="font-bold text-slate-950 text-sm tracking-tight">{exp.position}</h3>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-200/80 text-slate-800">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : language === 'fr' ? 'Présent' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-700 font-medium mb-1">
                    <span className="font-bold uppercase tracking-wider text-[11px]" style={{ color: primaryColor }}>
                      {exp.company}
                    </span>
                    {exp.location && <span>{exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p
                      className={`text-slate-800 whitespace-pre-line ${baseTextSize}`}
                      style={baseInlineStyle}
                    >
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
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className="relative border-s-2 ps-3.5 resume-card resume-break-avoid" style={{ borderColor: `${primaryColor}25` }}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <h3 className="font-bold text-slate-950 text-sm">
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </h3>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-200/80 text-slate-800">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-700 mb-0.5" style={{ color: primaryColor }}>
                    {edu.institution}
                  </div>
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
            <h2 className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`} style={headerStyleResult.inlineStyle}>
              {showIcons && <Award className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="p-2 rounded-lg border border-slate-200/90 bg-slate-50/50 flex flex-col justify-between"
                >
                  <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                    <span>{skill.name}</span>
                    {skill.level && <span className="text-[10px] text-slate-500 font-normal">{skill.level}/5</span>}
                  </div>
                  {skill.level && (
                    <div className="w-full bg-slate-200 rounded-full h-1 mt-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${(skill.level / 5) * 100}%`, backgroundColor: primaryColor }}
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
          <section key="languages" data-section-key="languages" className="mb-5 resume-section">
            <h2 className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`} style={headerStyleResult.inlineStyle}>
              {showIcons && <Languages className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {languages.map((lang) => {
                const percent = getLanguageFillPercentage(lang);
                return (
                  <div key={lang.id} data-break-id={`lang-${lang.id}`} className="p-2.5 rounded-lg border border-slate-200 bg-white space-y-1 resume-card resume-break-avoid">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-800">{lang.name}</span>
                      <span className="text-slate-500 text-[11px] font-semibold">{lang.proficiency}</span>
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
            <h2 className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`} style={headerStyleResult.inlineStyle}>
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className="border-s-2 ps-3.5 resume-card resume-break-avoid" style={{ borderColor: `${primaryColor}25` }}>
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <span>{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-600">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </h3>
                  </div>
                  {proj.description && (
                    <p className={`text-slate-700 mt-1 ${baseTextSize}`}>{proj.description}</p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {proj.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700"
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
          <div key="custom" className="space-y-4">
            {customSections.map((section) => (
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-5 resume-section">
                <h2 className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`} style={headerStyleResult.inlineStyle}>
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className="border-s-2 ps-3.5 resume-card resume-break-avoid" style={{ borderColor: `${primaryColor}25` }}>
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-bold text-slate-950 text-sm">{item.title}</span>
                        {item.date && (
                          <span className="text-xs font-semibold text-slate-500">{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className="text-xs font-semibold text-slate-600 mb-1">{item.subtitle}</div>
                      )}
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
    <div dir={dir} className="resume-paper w-full min-h-[297mm] bg-white text-slate-800 shadow-md">
      {/* Executive Header Banner */}
      <header
        className="px-8 py-7 border-b"
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          borderBottomColor: `${primaryColor}50`,
        }}
      >
        <div className="flex items-center justify-between gap-6 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-5">
            {showPhoto && (
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={`w-24 h-24 object-cover border-2 shadow-md ${photoBorderRadius}`}
                style={{ borderColor: '#ffffff' }}
              />
            )}
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
              </h1>
              <p
                className="text-sm sm:text-base font-bold tracking-wide mt-1 text-blue-300 uppercase"
                style={{ color: '#93c5fd' }}
              >
                {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي والقيادي' : 'Executive Leadership')}
              </p>
            </div>
          </div>

          {/* Quick Contact Box */}
          <div className="text-xs space-y-1.5 text-slate-300 sm:text-end">
            {personalInfo.email && (
              <div className="flex items-center gap-2 sm:justify-end">
                <Mail className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2 sm:justify-end">
                <Phone className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                <span dir="ltr">{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2 sm:justify-end">
                <MapPin className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-2 sm:justify-end">
                <Globe className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                <span>{personalInfo.website.replace(/^https?:\/\//, '')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Executive Summary Quote Callout */}
        {personalInfo.summary && (
          <div className="mt-4 pt-4 border-t border-slate-700/80 text-xs sm:text-sm text-slate-300 italic" style={baseInlineStyle}>
            "{personalInfo.summary}"
          </div>
        )}
      </header>

      {/* Main Body */}
      <main style={marginStyle}>
        <div className="space-y-4">
          {sectionOrder
            .filter((key) => key !== 'personal')
            .map((key) => renderSection(key))}
        </div>
      </main>
    </div>
  );
};

