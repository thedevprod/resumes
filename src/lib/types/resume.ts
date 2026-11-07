import { z } from 'zod';

export type ResumeLanguage = 'ar' | 'en' | 'fr';
export type TemplateId =
  // 52 Master Global Templates
  | 'harvard_ats'
  | 'stanford_tech'
  | 'mit_stem'
  | 'wharton_finance'
  | 'yale_legal'
  | 'columbia_exec'
  | 'canadian_standard'
  | 'sydney_metro'
  | 'europass_clean'
  | 'uk_chronological'
  | 'mckinsey_advisory'
  | 'vanguard_leadership'
  | 'summit_alpine'
  | 'catalyst_operator'
  | 'dubai_executive'
  | 'riyadh_vision'
  | 'zurich_wealth'
  | 'singapore_hub'
  | 'london_city'
  | 'silicon_architect'
  | 'terminal_developer'
  | 'quantum_ai'
  | 'cobalt_cloud'
  | 'orbit_systems'
  | 'nexus_fullstack'
  | 'data_metrics'
  | 'gridline_spec'
  | 'cyber_matrix'
  | 'bengaluru_tech'
  | 'studio_creative'
  | 'vibrant_prism'
  | 'neo_brutalism'
  | 'paris_couture'
  | 'milan_architecture'
  | 'film_cinema'
  | 'terracotta_studio'
  | 'beirut_atelier'
  | 'amsterdam_digital'
  | 'swiss_grid'
  | 'tokyo_zen'
  | 'stockholm_nordic'
  | 'broadsheet_news'
  | 'monochrome_gallery'
  | 'noir_prestige'
  | 'quiet_restraint'
  | 'oxford_scholar'
  | 'cambridge_research'
  | 'clinical_physician'
  | 'legal_advocate'
  | 'healthcare_nursing'
  | 'heritage_diplomat'
  | 'startup_founder'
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
  // Latin Sans-Serif
  | 'inter'
  | 'roboto'
  | 'outfit'
  | 'jakarta'
  | 'poppins'
  | 'montserrat'
  | 'dm-sans'
  | 'open-sans'
  | 'lato'
  | 'raleway'
  | 'space-grotesk'
  | 'work-sans'
  | 'manrope'
  | 'nunito'
  | 'cabin'
  | 'archivo'
  // Latin Serif
  | 'merriweather'
  | 'playfair'
  | 'lora'
  | 'cormorant'
  | 'eb-garamond'
  | 'cinzel'
  | 'libre-baskerville'
  | 'bodoni'
  | 'prata'
  // Latin Monospace
  | 'jetbrains'
  | 'fira-code'
  | 'space-mono'
  | 'source-code'
  // Arabic Modern & Geometric Sans
  | 'cairo'
  | 'tajawal'
  | 'almarai'
  | 'alexandria'
  | 'readex'
  | 'ibm-arabic'
  | 'noto-arabic'
  | 'rubik'
  | 'mada'
  // Arabic Headline & Kufi
  | 'changa'
  | 'noto-kufi'
  | 'reem-kufi'
  | 'aref-ruqaa'
  // Arabic Classical & Naskh
  | 'amiri'
  | 'el-messiri'
  | 'scheherazade'
  | 'marhey';
export type FontSize = 'sm' | 'base' | 'lg';
export type LineHeight = 'tight' | 'normal' | 'relaxed';
export type LetterSpacing = 'tight' | 'normal' | 'wide';
export type PageMargin = 'compact' | 'normal' | 'spacious';
export type PaperFormat = 'a4' | 'letter';
export type HeaderStyle = 'underlined' | 'double-underline' | 'left-accent' | 'filled' | 'minimal' | 'badge';
export type HeaderBorderStyle = 'solid' | 'dashed' | 'dotted' | 'double' | 'gradient' | 'none';
export type BulletStyle = 'none' | 'disc' | 'dash' | 'square' | 'chevron' | 'arrow' | 'diamond' | 'star' | 'bullet' | 'hyphen';
export type CardRadius = 'none' | 'sm' | 'md' | 'lg';
export type NameTransform = 'none' | 'uppercase' | 'capitalize';
export type PhotoShape = 'circle' | 'rounded' | 'square' | 'hidden';
export type AvatarFilter =
  | 'none'
  | 'grayscale'
  | 'warm'
  | 'cool'
  | 'contrast'
  | 'sepia'
  | 'vintage'
  | 'dramatic'
  | 'noir'
  | 'vivid';
