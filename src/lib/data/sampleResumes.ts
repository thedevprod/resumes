import { ResumeContent, ResumeCustomization, ResumeLanguage } from '../types/resume';

export type PersonaGender = 'female' | 'male';

export interface PersonaProfile {
  title: string;
  gender: PersonaGender;
  content: ResumeContent;
  customization: ResumeCustomization;
}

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

// ==========================================
// 1. WOMAN PERSONA TEMPLATES (/women.webp)
// ==========================================
export const femaleSampleResumes: Record<ResumeLanguage, PersonaProfile> = {
  en: {
    title: 'Sarah Jenkins — Principal Product Designer (EN)',
    gender: 'female',
    customization: {
      ...defaultCustomization,
      style: {
        ...defaultCustomization.style,
        primaryColor: '#7c3aed', // Creative Violet Accent
        fontFamily: 'jakarta',
        density: 'normal',
        fontSize: 'base',
        headingSize: 'lg',
        pageMargin: 'normal',
        paperFormat: 'a4',
      },
    },
    content: {
      personalInfo: {
        fullName: 'Sarah Jenkins',
        jobTitle: 'Principal Product Designer & UX Architect',
        email: 'sarah.jenkins@example.com',
        phone: '+1 (555) 789-0123',
        location: 'New York, NY',
        website: 'https://sarahjenkins.design',
        avatarUrl: '/women.webp',
        summary:
          'Accomplished Principal Product Designer and Design Systems Architect with 9+ years of experience crafting enterprise-grade web applications, accessible design systems, and delightful digital user journeys. Led multidisciplinary design teams at high-growth SaaS scale-ups, driving product adoption by 48% and reducing frontend development cycles through unified component tokenization.',
      },
      workExperience: [
        {
          id: 'exp-f1',
          company: 'Lumina Cloud Design Systems',
          position: 'Head of Product Design & Design Systems',
          location: 'New York, NY',
          startDate: '2021-04',
          endDate: '',
          current: true,
          description:
            '• Architected multi-brand design tokens and cross-platform UI libraries used by 45+ product teams across 8 countries.\n• Conducted qualitative user research and moderated usability sessions across 120+ enterprise customers, elevating CSAT to 96%.\n• Championed WCAG 2.1 AA accessibility guidelines, reducing accessibility compliance defects by 85%.',
        },
        {
          id: 'exp-f2',
          company: 'Vanguard Digital Studio',
          position: 'Senior UX/UI Designer',
          location: 'San Francisco, CA',
          startDate: '2018-06',
          endDate: '2021-03',
          current: false,
          description:
            '• Spearheaded complete overhaul of client-facing fintech dashboard, reducing task completion time by 38% for 1.2M active users.\n• Established Figma design token synchronization pipelines with React and Tailwind CSS engineering teams.\n• Mentored 6 product designers and facilitated bi-weekly company-wide design thinking workshops.',
        },
        {
          id: 'exp-f3',
          company: 'Canvas Interactive Labs',
          position: 'Interaction Design Specialist',
          location: 'Boston, MA',
          startDate: '2015-09',
          endDate: '2018-05',
          current: false,
          description:
            '• Designed interactive prototypes and user onboarding flows that increased free-to-paid trial conversion by 27%.\n• Partnered with product management to define roadmap priorities and technical feasibility constraints.',
        },
      ],
      education: [
        {
          id: 'edu-f1',
          institution: 'Rhode Island School of Design (RISD)',
          degree: 'Master of Fine Arts (MFA)',
          field: 'Digital Media & Interaction Design',
          startDate: '2013-09',
          endDate: '2015-05',
          current: false,
          description: 'Magna Cum Laude, Graduate Fellowship Award in Design Innovation.',
        },
        {
          id: 'edu-f2',
          institution: 'Boston University',
          degree: 'Bachelor of Science (BS)',
          field: 'Human-Computer Interaction & Graphic Communications',
          startDate: '2009-09',
          endDate: '2013-05',
          current: false,
          description: "Dean's List, President of Student Design Guild.",
        },
      ],
      skills: [
        { id: 'sk-f1', name: 'Figma & Design Systems', level: 5, category: 'Design' },
        { id: 'sk-f2', name: 'UX Research & Usability Testing', level: 5, category: 'Research' },
        { id: 'sk-f3', name: 'Design Tokens & Architecture', level: 5, category: 'Architecture' },
        { id: 'sk-f4', name: 'WCAG 2.1 AA Accessibility', level: 5, category: 'Compliance' },
        { id: 'sk-f5', name: 'React & Tailwind CSS', level: 4, category: 'Frontend' },
        { id: 'sk-f6', name: 'Interaction Design & Motion', level: 4, category: 'Creative' },
        { id: 'sk-f7', name: 'Information Architecture', level: 5, category: 'Strategy' },
        { id: 'sk-f8', name: 'Cross-functional Leadership', level: 5, category: 'Management' },
      ],
      languages: [
        { id: 'lang-f1', name: 'English', proficiency: 'Native' },
        { id: 'lang-f2', name: 'French', proficiency: 'Professional Working' },
        { id: 'lang-f3', name: 'Arabic', proficiency: 'Elementary' },
      ],
      projects: [
        {
          id: 'proj-f1',
          title: 'Aura Token System',
          description:
            'Open-source multi-platform design token engine generating cross-framework styling for React, iOS, and Android applications.',
          url: 'https://github.com/example/aura-tokens',
          technologies: ['Figma API', 'TypeScript', 'Style Dictionary', 'Tailwind CSS'],
        },
        {
          id: 'proj-f2',
          title: 'FinTrack Mobile Suite',
          description:
            'Accessible personal wealth management platform with predictive AI budgeting, featured on Product Hunt (#1 Product of the Day).',
          url: 'https://fintrack.example.com',
          technologies: ['React Native', 'Figma', 'TypeScript', 'WCAG 2.1'],
        },
      ],
      customSections: [
        {
          id: 'cust-f1',
          title: 'Certifications & Industry Honors',
          items: [
            {
              id: 'c-item-f1',
              title: 'NN/g UX Master Certified (#UXMC-4482)',
              subtitle: 'Nielsen Norman Group',
              date: '2022',
              description: 'Comprehensive certification in interaction design, user testing, and complex information architecture.',
            },
            {
              id: 'c-item-f2',
              title: 'International Design Excellence Award (IDEA) Gold Winner',
              subtitle: 'Industrial Designers Society of America (IDSA)',
              date: '2021',
              description: 'Awarded for groundbreaking design system accessibility and cross-platform token integration.',
            },
          ],
        },
      ],
    },
  },
  ar: {
    title: 'مريم خالد السعدي — مديرة تصميم المنتجات الرقمية (AR)',
    gender: 'female',
    customization: {
      ...defaultCustomization,
      style: {
        ...defaultCustomization.style,
        primaryColor: '#6d28d9', // Deep Purple Accent
        fontFamily: 'alexandria',
        density: 'normal',
        fontSize: 'base',
        headingSize: 'lg',
        pageMargin: 'normal',
        paperFormat: 'a4',
      },
    },
    content: {
      personalInfo: {
        fullName: 'مريم خالد السعدي',
        jobTitle: 'مديرة تصميم المنتجات الرقمية وهندسة تجربة المستخدم',
        email: 'maryam.alsaadi@example.com',
        phone: '+971 50 890 1234',
        location: 'دبي، الإمارات العربية المتحدة',
        website: 'https://maryam-design.ae',
        avatarUrl: '/women.webp',
        summary:
          'خبيرة متمرسة في هندسة تجربة المستخدم وتصميم واجهات المنتجات الرقمية بخبرة تتجاوز 9 سنوات في قيادة فرق التصميم وبناء أنظمة التصميم الشاملة للمنصات الرقمية الكبرى. متخصصة في دعم اللغات ثنائية الاتجاه (RTL/LTR) والشمولية الرقمية، مع سجل حافل في تعزيز معدلات التفاعل والتحويل للمنصات السحابية والمالية بنسبة 48%.',
      },
      workExperience: [
        {
          id: 'exp-f1',
          company: 'مجموعة الابتكار الرقمي السحابي',
          position: 'رئيسة قسم تصميم تجربة المستخدم وأنظمة التصميم',
          location: 'دبي، الإمارات',
          startDate: '2021-03',
          endDate: '',
          current: true,
          description:
            '• بناء وتطوير نظام تصميم موحد متعدد العلامات التجارية يدعم أكثر من 35 فريق عمل هندسي في الشرق الأوسط وشمال أفريقيا.\n• قيادة بحوث المستخدمين الميدانية والاختبارات التفاعلية لأكثر من 150 مؤسسة، مما رفع مؤشر رضا العملاء إلى 97%.\n• تطبيق المعايير العالمية لإمكانية الوصول والشمول الرقمي وتجربة المستخدم السلسة، وخفض أخطاء التوافق بنسبة 85%.',
        },
        {
          id: 'exp-f2',
          company: 'مختبرات التقنية المتقدمة',
          position: 'مصممة واجهات وتجربة مستخدم أولى',
          location: 'أبوظبي، الإمارات',
          startDate: '2018-05',
          endDate: '2021-02',
          current: false,
          description:
            '• إعادة هندسة البوابة المالية والتطبيقات الذكية، مما ساهم في تقليص زمن إتمام المعاملات بنسبة 40% لأكثر من مليون مستخدم.\n• مواءمة الرموز التصميمية (Design Tokens) بين بيئات Figma ومكتبات React و Tailwind CSS.\n• تدريب وإرشاد 7 مصممين ومصممات في التفكير التصميمي والمنهجيات الرشيقة.',
        },
        {
          id: 'exp-f3',
          company: 'حلول البرمجيات الإبداعية',
          position: 'أخصائية واجهات تفاعلية ونمذجة',
          location: 'الشارقة، الإمارات',
          startDate: '2015-08',
          endDate: '2018-04',
          current: false,
          description:
            '• تصميم مسارات التسجيل والتدريب التفاعلي للمستخدمين الجدد، مما زاد من معدل التحويل إلى الاشتراكات المدفوعة بنسبة 29%.',
        },
      ],
      education: [
        {
          id: 'edu-f1',
          institution: 'جامعة الشارقة',
          degree: 'ماجستير في تصميم الوسائط الرقمية والاتصال التفاعلي',
          field: 'التصميم التفاعلي والاتصال البصري الرقمي',
          startDate: '2013-09',
          endDate: '2015-06',
          current: false,
          description: 'امتياز مع مرتبة الشرف الأولى، جائزة التميز الأكاديمي في الابتكار الرقمي.',
        },
        {
          id: 'edu-f2',
          institution: 'جامعة الإمارات العربية المتحدة',
          degree: 'بكالوريوس في نظم المعلومات وتصميم الوسائط المتعددة',
          field: 'تفاعل الإنسان مع الحاسوب ونظم الوسائط',
          startDate: '2009-09',
          endDate: '2013-05',
          current: false,
          description: 'قائمة العميد الشرفية، رئيسة النادي التقني للطلاب.',
        },
      ],
      skills: [
        { id: 'sk-f1', name: 'منظومة Figma وأنظمة التصميم', level: 5, category: 'التصميم' },
        { id: 'sk-f2', name: 'بحوث تجربة المستخدم والنمذجة', level: 5, category: 'البحوث' },
        { id: 'sk-f3', name: 'التصميم الداعم للغة العربية (RTL)', level: 5, category: 'التعريب' },
        { id: 'sk-f4', name: 'الشمولية الرقمية ومعايير النفاذ WCAG', level: 5, category: 'المعايير' },
        { id: 'sk-f5', name: 'الواجهات الأمامية React و Tailwind', level: 4, category: 'التطوير' },
        { id: 'sk-f6', name: 'خريطة رحلة العميل واستراتيجية المنتج', level: 5, category: 'الاستراتيجية' },
      ],
      languages: [
        { id: 'lang-f1', name: 'العربية', proficiency: 'اللغة الأم' },
        { id: 'lang-f2', name: 'الإنجليزية', proficiency: 'إتقان تام واحترافي' },
        { id: 'lang-f3', name: 'الفرنسية', proficiency: 'مستوى مهني متقدم' },
      ],
      projects: [
        {
          id: 'proj-f1',
          title: 'نظام أفق للتصميم (Ofok Design Tokens)',
          description:
            'منظومة تصميم متكاملة مفتوحة المصدر تدعم الواجهات العربية والإنجليزية في المنصات الحكومية والمصرفية الكبرى.',
          url: 'https://github.com/example/ofok-tokens',
          technologies: ['Figma Tokens', 'React', 'TypeScript', 'Tailwind RTL'],
        },
        {
          id: 'proj-f2',
          title: 'تطبيق المساعد المالي الذكي',
          description:
            'تطبيق مبتكر لإدارة الميزانيات الشخصية حاز على جائزة أفضل واجهة مستخدم في قمة الشرق الأوسط للابتكار الرقمي.',
          url: 'https://smartwealth.example.ae',
          technologies: ['React Native', 'UI/UX', 'Figma', 'RTL Engine'],
        },
      ],
      customSections: [
        {
          id: 'cust-f1',
          title: 'الجوائز والاعتمادات الدولية',
          items: [
            {
              id: 'c-item-f1',
              title: 'شهادة ماستر تجربة المستخدم الدولية (NN/g UX Master)',
              subtitle: 'مجموعة نيلسن نورمان العالمية (Nielsen Norman Group)',
              date: '2022',
              description: 'شهادة الاعتماد الأعلى دولياً في إدارة بحوث المستخدم وهندسة بنية المعلومات المعقدة.',
            },
            {
              id: 'c-item-f2',
              title: 'جائزة التميز في التصميم الرقمي العربي',
              subtitle: 'منتدى الشرق الأوسط للابتكار التقني',
              date: '2021',
              description: 'تكريم لأفضل نظام تصميم يدعم اللغتين العربية والإنجليزية بسلاسة فائقة.',
            },
          ],
        },
      ],
    },
  },
  fr: {
    title: 'Sarah Martin — Directrice Design Produit (FR)',
    gender: 'female',
    customization: {
      ...defaultCustomization,
      style: {
        ...defaultCustomization.style,
        primaryColor: '#7c3aed', // Purple Violet
        fontFamily: 'jakarta',
        density: 'normal',
        fontSize: 'base',
        headingSize: 'lg',
        pageMargin: 'normal',
        paperFormat: 'a4',
      },
    },
    content: {
      personalInfo: {
        fullName: 'Sarah Martin',
        jobTitle: 'Directrice Produit & Lead Design Systems',
        email: 'sarah.martin@example.fr',
        phone: '+33 6 78 90 12 34',
        location: 'Paris, France',
        website: 'https://sarahmartin.design',
        avatarUrl: '/women.webp',
        summary:
          'Directrice Produit et architecte de Design Systems avec 9+ années d\'expérience dans la conception d\'applications web d\'entreprise, de plateformes SaaS scalables et d\'expériences utilisateur fluides. Reconnue pour avoir unifié les processus design-to-code pour plus de 40 équipes produit et accru la fidélisation des utilisateurs de 45%.',
      },
      workExperience: [
        {
          id: 'exp-f1',
          company: 'Nova Cloud Solutions',
          position: 'Head of Product Design & Design Systems',
          location: 'Paris, France',
          startDate: '2021-04',
          endDate: '',
          current: true,
          description:
            '• Création et gouvernance d\'un Design System multi-marques accélérant les cycles de livraison frontend de 45%.\n• Conduite de 100+ tests d\'utilisabilité et études qualitatives auprès de grands comptes d\'Europe et d\'Amérique du Nord.\n• Mise en conformité stricte avec les normes d\'accessibilité RGAA et WCAG 2.1 AA.',
        },
        {
          id: 'exp-f2',
          company: 'Atelier Digital Paris',
          position: 'Lead Designer UX/UI',
          location: 'Paris, France',
          startDate: '2018-06',
          endDate: '2021-03',
          current: false,
          description:
            '• Refonte complète de la plateforme bancaire B2B, améliorant le score de satisfaction client (CSAT) de 35%.\n• Automatisation des tokens de design entre Figma, GitHub et Tailwind CSS pour les développeurs React.\n• Encadrement et mentorat de 6 designers juniors et intermédiaires.',
        },
        {
          id: 'exp-f3',
          company: 'Studio Pixel & Co',
          position: 'Designer d\'Interaction & Prototypage',
          location: 'Lyon, France',
          startDate: '2015-09',
          endDate: '2018-05',
          current: false,
          description:
            '• Optimisation du tunnel de conversion pour des applications e-commerce générant plus de 10M€ de chiffre d\'affaires annuel.',
        },
      ],
      education: [
        {
          id: 'edu-f1',
          institution: 'École des Gobelins, Paris',
          degree: 'Master en Design Interactif & Direction Artistique',
          field: 'Design d\'Interaction et Ergonomie des Interfaces',
          startDate: '2013-09',
          endDate: '2015-06',
          current: false,
          description: 'Félicitations du jury, Projet de fin d\'études récompensé.',
        },
        {
          id: 'edu-f2',
          institution: 'Université Paris 1 Panthéon-Sorbonne',
          degree: 'Licence en Arts & Technologies Numériques',
          field: 'Communication Visuelle et Médias Interactifs',
          startDate: '2009-09',
          endDate: '2013-05',
          current: false,
          description: 'Mention Très Bien.',
        },
      ],
      skills: [
        { id: 'sk-f1', name: 'Figma & Design Systems', level: 5, category: 'Design' },
        { id: 'sk-f2', name: 'Recherche UX & Prototypage', level: 5, category: 'UX' },
        { id: 'sk-f3', name: 'Accessibilité WCAG & RGAA', level: 5, category: 'Conformité' },
        { id: 'sk-f4', name: 'React & Tailwind CSS', level: 4, category: 'Frontend' },
        { id: 'sk-f5', name: 'Architecture de l\'Information', level: 5, category: 'Stratégie' },
        { id: 'sk-f6', name: 'Tests d\'utilisabilité & Analytics', level: 4, category: 'Données' },
      ],
      languages: [
        { id: 'lang-f1', name: 'Français', proficiency: 'Langue maternelle' },
        { id: 'lang-f2', name: 'Anglais', proficiency: 'Bilingue / Professionnel courant' },
        { id: 'lang-f3', name: 'Espagnol', proficiency: 'Intermédiaire' },
      ],
      projects: [
        {
          id: 'proj-f1',
          title: 'Lumina Design Framework',
          description:
            'Librairie de composants et tokens de design open-source adoptée par plus de 15 000 développeurs et designers.',
          url: 'https://github.com/example/lumina-design',
          technologies: ['Figma', 'TypeScript', 'React', 'Tailwind CSS'],
        },
        {
          id: 'proj-f2',
          title: 'FlowPay Fintech Suite',
          description:
            'Application mobile de gestion financière récompensée aux Design Awards Europe pour son ergonomie exemplaire.',
          url: 'https://flowpay.example.fr',
          technologies: ['React Native', 'Figma', 'RGAA Accessibilité'],
        },
      ],
      customSections: [
        {
          id: 'cust-f1',
          title: 'Certifications & Distinctions',
          items: [
            {
              id: 'c-item-f1',
              title: 'Master UX Certified (NN/g)',
              subtitle: 'Nielsen Norman Group',
              date: '2022',
              description: 'Expertise certifiée en recherche utilisateur et conception d\'interfaces d\'entreprise.',
            },
            {
              id: 'c-item-f2',
              title: 'Grand Prix du Design Numérique Européen',
              subtitle: 'Design Innovation Forum',
              date: '2021',
              description: 'Lauréate dans la catégorie meilleure expérience utilisateur en environnement bancaire.',
            },
          ],
        },
      ],
    },
  },
};

