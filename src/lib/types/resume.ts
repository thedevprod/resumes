import { z } from 'zod';

export type ResumeLanguage = 'ar' | 'en' | 'fr';
export type TemplateId = 'modern' | 'classic' | 'minimal';
export type Density = 'compact' | 'normal' | 'spacious';
export type FontFamily = 'inter' | 'cairo' | 'tajawal' | 'roboto' | 'merriweather';
export type FontSize = 'sm' | 'base' | 'lg';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  avatarUrl?: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level?: number; // 1 to 5
  category?: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string; // e.g. Native, Fluent, Intermediate, Basic
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  url?: string;
  technologies?: string[];
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: CustomSectionItem[];
}

export interface ResumeContent {
  personalInfo: PersonalInfo;
  workExperience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  languages: LanguageItem[];
  projects: ProjectItem[];
  customSections: CustomSection[];
}

export interface ResumeCustomization {
  style: {
    primaryColor: string;
    fontFamily: FontFamily;
    density: Density;
    fontSize: FontSize;
  };
  sectionOrder: string[];
}

// Zod validation schemas for forms and API routes
export const personalInfoSchema = z.object({
  fullName: z.string().min(1, 'Name is required'),
  jobTitle: z.string().min(1, 'Job title is required'),
  email: z.string().email('Invalid email address').or(z.literal('')),
  phone: z.string().optional().default(''),
  location: z.string().optional().default(''),
  website: z.string().optional().default(''),
  avatarUrl: z.string().optional().default(''),
  summary: z.string().optional().default(''),
});

export const experienceItemSchema = z.object({
  id: z.string(),
  company: z.string().min(1, 'Company is required'),
  position: z.string().min(1, 'Position is required'),
  location: z.string().optional().default(''),
  startDate: z.string().optional().default(''),
  endDate: z.string().optional().default(''),
  current: z.boolean().default(false),
  description: z.string().optional().default(''),
});

export const educationItemSchema = z.object({
  id: z.string(),
  institution: z.string().min(1, 'Institution is required'),
  degree: z.string().min(1, 'Degree is required'),
  field: z.string().optional().default(''),
  startDate: z.string().optional().default(''),
  endDate: z.string().optional().default(''),
  current: z.boolean().default(false),
  description: z.string().optional().default(''),
});

export const skillItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Skill name is required'),
  level: z.number().min(1).max(5).optional(),
  category: z.string().optional(),
});

export const languageItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Language name is required'),
  proficiency: z.string().min(1, 'Proficiency is required'),
});

export const projectItemSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Project title is required'),
  description: z.string().optional().default(''),
  url: z.string().optional().default(''),
  technologies: z.array(z.string()).optional().default([]),
});

export const customSectionItemSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Item title is required'),
  subtitle: z.string().optional().default(''),
  date: z.string().optional().default(''),
  description: z.string().optional().default(''),
});

export const customSectionSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Section title is required'),
  items: z.array(customSectionItemSchema).default([]),
});

export const resumeContentSchema = z.object({
  personalInfo: personalInfoSchema,
  workExperience: z.array(experienceItemSchema).default([]),
  education: z.array(educationItemSchema).default([]),
  skills: z.array(skillItemSchema).default([]),
  languages: z.array(languageItemSchema).default([]),
  projects: z.array(projectItemSchema).default([]),
  customSections: z.array(customSectionSchema).default([]),
});

export const resumeCustomizationSchema = z.object({
  style: z.object({
    primaryColor: z.string().default('#2563eb'),
    fontFamily: z.enum(['inter', 'cairo', 'tajawal', 'roboto', 'merriweather']).default('inter'),
    density: z.enum(['compact', 'normal', 'spacious']).default('normal'),
    fontSize: z.enum(['sm', 'base', 'lg']).default('base'),
  }),
  sectionOrder: z.array(z.string()).default([
    'personal',
    'experience',
    'education',
    'skills',
    'languages',
    'projects',
    'custom',
  ]),
});

