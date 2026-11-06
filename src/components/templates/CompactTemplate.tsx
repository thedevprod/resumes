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
  getTextSizes,
  getHeaderStyles,
  getMarginStyle,
  getDensityGap,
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

export const CompactTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#0369a1';
  const dir = getDir(language);

  const isDark = isDarkPaper(style);
  const headingColorClass = isDark ? 'text-white' : 'text-slate-950';
  const bodyColorClass = isDark ? 'text-slate-200' : 'text-slate-800';
  const mutedColorClass = isDark ? 'text-slate-400' : 'text-slate-600';
  const badgeColorClass = isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-200/80 text-slate-800';
  const borderRuleColor = isDark ? 'border-slate-800' : 'border-slate-300';

  const itemGap = getDensityGap(style?.density);
  const { baseTextSize, headingTextSize, baseInlineStyle, headingInlineStyle } = getTextSizes(style);
  const marginStyle = getMarginStyle(style);
  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';
  const photoBorderRadius =
    style?.photoShape === 'square'
      ? 'rounded-none'
      : style?.photoShape === 'rounded'
      ? 'rounded-xl'
      : 'rounded-full';

  const showIcons = style?.showIcons !== false;
  const headerStyleResult = getHeaderStyles(
    { ...style, headerStyle: style?.headerStyle || 'underlined', headerLineThickness: 'thin' },
    primaryColor
  );
  const cardClassName = getCardClasses(style?.cardStyle, undefined, isDark);

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-3 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5 min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Briefcase className="w-3.5 h-3.5 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <span className={`font-bold text-xs min-w-0 break-words ${headingColorClass}`}>
                      {exp.position} <span className="font-bold min-w-0 break-words" style={{ color: primaryColor }}>• {exp.company}</span>
                    </span>
                    <span className={`text-[10px] font-semibold shrink-0 ${mutedColorClass}`}>
                      {exp.startDate} – {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                      {exp.location && ` | ${exp.location}`}
                    </span>
                  </div>
                  {exp.description && (
                    <p
                      className={`whitespace-pre-line text-xs mt-0.5 break-words ${bodyColorClass}`}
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
          <section key="education" data-section-key="education" className="mb-3 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5 min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-3.5 h-3.5 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`flex justify-between items-baseline flex-wrap gap-1 min-w-0 break-words ${cardClassName}`}>
                  <div className="min-w-0 break-words">
                    <span className={`font-bold text-xs min-w-0 break-words ${headingColorClass}`}>
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </span>
                    <div className="text-[11px] font-semibold min-w-0 break-words" style={{ color: primaryColor }}>{edu.institution}</div>
                  </div>
                  <span className={`text-[10px] font-semibold shrink-0 ${mutedColorClass}`}>
                    {edu.startDate} – {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                  </span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'skills':
        if (!skills || skills.length === 0) return null;
        return (
          <section key="skills" data-section-key="skills" data-break-id="section-skills" className="mb-3 resume-section resume-card resume-break-avoid min-w-0 break-words">
            <h2
              data-break-id="header-skills"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5 min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Code2 className="w-3.5 h-3.5 shrink-0" />}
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
          <section key="languages" data-section-key="languages" className="mb-3 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-languages"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5 min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Languages className="w-3.5 h-3.5 shrink-0" />}
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="flex flex-wrap gap-2 text-xs min-w-0 break-words">
              {languages.map((l) => (
                <div key={l.id} data-break-id={`lang-${l.id}`} className={`px-2 py-0.5 rounded border text-[11px] font-medium break-words ${cardClassName}`}>
                  <span className={`font-bold ${headingColorClass}`}>{l.name}</span>: <span className={mutedColorClass}>{l.proficiency}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" data-section-key="projects" className="mb-3 resume-section min-w-0 break-words">
            <h2
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5 min-w-0 break-words`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-3.5 h-3.5 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                  <div className="flex justify-between items-baseline min-w-0">
                    <span className={`font-bold text-xs flex items-center gap-1.5 min-w-0 break-words ${headingColorClass}`}>
                      <span className="min-w-0 break-words">{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-400 font-semibold shrink-0">
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </span>
                  </div>
                  {proj.description && (
                    <p className={`text-xs mt-0.5 break-words ${bodyColorClass}`} style={baseInlineStyle}>{proj.description}</p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className={`text-[10px] font-semibold mt-1 min-w-0 break-words ${mutedColorClass}`}>
                      {proj.technologies.join(' • ')}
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
          <div key="custom" className="space-y-3 min-w-0 break-words">
            {customSections.map((section) => (
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-3 resume-section min-w-0 break-words">
                <h2
                  data-break-id={`header-custom-${section.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5 min-w-0 break-words`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-3.5 h-3.5 shrink-0" />}
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`resume-card resume-break-avoid min-w-0 break-words ${cardClassName}`}>
                      <div className="flex justify-between items-baseline text-xs min-w-0">
                        <span className={`font-bold min-w-0 break-words ${headingColorClass}`}>{item.title}</span>
                        {item.date && <span className={`text-[10px] font-semibold shrink-0 ${mutedColorClass}`}>{item.date}</span>}
                      </div>
                      {item.description && (
                        <p className={`text-xs mt-0.5 break-words ${bodyColorClass}`} style={baseInlineStyle}>{item.description}</p>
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
    <div dir={dir} className={`resume-paper w-full min-h-[297mm] min-w-0 break-words bg-transparent box-border text-start ${isDark ? 'text-slate-100' : 'text-slate-800'}`} style={marginStyle}>
      {/* Dense Single-Line Header */}
      <header
        data-break-id="header-main"
        className={`border-b-2 pb-2.5 mb-3 flex items-center justify-between gap-4 min-w-0 break-words ${
          style?.headerLayout === 'centered'
            ? 'flex-col text-center justify-center'
            : style?.headerLayout === 'banner'
            ? 'p-3 rounded-lg text-white'
            : ''
        }`}
        style={{
          borderColor: primaryColor,
          ...(style?.headerLayout === 'banner' ? { backgroundColor: primaryColor } : {}),
        }}
      >
        <div className="flex items-center gap-4 min-w-0">
          {showPhoto && (
            <img
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
              className={`w-14 h-14 object-cover border shrink-0 ${photoBorderRadius}`}
              style={{ borderColor: primaryColor }}
            />
          )}
          <div className="min-w-0 break-words">
            <h1 className={`text-xl sm:text-2xl font-black tracking-tight leading-tight break-words ${
              style?.headerLayout === 'banner' ? 'text-white' : headingColorClass
            }`}>
              {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
            </h1>
            <p className="text-xs font-bold break-words" style={style?.headerLayout === 'banner' ? undefined : { color: primaryColor }}>
              {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
            </p>
          </div>
        </div>

        {/* Condensed Contact List */}
        <div className={`text-[11px] font-medium flex flex-wrap gap-x-3 gap-y-1 justify-end max-w-xs text-end min-w-0 break-words ${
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
      </header>

      {personalInfo.summary && (
        <div
          className={`mb-3 text-xs leading-relaxed p-2 rounded border whitespace-pre-line break-words ${
            isDark ? 'bg-slate-800/40 border-slate-700 text-slate-200' : 'bg-slate-100/70 border-slate-300 text-slate-800'
          }`}
          style={baseInlineStyle}
        >
          {personalInfo.summary}
        </div>
      )}

      {/* Render sections in user order */}
      <div className="space-y-2 min-w-0 break-words">
        {sectionOrder
          .filter((k) => k !== 'personal')
          .map((k) => renderSection(k))}
      </div>
    </div>
  );
};