export type PersonalInfoLayout = 'classic' | 'split' | 'centered' | 'banner' | 'compact-inline';
export type PersonalInfoDirection = 'auto' | 'ltr' | 'rtl';
export type AvatarBorderWidth = 'none' | 'thin' | 'medium' | 'thick';
export type AvatarBorderColor = 'primary' | 'white' | 'slate' | 'none';
export type AvatarShadow = 'none' | 'sm' | 'md' | 'lg';
export type CardStyle = 'none' | 'bordered' | 'flat' | 'filled' | 'elevated' | 'flat-minimal' | 'tinted';
export type SkillDisplay = 'pills' | 'bars' | 'dots' | 'tags' | 'inline' | 'minimal-dots' | 'inline-comma';
export type HeaderLayout = 'classic' | 'split' | 'banner' | 'centered';
export type PaperTone = 'white' | 'cream' | 'linen' | 'slate' | 'obsidian' | 'nordic';
export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type PageColumns = 'single' | 'two-equal' | 'two-left-sidebar' | 'two-right-sidebar' | 'three-column' | 'custom';
export type ColumnFlowMode = 'continuous-flow' | 'placement';
export type SectionColumnAssignment = 'col1' | 'col2' | 'col3' | 'full';
export type ColumnGap = 'sm' | 'md' | 'lg' | 'xl';
export type ColumnDivider = 'none' | 'solid' | 'dashed' | 'dotted';
export type ContentDensityMode = 'compact' | 'balanced' | 'generous';
export type PageBackgroundType = 'none' | 'solid' | 'gradient' | 'abstract' | 'nature' | 'ocean';
export type PageFrameStyle = 'none' | 'full-border' | 'double-frame' | 'corner-accents' | 'diploma' | 'minimal-inset';

