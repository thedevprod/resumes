'use client';

import React from 'react';
import {
  Award,
  BriefcaseBusiness,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { getDir } from '@/lib/utils/fonts';
import {
  getLanguageFillPercentage,
  getSectionTitle,
  getTextSizes,
  isSectionHidden,
} from '@/lib/utils/templateHelpers';

type AdditionalTemplateVariant =
  | 'editorial'
  | 'swiss'
  | 'monochrome'
  | 'noir'
  | 'academic'
  | 'portfolio'
  | 'ats'
  | 'bold'
  | 'zen'
  | 'metrics'
  | 'orbit'
  | 'newspaper';

interface TemplateProps {
  content: ResumeContent;
  customization: ResumeCustomization;
  language: ResumeLanguage;
}

interface VariantConfig {
  shell: string;
  header: string;
  headerName: string;
  headerTitle: string;
  section: string;
  sectionTitle: string;
  card: string;
  muted: string;
  accentText: string;
  accentBackground: string;
  twoColumn: boolean;
  sidebar: string;
}

const variants: Record<AdditionalTemplateVariant, VariantConfig> = {
  editorial: {
    shell: 'bg-stone-50 text-stone-900 font-serif',
    header: 'border-b-4 border-double border-stone-900 pb-6 mb-8',
    headerName: 'text-4xl font-black tracking-tight',
    headerTitle: 'mt-2 text-lg italic text-stone-600',
    section: 'mb-7',
    sectionTitle: 'mb-3 border-b border-stone-400 pb-1 text-xs font-bold uppercase tracking-[0.2em] text-stone-700',
    card: 'border-b border-stone-300 pb-4 last:border-0',
    muted: 'text-stone-600',
    accentText: 'text-stone-900',
    accentBackground: 'bg-stone-900',
    twoColumn: false,
    sidebar: '',
  },
  swiss: {
    shell: 'bg-white text-slate-950 font-sans',
    header: 'grid grid-cols-12 gap-5 border-b-2 border-slate-950 pb-6 mb-8',
    headerName: 'col-span-8 text-4xl font-black leading-none tracking-tight',
    headerTitle: 'col-span-4 self-end text-right text-sm font-bold uppercase tracking-widest text-red-600',
    section: 'mb-7',
    sectionTitle: 'mb-4 flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-950 before:h-3 before:w-3 before:bg-red-600',
    card: 'grid grid-cols-12 gap-4 border-t border-slate-200 py-3',
    muted: 'text-slate-500',
    accentText: 'text-red-600',
    accentBackground: 'bg-red-600',
    twoColumn: false,
    sidebar: '',
  },
  monochrome: {
    shell: 'bg-white text-black font-sans',
    header: 'mb-8 border-y-2 border-black py-5 text-center',
    headerName: 'text-4xl font-black uppercase tracking-[0.12em]',
    headerTitle: 'mt-2 text-xs font-bold uppercase tracking-[0.35em]',
    section: 'mb-8',
    sectionTitle: 'mb-4 text-center text-xs font-black uppercase tracking-[0.35em] before:content-["—"] after:content-["—"] before:mr-3 after:ml-3',
    card: 'mb-4 border-l-2 border-black pl-4',
    muted: 'text-neutral-600',
    accentText: 'text-black',
    accentBackground: 'bg-black',
    twoColumn: false,
    sidebar: '',
  },
  noir: {
    shell: 'bg-slate-950 text-slate-100 font-sans',
    header: 'mb-8 border-b border-slate-700 pb-7',
    headerName: 'text-4xl font-black tracking-tight text-white',
    headerTitle: 'mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-400',
    section: 'mb-7',
    sectionTitle: 'mb-3 border-l-4 border-amber-400 pl-3 text-xs font-black uppercase tracking-widest text-amber-300',
    card: 'rounded-sm border border-slate-700 bg-slate-900 p-4',
    muted: 'text-slate-400',
    accentText: 'text-amber-400',
    accentBackground: 'bg-amber-400',
    twoColumn: true,
    sidebar: 'border-r border-slate-800 bg-slate-900/60 p-7',
  },
  academic: {
    shell: 'bg-[#f8f6f0] text-slate-900 font-serif',
    header: 'mb-7 text-center',
    headerName: 'text-3xl font-bold',
    headerTitle: 'mt-1 text-base italic text-slate-600',
    section: 'mb-6',
    sectionTitle: 'mb-3 border-y border-slate-400 py-1 text-center text-sm font-bold uppercase tracking-wider',
    card: 'mb-4',
    muted: 'text-slate-600',
    accentText: 'text-slate-800',
    accentBackground: 'bg-slate-800',
    twoColumn: false,
    sidebar: '',
  },
  portfolio: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-8 rounded-3xl bg-slate-900 p-8 text-white',
    headerName: 'text-4xl font-black tracking-tight',
    headerTitle: 'mt-2 text-lg font-semibold text-cyan-300',
    section: 'mb-7',
    sectionTitle: 'mb-4 text-lg font-black tracking-tight text-slate-900',
    card: 'rounded-2xl border border-slate-200 bg-slate-50 p-4',
    muted: 'text-slate-500',
    accentText: 'text-cyan-600',
    accentBackground: 'bg-cyan-500',
    twoColumn: true,
    sidebar: 'rounded-2xl bg-cyan-50 p-6',
  },
  ats: {
    shell: 'bg-white text-black font-sans',
    header: 'mb-5 border-b border-black pb-4',
    headerName: 'text-2xl font-bold',
    headerTitle: 'mt-1 text-base',
    section: 'mb-5',
    sectionTitle: 'mb-2 border-b border-black pb-1 text-sm font-bold uppercase',
    card: 'mb-3',
    muted: 'text-slate-700',
    accentText: 'text-black',
    accentBackground: 'bg-black',
    twoColumn: false,
    sidebar: '',
  },
  bold: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-8 border-l-8 border-orange-500 bg-orange-50 p-7',
    headerName: 'text-4xl font-black uppercase tracking-tight',
    headerTitle: 'mt-2 text-lg font-bold text-orange-700',
    section: 'mb-7',
    sectionTitle: 'mb-4 inline-block bg-orange-500 px-3 py-1 text-xs font-black uppercase tracking-widest text-white',
    card: 'border-b-2 border-slate-100 pb-4 last:border-0',
    muted: 'text-slate-500',
    accentText: 'text-orange-600',
    accentBackground: 'bg-orange-500',
    twoColumn: false,
    sidebar: '',
  },
  zen: {
    shell: 'bg-[#fcfcfa] text-slate-700 font-sans',
    header: 'mb-10 max-w-2xl',
    headerName: 'text-4xl font-light tracking-tight text-slate-950',
    headerTitle: 'mt-3 text-base font-light text-emerald-700',
    section: 'mb-9',
    sectionTitle: 'mb-4 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700',
    card: 'mb-5 border-l border-emerald-200 pl-5',
    muted: 'text-slate-500',
    accentText: 'text-emerald-700',
    accentBackground: 'bg-emerald-600',
    twoColumn: false,
    sidebar: '',
  },
  metrics: {
    shell: 'bg-slate-50 text-slate-900 font-sans',
    header: 'mb-7 rounded-xl bg-indigo-950 p-7 text-white',
    headerName: 'text-4xl font-black',
    headerTitle: 'mt-2 text-base font-semibold text-indigo-200',
    section: 'mb-7',
    sectionTitle: 'mb-4 text-xs font-black uppercase tracking-widest text-indigo-900',
    card: 'rounded-xl border border-slate-200 bg-white p-4 shadow-sm',
    muted: 'text-slate-500',
    accentText: 'text-indigo-700',
    accentBackground: 'bg-indigo-600',
    twoColumn: true,
    sidebar: 'rounded-xl bg-white p-6 ring-1 ring-slate-200',
  },
  orbit: {
    shell: 'bg-white text-slate-900 font-sans',
    header: 'mb-8 flex items-center gap-6 border-b border-violet-200 pb-7',
    headerName: 'text-3xl font-black',
    headerTitle: 'mt-1 text-base font-medium text-violet-700',
    section: 'mb-7',
    sectionTitle: 'mb-4 flex items-center gap-2 text-sm font-black text-violet-800 before:h-2 before:w-2 before:rounded-full before:bg-violet-500',
    card: 'mb-4 rounded-lg border border-violet-100 p-4',
    muted: 'text-slate-500',
    accentText: 'text-violet-700',
    accentBackground: 'bg-violet-600',
    twoColumn: true,
    sidebar: 'border-l border-violet-100 pl-6',
  },
  newspaper: {
    shell: 'bg-[#fffdf8] text-stone-900 font-serif',
    header: 'mb-7 border-y-4 border-stone-900 py-5',
    headerName: 'text-4xl font-black uppercase',
    headerTitle: 'mt-1 text-sm uppercase tracking-widest text-stone-600',
    section: 'mb-6',
    sectionTitle: 'mb-3 border-b-2 border-stone-900 pb-1 text-sm font-black uppercase',
    card: 'mb-4',
    muted: 'text-stone-600',
    accentText: 'text-stone-900',
    accentBackground: 'bg-stone-900',
    twoColumn: true,
    sidebar: 'border-l border-stone-300 pl-6',
  },
};

