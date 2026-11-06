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
  const cardClassName = getCardClasses(style?.cardStyle, 'resume-card resume-break-avoid');

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-3 resume-section">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Briefcase className="w-3.5 h-3.5 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={cardClassName}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <span className="font-bold text-slate-950 text-xs">
                      {exp.position} <span className="font-bold" style={{ color: primaryColor }}>• {exp.company}</span>
                    </span>
                    <span className="text-[10px] text-slate-700 font-semibold">
                      {exp.startDate} – {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                      {exp.location && ` | ${exp.location}`}
                    </span>
                  </div>
                  {exp.description && (
                    <p
                      className={`text-slate-800 whitespace-pre-line text-xs mt-0.5`}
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
          <section key="education" data-section-key="education" className="mb-3 resume-section">
            <h2
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-3.5 h-3.5 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`flex justify-between items-baseline flex-wrap gap-1 ${cardClassName}`}>
                  <div>
                    <span className="font-bold text-slate-950 text-xs">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </span>
                    <span className="text-xs text-slate-800 font-medium"> — {edu.institution}</span>
                  </div>
                  <span className="text-[10px] text-slate-700 font-semibold">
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
          <section key="skills" data-section-key="skills" data-break-id="section-skills" className="mb-3 resume-section resume-card resume-break-avoid">
            <h2
              data-break-id="header-skills"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Code2 className="w-3.5 h-3.5 shrink-0" />}
              <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
            </h2>
            <div className="mt-1">
              {renderSkillItems(skills, style?.skillDisplay, primaryColor)}
            </div>
          </section>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <section key="languages" data-section-key="languages" className="mb-3 resume-section">
            <h2
              data-break-id="header-languages"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Languages className="w-3.5 h-3.5 shrink-0" />}
              <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {languages.map((l) => {
                const percent = getLanguageFillPercentage(l);
                return (
                  <div key={l.id} data-break-id={`lang-${l.id}`} className={`p-1.5 rounded border border-slate-200 space-y-0.5 ${cardClassName}`}>
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-bold text-slate-900">{l.name}</span>
                      <span className="text-slate-600 font-medium">{l.proficiency}</span>
                    </div>
                    <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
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
          <section key="projects" data-section-key="projects" className="mb-3 resume-section">
            <h2
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-3.5 h-3.5 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={cardClassName}>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-950 text-xs">{proj.title}</span>
                    {proj.url && (
                      <a href={proj.url} target="_blank" rel="noreferrer" className="text-blue-700 font-semibold">
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {proj.technologies && proj.technologies.length > 0 && (
                      <span className="text-[10px] text-slate-700 font-semibold ms-1">
                        [{proj.technologies.join(', ')}]
                      </span>
                    )}
                  </div>
                  {proj.description && (
                    <p className="text-xs text-slate-800" style={baseInlineStyle}>{proj.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'custom':
        if (!customSections || customSections.length === 0) return null;
        return (
          <div key="custom" className="space-y-3">
            {customSections.map((section) => (
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-3 resume-section">
                <h2
                  data-break-id={`header-custom-${section.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} mb-1.5 pb-0.5`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-3.5 h-3.5 shrink-0" />}
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={cardClassName}>
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="font-bold text-slate-950">{item.title}</span>
                        {item.date && <span className="text-[10px] text-slate-700 font-semibold">{item.date}</span>}
                      </div>
                      {item.description && (
                        <p className="text-xs text-slate-800" style={baseInlineStyle}>{item.description}</p>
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
    <div dir={dir} className="resume-paper w-full min-h-[297mm] bg-white text-slate-800 shadow-md" style={marginStyle}>
      {/* Dense Single-Line Header */}
      <header
        data-break-id="header-main"
        className={`border-b-2 pb-2.5 mb-3 flex items-center justify-between gap-4 ${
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
        <div className="flex items-center gap-4">
          {showPhoto && (
            <img
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
              className={`w-14 h-14 object-cover border ${photoBorderRadius}`}
              style={{ borderColor: primaryColor }}
            />
          )}
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-tight">
              {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
            </h1>
            <p className="text-xs font-bold" style={{ color: primaryColor }}>
              {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
            </p>
          </div>
        </div>

        {/* Condensed Contact List */}
        <div className="text-[11px] text-slate-700 font-medium flex flex-wrap gap-x-3 gap-y-1 justify-end max-w-xs text-end">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3 text-slate-700" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3 text-slate-700" />
              <span dir="ltr">{personalInfo.phone}</span>
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-700" />
              {personalInfo.location}
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-slate-700" />
              {personalInfo.website.replace(/^https?:\/\//, '')}
            </span>
          )}
        </div>
      </header>

      {personalInfo.summary && (
        <div
          className="mb-3 text-xs text-slate-800 leading-relaxed bg-slate-100/70 p-2 rounded border border-slate-300"
          style={baseInlineStyle}
        >
          {personalInfo.summary}
        </div>
      )}

      {/* Render sections in user order */}
      <div className="space-y-2">
        {sectionOrder
          .filter((k) => k !== 'personal')
          .map((k) => renderSection(k))}
      </div>
    </div>
  );
};

