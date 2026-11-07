import { create } from 'zustand';
import {
  ResumeContent,
  ResumeCustomization,
  ResumeLanguage,
  TemplateId,
  PersonalInfo,
  ExperienceItem,
  EducationItem,
  SkillItem,
  LanguageItem,
  ProjectItem,
  CustomSection,
  CustomSectionItem,
  SectionColumnAssignment,
} from '@/lib/types/resume';
import { UILanguage } from '@/lib/i18n/translations';
import {
  defaultCustomization,
  PersonaGender,
  getSamplePersona,
  isSamplePersonaContent,
} from '@/lib/data/sampleResumes';
import {
  getSignatureStyleForTemplate,
  getDefaultSectionColumnsForMode,
} from '@/lib/data/templatePresets';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

interface ResumeState {
  resumeId: string | null;
  isGuest: boolean;
  title: string;
  language: ResumeLanguage;
  templateId: TemplateId | string;
  content: ResumeContent;
  customization: ResumeCustomization;
  uiLanguage: UILanguage;
  personaGender: PersonaGender;
  saveStatus: SaveStatus;
  lastSaved: Date | null;
  isDirty: boolean;
  pageCount: number;

  // Actions
  initResume: (data: {
    id: string;
    title: string;
    language: ResumeLanguage;
    templateId: string;
    content: ResumeContent;
    customization: ResumeCustomization;
    isGuest?: boolean;
  }) => void;
  setIsGuest: (isGuest: boolean) => void;
  setTitle: (title: string) => void;
  setLanguage: (lang: ResumeLanguage) => void;
  setUiLanguage: (lang: UILanguage) => void;
  setTemplateId: (templateId: TemplateId | string) => void;
  loadPersona: (gender?: PersonaGender) => void;
  resetToTemplateDefaults: () => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;

  // Experience actions
  addExperience: () => void;
  updateExperience: (id: string, item: Partial<ExperienceItem>) => void;
  removeExperience: (id: string) => void;

