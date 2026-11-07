import { z } from 'zod';

export type ResumeLanguage = 'ar' | 'en' | 'fr';
export type TemplateId =
  // 48 Master Templates
  | 'ats_classic'
  | 'ats_modern'
  | 'ats_executive'
  | 'ats_compact'
  | 'europass_clean'
  | 'uk_chronological'
  | 'canadian_professional'
  | 'corporate_director'
  | 'wall_street'
  | 'mckinsey_strategy'
  | 'silicon_vp'
  | 'legal_counsel'
  | 'terminal_cli'
  | 'devops_cloud'
  | 'data_scientist'
  | 'fullstack_code'
  | 'cyber_matrix'
  | 'vibrant_prism'
  | 'neo_brutalist'
  | 'magazine_editorial'
  | 'art_director'
  | 'film_cinema'
  | 'prismatic_sunset'
  | 'paris_couture'
  | 'swiss_grid'
  | 'tokyo_zen'
  | 'nordic_glacier'
  | 'architectural_blueprint'
  | 'monochrome_gallery'
  | 'terracotta_studio'
  | 'berlin_industrial'
  | 'oxford_scholar'
  | 'clinical_physician'
  | 'research_fellow'
  | 'visual_timeline'
  // Legacy backward-compatibility mappings
  | 'modern'
  | 'classic'
  | 'minimal'
  | 'executive'
  | 'compact'
  | 'creative'
  | 'tech'
  | 'elegant'
  | 'timeline'
  | 'startup'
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
  | 'newspaper'
  | 'architect'
  | 'consultant'
  | 'healthcare'
  | 'legal'
  | 'film'
  | 'product'
  | 'research'
  | 'quiet'
  | 'contrast'
  | 'cobalt'
  | 'terracotta'
  | 'gridline'
  | 'prism'
  | 'aurora'
  | 'nexus'
  | 'catalyst'
  | 'vanguard'
  | 'summit'
  | 'matrix'
  | 'harmony'
  | 'glacier'
  | 'velvet'
  | 'beacon'
  | 'ember'
  | 'quantum'
  | 'heritage';
export type Density = 'compact' | 'normal' | 'spacious';
export type Alignment = 'left' | 'center' | 'right';
export type FontFamily =
  | 'inter'
  | 'roboto'
  | 'merriweather'
  | 'playfair'
  | 'outfit'
  | 'lora'
  | 'jetbrains'
  | 'cairo'
  | 'tajawal'
  | 'amiri'
  | 'almarai'
  | 'changa';
export type FontSize = 'sm' | 'base' | 'lg';
export type LineHeight = 'tight' | 'normal' | 'relaxed';
export type LetterSpacing = 'tight' | 'normal' | 'wide';
export type PageMargin = 'compact' | 'normal' | 'spacious';
export type PaperFormat = 'a4' | 'letter';
export type HeaderStyle = 'underlined' | 'double-underline' | 'left-accent' | 'filled' | 'minimal' | 'badge';
export type PhotoShape = 'circle' | 'rounded' | 'square' | 'hidden';
export type CardStyle = 'bordered' | 'flat' | 'filled' | 'elevated';
export type SkillDisplay = 'pills' | 'bars' | 'dots' | 'tags';
export type HeaderLayout = 'classic' | 'split' | 'banner' | 'centered';
export type PaperTone = 'white' | 'cream' | 'linen' | 'slate' | 'obsidian' | 'nordic';
export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ResumeStyle {
  primaryColor: string;
  accentColor?: string;
  fontFamily: FontFamily;
  density: Density;
  fontSize: FontSize;
  headingSize?: 'sm' | 'base' | 'lg' | 'xl';
  lineHeight?: LineHeight;
  letterSpacing?: LetterSpacing;
  pageMargin?: PageMargin;
  paperFormat?: PaperFormat;
  headerStyle?: HeaderStyle;
  headerLineThickness?: 'thin' | 'medium' | 'thick';
  showIcons?: boolean;
  photoShape?: PhotoShape;
  showPageNumbers?: boolean;
  sectionTitleAlign?: Alignment;
  headerAlign?: Alignment;
  showLanguageBars?: boolean;
  cardStyle?: CardStyle;
  skillDisplay?: SkillDisplay;
  headerLayout?: HeaderLayout;
  paperTone?: PaperTone;
  avatarSize?: AvatarSize;
  showDateBadges?: boolean;
  // Precise numeric controls
  customMarginMm?: number;
  customFontSizePx?: number;
  customHeadingSizePx?: number;
  customLineHeight?: number;
  customLetterSpacingEm?: number;
}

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
  level?: number; // 1 to 5 (or 20% to 100%)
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
  style: ResumeStyle;
  sectionOrder: string[];
  customSectionTitles?: Record<string, string>;
  hiddenSections?: string[];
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
    primaryColor: z.string().default('#1e40af'),
    accentColor: z.string().optional().default('#64748b'),
    fontFamily: z
      .enum([
        'inter',
        'roboto',
        'merriweather',
        'playfair',
        'outfit',
        'lora',
        'jetbrains',
        'cairo',
        'tajawal',
        'amiri',
        'almarai',
        'changa',
      ])
      .default('inter'),
    density: z.enum(['compact', 'normal', 'spacious']).default('normal'),
    fontSize: z.enum(['sm', 'base', 'lg']).default('base'),
    headingSize: z.enum(['sm', 'base', 'lg', 'xl']).optional().default('base'),
    lineHeight: z.enum(['tight', 'normal', 'relaxed']).optional().default('normal'),
    letterSpacing: z.enum(['tight', 'normal', 'wide']).optional().default('normal'),
    pageMargin: z.enum(['compact', 'normal', 'spacious']).optional().default('normal'),
    paperFormat: z.enum(['a4', 'letter']).optional().default('a4'),
    headerStyle: z
      .enum(['underlined', 'double-underline', 'left-accent', 'filled', 'minimal', 'badge'])
      .optional()
      .default('underlined'),
    headerLineThickness: z.enum(['thin', 'medium', 'thick']).optional().default('medium'),
    showIcons: z.boolean().optional().default(true),
    photoShape: z.enum(['circle', 'rounded', 'square', 'hidden']).optional().default('circle'),
    showPageNumbers: z.boolean().optional().default(false),
    sectionTitleAlign: z.enum(['left', 'center', 'right']).optional().default('left'),
    headerAlign: z.enum(['left', 'center', 'right']).optional().default('left'),
    showLanguageBars: z.boolean().optional().default(true),
    cardStyle: z.enum(['bordered', 'flat', 'filled', 'elevated']).optional().default('bordered'),
    skillDisplay: z.enum(['pills', 'bars', 'dots', 'tags']).optional().default('pills'),
    headerLayout: z.enum(['classic', 'split', 'banner', 'centered']).optional().default('classic'),
    paperTone: z.enum(['white', 'cream', 'linen', 'slate', 'obsidian', 'nordic']).optional().default('white'),
    avatarSize: z.enum(['sm', 'md', 'lg', 'xl']).optional().default('md'),
    showDateBadges: z.boolean().optional().default(true),
    customMarginMm: z.number().min(5).max(35).optional().default(15),
    customFontSizePx: z.number().min(9).max(20).optional().default(13),
    customHeadingSizePx: z.number().min(12).max(30).optional().default(16),
    customLineHeight: z.number().min(1.0).max(2.5).optional().default(1.4),
    customLetterSpacingEm: z.number().min(-0.05).max(0.2).optional().default(0),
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
  customSectionTitles: z.record(z.string(), z.string()).optional().default({}),
  hiddenSections: z.array(z.string()).optional().default([]),
});