export interface ResumeStyle {
  primaryColor: string;
  accentColor?: string;
  fontFamily: FontFamily;
  headingFontFamily?: FontFamily;
  density: Density;
  fontSize: FontSize;
  headingSize?: 'sm' | 'base' | 'lg' | 'xl';
  lineHeight?: LineHeight;
  letterSpacing?: LetterSpacing;
  pageMargin?: PageMargin;
  paperFormat?: PaperFormat;
  headerStyle?: HeaderStyle;
  headerBorderStyle?: HeaderBorderStyle;
  headerLineThickness?: 'thin' | 'medium' | 'thick';
  bulletStyle?: BulletStyle;
  cardRadius?: CardRadius;
  nameTransform?: NameTransform;
  showIcons?: boolean;
  photoShape?: PhotoShape;
  showPageNumbers?: boolean;
  sectionTitleAlign?: Alignment;
  headerAlign?: Alignment;
  showLanguageBars?: boolean;
  cardStyle?: CardStyle;
  skillDisplay?: SkillDisplay;
  headerLayout?: HeaderLayout;
  personalInfoLayout?: PersonalInfoLayout;
  personalInfoDirection?: PersonalInfoDirection;
  paperTone?: PaperTone;
  avatarSize?: AvatarSize;
  avatarFilter?: AvatarFilter;
  avatarBorderWidth?: AvatarBorderWidth;
  avatarBorderColor?: AvatarBorderColor;
  avatarShadow?: AvatarShadow;
  customAvatarSizePx?: number;
  showDateBadges?: boolean;
  // Page Columns System (MS Word layout parity)
  pageColumns?: PageColumns;
  columnCount?: 1 | 2 | 3;
  columnSizeRatio?: number; // 20 to 80 (Col 1 percentage width)
  columnWidths?: number[];
  columnFlowMode?: ColumnFlowMode;
  columnGap?: ColumnGap;
  columnDivider?: ColumnDivider;
  // Page Background & Margin Frame Architecture
  pageBackgroundType?: PageBackgroundType;
  pageBackgroundPreset?: string;
  pageFrameStyle?: PageFrameStyle;
  pageFrameColor?: string;
  pageFrameWidth?: 'thin' | 'medium' | 'thick';
  // Precise numeric controls
  customMarginMm?: number;
  customFontSizePx?: number;
  customHeadingSizePx?: number;
  customNameSizePx?: number;
  customSectionGapPx?: number;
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
  sectionColumns?: Record<string, SectionColumnAssignment>;
  sectionPages?: Record<string, number>;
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
        'outfit',
        'jakarta',
        'poppins',
        'montserrat',
        'dm-sans',
        'open-sans',
        'lato',
        'raleway',
        'space-grotesk',
        'work-sans',
        'manrope',
        'nunito',
        'cabin',
        'archivo',
        'merriweather',
        'playfair',
        'lora',
        'cormorant',
        'eb-garamond',
        'cinzel',
        'libre-baskerville',
        'bodoni',
        'prata',
        'jetbrains',
        'fira-code',
        'space-mono',
        'source-code',
        'cairo',
        'tajawal',
        'almarai',
        'alexandria',
        'readex',
        'ibm-arabic',
        'noto-arabic',
        'rubik',
        'mada',
        'changa',
        'noto-kufi',
        'reem-kufi',
        'aref-ruqaa',
        'amiri',
        'el-messiri',
        'scheherazade',
        'marhey',
      ])
      .default('inter'),
    headingFontFamily: z
      .enum([
        'inter',
        'roboto',
        'outfit',
        'jakarta',
        'poppins',
        'montserrat',
        'dm-sans',
        'open-sans',
        'lato',
        'raleway',
        'space-grotesk',
        'work-sans',
        'manrope',
        'nunito',
        'cabin',
        'archivo',
        'merriweather',
        'playfair',
        'lora',
        'cormorant',
        'eb-garamond',
        'cinzel',
        'libre-baskerville',
        'bodoni',
        'prata',
        'jetbrains',
        'fira-code',
        'space-mono',
        'source-code',
        'cairo',
        'tajawal',
        'almarai',
        'alexandria',
        'readex',
        'ibm-arabic',
        'noto-arabic',
        'rubik',
        'mada',
        'changa',
        'noto-kufi',
        'reem-kufi',
        'aref-ruqaa',
        'amiri',
        'el-messiri',
        'scheherazade',
        'marhey',
      ])
      .optional(),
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
    headerBorderStyle: z
      .enum(['solid', 'dashed', 'dotted', 'double', 'gradient', 'none'])
      .optional()
      .default('solid'),
    headerLineThickness: z.enum(['thin', 'medium', 'thick']).optional().default('medium'),
    bulletStyle: z.enum(['none', 'disc', 'dash', 'square', 'chevron', 'arrow', 'diamond', 'star', 'bullet', 'hyphen']).optional().default('disc'),
    cardRadius: z.enum(['none', 'sm', 'md', 'lg']).optional().default('md'),
    nameTransform: z.enum(['none', 'uppercase', 'capitalize']).optional().default('none'),
    showIcons: z.boolean().optional().default(true),
    photoShape: z.enum(['circle', 'rounded', 'square', 'hidden']).optional().default('circle'),
    showPageNumbers: z.boolean().optional().default(false),
    sectionTitleAlign: z.enum(['left', 'center', 'right']).optional().default('left'),
    headerAlign: z.enum(['left', 'center', 'right']).optional().default('left'),
    showLanguageBars: z.boolean().optional().default(true),
    cardStyle: z.enum(['none', 'bordered', 'flat', 'filled', 'elevated', 'flat-minimal', 'tinted']).optional().default('bordered'),
    skillDisplay: z.enum(['pills', 'bars', 'dots', 'tags', 'inline', 'minimal-dots', 'inline-comma']).optional().default('pills'),
    headerLayout: z.enum(['classic', 'split', 'banner', 'centered']).optional().default('classic'),
    personalInfoLayout: z.enum(['classic', 'split', 'centered', 'banner', 'compact-inline']).optional().default('classic'),
    personalInfoDirection: z.enum(['auto', 'ltr', 'rtl']).optional().default('auto'),
    paperTone: z.enum(['white', 'cream', 'linen', 'slate', 'obsidian', 'nordic']).optional().default('white'),
    avatarSize: z.enum(['sm', 'md', 'lg', 'xl']).optional().default('md'),
    avatarFilter: z
      .enum(['none', 'grayscale', 'warm', 'cool', 'contrast', 'sepia', 'vintage', 'dramatic', 'noir', 'vivid'])
      .optional()
      .default('none'),
    avatarBorderWidth: z.enum(['none', 'thin', 'medium', 'thick']).optional().default('medium'),
    avatarBorderColor: z.enum(['primary', 'white', 'slate', 'none']).optional().default('primary'),
    avatarShadow: z.enum(['none', 'sm', 'md', 'lg']).optional().default('sm'),
    customAvatarSizePx: z.number().min(48).max(180).optional(),
    showDateBadges: z.boolean().optional().default(true),
    // Page Columns System (MS Word layout parity)
    pageColumns: z
      .enum(['single', 'two-equal', 'two-left-sidebar', 'two-right-sidebar', 'three-column', 'custom'])
      .optional()
      .default('single'),
    columnCount: z.number().min(1).max(3).optional().default(1),
    columnSizeRatio: z.number().min(15).max(85).optional(),
    columnWidths: z.array(z.number()).optional(),
    columnFlowMode: z.enum(['continuous-flow', 'placement']).optional().default('placement'),
    columnGap: z.enum(['sm', 'md', 'lg', 'xl']).optional().default('md'),
    columnDivider: z.enum(['none', 'solid', 'dashed', 'dotted']).optional().default('none'),
    pageBackgroundType: z.enum(['none', 'solid', 'gradient', 'abstract', 'nature', 'ocean']).optional().default('none'),
    pageBackgroundPreset: z.string().optional(),
    pageFrameStyle: z.enum(['none', 'full-border', 'double-frame', 'corner-accents', 'diploma', 'minimal-inset']).optional().default('none'),
    pageFrameColor: z.string().optional(),
    pageFrameWidth: z.enum(['thin', 'medium', 'thick']).optional().default('medium'),
    customMarginMm: z.number().min(5).max(35).optional().default(15),
    customFontSizePx: z.number().min(9).max(20).optional().default(13),
    customHeadingSizePx: z.number().min(12).max(30).optional().default(16),
    customNameSizePx: z.number().min(18).max(48).optional(),
    customSectionGapPx: z.number().min(6).max(48).optional(),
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
  sectionColumns: z.record(z.string(), z.enum(['col1', 'col2', 'col3', 'full'])).optional().default({}),
  sectionPages: z.record(z.string(), z.number()).optional().default({}),
});