// ==========================================
// 2. MAN PERSONA TEMPLATES (/men.webp)
// ==========================================
export const maleSampleResumes: Record<ResumeLanguage, PersonaProfile> = {
  en: {
    title: 'David Miller — Cloud Infrastructure Architect (EN)',
    gender: 'male',
    customization: {
      ...defaultCustomization,
      style: {
        ...defaultCustomization.style,
        primaryColor: '#0f766e', // Teal Accent
        fontFamily: 'dm-sans',
        density: 'normal',
        fontSize: 'base',
        headingSize: 'base',
        pageMargin: 'normal',
        paperFormat: 'a4',
      },
    },
    content: {
      personalInfo: {
        fullName: 'David Miller',
        jobTitle: 'Principal Cloud Systems Architect & Full-Stack Lead',
        email: 'david.miller@example.com',
        phone: '+1 (555) 345-6789',
        location: 'Seattle, WA',
        website: 'https://davidmiller.cloud',
        avatarUrl: '/men.webp',
        summary:
          'Principal Cloud Systems Architect and Senior Full-Stack Engineering Leader with 10+ years of expertise designing mission-critical distributed architectures, low-latency microservices, and modern web applications with Next.js, TypeScript, and Go. Proven track record reducing infrastructure cloud spend by $1.8M annually while maintaining 99.999% SLA across multi-region clusters.',
      },
      workExperience: [
        {
          id: 'exp-m1',
          company: 'Apex Cloud Infrastructure',
          position: 'Principal Cloud Architect & VP Engineering',
          location: 'Seattle, WA',
          startDate: '2021-02',
          endDate: '',
          current: true,
          description:
            '• Architected globally distributed Kubernetes clusters handling 400M+ monthly requests with sub-30ms P99 latency.\n• Directed engineering roadmap for 28 distributed software engineers, standardizing CI/CD with GitOps and Terraform.\n• Spearheaded zero-trust security framework and SOC2 Type II compliance audits across cloud environments.',
        },
        {
          id: 'exp-m2',
          company: 'CloudCore Technologies',
          position: 'Senior Full-Stack Distributed Systems Engineer',
          location: 'San Francisco, CA',
          startDate: '2018-05',
          endDate: '2021-01',
          current: false,
          description:
            '• Migrated legacy monolithic backend to scalable event-driven microservices using Kafka and PostgreSQL, cutting compute costs by 44%.\n• Designed low-latency real-time telemetry streaming dashboard using Next.js, WebSockets, and TimescaleDB.\n• Authored internal engineering standards and conducted 180+ technical architectural reviews.',
        },
        {
          id: 'exp-m3',
          company: 'Pacific Systems Corp',
          position: 'Software Development Engineer II',
          location: 'Austin, TX',
          startDate: '2015-08',
          endDate: '2018-04',
          current: false,
          description:
            '• Developed high-throughput REST and GraphQL APIs serving 3.5M daily active users.\n• Implemented automated integration test suites achieving 94% test coverage across core payments and billing modules.',
        },
      ],
      education: [
        {
          id: 'edu-m1',
          institution: 'University of Washington',
          degree: 'Master of Science (MS)',
          field: 'Distributed Computer Systems & Network Security',
          startDate: '2013-09',
          endDate: '2015-06',
          current: false,
          description: 'High Honors, Thesis on Byzantine Fault Tolerant Consensus Protocols.',
        },
        {
          id: 'edu-m2',
          institution: 'Purdue University',
          degree: 'Bachelor of Science (BS)',
          field: 'Computer Science & Mathematics',
          startDate: '2009-09',
          endDate: '2013-05',
          current: false,
          description: "Dean's Scholar, ACM Programming Competition Finalist.",
        },
      ],
      skills: [
        { id: 'sk-m1', name: 'Distributed Systems & Microservices', level: 5, category: 'Architecture' },
        { id: 'sk-m2', name: 'Next.js, React & TypeScript', level: 5, category: 'Full-Stack' },
        { id: 'sk-m3', name: 'Kubernetes, Docker & GitOps', level: 5, category: 'DevOps' },
        { id: 'sk-m4', name: 'Go, Rust & Node.js', level: 5, category: 'Backend' },
        { id: 'sk-m5', name: 'PostgreSQL, Redis & Drizzle ORM', level: 5, category: 'Database' },
        { id: 'sk-m6', name: 'Cloudflare Workers & AWS', level: 5, category: 'Cloud' },
        { id: 'sk-m7', name: 'Zero-Trust Security & SOC2', level: 4, category: 'Security' },
        { id: 'sk-m8', name: 'High-Concurrency Performance Profiling', level: 5, category: 'Optimization' },
      ],
      languages: [
        { id: 'lang-m1', name: 'English', proficiency: 'Native' },
        { id: 'lang-m2', name: 'French', proficiency: 'Professional Working' },
        { id: 'lang-m3', name: 'German', proficiency: 'Conversational' },
      ],
      projects: [
        {
          id: 'proj-m1',
          title: 'KubePulse Cluster Engine',
          description:
            'Open-source real-time Kubernetes cluster health analyzer with automated predictive node scaling (3.8k GitHub Stars).',
          url: 'https://github.com/example/kubepulse',
          technologies: ['Go', 'Kubernetes Operator', 'Prometheus', 'React'],
        },
        {
          id: 'proj-m2',
          title: 'HyperDB Edge Caching Suite',
          description:
            'Sub-millisecond edge data caching layer with stale-while-revalidate guarantees built for Cloudflare Workers and D1.',
          url: 'https://github.com/example/hyperdb-edge',
          technologies: ['TypeScript', 'Cloudflare Workers', 'KV', 'WebAssembly'],
        },
      ],
      customSections: [
        {
          id: 'cust-m1',
          title: 'Certifications & Honors',
          items: [
            {
              id: 'c-item-m1',
              title: 'AWS Certified Solutions Architect — Professional (SAP-C02)',
              subtitle: 'Amazon Web Services',
              date: '2023',
              description: 'Demonstrated mastery in cloud migration, disaster recovery, and multi-tier high-availability architectures.',
            },
            {
              id: 'c-item-m2',
              title: 'Certified Kubernetes Administrator (CKA)',
              subtitle: 'Cloud Native Computing Foundation (CNCF)',
              date: '2022',
              description: 'Certified in container orchestration, network policies, cluster troubleshooting, and production deployments.',
            },
          ],
        },
      ],
    },
  },
  ar: {
    title: 'أحمد يوسف المنصوري — كبير مهندسي النظم السحابية (AR)',
    gender: 'male',
    customization: {
      ...defaultCustomization,
      style: {
        ...defaultCustomization.style,
        primaryColor: '#059669', // Emerald Tech Green
        fontFamily: 'ibm-arabic',
        density: 'normal',
        fontSize: 'base',
        headingSize: 'base',
        pageMargin: 'normal',
        paperFormat: 'a4',
      },
    },
    content: {
      personalInfo: {
        fullName: 'أحمد يوسف المنصوري',
        jobTitle: 'كبير مهندسي النظم السحابية والأنظمة الموزعة',
        email: 'ahmed.almansoori@example.com',
        phone: '+971 52 345 6789',
        location: 'أبوظبي، الإمارات العربية المتحدة',
        website: 'https://ahmed-cloud.ae',
        avatarUrl: '/men.webp',
        summary:
          'كبير مهندسي البنية السحابية والأنظمة الموزعة بخبرة تتجاوز 10 سنوات في قيادة وتطوير البنى التحتية عالية الموثوقية والأنظمة المتصلة للشركات الكبرى. خبير في تقنيات الحوسبة الموزعة، قواعد البيانات الضخمة، والواجهات السحابية السريعة باستخدام Next.js و TypeScript و Go، مع سجل حافل في تخفيض التكاليف التشغيلية بنسبة 45% وتحقيق أعلى معايير الاستقرار والأمان.',
      },
      workExperience: [
        {
          id: 'exp-m1',
          company: 'الشركة الوطنية لتقنيات السحاب',
          position: 'كبير مهندسي البنية السحابية ونائب المدير الهندسي',
          location: 'أبوظبي، الإمارات',
          startDate: '2021-01',
          endDate: '',
          current: true,
          description:
            '• قيادة وإدارة مجموعات الحوسبة الموزعة (Kubernetes) التي تستقبل أكثر من 350 مليون طلب شهرياً مع زمن استجابة يقل عن 25 جزءاً من الثانية.\n• توجيه وإرشاد 25 مهندساً ومطوراً وتطبيق أحدث ممارسات التشغيل الآلي والبنية التحتية البرمجية (Terraform).\n• تحقيق معايير الأمان الدولية وشهادات الامتثال لحماية البيانات السحابية (SOC2 و ISO 27001).',
        },
        {
          id: 'exp-m2',
          company: 'مؤسسة مدار التقنية',
          position: 'مهندس أول للأنظمة الموزعة والخدمات المصغرة',
          location: 'دبي، الإمارات',
          startDate: '2018-04',
          endDate: '2020-12',
          current: false,
          description:
            '• نقل البنية القديمة إلى منظومة الخدمات المصغرة القائمة على الأحداث، مما خفض تكاليف الخوادم بنسبة 42%.\n• بناء لوحة تحكم فورية لتحليل البيانات وتدفق المعلومات في الوقت الفعلي باستخدام Next.js و WebSockets.\n• إجراء أكثر من 150 مراجعة برمجية ومعمارية لضمان جودة الأكواد وخلوها من الثغرات.',
        },
        {
          id: 'exp-m3',
          company: 'حلول الخليج الرقمية',
          position: 'مهندس برمجيات أول',
          location: 'الشارقة، الإمارات',
          startDate: '2015-07',
          endDate: '2018-03',
          current: false,
          description:
            '• تطوير واجهات برمجية عالية الكفاءة (REST & GraphQL) تخدم أكثر من 3 ملايين مستخدم نشط.\n• تطبيق اختبارات الأداء التلقائية وتحديث أنظمة الدفع والفواتير.',
        },
      ],
      education: [
        {
          id: 'edu-m1',
          institution: 'جامعة خليفة للعلوم والتكنولوجيا',
          degree: 'ماجستير في هندسة الحاسوب والأنظمة الموزعة',
          field: 'الحوسبة الموزعة وأمان الشبكات السحابية',
          startDate: '2013-09',
          endDate: '2015-06',
          current: false,
          description: 'امتياز مع مرتبة الشرف الأولى، أطروحة بحثية متميزة في التوافق الموزع.',
        },
        {
          id: 'edu-m2',
          institution: 'جامعة الشارقة',
          degree: 'بكالوريوس في علوم الحاسوب وهندسة البرمجيات',
          field: 'هندسة البرمجيات وقواعد البيانات',
          startDate: '2009-09',
          endDate: '2013-05',
          current: false,
          description: 'مرتبة الشرف الأولى، المركز الأول في مسابقة البرمجة الجامعية.',
        },
      ],
      skills: [
        { id: 'sk-m1', name: 'هندسة الأنظمة السحابية الموزعة', level: 5, category: 'البنية التحتية' },
        { id: 'sk-m2', name: 'تقنيات Next.js و TypeScript و React', level: 5, category: 'التطوير الكامل' },
        { id: 'sk-m3', name: 'إدارة الحاويات Kubernetes و Docker', level: 5, category: 'العمليات' },
        { id: 'sk-m4', name: 'لغات البرمجة Go و Node.js و Python', level: 5, category: 'الخلفية' },
        { id: 'sk-m5', name: 'قواعد البيانات الموزعة PostgreSQL و Redis', level: 5, category: 'البيانات' },
        { id: 'sk-m6', name: 'حوسبة الحافة Cloudflare Workers و AWS', level: 5, category: 'السحاب' },
      ],
      languages: [
        { id: 'lang-m1', name: 'العربية', proficiency: 'اللغة الأم' },
        { id: 'lang-m2', name: 'الإنجليزية', proficiency: 'مستوى متقدم واحترافي' },
        { id: 'lang-m3', name: 'الفرنسية', proficiency: 'مستوى متوسط' },
      ],
      projects: [
        {
          id: 'proj-m1',
          title: 'منصة نبض السحاب (KubePulse)',
          description:
            'أداة مفتوحة المصدر لمراقبة وتحليل أداء الخوادم السحابية والتنبؤ بالأعطال تلقائياً (3,800 نجمة على GitHub).',
          url: 'https://github.com/example/kubepulse-ar',
          technologies: ['Go', 'Kubernetes', 'Prometheus', 'Next.js'],
        },
        {
          id: 'proj-m2',
          title: 'محرك التخزين المؤقت فائق السرعة',
          description:
            'نظام متقدم لتخزين واسترجاع البيانات على شبكات الحافة بزمن استجابة يقل عن أجزاء من الثانية.',
          url: 'https://github.com/example/hypercache-edge',
          technologies: ['TypeScript', 'Cloudflare Workers', 'D1', 'Rust'],
        },
      ],
      customSections: [
        {
          id: 'cust-m1',
          title: 'الشهادات والتكريمات الدولية',
          items: [
            {
              id: 'c-item-m1',
              title: 'شهادة مهندس حلول سحابية محترف (AWS Certified Solutions Architect)',
              subtitle: 'أمازون لخدمات الويب (Amazon Web Services)',
              date: '2023',
              description: 'شهادة التخصص الأعلى في هندسة البنى التحتية السحابية الهجينة والتعافي من الكوارث.',
            },
            {
              id: 'c-item-m2',
              title: 'شهادة مدير أنظمة الحوسبة الموزعة المعتمد (CKA)',
              subtitle: 'مؤسسة الحوسبة السحابية الأصلية (CNCF)',
              date: '2022',
              description: 'اعتماد رسمي في ضبط ونشر وتأمين أنظمة الحاويات في البيئات الإنتاجية الحساسة.',
            },
          ],
        },
      ],
    },
  },
  fr: {
    title: 'Julien Laurent — Architecte Cloud Principal (FR)',
    gender: 'male',
    customization: {
      ...defaultCustomization,
      style: {
        ...defaultCustomization.style,
        primaryColor: '#0f766e', // Teal Bleu-Vert
        fontFamily: 'dm-sans',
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
        jobTitle: 'Architecte Cloud Principal & Lead Développeur Full-Stack',
        email: 'julien.laurent@example.fr',
        phone: '+33 6 12 34 56 78',
        location: 'Paris, France',
        website: 'https://julienlaurent.fr',
        avatarUrl: '/men.webp',
        summary:
          'Architecte Cloud Principal et Lead Développeur Full-Stack avec 10+ ans d\'expérience dans la conception d\'architectures distribuées critiques, de microservices ultra-rapides et d\'applications web Next.js/TypeScript. Expert en optimisation des infrastructures cloud ayant permis d\'économiser 1,5M€ par an tout en maintenant une disponibilité de 99,999%.',
      },
      workExperience: [
        {
          id: 'exp-m1',
          company: 'NextGen Cloud Infrastructure',
          position: 'Architecte Cloud Principal & Directeur Technique',
          location: 'Paris, France',
          startDate: '2021-02',
          endDate: '',
          current: true,
          description:
            '• Architecture de clusters Kubernetes globaux gérant 350M+ de requêtes mensuelles avec une latence P99 inférieure à 30ms.\n• Direction technique d\'une équipe de 25 ingénieurs, standardisation des pipelines CI/CD avec GitOps et Terraform.\n• Mise en place de cadres de sécurité Zero-Trust et obtention des certifications ISO 27001 et SOC2.',
        },
        {
          id: 'exp-m2',
          company: 'Atelier Numérique Paris',
          position: 'Ingénieur Systèmes Distribués Senior',
          location: 'Paris, France',
          startDate: '2018-05',
          endDate: '2021-01',
          current: false,
          description:
            '• Migration d\'une architecture monolithique vers des microservices managés Kafka et PostgreSQL, réduisant les coûts de 42%.\n• Conception d\'une interface de monitoring temps réel haute fréquence avec Next.js et WebSockets.\n• Rédaction des standards de code et conduite de plus de 150 revues d\'architecture logicielle.',
        },
        {
          id: 'exp-m3',
          company: 'Solutions Web France',
          position: 'Développeur Full-Stack Confirmé',
          location: 'Lyon, France',
          startDate: '2015-08',
          endDate: '2018-04',
          current: false,
          description:
            '• Développement d\'APIs performantes pour 3M+ d\'utilisateurs actifs quotidiens.\n• Automatisation des tests d\'intégration avec 93% de couverture sur les modules de facturation.',
        },
      ],
      education: [
        {
          id: 'edu-m1',
          institution: 'Télécom Paris / Institut Polytechnique',
          degree: 'Master en Systèmes Distribués & Sécurité Informatique',
          field: 'Architectures Logicielles et Réseaux Avancés',
          startDate: '2013-09',
          endDate: '2015-06',
          current: false,
          description: 'Mention Très Bien, Major de promotion.',
        },
        {
          id: 'edu-m2',
          institution: 'Sorbonne Université',
          degree: 'Licence en Informatique & Mathématiques Appliquées',
          field: 'Sciences Informatiques',
          startDate: '2009-09',
          endDate: '2013-05',
          current: false,
          description: 'Mention Bien, Projets de recherche en algorithmique distribuée.',
        },
      ],
      skills: [
        { id: 'sk-m1', name: 'Systèmes Distribués & Haute Disponibilité', level: 5, category: 'Architecture' },
        { id: 'sk-m2', name: 'Next.js, React & TypeScript', level: 5, category: 'Full-Stack' },
        { id: 'sk-m3', name: 'Kubernetes, Docker & Terraform', level: 5, category: 'Cloud' },
        { id: 'sk-m4', name: 'Go, Node.js & Python', level: 5, category: 'Backend' },
        { id: 'sk-m5', name: 'PostgreSQL, Redis & Drizzle ORM', level: 5, category: 'Données' },
        { id: 'sk-m6', name: 'AWS & Cloudflare Workers', level: 5, category: 'Infrastructure' },
      ],
      languages: [
        { id: 'lang-m1', name: 'Français', proficiency: 'Langue maternelle' },
        { id: 'lang-m2', name: 'Anglais', proficiency: 'Courant / Professionnel' },
        { id: 'lang-m3', name: 'Allemand', proficiency: 'Intermédiaire' },
      ],
      projects: [
        {
          id: 'proj-m1',
          title: 'KubePulse Cluster Engine',
          description:
            'Outil open-source de télémétrie et de mise à l\'échelle automatique de clusters Kubernetes (3k+ étoiles GitHub).',
          url: 'https://github.com/example/kubepulse-fr',
          technologies: ['Go', 'Kubernetes', 'Prometheus', 'Next.js'],
        },
        {
          id: 'proj-m2',
          title: 'EdgeData Accelerator',
          description:
            'Système de mise en cache distribué à latence ultra-faible pour applications Next.js et API REST.',
          url: 'https://github.com/example/edgedata-fr',
          technologies: ['TypeScript', 'Cloudflare Workers', 'D1'],
        },
      ],
      customSections: [
        {
          id: 'cust-m1',
          title: 'Certifications & Distinctions',
          items: [
            {
              id: 'c-item-m1',
              title: 'AWS Certified Solutions Architect — Professional',
              subtitle: 'Amazon Web Services',
              date: '2023',
              description: 'Expertise avancée en conception de clouds hybrides, migration et sécurité applicative.',
            },
            {
              id: 'c-item-m2',
              title: 'Certified Kubernetes Administrator (CKA)',
              subtitle: 'Cloud Native Computing Foundation',
              date: '2022',
              description: 'Certification professionnelle en gestion de clusters conteneurisés en production.',
            },
          ],
        },
      ],
    },
  },
};

