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
  Sparkles,
  Palette,
  Languages,
  FolderGit2,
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

export const CreativeTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const primaryColor = style?.primaryColor || '#7c3aed'; // Royal Purple default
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
  const headerStyleResult = getHeaderStyles(
    { ...style, headerStyle: style?.headerStyle || 'badge' },
    primaryColor
  );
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
                <div
                  key={exp.id}
                  data-break-id={`exp-${exp.id}`}
                  className={`${cardClassName} resume-card resume-break-avoid min-w-0 break-words`}
                >
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <h3 className={`font-black text-sm min-w-0 break-words ${headingColorClass}`}>{exp.position}</h3>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                      style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}
                    >
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-bold mt-0.5 mb-1 min-w-0 break-words" style={{ color: primaryColor }}>
                    {exp.company} {exp.location && <span className={`font-semibold shrink-0 ${mutedColorClass}`}>• {exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p
                      className={`whitespace-pre-line mt-1.5 break-words ${baseTextSize} ${bodyColorClass}`}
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
                <div
                  key={edu.id}
                  data-break-id={`edu-${edu.id}`}
                  className={`${cardClassName} resume-card resume-break-avoid min-w-0 break-words`}
                >
                  <div className="flex justify-between items-baseline flex-wrap gap-1 min-w-0">
                    <h3 className={`font-black text-sm min-w-0 break-words ${headingColorClass}`}>
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </h3>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                      style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}
                    >
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-bold mt-0.5 mb-1 min-w-0 break-words" style={{ color: primaryColor }}>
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
                <div
                  key={proj.id}
                  data-break-id={`proj-${proj.id}`}
                  className={`${cardClassName} resume-card resume-break-avoid min-w-0 break-words`}
                >
                  <div className="flex justify-between items-center min-w-0">
                    <h3 className={`font-black text-sm flex items-center gap-1.5 min-w-0 break-words ${headingColorClass}`}>
                      <span className="min-w-0 break-words">{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-purple-400 hover:text-purple-300 font-semibold shrink-0">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </h3>
                  </div>
                  {proj.description && (
                    <p
                      className={`mt-1.5 break-words ${baseTextSize} ${bodyColorClass}`}
                      style={baseInlineStyle}
                    >
                      {proj.description}
                    </p>
                  )}
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2 min-w-0 break-words">
                      {proj.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-md break-words"
                          style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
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
          <div key="custom" className="space-y-5 min-w-0 break-words">
            {customSections.map((sec) => (
              <section key={sec.id} data-section-key={`custom-${sec.id}`} className="mb-5 resume-section min-w-0 break-words">
                <h2
                  data-break-id={`header-custom-${sec.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className} min-w-0 break-words`}
                  style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{sec.title}</span>
                </h2>
                <div className={itemGap}>
                  {sec.items.map((item) => (
                    <div
                      key={item.id}
                      data-break-id={`custom-${item.id}`}
                      className={`${cardClassName} resume-card resume-break-avoid min-w-0 break-words`}
                    >
                      <div className="flex justify-between items-baseline flex-wrap min-w-0">
                        <span className={`font-black text-sm min-w-0 break-words ${headingColorClass}`}>{item.title}</span>
                        {item.date && (
                          <span className={`text-xs font-semibold shrink-0 ${mutedColorClass}`}>{item.date}</span>
                        )}
                      </div>
                      {item.subtitle && (
                        <div className={`text-xs font-semibold mb-1 min-w-0 break-words ${mutedColorClass}`}>{item.subtitle}</div>
                      )}
                      {item.description && (
                        <p className={`whitespace-pre-line break-words ${baseTextSize} ${bodyColorClass}`} style={baseInlineStyle}>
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
      className={`resume-paper w-full min-h-[297mm] grid grid-cols-12 min-w-0 break-words bg-transparent ${isDark ? 'text-slate-100' : 'text-slate-800'}`}
    >
      {/* Creative Gradient Left Sidebar */}
      <aside
        className="col-span-4 min-w-0 break-words bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-950 text-white flex flex-col justify-between"
        style={marginStyle}
      >
        <div className="space-y-6 min-w-0 break-words">
          {/* Avatar Photo */}
          {showPhoto && (
            <div className="flex justify-center mb-4">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={`w-28 h-28 object-cover border-4 border-purple-400/80 shadow-lg shrink-0 ${photoBorderRadius}`}
              />
            </div>
          )}

          {/* Contact Details */}
          <div className="min-w-0 break-words">
            <h3 className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b border-white/20 text-white/90 resume-section-header min-w-0 break-words">
              {getSectionTitle('personal', language, customSectionTitles)}
            </h3>
            <ul className="space-y-2 text-xs text-white/80 min-w-0 break-words">
              {personalInfo.email && (
                <li className="flex items-center gap-2 break-all min-w-0">
                  <Mail className="w-3.5 h-3.5 shrink-0 text-white/60" />
                  <span className="break-all">{personalInfo.email}</span>
                </li>
              )}
              {personalInfo.phone && (
                <li className="flex items-center gap-2 min-w-0">
                  <Phone className="w-3.5 h-3.5 shrink-0 text-white/60" />
                  <span dir="ltr" className="break-words">{personalInfo.phone}</span>
                </li>
              )}
              {personalInfo.location && (
                <li className="flex items-center gap-2 min-w-0">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-white/60" />
                  <span className="break-words">{personalInfo.location}</span>
                </li>
              )}
              {personalInfo.website && (
                <li className="flex items-center gap-2 break-all min-w-0">
                  <Globe className="w-3.5 h-3.5 shrink-0 text-white/60" />
                  <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline break-all">
                    {personalInfo.website.replace(/^https?:\/\//, '')}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Skills Section */}
          {skills && skills.length > 0 && !isSectionHidden('skills', hiddenSections) && (
            <div data-break-id="sidebar-skills" className="resume-card resume-break-avoid min-w-0 break-words">
              <h3 className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b border-white/20 text-white/90 resume-section-header min-w-0 break-words">
                {getSectionTitle('skills', language, customSectionTitles)}
              </h3>
              <div className="mt-2 min-w-0 break-words">
                {renderSkillItems(skills, style?.skillDisplay, '#a855f7', 'text-white/90', true)}
              </div>
            </div>
          )}

          {/* Languages Section */}
          {languages && languages.length > 0 && !isSectionHidden('languages', hiddenSections) && (
            <div data-break-id="sidebar-languages" className="resume-card resume-break-avoid min-w-0 break-words">
              <h3 className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b border-white/20 text-white/90 resume-section-header min-w-0 break-words">
                {getSectionTitle('languages', language, customSectionTitles)}
              </h3>
              <div className="space-y-2 text-xs text-white/80 min-w-0 break-words">
                {languages.map((lang) => {
                  const percent = getLanguageFillPercentage(lang);
                  return (
                    <div key={lang.id} data-break-id={`lang-${lang.id}`} className="space-y-0.5 resume-card resume-break-avoid min-w-0 break-words">
                      <div className="flex justify-between items-center min-w-0">
                        <span className="font-bold text-white min-w-0 break-words">{lang.name}</span>
                        <span className="text-[10px] text-white/70 shrink-0">{lang.proficiency}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-purple-400" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Column */}
      <main className="col-span-8 min-w-0 break-words flex flex-col justify-start" style={marginStyle}>
        <header
          data-break-id="header-main"
          className={`mb-6 pb-4 border-b ${borderRuleColor} min-w-0 break-words ${
            style?.headerLayout === 'centered'
              ? 'text-center'
              : style?.headerLayout === 'banner'
              ? 'p-4 rounded-xl text-white'
              : ''
          }`}
          style={style?.headerLayout === 'banner' ? { backgroundColor: primaryColor } : undefined}
        >
          <h1 className={`text-3xl sm:text-4xl font-black tracking-tight leading-tight break-words ${
            style?.headerLayout === 'banner' ? 'text-white' : headingColorClass
          }`}>
            {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
          </h1>
          <p className="text-base font-bold mt-1 break-words" style={{ color: primaryColor }}>
            {personalInfo.jobTitle || (language === 'ar' ? 'المصمم / المطور' : 'Creative Director / Specialist')}
          </p>
          {personalInfo.summary && (
            <p className={`mt-3 whitespace-pre-line break-words ${
              style?.headerLayout === 'banner' ? 'text-white/90' : bodyColorClass
            } ${baseTextSize}`} style={baseInlineStyle}>
              {personalInfo.summary}
            </p>
          )}
        </header>

        <div className="space-y-4 min-w-0 break-words">
          {sectionOrder
            .filter((key) => key !== 'personal' && key !== 'skills' && key !== 'languages')
            .map((key) => renderSection(key))}
        </div>
      </main>
    </div>
  );
};
