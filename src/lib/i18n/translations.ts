export type UILanguage = 'en' | 'fr' | 'ar';

export interface Translations {
  appName: string;
  tagline: string;
  dashboard: string;
  newResume: string;
  myResumes: string;
  noResumesYet: string;
  createYourFirst: string;
  edit: string;
  delete: string;
  duplicate: string;
  preview: string;
  downloadPdf: string;
  generatingPdf: string;
  save: string;
  saving: string;
  saved: string;
  saveError: string;
  lastUpdated: string;
  templates: string;
  templateModern: string;
  templateClassic: string;
  templateMinimal: string;
  themeCustomization: string;
  primaryColor: string;
  typography: string;
  spacingDensity: string;
  densityCompact: string;
  densityNormal: string;
  densitySpacious: string;
  sectionOrder: string;
  moveUp: string;
  moveDown: string;
  sections: {
    personal: string;
    experience: string;
    education: string;
    skills: string;
    languages: string;
    projects: string;
    custom: string;
  };
  fields: {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    avatarUrl: string;
    uploadPhoto: string;
    summary: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    currentJob: string;
    description: string;
    institution: string;
    degree: string;
    fieldOfStudy: string;
    skillName: string;
    skillLevel: string;
    category: string;
    languageName: string;
    proficiency: string;
    projectTitle: string;
    projectUrl: string;
    technologies: string;
    sectionTitle: string;
    itemTitle: string;
    itemSubtitle: string;
    date: string;
  };
  actions: {
    addExperience: string;
    addEducation: string;
    addSkill: string;
    addLanguage: string;
    addProject: string;
    addCustomSection: string;
    addCustomItem: string;
    remove: string;
  };
  uiLanguageLabel: string;
  documentLanguageLabel: string;
  loginWithGoogle: string;
  demoLogin: string;
  tryAsGuest: string;
  guestMode: string;
  signOut: string;
  guestUser: string;
  printFallbackNotice: string;
}

