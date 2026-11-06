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

export const ExecutiveTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#0f172a'; // Corporate Dark Slate default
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

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';
  const photoBorderRadius =
    style?.photoShape === 'square'
      ? 'rounded-none'
      : style?.photoShape === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-full';

  const showIcons = style?.showIcons !== false;
  const headerStyleResult = getHeaderStyles(style, primaryColor);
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
              {showIcons && <Briefcase className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`} style={{ borderColor: `${primaryColor}35` }}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <h3 className={`font-bold text-sm tracking-tight min-w-0 break-words ${headingColorClass}`}>{exp.position}</h3>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${badgeColorClass}`}>
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : language === 'fr' ? 'Présent' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className={`flex justify-between text-xs font-medium mb-1 min-w-0 break-words ${mutedColorClass}`}>
                    <span className="font-bold uppercase tracking-wider text-[11px] min-w-0 break-words" style={{ color: primaryColor }}>
                      {exp.company}
                    </span>
                    {exp.location && <span className="shrink-0">{exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p
                      className={`whitespace-pre-line break-words ${baseTextSize} ${bodyColorClass}`}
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
          <section key="education" data-section-key="education" className="mb-5 resume-section min-w-0 break-words">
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
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`} style={{ borderColor: `${primaryColor}35` }}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <h3 className={`font-bold text-sm min-w-0 break-words ${headingColorClass}`}>
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </h3>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${badgeColorClass}`}>
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1 min-w-0 break-words" style={{ color: primaryColor }}>
                    {edu.institution}
                  </div>
                  {edu.description && (
                    <p
                      className={`whitespace-pre-line break-words ${baseTextSize} ${bodyColorClass}`}
                      style={baseInlineStyle}
                    >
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
              {showIcons && <Code2 className="w-4 h-4 shrink-0" />}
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
              {showIcons && <Languages className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0 break-words">
              {languages.map((lang) => {
                const percent = getLanguageFillPercentage(lang);
                return (
                  <div key={lang.id} data-break-id={`lang-${lang.id}`} className={`space-y-1 resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`} style={{ borderColor: `${primaryColor}35` }}>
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
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`} style={{ borderColor: `${primaryColor}35` }}>
                  <div className="flex justify-between items-center min-w-0">
                    <h3 className={`font-bold text-sm flex items-center gap-1.5 min-w-0 break-words ${headingColorClass}`}>
                      <span className="min-w-0 break-words">{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-400 font-semibold shrink-0">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </h3>
                  </div>
                  {proj.description && (
                    <p
                      className={`mt-1 break-words ${baseTextSize} ${bodyColorClass}`}
                      style={baseInlineStyle}
                    >
                      {proj.description}
                    </p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5 min-w-0 break-words">
                      {proj.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full break-words ${badgeColorClass}`}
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
          <div key="custom" className="space-y-4 min-w-0 break-words">
            {customSections.map((section) => (
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-5 resume-section min-w-0 break-words">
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
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`} style={{ borderColor: `${primaryColor}35` }}>
                      <div className="flex justify-between items-baseline flex-wrap min-w-0">
                        <span className={`font-bold text-sm min-w-0 break-words ${headingColorClass}`}>{item.title}</span>
                        {item.date && (
                          <span className={`text-xs font-semibold shrink-0 ${mutedColorClass}`}>{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className={`text-xs font-semibold mb-1 min-w-0 break-words ${mutedColorClass}`}>{item.subtitle}</div>
                      )}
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

  const isBanner = style?.headerLayout === 'banner' || !style?.headerLayout;

  return (
    <div dir={dir} className={`resume-paper w-full min-h-[297mm] min-w-0 break-words bg-transparent ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
      {/* Executive Header Banner */}
      <header
        data-break-id="header-main"
        className={`px-8 py-7 border-b min-w-0 break-words ${
          style?.headerLayout === 'centered'
            ? 'text-center'
            : ''
        }`}
        style={{
          backgroundColor: isBanner ? (primaryColor === '#000000' || primaryColor === '#0f172a' ? '#0f172a' : primaryColor) : undefined,
          color: isBanner ? '#ffffff' : undefined,
          borderBottomColor: `${primaryColor}50`,
        }}
      >
        <div className="flex items-center justify-between gap-6 flex-wrap sm:flex-nowrap min-w-0">
          <div className="flex items-center gap-5 min-w-0">
            {showPhoto && (
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={`w-24 h-24 object-cover border-2 shadow-md shrink-0 ${photoBorderRadius}`}
                style={{ borderColor: '#ffffff' }}
              />
            )}
            <div className="min-w-0 break-words">
              <h1 className={`text-2xl sm:text-3xl font-black tracking-tight leading-tight break-words ${
                isBanner ? 'text-white' : headingColorClass
              }`}>
                {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
              </h1>
              <p
                className={`text-sm sm:text-base font-bold tracking-wide mt-1 uppercase break-words ${
                  isBanner ? 'text-white/90' : ''
                }`}
                style={isBanner ? undefined : { color: primaryColor }}
              >
                {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي والقيادي' : 'Executive Leadership')}
              </p>
            </div>
          </div>

          {/* Quick Contact Box */}
          <div className={`text-xs space-y-1.5 min-w-0 break-words sm:text-end ${isBanner ? 'text-slate-200' : mutedColorClass}`}>
            {personalInfo.email && (
              <div className="flex items-center gap-2 sm:justify-end min-w-0 break-all">
                {showIcons && <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: isBanner ? '#ffffff' : primaryColor }} />}
                <span className="break-all">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2 sm:justify-end min-w-0">
                {showIcons && <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: isBanner ? '#ffffff' : primaryColor }} />}
                <span dir="ltr" className="break-words">{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2 sm:justify-end min-w-0">
                {showIcons && <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: isBanner ? '#ffffff' : primaryColor }} />}
                <span className="break-words">{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-2 sm:justify-end min-w-0 break-all">
                {showIcons && <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: isBanner ? '#ffffff' : primaryColor }} />}
                <span className="break-all">{personalInfo.website.replace(/^https?:\/\//, '')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Executive Summary Quote Callout */}
        {personalInfo.summary && (
          <div
            className={`mt-4 pt-4 border-t text-xs sm:text-sm italic break-words ${
              isBanner ? 'border-slate-700/80 text-slate-200' : `${borderRuleColor} ${bodyColorClass}`
            }`}
            style={baseInlineStyle}
          >
            "{personalInfo.summary}"
          </div>
        )}
      </header>

      {/* Main Body */}
      <main style={marginStyle} className="min-w-0 break-words">
        <div className="space-y-4 min-w-0 break-words">
          {sectionOrder
            .filter((key) => key !== 'personal')
            .map((key) => renderSection(key))}
        </div>
      </main>
    </div>
  );
};
