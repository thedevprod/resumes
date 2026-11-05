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
  templateExecutive: string;
  templateCompact: string;
  templateCreative: string;
  themeCustomization: string;
  primaryColor: string;
  typography: string;
  spacingDensity: string;
  densityCompact: string;
  densityNormal: string;
  densitySpacious: string;
  fontSizeScale: string;
  headingSize: string;
  lineSpacing: string;
  letterSpacing: string;
  pageMargins: string;
  paperFormat: string;
  headerStyle: string;
  photoStyle: string;
  documentLanguage: string;
  documentLanguageDesc: string;
  expandAll: string;
  collapseAll: string;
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
    appName: 'EdgeCV Studio',
    tagline: 'Professional Multilingual Resume Studio with Instant Vector PDF Export',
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
    saved: 'All changes saved',
    saveError: 'Error saving changes',
    lastUpdated: 'Updated',
    templates: 'Resume Models & Templates',
    templateModern: 'Modern Executive',
    templateClassic: 'Classic Professional',
    templateMinimal: 'Minimalist Tech',
    templateExecutive: 'Executive Leadership',
    templateCompact: 'Compact Density',
    templateCreative: 'Creative Portfolio',
    themeCustomization: 'Theme & Layout Settings',
    primaryColor: 'Primary & Accent Color',
    typography: 'Typography & Font Family',
    spacingDensity: 'Content Density & Spacing',
    densityCompact: 'Compact',
    densityNormal: 'Standard',
    densitySpacious: 'Spacious',
    fontSizeScale: 'Base Body Text Size',
    headingSize: 'Section Heading Size',
    lineSpacing: 'Text Line Height (Leading)',
    letterSpacing: 'Letter Spacing (Tracking)',
    pageMargins: 'Page Margins',
    paperFormat: 'Paper Format',
    headerStyle: 'Section Divider Accent',
    photoStyle: 'Profile Photo Shape',
    documentLanguage: 'Resume Document Language',
    documentLanguageDesc: 'Controls document reading direction, date formats, and typography styling.',
    expandAll: 'Expand All',
    collapseAll: 'Collapse All',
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
      website: 'Website / Portfolio Link',
      avatarUrl: 'Profile Photo URL',
      uploadPhoto: 'Upload Photo',
      summary: 'Professional Summary',
      company: 'Company / Organization',
      position: 'Job Position',
      startDate: 'Start Date (YYYY-MM)',
      endDate: 'End Date (YYYY-MM)',
      currentJob: 'I currently work here',
      description: 'Responsibilities & Key Achievements',
      institution: 'Institution / University',
      degree: 'Degree / Certificate',
      fieldOfStudy: 'Field of Study',
      skillName: 'Skill Name',
      skillLevel: 'Proficiency Level (1-5)',
      category: 'Category (e.g. Frontend, DevOps)',
      languageName: 'Language Name',
      proficiency: 'Proficiency (Native, Fluent, etc.)',
      projectTitle: 'Project Name',
      projectUrl: 'Project URL',
      technologies: 'Technologies Used (comma separated)',
      sectionTitle: 'Section Title',
      itemTitle: 'Item Title',
      itemSubtitle: 'Subtitle / Organization',
      date: 'Date / Period',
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
    uiLanguageLabel: 'Interface Language',
    documentLanguageLabel: 'Resume Document Language',
    loginWithGoogle: 'Sign in with Google',
    demoLogin: 'Try as Guest',
    tryAsGuest: 'Try as Guest (Live Preview)',
    guestMode: 'Guest Preview Mode',
    signOut: 'Sign Out',
    guestUser: 'Guest User',
    printFallbackNotice: 'High-resolution vector PDF export engine.',
  },
  ar: {
    appName: 'إيدج سي في ستوديو',
    tagline: 'منصة احترافية لبناء وتصميم السير الذاتية متعددة اللغات مع تصدير عالي الدقة',
    dashboard: 'لوحة التحكم',
    newResume: 'إنشاء سيرة ذاتية جديدة',
    myResumes: 'سيري الذاتية',
    noResumesYet: 'لم تقم بإنشاء أي سيرة ذاتية بعد. ابدأ الآن بنموذج احترافي!',
    createYourFirst: 'أنشئ سيرتك الذاتية الأولى',
    edit: 'تعديل',
    delete: 'حذف',
    duplicate: 'نسخ',
    preview: 'معاينة حية',
    downloadPdf: 'تصدير PDF',
    generatingPdf: 'جاري إنشاء المستند...',
    save: 'حفظ',
    saving: 'جاري الحفظ تلقائياً...',
    saved: 'تم حفظ جميع التعديلات',
    saveError: 'خطأ أثناء الحفظ',
    lastUpdated: 'آخر تحديث',
    templates: 'نماذج وقوالب السيرة الذاتية',
    templateModern: 'عصري تنفيذي (شريط جانبي)',
    templateClassic: 'كلاسيكي رسمي (عمود واحد)',
    templateMinimal: 'بسيط تقني (مركّز)',
    templateExecutive: 'قيادي تنفيذي (C-Level)',
    templateCompact: 'عالي الكثافة (صفحة واحدة)',
    templateCreative: 'إبداعي وتصميمي',
    themeCustomization: 'إعدادات المظهر والتصميم',
    primaryColor: 'اللون الرئيسي والفرعي',
    typography: 'نوع الخط والطباعة',
    spacingDensity: 'كثافة المحتوى والمسافات',
    densityCompact: 'مدمج ومكثف',
    densityNormal: 'قياسي متوازن',
    densitySpacious: 'مريح ومتباعد',
    fontSizeScale: 'حجم الخط الأساسي',
    headingSize: 'حجم عناوين الأقسام',
    lineSpacing: 'ارتفاع الأسطر والتباعد',
    letterSpacing: 'تباعد الحروف',
    pageMargins: 'هوامش الصفحة',
    paperFormat: 'مقاس الورق (A4 / Letter)',
    headerStyle: 'نمط فواصل الأقسام',
    photoStyle: 'شكل الصورة الشخصية',
    documentLanguage: 'لغة مستند السيرة الذاتية',
    documentLanguageDesc: 'تتحكم في اتجاه القراءة (يمين/يسار)، تنسيق التواريخ وأنواع الخطوط المناسبة.',
    expandAll: 'فتح الكل',
    collapseAll: 'طي الكل',
    sectionOrder: 'إعادة ترتيب الأقسام',
    moveUp: 'تحريك لأعلى',
    moveDown: 'تحريك لأسفل',
    sections: {
      personal: 'المعلومات الشخصية',
      experience: 'الخبرات المهنية',
      education: 'التعليم والمؤهلات',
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
      website: 'الموقع الشخصي أو الرابط المهني',
      avatarUrl: 'رابط الصورة الشخصية',
      uploadPhoto: 'رفع صورة شخصية',
      summary: 'الملخص المهني',
      company: 'الجهة / الشركة',
      position: 'المسمى الوظيفي',
      startDate: 'تاريخ البدء (YYYY-MM)',
      endDate: 'تاريخ الانتهاء (YYYY-MM)',
      currentJob: 'أعمل هنا حالياً',
      description: 'المسؤوليات والإنجازات البارزة',
      institution: 'الجامعة أو المعهد',
      degree: 'الدرجة العلمية أو الشهادة',
      fieldOfStudy: 'التخصص الدراسي',
      skillName: 'اسم المهارة',
      skillLevel: 'مستوى الإتقان (1-5)',
      category: 'التصنيف (مثال: البرمجة، الإدارة)',
      languageName: 'اللغة',
      proficiency: 'مستوى الإتقان (اللغة الأم، طليق، إلخ)',
      projectTitle: 'اسم المشروع',
      projectUrl: 'رابط المشروع',
      technologies: 'التقنيات المستخدمة (مفصولة بفاصلة)',
      sectionTitle: 'عنوان القسم المخصص',
      itemTitle: 'عنوان العنصر',
      itemSubtitle: 'جهة الإصدار أو التفاصيل',
      date: 'التاريخ أو الفترة',
    },
    actions: {
      addExperience: '+ إضافة خبرة عمل',
      addEducation: '+ إضافة مؤهل تعليمي',
      addSkill: '+ إضافة مهارة',
      addLanguage: '+ إضافة لغة',
      addProject: '+ إضافة مشروع',
      addCustomSection: '+ إضافة قسم مخصص',
      addCustomItem: '+ إضافة عنصر',
      remove: 'حذف',
    },
    uiLanguageLabel: 'لغة الواجهة',
    documentLanguageLabel: 'لغة المستند',
    loginWithGoogle: 'تسجيل الدخول عبر Google',
    demoLogin: 'جرّب كزائر',
    tryAsGuest: 'جرّب كزائر (معاينة حية)',
    guestMode: 'وضع المعاينة كزائر',
    signOut: 'تسجيل الخروج',
    guestUser: 'مستخدم زائر',
    printFallbackNotice: 'تصدير عالي الدقة يعتمد على محرك معالجة المتجهات الاحترافي.',
  },
  fr: {
    appName: 'EdgeCV Studio',
    tagline: 'Studio professionnel de création de CV multilingues avec export PDF haute définition',
    dashboard: 'Tableau de bord',
    newResume: 'Créer un nouveau CV',
    myResumes: 'Mes CVs',
    noResumesYet: 'Aucun CV créé pour l\'instant. Commencez avec un modèle élégant !',
    createYourFirst: 'Créer votre premier CV',
    edit: 'Modifier',
    delete: 'Supprimer',
    duplicate: 'Dupliquer',
    preview: 'Aperçu en direct',
    downloadPdf: 'Exporter en PDF',
    generatingPdf: 'Génération du PDF...',
    save: 'Enregistrer',
    saving: 'Enregistrement auto...',
    saved: 'Toutes les modifications sont enregistrées',
    saveError: 'Erreur lors de l\'enregistrement',
    lastUpdated: 'Mis à jour',
    templates: 'Modèles de CV & Mises en page',
    templateModern: 'Moderne Exécutif',
    templateClassic: 'Classique Professionnel',
    templateMinimal: 'Minimaliste Tech',
    templateExecutive: 'Leadership Exécutif',
    templateCompact: 'Haute Densité (1 Page)',
    templateCreative: 'Portfolio Créatif',
    themeCustomization: 'Paramètres du thème et mise en page',
    primaryColor: 'Couleur principale et nuances',
    typography: 'Typographie et Polices',
    spacingDensity: 'Densité du contenu & Espacement',
    densityCompact: 'Compact',
    densityNormal: 'Standard',
    densitySpacious: 'Spacieux',
    fontSizeScale: 'Taille du texte de base',
    headingSize: 'Taille des titres de section',
    lineSpacing: 'Interligne des paragraphes',
    letterSpacing: 'Espacement des lettres',
    pageMargins: 'Marges de la page',
    paperFormat: 'Format du papier',
    headerStyle: 'Style des séparateurs de section',
    photoStyle: 'Forme de la photo de profil',
    documentLanguage: 'Langue du document CV',
    documentLanguageDesc: 'Définit le sens de lecture (LTR/RTL), les formats de date et les polices associées.',
    expandAll: 'Tout déplier',
    collapseAll: 'Tout replier',
    sectionOrder: 'Réorganiser les sections',
    moveUp: 'Monter',
    moveDown: 'Descendre',
    sections: {
      personal: 'Informations personnelles',
      experience: 'Expérience professionnelle',
      education: 'Formation & Diplômes',
      skills: 'Compétences',
      languages: 'Langues',
      projects: 'Projets & Réalisations',
      custom: 'Sections personnalisées',
    },
    fields: {
      fullName: 'Nom complet',
      jobTitle: 'Titre professionnel',
      email: 'Adresse e-mail',
      phone: 'Numéro de téléphone',
      location: 'Localisation (Ville, Pays)',
      website: 'Site web / Portfolio',
      avatarUrl: 'URL de la photo de profil',
      uploadPhoto: 'Téléverser une photo',
      summary: 'Profil professionnel / Résumé',
      company: 'Entreprise / Organisation',
      position: 'Poste occupé',
      startDate: 'Date de début (AAAA-MM)',
      endDate: 'Date de fin (AAAA-MM)',
      currentJob: 'J\'occupe actuellement ce poste',
      description: 'Missions et réalisations clés',
      institution: 'Établissement / Université',
      degree: 'Diplôme ou certification',
      fieldOfStudy: 'Domaine d\'études',
      skillName: 'Nom de la compétence',
      skillLevel: 'Niveau de maîtrise (1-5)',
      category: 'Catégorie (ex: Frontend, Gestion)',
      languageName: 'Langue',
      proficiency: 'Niveau (Maternelle, Courant, etc.)',
      projectTitle: 'Nom du projet',
      projectUrl: 'Lien du projet',
      technologies: 'Technologies employées (séparées par virgules)',
      sectionTitle: 'Titre de la section personnalisée',
      itemTitle: 'Titre de l\'élément',
      itemSubtitle: 'Sous-titre / Organisation',
      date: 'Date ou période',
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
    printFallbackNotice: 'Moteur d\'exportation PDF vectoriel haute résolution.',
  },
};