export const translations: Record<UILanguage, Translations> = {
  en: {
    appName: 'EdgeCV Multilingual',
    tagline: 'Interactive Multilingual Resume Builder powered by Cloudflare Edge',
    dashboard: 'Dashboard',
    newResume: 'Create New Resume',
    myResumes: 'My Resumes',
    noResumesYet: 'No resumes created yet. Start with a curated template!',
    createYourFirst: 'Create your first resume',
    edit: 'Edit',
    delete: 'Delete',
    duplicate: 'Duplicate',
    preview: 'Live Preview',
    downloadPdf: 'Export PDF',
    generatingPdf: 'Rendering PDF...',
    save: 'Save',
    saving: 'Auto-saving...',
    saved: 'All changes saved to D1',
    saveError: 'Error saving changes',
    lastUpdated: 'Updated',
    templates: 'Templates',
    templateModern: 'Modern (Sidebar)',
    templateClassic: 'Classic (Single Column)',
    templateMinimal: 'Minimalist (Executive)',
    themeCustomization: 'Theme & Layout',
    primaryColor: 'Primary Color',
    typography: 'Typography Font',
    spacingDensity: 'Margin & Density',
    densityCompact: 'Compact',
    densityNormal: 'Normal',
    densitySpacious: 'Spacious',
    sectionOrder: 'Section Reordering',
    moveUp: 'Move Up',
    moveDown: 'Move Down',
    sections: {
      personal: 'Personal Information',
      experience: 'Work Experience',
      education: 'Education',
      skills: 'Skills',
      languages: 'Languages',
      projects: 'Projects',
      custom: 'Custom Sections',
    },
    fields: {
      fullName: 'Full Name',
      jobTitle: 'Professional Title',
      email: 'Email Address',
      phone: 'Phone Number',
      location: 'Location (City, Country)',
      website: 'Portfolio / Website',
      avatarUrl: 'Avatar Photo URL',
      uploadPhoto: 'Upload Photo (R2)',
      summary: 'Professional Summary',
      company: 'Company Name',
      position: 'Role / Job Title',
      startDate: 'Start Date (YYYY-MM)',
      endDate: 'End Date (YYYY-MM)',
      currentJob: 'I currently work here',
      description: 'Key Responsibilities & Achievements',
      institution: 'University / Institution',
      degree: 'Degree / Certificate',
      fieldOfStudy: 'Field of Study',
      skillName: 'Skill Name',
      skillLevel: 'Proficiency Level (1-5)',
      category: 'Skill Category (Optional)',
      languageName: 'Language',
      proficiency: 'Proficiency (e.g., Native, Fluent)',
      projectTitle: 'Project Title',
      projectUrl: 'Project Link',
      technologies: 'Technologies Used (comma separated)',
      sectionTitle: 'Section Title',
      itemTitle: 'Item Title',
      itemSubtitle: 'Organization / Subtitle',
      date: 'Date / Year',
    },
    actions: {
      addExperience: '+ Add Work Experience',
      addEducation: '+ Add Education',
      addSkill: '+ Add Skill',
      addLanguage: '+ Add Language',
      addProject: '+ Add Project',
      addCustomSection: '+ Add Custom Section',
      addCustomItem: '+ Add Item',
      remove: 'Delete',
    },
    uiLanguageLabel: 'UI Interface Language',
    documentLanguageLabel: 'Resume Document Language',
    loginWithGoogle: 'Sign in with Google',
    demoLogin: 'Try as Guest',
    tryAsGuest: 'Try as Guest (Live Preview)',
    guestMode: 'Guest Preview Mode',
    signOut: 'Sign Out',
    guestUser: 'Guest User',
    printFallbackNotice: 'High-res Edge PDF generation via Cloudflare Browser Rendering Puppeteer.',
  },
  ar: {
    appName: 'إيدج سي في (سيرة سحابية)',
    tagline: 'منشئ السير الذاتية التفاعلي متعدد اللغات بتقنيات الحوسبة الطرفية Cloudflare',
    dashboard: 'لوحة التحكم',
    newResume: 'إنشاء سيرة ذاتية جديدة',
    myResumes: 'سيري الذاتية',
    noResumesYet: 'لم تقم بإنشاء أي سيرة ذاتية بعد. ابدأ الآن بقالب احترافي!',
    createYourFirst: 'أنشئ سيرتك الذاتية الأولى',
    edit: 'تعديل',
    delete: 'حذف',
    duplicate: 'نسخ',
    preview: 'معاينة حية',
    downloadPdf: 'تصدير PDF',
    generatingPdf: 'جاري تصدير الملف...',
    save: 'حفظ',
    saving: 'جاري الحفظ التلقائي...',
    saved: 'تم حفظ كافة التغييرات في D1',
    saveError: 'فشل في حفظ التغييرات',
    lastUpdated: 'آخر تحديث',
    templates: 'القوالب والتصاميم',
    templateModern: 'عصري (شريط جانبي)',
    templateClassic: 'كلاسيكي (عمود واحد)',
    templateMinimal: 'بسيط (تنفيذي)',
    themeCustomization: 'تخصيص المظهر والتنسيق',
    primaryColor: 'اللون الرئيسي المميز',
    typography: 'نوع الخط العربي واللاتيني',
    spacingDensity: 'كثافة المسافات والهوامش',
    densityCompact: 'مضغوط (مكثف)',
    densityNormal: 'متوازن (عادي)',
    densitySpacious: 'رحيب (متباعد)',
    sectionOrder: 'إعادة ترتيب الأقسام',
    moveUp: 'تحريك لأعلى',
    moveDown: 'تحريك لأسفل',
    sections: {
      personal: 'المعلومات الشخصية',
      experience: 'الخبرات المهنية',
      education: 'المؤهلات التعليمية',
      skills: 'المهارات والقدرات',
      languages: 'اللغات',
      projects: 'المشاريع والإنجازات',
      custom: 'أقسام مخصصة إضافية',
    },
    fields: {
      fullName: 'الاسم الكامل',
      jobTitle: 'المسمى الوظيفي',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      location: 'الموقع (المدينة، الدولة)',
      website: 'الموقع الشخصي / محفظة الأعمال',
      avatarUrl: 'رابط الصورة الشخصية',
      uploadPhoto: 'رفع صورة (Cloudflare R2)',
      summary: 'الملخص المهني والنبذة التعريفية',
      company: 'اسم المنشأة أو الشركة',
      position: 'المسمى الوظيفي والمسؤوليات',
      startDate: 'تاريخ البدء (YYYY-MM)',
      endDate: 'تاريخ الانتهاء (YYYY-MM)',
      currentJob: 'أعمل هنا حالياً',
      description: 'أهم الإنجازات والمهام الرئيسية',
      institution: 'الجامعة أو المعهد التعليمي',
      degree: 'الدرجة العلمية / الشهادة',
      fieldOfStudy: 'التخصص الدراسي',
      skillName: 'اسم المهارة',
      skillLevel: 'مستوى الإتقان (1-5)',
      category: 'تصنيف المهارة (اختياري)',
      languageName: 'اللغة',
      proficiency: 'مستوى الإتقان (اللغة الأم، طليق، إلخ)',
      projectTitle: 'عنوان المشروع',
      projectUrl: 'رابط المشروع',
      technologies: 'التقنيات المستخدمة (مفصولة بفاصلة)',
      sectionTitle: 'عنوان القسم',
      itemTitle: 'عنوان العنصر',
      itemSubtitle: 'الجهة / العنوان الفرعي',
      date: 'التاريخ / السنة',
    },
    actions: {
      addExperience: '+ إضافة خبرة مهنية',
      addEducation: '+ إضافة مؤهل تعليمي',
      addSkill: '+ إضافة مهارة جديدة',
      addLanguage: '+ إضافة لغة',
      addProject: '+ إضافة مشروع',
      addCustomSection: '+ إضافة قسم مخصص',
      addCustomItem: '+ إضافة عنصر للقسم',
      remove: 'حذف',
    },
    uiLanguageLabel: 'لغة واجهة التطبيق',
    documentLanguageLabel: 'لغة وثيقة السيرة الذاتية',
    loginWithGoogle: 'تسجيل الدخول عبر Google',
    demoLogin: 'جرّب كزائر',
    tryAsGuest: 'جرّب كزائر (معاينة حية)',
    guestMode: 'وضع المعاينة كزائر',
    signOut: 'تسجيل الخروج',
    guestUser: 'مستخدم تجريبي',
    printFallbackNotice: 'تصدير عالي الدقة يعتمد على محرك Puppeteer السحابي من Cloudflare Browser Rendering.',
  },
  fr: {
    appName: 'EdgeCV Multilingue',
    tagline: 'Générateur interactif de CV multilingue optimisé pour Cloudflare Edge',
    dashboard: 'Tableau de bord',
    newResume: 'Nouveau CV',
    myResumes: 'Mes CVs',
    noResumesYet: 'Aucun CV créé pour le moment. Commencez avec un modèle élégant !',
    createYourFirst: 'Créer votre premier CV',
    edit: 'Modifier',
    delete: 'Supprimer',
    duplicate: 'Dupliquer',
    preview: 'Aperçu en direct',
    downloadPdf: 'Exporter en PDF',
    generatingPdf: 'Génération du PDF...',
    save: 'Enregistrer',
    saving: 'Enregistrement auto...',
    saved: 'Modifications sauvegardées sur D1',
    saveError: 'Erreur lors de la sauvegarde',
    lastUpdated: 'Mis à jour',
    templates: 'Modèles',
    templateModern: 'Moderne (Barre latérale)',
    templateClassic: 'Classique (Colonne unique)',
    templateMinimal: 'Minimaliste (Exécutif)',
    themeCustomization: 'Thème & Mise en page',
    primaryColor: 'Couleur Principale',
    typography: 'Typographie',
    spacingDensity: 'Espacement & Densité',
    densityCompact: 'Compact',
    densityNormal: 'Normal',
    densitySpacious: 'Spacieux',
    sectionOrder: 'Ordre des sections',
    moveUp: 'Monter',
    moveDown: 'Descendre',
    sections: {
      personal: 'Informations personnelles',
      experience: 'Expériences professionnelles',
      education: 'Formation & Diplômes',
      skills: 'Compétences',
      languages: 'Langues',
      projects: 'Projets réalisés',
      custom: 'Sections personnalisées',
    },
    fields: {
      fullName: 'Nom et prénom',
      jobTitle: 'Titre professionnel',
      email: 'Adresse e-mail',
      phone: 'Numéro de téléphone',
      location: 'Localisation (Ville, Pays)',
      website: 'Site web / Portfolio',
      avatarUrl: 'URL de la photo',
      uploadPhoto: 'Téléverser photo (R2)',
      summary: 'Profil & Résumé professionnel',
      company: 'Entreprise',
      position: 'Poste occupé',
      startDate: 'Date de début (AAAA-MM)',
      endDate: 'Date de fin (AAAA-MM)',
      currentJob: 'J\'occupe actuellement ce poste',
      description: 'Missions principales et réalisations',
      institution: 'Établissement / Université',
      degree: 'Diplôme obtenu',
      fieldOfStudy: 'Domaine d\'études',
      skillName: 'Nom de la compétence',
      skillLevel: 'Niveau (1-5)',
      category: 'Catégorie (optionnel)',
      languageName: 'Langue',
      proficiency: 'Niveau (ex. Maternelle, Courant)',
      projectTitle: 'Titre du projet',
      projectUrl: 'Lien vers le projet',
      technologies: 'Technologies utilisées (séparées par virgule)',
      sectionTitle: 'Titre de la section',
      itemTitle: 'Titre de l\'élément',
      itemSubtitle: 'Sous-titre / Organisation',
      date: 'Date / Année',
    },
    actions: {
      addExperience: '+ Ajouter une expérience',
      addEducation: '+ Ajouter une formation',
      addSkill: '+ Ajouter une compétence',
      addLanguage: '+ Ajouter une langue',
      addProject: '+ Ajouter un projet',
      addCustomSection: '+ Ajouter une section personnalisée',
      addCustomItem: '+ Ajouter un élément',
      remove: 'Supprimer',
    },
    uiLanguageLabel: 'Langue de l\'interface',
    documentLanguageLabel: 'Langue du document CV',
    loginWithGoogle: 'Se connecter avec Google',
    demoLogin: 'Essayer en tant qu\'invité',
    tryAsGuest: 'Essayer en tant qu\'invité (Aperçu en direct)',
    guestMode: 'Mode Aperçu Invité',
    signOut: 'Déconnexion',
    guestUser: 'Utilisateur invité',
    printFallbackNotice: 'Rendu PDF haute résolution avec Cloudflare Browser Rendering Puppeteer.',
  },
};