  // Education actions
  addEducation: () => void;
  updateEducation: (id: string, item: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;

  // Skill actions
  addSkill: () => void;
  updateSkill: (id: string, item: Partial<SkillItem>) => void;
  removeSkill: (id: string) => void;

  // Language actions
  addLanguageItem: () => void;
  updateLanguageItem: (id: string, item: Partial<LanguageItem>) => void;
  removeLanguageItem: (id: string) => void;

  // Project actions
  addProject: () => void;
  updateProject: (id: string, item: Partial<ProjectItem>) => void;
  removeProject: (id: string) => void;

  // Custom Section actions
  addCustomSection: () => void;
  updateCustomSectionTitle: (sectionId: string, title: string) => void;
  removeCustomSection: (sectionId: string) => void;
  addCustomItem: (sectionId: string) => void;
  updateCustomItem: (sectionId: string, itemId: string, item: Partial<CustomSectionItem>) => void;
  removeCustomItem: (sectionId: string, itemId: string) => void;

  // Customization actions
  updateStyle: (style: Partial<ResumeCustomization['style']>) => void;
  moveSection: (index: number, direction: 'up' | 'down') => void;
  reorderSections: (newOrder: string[]) => void;
  resetSectionOrder: () => void;
  setCustomSectionTitle: (sectionKey: string, title: string) => void;
  toggleSectionVisibility: (sectionKey: string) => void;
  setSectionColumn: (sectionKey: string, column: SectionColumnAssignment) => void;
  setSectionColumns: (mapping: Record<string, SectionColumnAssignment>) => void;
  setSectionPage: (sectionKey: string, page: number) => void;
  reorderColumnSections: (column: SectionColumnAssignment, orderedKeys: string[]) => void;
  setPageCount: (count: number) => void;

  // Save sync
  triggerSave: () => Promise<void>;
}

export const useResumeStore = create<ResumeState>((set, get) => ({
  resumeId: null,
  isGuest: false,
  title: 'Untitled Resume',
  language: 'en',
  templateId: 'modern',
  content: {
    personalInfo: {
      fullName: '',
      jobTitle: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
    },
    workExperience: [],
    education: [],
    skills: [],
    languages: [],
    projects: [],
    customSections: [],
  },
  customization: defaultCustomization,
  uiLanguage: 'en',
  personaGender: 'female',
  saveStatus: 'idle',
  lastSaved: null,
  isDirty: false,
  pageCount: 1,

  initResume: (data) => {
    const avatar = data.content?.personalInfo?.avatarUrl || '';
    const initialGender: PersonaGender = avatar.includes('men.webp') ? 'male' : 'female';
    set({
      resumeId: data.id,
      isGuest: Boolean(data.isGuest || data.id === 'guest'),
      title: data.title,
      language: data.language,
      templateId: data.templateId,
      content: data.content,
      customization: data.customization,
      personaGender: initialGender,
      isDirty: false,
      saveStatus: data.isGuest ? 'idle' : 'saved',
    });
  },

  setIsGuest: (isGuest) => set({ isGuest }),

  setTitle: (title) => set({ title, isDirty: true }),

  setLanguage: (language) => {
    const currentLang = get().language;
    const currentCustom = get().customization;
    const recommendedFont = language === 'ar' ? 'cairo' : 'inter';
    const isCurrentSample = isSamplePersonaContent(get().content);

    // If current content is sample mock data, automatically switch to matching language version of the persona
    const newContent = isCurrentSample
      ? getSamplePersona(language, get().personaGender).content
      : get().content;
    const newTitle = isCurrentSample
      ? getSamplePersona(language, get().personaGender).title
      : get().title;

    set({
      language,
      content: newContent,
      title: newTitle,
      isDirty: true,
      customization: {
        ...currentCustom,
        style: {
          ...currentCustom.style,
          fontFamily: recommendedFont,
          headingFontFamily: undefined, // Clear any conflicting language-incompatible heading font
        },
      },
    });
  },

  setUiLanguage: (uiLanguage) => set({ uiLanguage }),

  setTemplateId: (templateId) => {
    const currentLang = get().language;
    const currentCustom = get().customization;
    const signatureStyle = getSignatureStyleForTemplate(templateId as string, currentLang);
    const defaultSectionColumns = getDefaultSectionColumnsForMode(signatureStyle.pageColumns);

    // Alternate persona between female and male each time user picks a template
    const nextGender: PersonaGender = get().personaGender === 'female' ? 'male' : 'female';
    const isCurrentSample = isSamplePersonaContent(get().content);

    const newContent = isCurrentSample
      ? getSamplePersona(currentLang, nextGender).content
      : get().content;
    const newTitle = isCurrentSample
      ? getSamplePersona(currentLang, nextGender).title
      : get().title;

    set({
      templateId,
      personaGender: nextGender,
      content: newContent,
      title: newTitle,
      isDirty: true,
      customization: {
        ...currentCustom,
        sectionColumns: defaultSectionColumns,
        style: {
          ...currentCustom.style,
          ...signatureStyle,
        },
      },
    });
  },

  loadPersona: (gender) => {
    const currentLang = get().language;
    const targetGender: PersonaGender =
      gender || (get().personaGender === 'female' ? 'male' : 'female');
    const persona = getSamplePersona(currentLang, targetGender);
    set({
      personaGender: targetGender,
      content: persona.content,
      title: persona.title,
      isDirty: true,
    });
  },

  resetToTemplateDefaults: () => {
    const currentTmpl = get().templateId;
    const currentLang = get().language;
    const currentCustom = get().customization;
    const signatureStyle = getSignatureStyleForTemplate(currentTmpl as string, currentLang);
    const defaultSectionColumns = getDefaultSectionColumnsForMode(signatureStyle.pageColumns);
    set({
      isDirty: true,
      customization: {
        ...currentCustom,
        sectionColumns: defaultSectionColumns,
        style: {
          ...currentCustom.style,
          ...signatureStyle,
        },
      },
    });
  },

  updatePersonalInfo: (info) =>
    set((state) => ({
      content: {
        ...state.content,
        personalInfo: { ...state.content.personalInfo, ...info },
      },
      isDirty: true,
    })),

  // Experience
  addExperience: () =>
    set((state) => ({
      content: {
        ...state.content,
        workExperience: [
          ...state.content.workExperience,
          {
            id: `exp-${crypto.randomUUID().slice(0, 8)}`,
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
          },
        ],
      },
      isDirty: true,
    })),

  updateExperience: (id, item) =>
    set((state) => ({
      content: {
        ...state.content,
        workExperience: state.content.workExperience.map((exp) =>
          exp.id === id ? { ...exp, ...item } : exp
        ),
      },
      isDirty: true,
    })),

  removeExperience: (id) =>
    set((state) => ({
      content: {
        ...state.content,
        workExperience: state.content.workExperience.filter((exp) => exp.id !== id),
      },
      isDirty: true,
    })),

  // Education
  addEducation: () =>
    set((state) => ({
      content: {
        ...state.content,
        education: [
          ...state.content.education,
          {
            id: `edu-${crypto.randomUUID().slice(0, 8)}`,
            institution: '',
            degree: '',
            field: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
          },
        ],
      },
      isDirty: true,
    })),

  updateEducation: (id, item) =>
    set((state) => ({
      content: {
        ...state.content,
        education: state.content.education.map((edu) =>
          edu.id === id ? { ...edu, ...item } : edu
        ),
      },
      isDirty: true,
    })),

  removeEducation: (id) =>
    set((state) => ({
      content: {
        ...state.content,
        education: state.content.education.filter((edu) => edu.id !== id),
      },
      isDirty: true,
    })),

  // Skills
  addSkill: () =>
    set((state) => ({
      content: {
        ...state.content,
        skills: [
          ...state.content.skills,
          {
            id: `sk-${crypto.randomUUID().slice(0, 8)}`,
            name: '',
            level: 4,
          },
        ],
      },
      isDirty: true,
    })),

  updateSkill: (id, item) =>
    set((state) => ({
      content: {
        ...state.content,
        skills: state.content.skills.map((sk) => (sk.id === id ? { ...sk, ...item } : sk)),
      },
      isDirty: true,
    })),

  removeSkill: (id) =>
    set((state) => ({
      content: {
        ...state.content,
        skills: state.content.skills.filter((sk) => sk.id !== id),
      },
      isDirty: true,
    })),

  // Languages
  addLanguageItem: () =>
    set((state) => ({
      content: {
        ...state.content,
        languages: [
          ...state.content.languages,
          {
            id: `lang-${crypto.randomUUID().slice(0, 8)}`,
            name: '',
            proficiency: 'Fluent',
          },
        ],
      },
      isDirty: true,
    })),

  updateLanguageItem: (id, item) =>
    set((state) => ({
      content: {
        ...state.content,
        languages: state.content.languages.map((l) => (l.id === id ? { ...l, ...item } : l)),
      },
      isDirty: true,
    })),

  removeLanguageItem: (id) =>
    set((state) => ({
      content: {
        ...state.content,
        languages: state.content.languages.filter((l) => l.id !== id),
      },
      isDirty: true,
    })),

  // Projects
  addProject: () =>
    set((state) => ({
      content: {
        ...state.content,
        projects: [
          ...state.content.projects,
          {
            id: `proj-${crypto.randomUUID().slice(0, 8)}`,
            title: '',
            description: '',
            url: '',
            technologies: [],
          },
        ],
      },
      isDirty: true,
    })),

  updateProject: (id, item) =>
    set((state) => ({
      content: {
        ...state.content,
        projects: state.content.projects.map((p) => (p.id === id ? { ...p, ...item } : p)),
      },
      isDirty: true,
    })),

  removeProject: (id) =>
    set((state) => ({
      content: {
        ...state.content,
        projects: state.content.projects.filter((p) => p.id !== id),
      },
      isDirty: true,
    })),

  // Custom Sections
  addCustomSection: () =>
    set((state) => ({
      content: {
        ...state.content,
        customSections: [
          ...state.content.customSections,
          {
            id: `sec-${crypto.randomUUID().slice(0, 8)}`,
            title: 'New Section',
            items: [
              {
                id: `item-${crypto.randomUUID().slice(0, 8)}`,
                title: '',
                description: '',
              },
            ],
          },
        ],
      },
      isDirty: true,
    })),

  updateCustomSectionTitle: (sectionId, title) =>
    set((state) => ({
      content: {
        ...state.content,
        customSections: state.content.customSections.map((sec) =>
          sec.id === sectionId ? { ...sec, title } : sec
        ),
      },
      isDirty: true,
    })),

  removeCustomSection: (sectionId) =>
    set((state) => ({
      content: {
        ...state.content,
        customSections: state.content.customSections.filter((sec) => sec.id !== sectionId),
      },
      isDirty: true,
    })),

  addCustomItem: (sectionId) =>
    set((state) => ({
      content: {
        ...state.content,
        customSections: state.content.customSections.map((sec) =>
          sec.id === sectionId
            ? {
                ...sec,
                items: [
                  ...sec.items,
                  {
                    id: `item-${crypto.randomUUID().slice(0, 8)}`,
                    title: '',
                    description: '',
                  },
                ],
              }
            : sec
        ),
      },
      isDirty: true,
    })),

  updateCustomItem: (sectionId, itemId, item) =>
    set((state) => ({
      content: {
        ...state.content,
        customSections: state.content.customSections.map((sec) =>
          sec.id === sectionId
            ? {
                ...sec,
                items: sec.items.map((it) => (it.id === itemId ? { ...it, ...item } : it)),
              }
            : sec
        ),
      },
      isDirty: true,
    })),

  removeCustomItem: (sectionId, itemId) =>
    set((state) => ({
      content: {
        ...state.content,
        customSections: state.content.customSections.map((sec) =>
          sec.id === sectionId
            ? {
                ...sec,
                items: sec.items.filter((it) => it.id !== itemId),
              }
            : sec
        ),
      },
      isDirty: true,
    })),

  // Customization
  updateStyle: (styleUpdate) =>
    set((state) => ({
      customization: {
        ...state.customization,
        style: { ...state.customization.style, ...styleUpdate },
      },
      isDirty: true,
    })),

  moveSection: (index, direction) =>
    set((state) => {
      const order = [...state.customization.sectionOrder];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= order.length) return state;

      const temp = order[index];
      order[index] = order[targetIndex];
      order[targetIndex] = temp;

      return {
        customization: {
          ...state.customization,
          sectionOrder: order,
        },
        isDirty: true,
      };
    }),

  reorderSections: (newOrder) =>
    set((state) => ({
      customization: {
        ...state.customization,
        sectionOrder: newOrder,
      },
      isDirty: true,
    })),

  resetSectionOrder: () =>
    set((state) => ({
      customization: {
        ...state.customization,
        sectionOrder: [
          'personal',
          'experience',
          'education',
          'skills',
          'languages',
          'projects',
          'custom',
        ],
      },
      isDirty: true,
    })),

  setCustomSectionTitle: (sectionKey, title) =>
    set((state) => ({
      customization: {
        ...state.customization,
        customSectionTitles: {
          ...(state.customization.customSectionTitles || {}),
          [sectionKey]: title,
        },
      },
      isDirty: true,
    })),

  toggleSectionVisibility: (sectionKey) =>
    set((state) => {
      const hidden = state.customization.hiddenSections || [];
      const isHidden = hidden.includes(sectionKey);
      return {
        customization: {
          ...state.customization,
          hiddenSections: isHidden
            ? hidden.filter((k) => k !== sectionKey)
            : [...hidden, sectionKey],
        },
        isDirty: true,
      };
    }),

  setSectionColumn: (sectionKey, column) =>
    set((state) => ({
      customization: {
        ...state.customization,
        sectionColumns: {
          ...(state.customization.sectionColumns || {}),
          [sectionKey]: column,
        },
      },
      isDirty: true,
    })),

  setSectionColumns: (mapping) =>
    set((state) => ({
      customization: {
        ...state.customization,
        sectionColumns: {
          ...(state.customization.sectionColumns || {}),
          ...mapping,
        },
      },
      isDirty: true,
    })),

  reorderColumnSections: (column, orderedKeys) =>
    set((state) => {
      const existingOrder = state.customization.sectionOrder || [];
      const updatedMapping = { ...(state.customization.sectionColumns || {}) };
      orderedKeys.forEach((k) => {
        updatedMapping[k] = column;
      });

      // Maintain orderedKeys at their position or append
      const otherKeys = existingOrder.filter((k) => !orderedKeys.includes(k));
      const combined = [...otherKeys, ...orderedKeys];

      return {
        customization: {
          ...state.customization,
          sectionOrder: combined,
          sectionColumns: updatedMapping,
        },
        isDirty: true,
      };
    }),

  setPageCount: (count) => set({ pageCount: Math.max(1, count) }),

  setSectionPage: (sectionKey, page) =>
    set((state) => ({
      customization: {
        ...state.customization,
        sectionPages: {
          ...(state.customization.sectionPages || {}),
          [sectionKey]: Math.max(1, page),
        },
      },
      isDirty: true,
    })),

  triggerSave: async () => {
    const { resumeId, isGuest, title, language, templateId, content, customization } = get();
    if (!resumeId) return;

    if (isGuest || resumeId === 'guest') {
      // Guest edits in memory only; saving to D1 is disabled
      set({ isDirty: false, saveStatus: 'idle' });
      return;
    }

    set({ saveStatus: 'saving' });
    try {
      const res = await fetch(`/api/resumes/${resumeId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          language,
          templateId,
          contentJson: content,
          customizationJson: customization,
        }),
      });

      if (!res.ok) throw new Error('Save failed');

      set({
        saveStatus: 'saved',
        lastSaved: new Date(),
        isDirty: false,
      });
    } catch (err) {
      console.error('Auto-save error:', err);
      set({ saveStatus: 'error' });
    }
  },
}));

