import { ResumeContent, ResumeCustomization, ResumeLanguage } from '../types/resume';

export const defaultCustomization: ResumeCustomization = {
  style: {
    primaryColor: '#1e40af', // Indigo/Blue primary
    accentColor: '#475569',
    fontFamily: 'inter',
    density: 'normal',
    fontSize: 'base',
    headingSize: 'base',
    lineHeight: 'normal',
    letterSpacing: 'normal',
    pageMargin: 'normal',
    paperFormat: 'a4',
    headerStyle: 'underlined',
    photoShape: 'circle',
    showPageNumbers: false,
  },
  sectionOrder: [
    'personal',
    'experience',
    'education',
    'skills',
    'languages',
    'projects',
    'custom',
  ],
  customSectionTitles: {},
  hiddenSections: [],
};

export const sampleResumes: Record<ResumeLanguage, { title: string; content: ResumeContent; customization: ResumeCustomization }> = {
  en: {
    title: 'Software Engineer Resume (EN)',
    customization: {
      ...defaultCustomization,
      style: {
        ...defaultCustomization.style,
        primaryColor: '#0f766e', // Teal accent
        fontFamily: 'inter',
        density: 'normal',
        fontSize: 'base',
        headingSize: 'base',
        pageMargin: 'normal',
        paperFormat: 'a4',
      },
    },
    content: {
      personalInfo: {
        fullName: 'Alexander Wright',
        jobTitle: 'Senior Full-Stack Cloud Engineer',
        email: 'alex.wright@example.com',
        phone: '+1 (555) 234-5678',
        location: 'San Francisco, CA',
        website: 'https://alexwright.dev',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face',
        summary:
          'Passionate Senior Full-Stack Engineer with 8+ years of experience designing high-throughput distributed systems, modern web apps with Next.js/React, and scalable cloud architectures. Proven track record delivering mission-critical applications to millions of active users.',
      },
      workExperience: [
        {
          id: 'exp-1',
          company: 'Nexus Scale Technologies',
          position: 'Lead Cloud Infrastructure Engineer',
          location: 'San Francisco, CA',
          startDate: '2021-03',
          endDate: '',
          current: true,
          description:
            '• Architected distributed microservices and serverless database clusters, reducing global P99 latency by 64%.\n• Built real-time collaborative workspace supporting 250k+ daily active users using WebSockets and event streams.\n• Mentored 8 junior and mid-level engineers in TypeScript and distributed system design patterns.',
        },
        {
          id: 'exp-2',
          company: 'Apex Software Labs',
          position: 'Senior Frontend Engineer',
          location: 'Austin, TX',
          startDate: '2018-06',
          endDate: '2021-02',
          current: false,
          description:
            '• Spearheaded redesign of core dashboard using Next.js and Tailwind CSS, increasing user engagement by 42%.\n• Optimized web vitals to 99+ score across all metrics, ensuring instantaneous sub-100ms first paint.',
        },
      ],
      education: [
        {
          id: 'edu-1',
          institution: 'University of California, Berkeley',
          degree: 'Bachelor of Science',
          field: 'Computer Science',
          startDate: '2014-09',
          endDate: '2018-05',
          current: false,
          description: 'Magna Cum Laude, President of ACM Student Chapter.',
        },
      ],
      skills: [
        { id: 'sk-1', name: 'TypeScript & JavaScript', level: 5, category: 'Languages' },
        { id: 'sk-2', name: 'Next.js & React', level: 5, category: 'Frontend' },
        { id: 'sk-3', name: 'Distributed Systems & Cloud', level: 5, category: 'Cloud' },
        { id: 'sk-4', name: 'Tailwind CSS', level: 5, category: 'Frontend' },
        { id: 'sk-5', name: 'PostgreSQL & Drizzle ORM', level: 4, category: 'Database' },
        { id: 'sk-6', name: 'Docker & CI/CD Pipelines', level: 4, category: 'DevOps' },
      ],
      languages: [
        { id: 'lang-1', name: 'English', proficiency: 'Native' },
        { id: 'lang-2', name: 'French', proficiency: 'Professional Working' },
        { id: 'lang-3', name: 'Arabic', proficiency: 'Elementary' },
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'cvlyom - Global Resume Engine',
          description:
            'Universal multilingual resume builder with sub-second vector PDF generation and interactive design controls.',
          url: 'https://cvlyom.online',
          technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Drizzle ORM'],
        },
        {
          id: 'proj-2',
          title: 'FastCache Engine',
          description:
            'Ultra low-latency cache abstraction layer with stale-while-revalidate semantics and atomic invalidation.',
          url: 'https://github.com/example/fastcache',
          technologies: ['TypeScript', 'Node.js', 'Vitest'],
        },
      ],
      customSections: [
        {
          id: 'cust-1',
          title: 'Certifications & Honors',
          items: [
            {
              id: 'c-item-1',
              title: 'AWS Certified Solutions Architect — Professional',
              subtitle: 'Amazon Web Services',
              date: '2023',
              description: 'Demonstrated mastery in distributed architectures, network security, and high-availability cloud systems.',
            },
          ],
        },
      ],
    },
  },
  ar: {
    title: 'سيرة ذاتية - مهندس برمجيات (AR)',
    customization: {
      ...defaultCustomization,
      style: {
        ...defaultCustomization.style,
        primaryColor: '#047857', // Emerald green
        fontFamily: 'cairo',
        density: 'normal',
        fontSize: 'base',
        headingSize: 'base',
        pageMargin: 'normal',
        paperFormat: 'a4',
      },
    },
    content: {
      personalInfo: {
        fullName: 'طارق عبد الرحمن المنصوري',
        jobTitle: 'مهندس برمجيات أول ومنصات سحابية',
        email: 'tariq.almansoori@example.com',
        phone: '+971 50 123 4567',
        location: 'دبي، الإمارات العربية المتحدة',
        website: 'https://tariq-dev.ae',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
        summary:
          'مهندس برمجيات متقدم بخبرة تزيد عن 8 سنوات في تصميم وتطوير الأنظمة السحابية الموزعة عالية الكفاءة وتطبيقات الويب الحديثة باستخدام تقنيات Next.js و React. شغوف ببناء واجهات مستخدم سريعة الاستجابة وداعمة للغة العربية بأعلى المعايير.',
      },
      workExperience: [
        {
          id: 'exp-1',
          company: 'حلول السحاب المتقدمة',
          position: 'قائد فريق مهندسي البنية السحابية',
          location: 'دبي، الإمارات',
          startDate: '2021-01',
          endDate: '',
          current: true,
          description:
            '• قيادة بنية الخدمات المصغرة على خوادم الحوسبة السحابية وقواعد البيانات الموزعة، مما ساهم في خفض زمن الاستجابة بنسبة 60%.\n• تصميم نظام عمل تعاوني متزامن يخدم أكثر من 200,000 مستخدم يومياً باستخدام بروتوكولات المزامنة في الوقت الحقيقي.\n• تدريب وإرشاد المهندسين في أفضل ممارسات TypeScript والهندسة البرمجية النظيفة.',
        },
        {
          id: 'exp-2',
          company: 'مختبرات التقنية الرقمية',
          position: 'مهندس واجهات أمامية أول',
          location: 'أبوظبي، الإمارات',
          startDate: '2018-04',
          endDate: '2020-12',
          current: false,
          description:
            '• إعادة تصميم البوابة الرقمية الرئيسية بنظام Next.js و Tailwind CSS مع دعم كامل للكتابة من اليمين إلى اليسار (RTL).\n• تحقيق سرعة تحميل فائقة وتجربة مستخدم متميزة نالت درجات كفاءة متقدمة في مؤشرات الويب الأساسية.',
        },
      ],
      education: [
        {
          id: 'edu-1',
          institution: 'جامعة خليفة للعلوم والتكنولوجيا',
          degree: 'بكالوريوس في علوم الحاسوب وهندسة البرمجيات',
          field: 'هندسة البرمجيات والأنظمة الموزعة',
          startDate: '2014-09',
          endDate: '2018-06',
          current: false,
          description: 'مرتبة الشرف الأولى، جائزة أفضل مشروع تخرج في الحوسبة السحابية.',
        },
      ],
      skills: [
        { id: 'sk-1', name: 'TypeScript & JavaScript', level: 5, category: 'لغات البرمجة' },
        { id: 'sk-2', name: 'Next.js & React (App Router)', level: 5, category: 'الواجهات الأمامية' },
        { id: 'sk-3', name: 'الأنظمة السحابية والشبكات', level: 5, category: 'الأنظمة السحابية' },
        { id: 'sk-4', name: 'Tailwind CSS & RTL Styling', level: 5, category: 'التصميم والواجهات' },
        { id: 'sk-5', name: 'Drizzle ORM & SQL', level: 4, category: 'قواعد البيانات' },
        { id: 'sk-6', name: 'Docker & Kubernetes', level: 4, category: 'العمليات والتشغيل' },
      ],
      languages: [
        { id: 'lang-1', name: 'العربية', proficiency: 'اللغة الأم' },
        { id: 'lang-2', name: 'الإنجليزية', proficiency: 'مستوى احترافي متقدم' },
        { id: 'lang-3', name: 'الفرنسية', proficiency: 'مستوى متوسط' },
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'منصة سيرة السحابية',
          description: 'منشئ سير ذاتية فائق السرعة يدعم لغات متعددة مع خيارات تصدير وتصميم احترافية متنوعة.',
          url: 'https://seerah.cloud',
          technologies: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'Drizzle ORM'],
        },
        {
          id: 'proj-2',
          title: 'مكتبة الخطوط العربية المحسّنة',
          description: 'حلول برمجية مفتوحة المصدر لضبط النصوص وتشكيل الخطوط العربية على المتصفحات والطباعة عالية الدقة.',
          url: 'https://github.com/example/arabic-bidi-fonts',
          technologies: ['CSS3', 'OpenType', 'TypeScript'],
        },
      ],
      customSections: [
        {
          id: 'cust-1',
          title: 'الشهادات المهنية والتكريمات',
          items: [
            {
              id: 'c-item-1',
              title: 'مهندس حلول سحابية معتمد دولياً',
              subtitle: 'المعهد العالمي للحوسبة السحابية',
              date: '2023',
              description: 'شهادة إتقان البنية التحتية السحابية، الأمان الموزع وقواعد البيانات الحديثة.',
            },
          ],
        },
      ],
    },
  },
  fr: {
    title: 'CV Ingénieur Logiciel (FR)',
    customization: {
      ...defaultCustomization,
      style: {
        ...defaultCustomization.style,
        primaryColor: '#1d4ed8', // Royal Blue
        fontFamily: 'inter',
        density: 'normal',
        fontSize: 'base',
        headingSize: 'base',
        pageMargin: 'normal',
        paperFormat: 'a4',
      },
    },
    content: {
      personalInfo: {
        fullName: 'Julien Laurent',
        jobTitle: 'Ingénieur Full-Stack Senior & Architecte Cloud',
        email: 'julien.laurent@example.com',
        phone: '+33 6 12 34 56 78',
        location: 'Paris, France',
        website: 'https://julienlaurent.fr',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face',
        summary:
          'Ingénieur logiciel senior avec plus de 8 ans d\'expérience dans la conception d\'applications web performantes et d\'architectures cloud hautement distribuées. Spécialiste Next.js, TypeScript et interfaces réactives scalables.',
      },
      workExperience: [
        {
          id: 'exp-1',
          company: 'NextGen Cloud Solutions',
          position: 'Lead Développeur Cloud',
          location: 'Paris, France',
          startDate: '2021-02',
          endDate: '',
          current: true,
          description:
            '• Conception de microservices modernes et bases de données managées, réduisant la latence globale P99 de 55%.\n• Direction technique d\'une plateforme collaborative pour plus de 180 000 utilisateurs actifs quotidiens.\n• Mise en place de pipelines CI/CD automatisés et de tests de performance rigoureux.',
        },
        {
          id: 'exp-2',
          company: 'Atelier Numérique',
          position: 'Développeur Full-Stack Senior',
          location: 'Lyon, France',
          startDate: '2018-05',
          endDate: '2021-01',
          current: false,
          description:
            '• Développement de nouvelles fonctionnalités web avec Next.js et Tailwind CSS.\n• Optimisation de l\'accessibilité RGAA et des métriques Core Web Vitals (score moyen de 98/100).',
        },
      ],
      education: [
        {
          id: 'edu-1',
          institution: 'École Polytechnique / Télécom Paris',
          degree: 'Diplôme d\'Ingénieur (Master of Science)',
          field: 'Informatique et Systèmes Répartis',
          startDate: '2015-09',
          endDate: '2018-06',
          current: false,
          description: 'Mention Très Bien, major du cursus Génie Logiciel.',
        },
      ],
      skills: [
        { id: 'sk-1', name: 'TypeScript & Node.js', level: 5, category: 'Langages' },
        { id: 'sk-2', name: 'Next.js & React', level: 5, category: 'Frontend' },
        { id: 'sk-3', name: 'Architectures Cloud & Microservices', level: 5, category: 'Cloud' },
        { id: 'sk-4', name: 'Tailwind CSS', level: 5, category: 'Styling' },
        { id: 'sk-5', name: 'PostgreSQL & ORM', level: 4, category: 'Bases de données' },
        { id: 'sk-6', name: 'Docker & Kubernetes', level: 4, category: 'DevOps' },
      ],
      languages: [
        { id: 'lang-1', name: 'Français', proficiency: 'Langue maternelle' },
        { id: 'lang-2', name: 'Anglais', proficiency: 'Courant / Bilingue' },
        { id: 'lang-3', name: 'Arabe', proficiency: 'Notions de base' },
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'Générateur de CV Studio',
          description: 'Constructeur de CV multilingue ultra-rapide avec aperçu dynamique et export PDF haute fidélité.',
          url: 'https://cv-studio.fr',
          technologies: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'TypeScript'],
        },
        {
          id: 'proj-2',
          title: 'Moniteur de Systèmes Distribués',
          description: 'Outil de surveillance temps réel haute performance pour microservices.',
          url: 'https://github.com/example/cloud-monitor',
          technologies: ['TypeScript', 'Node.js', 'Docker'],
        },
      ],
      customSections: [
        {
          id: 'cust-1',
          title: 'Certifications & Prix',
          items: [
            {
              id: 'c-item-1',
              title: 'Architecte Cloud Certifié',
              subtitle: 'Cloud Architecture Institute',
              date: '2023',
              description: 'Certification validant l\'excellence dans l\'architecture cloud et la sécurité logicielle.',
            },
          ],
        },
      ],
    },
  },
};