function AdditionalTemplate({ content, customization, language, variant }: TemplateProps & { variant: AdditionalTemplateVariant }) {
  const { personalInfo, workExperience, education, skills, languages, projects, customSections } = content;
  const { style, sectionOrder, customSectionTitles, hiddenSections } = customization;
  const config = variants[variant];
  const dir = getDir(language);
  const { baseTextSize, baseInlineStyle } = getTextSizes(style);
  const orderedSections = (sectionOrder || ['experience', 'education', 'projects', 'skills', 'languages', 'custom'])
    .filter((key) => key !== 'personal');
  const name = personalInfo.fullName || (language === 'ar' ? 'الاسم الكامل' : 'Full Name');
  const title = personalInfo.jobTitle || (language === 'ar' ? 'المسمى الوظيفي' : 'Professional Title');

  const contact = (
    <div className={`space-y-2 text-xs ${config.muted}`}>
      {personalInfo.email && <div className="flex items-center gap-2 break-all"><Mail className="h-3.5 w-3.5 shrink-0" /><span>{personalInfo.email}</span></div>}
      {personalInfo.phone && <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 shrink-0" /><span dir="ltr">{personalInfo.phone}</span></div>}
      {personalInfo.location && <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 shrink-0" /><span>{personalInfo.location}</span></div>}
      {personalInfo.website && <div className="flex items-center gap-2 break-all"><ExternalLink className="h-3.5 w-3.5 shrink-0" /><span>{personalInfo.website.replace(/^https?:\/\//, '')}</span></div>}
    </div>
  );

  const skillsBlock = skills.length > 0 && !isSectionHidden('skills', hiddenSections) ? (
    <section className={config.section} data-break-id="additional-skills" data-section-key="skills">
      <h2 className={config.sectionTitle}>{getSectionTitle('skills', language, customSectionTitles)}</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => <span key={skill.id} className={`resume-card rounded-full border px-2.5 py-1 text-xs font-semibold ${config.muted}`}>{skill.name}</span>)}
      </div>
    </section>
  ) : null;

  const languagesBlock = languages.length > 0 && !isSectionHidden('languages', hiddenSections) ? (
    <section className={config.section} data-break-id="additional-languages" data-section-key="languages">
      <h2 className={config.sectionTitle}>{getSectionTitle('languages', language, customSectionTitles)}</h2>
      <div className="space-y-3">
        {languages.map((lang) => {
          const percent = getLanguageFillPercentage(lang);
          return <div key={lang.id} className="resume-card space-y-1 text-xs"><div className="flex justify-between gap-2"><span className="font-bold">{lang.name}</span><span className={config.muted}>{lang.proficiency}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-slate-200"><div className={`h-full ${config.accentBackground}`} style={{ width: `${percent}%` }} /></div></div>;
        })}
      </div>
    </section>
  ) : null;

  const renderSection = (sectionKey: string) => {
    if (isSectionHidden(sectionKey, hiddenSections)) return null;
    if (sectionKey === 'skills') return skillsBlock;
    if (sectionKey === 'languages') return languagesBlock;

    const sectionData = sectionKey === 'experience' ? workExperience : sectionKey === 'education' ? education : sectionKey === 'projects' ? projects : null;
    if (sectionKey === 'custom') {
      return customSections.map((section) => <section key={section.id} className={config.section} data-section-key={`custom-${section.id}`}><h2 className={config.sectionTitle}>{section.title}</h2><div className="space-y-4">{section.items.map((item) => <article key={item.id} data-break-id={`additional-custom-${item.id}`} className={`resume-card ${config.card}`}><div className="flex flex-wrap justify-between gap-2"><strong>{item.title}</strong>{item.date && <span className={config.muted}>{item.date}</span>}</div>{item.subtitle && <div className={`text-xs ${config.muted}`}>{item.subtitle}</div>}{item.description && <p className={`mt-1 whitespace-pre-line ${baseTextSize} ${config.muted}`} style={baseInlineStyle}>{item.description}</p>}</article>)}</div></section>);
    }
    if (!sectionData || sectionData.length === 0) return null;

    return <section key={sectionKey} className={config.section} data-section-key={sectionKey}>
      <h2 className={config.sectionTitle}>{sectionKey === 'experience' ? <BriefcaseBusiness className="inline h-4 w-4" /> : sectionKey === 'education' ? <GraduationCap className="inline h-4 w-4" /> : <Award className="inline h-4 w-4" />} {getSectionTitle(sectionKey, language, customSectionTitles)}</h2>
      <div className="space-y-4">
        {sectionData.map((item: any) => {
          if (sectionKey === 'experience') {
            const experienceItem = item;
            return <article key={experienceItem.id} data-break-id={`additional-exp-${experienceItem.id}`} className={`resume-card ${config.card}`}><div className="flex flex-wrap justify-between gap-2"><div><h3 className="font-bold">{experienceItem.position}</h3><div className={`text-xs font-semibold ${config.accentText}`}>{experienceItem.company}{experienceItem.location && ` · ${experienceItem.location}`}</div></div><span className={`text-xs ${config.muted}`}>{experienceItem.startDate} - {experienceItem.current ? (language === 'ar' ? 'الآن' : 'Present') : experienceItem.endDate}</span></div>{experienceItem.description && <p className={`mt-2 whitespace-pre-line ${baseTextSize} ${config.muted}`} style={baseInlineStyle}>{experienceItem.description}</p>}</article>;
          }
          if (sectionKey === 'education') {
            const educationItem = item;
            return <article key={educationItem.id} data-break-id={`additional-edu-${educationItem.id}`} className={`resume-card ${config.card}`}><div className="flex flex-wrap justify-between gap-2"><div><h3 className="font-bold">{educationItem.degree}{educationItem.field && ` · ${educationItem.field}`}</h3><div className={`text-xs font-semibold ${config.accentText}`}>{educationItem.institution}</div></div><span className={`text-xs ${config.muted}`}>{educationItem.startDate} - {educationItem.current ? (language === 'ar' ? 'الآن' : 'Present') : educationItem.endDate}</span></div>{educationItem.description && <p className={`mt-2 whitespace-pre-line ${baseTextSize} ${config.muted}`} style={baseInlineStyle}>{educationItem.description}</p>}</article>;
          }
          const projectItem = item;
          return <article key={projectItem.id} data-break-id={`additional-project-${projectItem.id}`} className={`resume-card ${config.card}`}><div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold">{projectItem.title}</h3>{projectItem.url && <a href={projectItem.url} target="_blank" rel="noreferrer" className={`text-xs font-semibold ${config.accentText}`}><ExternalLink className="inline h-3.5 w-3.5" /> Link</a>}</div>{projectItem.description && <p className={`mt-2 whitespace-pre-line ${baseTextSize} ${config.muted}`} style={baseInlineStyle}>{projectItem.description}</p>}{projectItem.technologies?.length ? <div className="mt-2 flex flex-wrap gap-1.5">{projectItem.technologies.map((technology: string) => <span key={technology} className={`rounded border px-2 py-0.5 text-[10px] ${config.muted}`}>{technology}</span>)}</div> : null}</article>;
        })}
      </div>
    </section>;
  };

  const mainSections = orderedSections.filter((key) => !config.twoColumn || (key !== 'skills' && key !== 'languages'));
  const sideSections = config.twoColumn ? orderedSections.filter((key) => key === 'skills' || key === 'languages') : [];

  return <div dir={dir} className={`resume-paper w-full min-h-[297mm] box-border ${config.shell}`}>
    <div className="p-[15mm]">
      <header className={config.header}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h1 className={config.headerName}>{name}</h1><p className={config.headerTitle}>{title}</p></div>
          {config.twoColumn && personalInfo.avatarUrl && <img src={personalInfo.avatarUrl} alt="Profile" className="h-20 w-20 rounded-full object-cover ring-4 ring-white/40" />}
        </div>
        {!config.twoColumn && <div className="mt-4">{contact}</div>}
        {personalInfo.summary && <p className={`mt-4 max-w-3xl whitespace-pre-line ${baseTextSize} ${config.muted}`} style={baseInlineStyle}>{personalInfo.summary}</p>}
      </header>
      {config.twoColumn ? <div className="grid grid-cols-12 gap-8"><aside className={`col-span-4 ${config.sidebar}`}><div className="mb-7"><h2 className={config.sectionTitle}>Contact</h2>{contact}</div>{sideSections.map(renderSection)}</aside><main className="col-span-8">{mainSections.map(renderSection)}</main></div> : <main>{mainSections.map(renderSection)}{!mainSections.includes('skills') && skillsBlock}{!mainSections.includes('languages') && languagesBlock}</main>}
    </div>
  </div>;
}

export const EditorialTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="editorial" />;
export const SwissTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="swiss" />;
export const MonochromeTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="monochrome" />;
export const NoirTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="noir" />;
export const AcademicTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="academic" />;
export const PortfolioTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="portfolio" />;
export const AtsTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="ats" />;
export const BoldTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="bold" />;
export const ZenTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="zen" />;
export const MetricsTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="metrics" />;
export const OrbitTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="orbit" />;
export const NewspaperTemplate: React.FC<TemplateProps> = (props) => <AdditionalTemplate {...props} variant="newspaper" />;
