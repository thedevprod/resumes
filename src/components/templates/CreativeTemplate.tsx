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
  const cardClassName = getCardClasses(style?.cardStyle, 'p-3.5 rounded-xl border border-slate-200 bg-white shadow-2xs');

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;

    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" data-section-key="experience" className="mb-5 resume-section">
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
                <div
                  key={exp.id}
                  data-break-id={`exp-${exp.id}`}
                  className={`${cardClassName} resume-card resume-break-avoid`}
                >
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <h3 className="font-black text-slate-950 text-sm">{exp.position}</h3>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                    >
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-bold mt-0.5 mb-1" style={{ color: primaryColor }}>
                    {exp.company} {exp.location && <span className="text-slate-600 font-semibold">• {exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p
                      className={`text-slate-800 whitespace-pre-line mt-1.5 ${baseTextSize}`}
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
              data-break-id="header-education"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('education', language, customSectionTitles)}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id} data-break-id={`edu-${edu.id}`} className={`${cardClassName} resume-card resume-break-avoid`}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <h3 className="font-bold text-slate-950 text-sm">
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </h3>
                    <span className="text-xs text-slate-700 font-semibold">{edu.startDate} — {edu.endDate}</span>
                  </div>
                  <div className="text-xs font-bold mt-0.5" style={{ color: primaryColor }}>
                    {edu.institution}
                  </div>
                  {edu.description && (
                    <p className={`text-slate-800 mt-1 ${baseTextSize}`} style={baseInlineStyle}>{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <section key="projects" data-section-key="projects" className="mb-5 resume-section">
            <h2
              data-break-id="header-projects"
              className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
              style={{ ...headerStyleResult.inlineStyle, ...headingInlineStyle }}
            >
              {showIcons && <FolderGit2 className="w-4 h-4 shrink-0" />}
              <span>{getSectionTitle('projects', language, customSectionTitles)}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  data-break-id={`proj-${proj.id}`}
                  className={`${cardClassName} flex flex-col justify-between resume-card resume-break-avoid`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-950 text-sm">{proj.title}</span>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" style={{ color: primaryColor }} className="font-bold">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    {proj.description && (
                      <p className={`text-slate-800 mt-1 text-xs line-clamp-3`} style={baseInlineStyle}>{proj.description}</p>
                    )}
                  </div>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2 pt-2 border-t border-slate-200/60">
                      {proj.technologies.map((t, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-white text-slate-800 border border-slate-300"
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
          <div key="custom" className="space-y-4">
            {customSections.map((section) => (
              <section key={section.id} data-section-key={`custom-${section.id}`} className="mb-5 resume-section">
                <h2
                  data-break-id={`header-custom-${section.id}`}
                  className={`resume-section-header ${headingTextSize} ${headerStyleResult.className}`}
                  style={headerStyleResult.inlineStyle}
                >
                  {showIcons && <Sparkles className="w-4 h-4 shrink-0" />}
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id} data-break-id={`custom-${item.id}`} className={`${cardClassName} resume-card resume-break-avoid`}>
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-slate-900 text-sm">{item.title}</span>
                        {item.date && <span className="text-xs text-slate-500">{item.date}</span>}
                      </div>
                      {item.subtitle && <div className="text-xs text-slate-600 mt-0.5">{item.subtitle}</div>}
                      {item.description && (
                        <p className={`text-slate-700 whitespace-pre-line mt-1 ${baseTextSize}`}>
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
    <div dir={dir} className="resume-paper w-full min-h-[297mm] grid grid-cols-12 bg-white text-slate-800 shadow-md">
      {/* Creative Sidebar */}
      <aside
        className="col-span-4 p-6 text-white flex flex-col justify-between"
        style={{
          background: `linear-gradient(170deg, ${primaryColor} 0%, #1e1b4b 100%)`,
        }}
      >
        <div className="space-y-6">
          {/* Avatar Photo */}
          {showPhoto && (
            <div className="flex justify-center mb-2">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} profile photo` : 'Candidate profile photo'}
                className={`w-28 h-28 object-cover border-4 border-white/90 shadow-lg ${photoBorderRadius}`}
              />
            </div>
          )}

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b border-white/20 text-white/90">
              {getSectionTitle('personal', language, customSectionTitles)}
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              {personalInfo.email && (
                <li className="flex items-center gap-2 break-all">
                  <Mail className="w-3.5 h-3.5 shrink-0 text-white/60" />
                  <span>{personalInfo.email}</span>
                </li>
              )}
              {personalInfo.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 shrink-0 text-white/60" />
                  <span dir="ltr">{personalInfo.phone}</span>
                </li>
              )}
              {personalInfo.location && (
                <li className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-white/60" />
                  <span>{personalInfo.location}</span>
                </li>
              )}
              {personalInfo.website && (
                <li className="flex items-center gap-2 break-all">
                  <Globe className="w-3.5 h-3.5 shrink-0 text-white/60" />
                  <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline">
                    {personalInfo.website.replace(/^https?:\/\//, '')}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Skills Section */}
          {skills && skills.length > 0 && !isSectionHidden('skills', hiddenSections) && (
            <div data-break-id="sidebar-skills" className="resume-card resume-break-avoid">
              <h3 className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b border-white/20 text-white/90 resume-section-header">
                {getSectionTitle('skills', language, customSectionTitles)}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/15 text-white backdrop-blur-xs border border-white/20"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Languages Section */}
          {languages && languages.length > 0 && !isSectionHidden('languages', hiddenSections) && (
            <div data-break-id="sidebar-languages" className="resume-card resume-break-avoid">
              <h3 className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b border-white/20 text-white/90 resume-section-header">
                {getSectionTitle('languages', language, customSectionTitles)}
              </h3>
              <div className="space-y-2 text-xs text-white/80">
                {languages.map((lang) => {
                  const percent = getLanguageFillPercentage(lang);
                  return (
                    <div key={lang.id} className="space-y-0.5">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white">{lang.name}</span>
                        <span className="text-[10px] text-white/70">{lang.proficiency}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-white" style={{ width: `${percent}%` }} />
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
      <main className="col-span-8 flex flex-col justify-start" style={marginStyle}>
        <header
          data-break-id="header-main"
          className={`mb-6 pb-4 border-b border-slate-200 ${
            style?.headerLayout === 'centered'
              ? 'text-center'
              : style?.headerLayout === 'banner'
              ? 'p-4 rounded-xl text-white'
              : ''
          }`}
          style={style?.headerLayout === 'banner' ? { backgroundColor: primaryColor } : undefined}
        >
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 leading-tight">
            {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
          </h1>
          <p className="text-base font-bold mt-1" style={{ color: primaryColor }}>
            {personalInfo.jobTitle || (language === 'ar' ? 'المصمم / المطور' : 'Creative Director / Specialist')}
          </p>
          {personalInfo.summary && (
            <p className={`mt-3 text-slate-800 ${baseTextSize}`} style={baseInlineStyle}>
              {personalInfo.summary}
            </p>
          )}
        </header>

        <div className="space-y-4">
          {sectionOrder
            .filter((key) => key !== 'personal' && key !== 'skills' && key !== 'languages')
            .map((key) => renderSection(key))}
        </div>
      </main>
    </div>
  );
};

