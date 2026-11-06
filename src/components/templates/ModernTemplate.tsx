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
} from '@/lib/utils/templateHelpers';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#1e40af';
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
  const cardClassName = getCardClasses(style?.cardStyle, 'p-3 rounded-xl border border-slate-200/90 bg-white shadow-2xs');

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-4 resume-section">
            <h2
              data-break-id="header-experience"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <Briefcase className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('experience', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} data-break-id={`exp-${exp.id}`} className={`relative resume-card resume-break-avoid ${cardClassName}`}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <h3 className="font-black text-slate-950 text-sm">{exp.position}</h3>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-200/80 text-slate-800">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : language === 'fr' ? 'Présent' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-700 font-medium mb-1">
                    <span className="font-bold" style={{ color: primaryColor }}>{exp.company}</span>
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
          <section key="education" data-section-key="education" className="mb-4 resume-section">
            <h2
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`resume-card resume-break-avoid ${cardClassName}`}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <h3 className="font-black text-slate-950 text-sm">
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </h3>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-200/80 text-slate-800">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-700 mb-1" style={{ color: primaryColor }}>
                    {edu.institution}
                  </div>
                  {edu.description && (
                    <p
                      className={`text-slate-800 whitespace-pre-line ${baseTextSize}`}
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

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" data-section-key="projects" className="mb-4 resume-section">
            <h2
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id} data-break-id={`proj-${proj.id}`} className={`resume-card resume-break-avoid ${cardClassName}`}>
                  <div className="flex justify-between items-center">
                    <h3 className="font-black text-slate-950 text-sm flex items-center gap-1.5">
                      <span>{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-blue-700 hover:text-blue-900 font-semibold">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </h3>
                  </div>
                  {proj.description && (
                    <p
                      className={`text-slate-800 mt-1 ${baseTextSize}`}
                      style={baseInlineStyle}
                    >
                      {proj.description}
                    </p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {proj.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-800"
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
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-4 resume-section">
                <h2
                  data-break-id={`header-custom-${section.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`resume-card resume-break-avoid ${cardClassName}`}>
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-black text-slate-950 text-sm">{item.title}</span>
                        {item.date && (
                          <span className="text-xs font-bold text-slate-700">{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className="text-xs font-bold text-slate-700 mb-1">{item.subtitle}</div>
                      )}
                      {item.description && (
                        <p
                          className={`text-slate-800 whitespace-pre-line ${baseTextSize}`}
                          style={baseInlineStyle}
                        >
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
      className="resume-paper w-full min-h-[297mm] grid grid-cols-12 bg-white text-slate-800 shadow-md"
    >
      {/* Left Sidebar - 4 columns */}
      <aside
        className="col-span-4 bg-slate-50 border-e border-slate-200 p-6 flex flex-col justify-between"
        style={{
          borderInlineEndColor: `${primaryColor}20`,
        }}
      >
        <div className="space-y-6">
          {/* Avatar Photo */}
          {showPhoto && (
            <div className="flex justify-center mb-3">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={`w-28 h-28 object-cover border-4 shadow-sm ${photoBorderRadius}`}
                style={{ borderColor: primaryColor }}
              />
            </div>
          )}

          {/* Contact Details */}
          {!isSectionHidden('personal', hiddenSections) && (
            <div>
              <h3
                className={`resume-section-header text-xs font-black uppercase tracking-wider ${headerStyleResult.className}`}
                style={{ ...headerStyleResult.inlineStyle, borderColor: `${primaryColor}30` }}
              >
                {getSectionTitle('personal', language, customSectionTitles)}
              </h3>
              <ul className="space-y-2 text-xs text-slate-700">
                {personalInfo.email && (
                  <li className="flex items-center gap-2 break-all">
                    <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                    <span>{personalInfo.email}</span>
                  </li>
                )}
                {personalInfo.phone && (
                  <li className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                    <span dir="ltr">{personalInfo.phone}</span>
                  </li>
                )}
                {personalInfo.location && (
                  <li className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                    <span>{personalInfo.location}</span>
                  </li>
                )}
                {personalInfo.website && (
                  <li className="flex items-center gap-2 break-all">
                    <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: primaryColor }} />
                    <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline">
                      {personalInfo.website.replace(/^https?:\/\//, '')}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}

          {/* Skills Section */}
          {skills && skills.length > 0 && !isSectionHidden('skills', hiddenSections) && (
            <div data-break-id="sidebar-skills" className="resume-card resume-break-avoid">
              <h3
                data-break-id="header-skills"
                className={`resume-section-header text-xs font-black uppercase tracking-wider ${headerStyleResult.className}`}
                style={{ ...headerStyleResult.inlineStyle, borderColor: `${primaryColor}30` }}
              >
                {showIcons && <Code2 className="w-3.5 h-3.5" />}
                <span>{getSectionTitle('skills', language, customSectionTitles)}</span>
              </h3>
              <div className="mt-2">
                {renderSkillItems(skills, style?.skillDisplay, primaryColor, 'text-slate-700')}
              </div>
            </div>
          )}

          {/* Languages Section */}
          {languages && languages.length > 0 && !isSectionHidden('languages', hiddenSections) && (
            <div data-break-id="sidebar-languages" className="resume-card resume-break-avoid">
              <h3
                data-break-id="header-languages"
                className={`resume-section-header text-xs font-black uppercase tracking-wider ${headerStyleResult.className}`}
                style={{ ...headerStyleResult.inlineStyle, borderColor: `${primaryColor}30` }}
              >
                {showIcons && <Languages className="w-3.5 h-3.5" />}
                <span>{getSectionTitle('languages', language, customSectionTitles)}</span>
              </h3>
              <div className="space-y-2 text-xs mt-2">
                {languages.map((lang) => {
                  const percent = getLanguageFillPercentage(lang);
                  return (
                    <div key={lang.id} data-break-id={`lang-${lang.id}`} className="space-y-1 resume-card resume-break-avoid">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-800">{lang.name}</span>
                        <span className="text-slate-600 text-[10px] font-semibold">{lang.proficiency}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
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
        </div>
      </aside>

      {/* Main Content - 8 columns */}
      <main className="col-span-8 flex flex-col justify-start" style={marginStyle}>
        {/* Header: Name, Title, Summary */}
        <header
          data-break-id="header-main"
          className={`mb-5 pb-4 border-b border-slate-300 ${
            style?.headerLayout === 'centered'
              ? 'text-center'
              : style?.headerLayout === 'banner'
              ? 'p-4 rounded-xl text-white shadow-sm'
              : ''
          }`}
          style={
            style?.headerLayout === 'banner'
              ? { backgroundColor: primaryColor }
              : undefined
          }
        >
          {style?.headerLayout === 'split' ? (
            <div className="flex flex-wrap justify-between items-baseline gap-2">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950 leading-tight">
                {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
              </h1>
              <p className="text-sm sm:text-base font-bold" style={{ color: primaryColor }}>
                {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
              </p>
            </div>
          ) : (
            <>
              <h1
                className={`text-2xl sm:text-3xl font-black tracking-tight leading-tight ${
                  style?.headerLayout === 'banner' ? 'text-white' : 'text-slate-950'
                }`}
              >
                {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
              </h1>
              <p
                className={`text-sm sm:text-base font-bold mt-1 ${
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
              className={`mt-3 ${style?.headerLayout === 'banner' ? 'text-white/90' : 'text-slate-800'} ${baseTextSize}`}
              style={baseInlineStyle}
            >
              {personalInfo.summary}
            </p>
          )}
        </header>

        {/* Dynamic Reordered Sections */}
        <div className="space-y-3">
          {sectionOrder
            .filter((key) => key !== 'personal' && key !== 'skills' && key !== 'languages')
            .map((key) => renderSection(key))}
        </div>
      </main>
    </div>
  );
};
