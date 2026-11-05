import React from 'react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { Mail, Phone, MapPin, Globe, ExternalLink, Briefcase, GraduationCap, Code2, Languages, FolderGit2, Sparkles } from 'lucide-react';
import { getDir } from '@/lib/utils/fonts';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ content, customization, language }) => {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder } = customization;
  const primaryColor = style?.primaryColor || '#1e40af';
  const dir = getDir(language);

  // Density spacing map
  const itemGap = style?.density === 'compact' ? 'space-y-2' : style?.density === 'spacious' ? 'space-y-4' : 'space-y-3';
  const baseTextSize = style?.fontSize === 'sm' ? 'text-xs' : style?.fontSize === 'lg' ? 'text-base' : 'text-sm';
  const headingTextSize =
    style?.headingSize === 'sm'
      ? 'text-xs font-bold'
      : style?.headingSize === 'lg'
      ? 'text-base font-black'
      : style?.headingSize === 'xl'
      ? 'text-lg font-black'
      : 'text-sm font-black';

  const marginPadding =
    style?.pageMargin === 'compact' ? 'p-5' : style?.pageMargin === 'spacious' ? 'p-9' : 'p-7';

  const photoBorderRadius =
    style?.photoShape === 'square'
      ? 'rounded-none'
      : style?.photoShape === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-full';

  const showPhoto = Boolean(personalInfo.avatarUrl) && style?.photoShape !== 'hidden';

  const getHeaderStyleClasses = () => {
    switch (style?.headerStyle) {
      case 'left-accent':
        return 'border-s-4 ps-2.5 mb-3 flex items-center gap-2 uppercase tracking-wider';
      case 'filled':
        return 'px-3 py-1 rounded-md text-white mb-3 flex items-center gap-2 uppercase tracking-wider';
      case 'minimal':
        return 'mb-2.5 flex items-center gap-2 uppercase tracking-wider';
      case 'underlined':
      default:
        return 'border-b pb-1.5 mb-3 flex items-center gap-2 uppercase tracking-wider';
    }
  };

  const getHeaderInlineStyle = () => {
    switch (style?.headerStyle) {
      case 'left-accent':
        return { color: primaryColor, borderColor: primaryColor };
      case 'filled':
        return { backgroundColor: primaryColor, color: '#ffffff' };
      case 'minimal':
        return { color: primaryColor };
      case 'underlined':
      default:
        return { color: primaryColor, borderColor: `${primaryColor}40` };
    }
  };

  const renderSection = (sectionKey: string) => {
    switch (sectionKey) {
      case 'experience':
        if (!workExperience || workExperience.length === 0) return null;
        return (
          <section key="experience" className="mb-4">
            <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
              <Briefcase className="w-4 h-4 shrink-0" />
              <span>{language === 'ar' ? 'الخبرات المهنية' : language === 'fr' ? 'Expériences Professionnelles' : 'Work Experience'}</span>
            </h2>
            <div className={itemGap}>
              {workExperience.map((exp) => (
                <div key={exp.id} className="relative">
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <h3 className="font-black text-slate-900 text-sm">{exp.position}</h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {exp.startDate} — {exp.current ? (language === 'ar' ? 'الآن' : language === 'fr' ? 'Présent' : 'Present') : exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <span className="font-semibold" style={{ color: primaryColor }}>{exp.company}</span>
                    {exp.location && <span>{exp.location}</span>}
                  </div>
                  {exp.description && (
                    <p className={`text-slate-700 whitespace-pre-line ${baseTextSize}`}>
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
          <section key="education" className="mb-4">
            <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>{language === 'ar' ? 'التعليم والمؤهلات' : language === 'fr' ? 'Formation & Diplômes' : 'Education'}</span>
            </h2>
            <div className={itemGap}>
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <h3 className="font-black text-slate-900 text-sm">
                      {edu.degree} {edu.field && `• ${edu.field}`}
                    </h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {edu.startDate} — {edu.current ? (language === 'ar' ? 'الآن' : 'Present') : edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mb-1" style={{ color: primaryColor }}>
                    {edu.institution}
                  </div>
                  {edu.description && (
                    <p className={`text-slate-700 whitespace-pre-line ${baseTextSize}`}>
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
          <section key="projects" className="mb-4">
            <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
              <FolderGit2 className="w-4 h-4 shrink-0" />
              <span>{language === 'ar' ? 'المشاريع البارزة' : language === 'fr' ? 'Projets' : 'Key Projects'}</span>
            </h2>
            <div className={itemGap}>
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-center">
                    <h3 className="font-black text-slate-900 text-sm flex items-center gap-1.5">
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
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600"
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
              <section key={section.id} className="mb-4">
                <h2 className={`${headingTextSize} ${getHeaderStyleClasses()}`} style={getHeaderInlineStyle()}>
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{section.title}</span>
                </h2>
                <div className={itemGap}>
                  {section.items.map((item) => (
                    <div key={item.id}>
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-black text-slate-900 text-sm">{item.title}</span>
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
    <div
      dir={dir}
      className="resume-paper w-full min-h-[297mm] grid grid-cols-12 bg-white text-slate-800 shadow-md font-sans"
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
                alt={personalInfo.fullName}
                className={`w-28 h-28 object-cover border-4 shadow-sm ${photoBorderRadius}`}
                style={{ borderColor: primaryColor }}
              />
            </div>
          )}

          {/* Contact Details */}
          <div>
            <h3
              className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b"
              style={{ color: primaryColor, borderColor: `${primaryColor}30` }}
            >
              {language === 'ar' ? 'بيانات التواصل' : language === 'fr' ? 'Coordonnées' : 'Contact'}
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

          {/* Skills Section */}
          {skills && skills.length > 0 && (
            <div>
              <h3
                className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b flex items-center gap-1.5"
                style={{ color: primaryColor, borderColor: `${primaryColor}30` }}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'المهارات' : language === 'fr' ? 'Compétences' : 'Skills'}</span>
              </h3>
              <div className="space-y-2">
                {skills.map((skill) => (
                  <div key={skill.id} className="text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-slate-800">{skill.name}</span>
                      {skill.level && <span className="text-[10px] text-slate-500">{skill.level}/5</span>}
                    </div>
                    {skill.level && (
                      <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${(skill.level / 5) * 100}%`,
                            backgroundColor: primaryColor,
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages Section */}
          {languages && languages.length > 0 && (
            <div>
              <h3
                className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b flex items-center gap-1.5"
                style={{ color: primaryColor, borderColor: `${primaryColor}30` }}
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'اللغات' : language === 'fr' ? 'Langues' : 'Languages'}</span>
              </h3>
              <ul className="space-y-1.5 text-xs">
                {languages.map((lang) => (
                  <li key={lang.id} className="flex justify-between items-center">
                    <span className="font-bold text-slate-800">{lang.name}</span>
                    <span className="text-slate-500 text-[11px] font-medium">{lang.proficiency}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content - 8 columns */}
      <main className={`col-span-8 ${marginPadding} flex flex-col justify-start`}>
        {/* Header: Name, Title, Summary */}
        <header className="mb-5 pb-4 border-b border-slate-200">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 leading-tight">
            {personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name')}
          </h1>
          <p className="text-sm sm:text-base font-bold mt-1" style={{ color: primaryColor }}>
            {personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title')}
          </p>
          {personalInfo.summary && (
            <p className={`mt-3 text-slate-600 ${baseTextSize}`}>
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