// ==========================================
// PERSONAS REGISTRY & ALTERNATING CONTROLLER
// ==========================================
export const samplePersonas: Record<PersonaGender, Record<ResumeLanguage, PersonaProfile>> = {
  female: femaleSampleResumes,
  male: maleSampleResumes,
};

let currentAlternatingGender: PersonaGender = 'female';

/**
 * Returns the next alternating gender ('female' -> 'male' -> 'female'...)
 */
export function getNextAlternatingGender(): PersonaGender {
  currentAlternatingGender = currentAlternatingGender === 'female' ? 'male' : 'female';
  return currentAlternatingGender;
}

/**
 * Gets sample persona profile based on language and specified (or automatically alternating) gender
 */
export function getSamplePersona(language: ResumeLanguage, gender?: PersonaGender): PersonaProfile {
  const chosenGender = gender || currentAlternatingGender;
  const langKey: ResumeLanguage = language in samplePersonas[chosenGender] ? language : 'en';
  return samplePersonas[chosenGender][langKey];
}

/**
 * Detects whether the current resume content represents one of the sample mock templates
 */
export function isSamplePersonaContent(content?: ResumeContent): boolean {
  if (!content?.personalInfo) return true;
  const avatar = content.personalInfo.avatarUrl || '';
  const name = content.personalInfo.fullName || '';
  if (!name.trim()) return true;

  return (
    avatar.includes('women.webp') ||
    avatar.includes('men.webp') ||
    name === 'Sarah Jenkins' ||
    name === 'مريم خالد السعدي' ||
    name === 'Sarah Martin' ||
    name === 'David Miller' ||
    name === 'أحمد يوسف المنصوري' ||
    name === 'Julien Laurent' ||
    name === 'Alexander Wright' ||
    name === 'طارق عبد الرحمن المنصوري'
  );
}

// Backwards-compatible sampleResumes export (defaults to female persona)
export const sampleResumes: Record<ResumeLanguage, { title: string; content: ResumeContent; customization: ResumeCustomization }> = {
  en: femaleSampleResumes.en,
  ar: femaleSampleResumes.ar,
  fr: femaleSampleResumes.fr,
};
