import { PortfolioConfig } from '../types/portfolio';
import { manuscripts } from './manuscripts';

const contactEndpoint = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '';
const contactEnabledFlag = import.meta.env.VITE_CONTACT_ENABLED === 'true';
const resumeEnabledFlag = import.meta.env.VITE_RESUME_ENABLED !== 'false';
const lightThemeEnabledFlag = import.meta.env.VITE_LIGHT_THEME_ENABLED !== 'false';
const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined) || '';
const availabilityMode = (import.meta.env.VITE_AVAILABILITY_MODE as string | undefined) || 'campus';

const CAMPUS_AVAILABILITY = 'Open to AI/ML & Software Engineering Internships';
const REMOTE_AVAILABILITY = 'Open to Paid Remote Internships';

export const portfolioData: PortfolioConfig = {
  site: {
    siteUrl,
    contactEndpoint,
    contactEnabled: contactEnabledFlag && Boolean(contactEndpoint),
    resumeEnabled: resumeEnabledFlag,
    resumePdfUrl: '/resume/Swaran_Gunda_Resume.pdf',
    lightThemeEnabled: lightThemeEnabledFlag,
  },

  personal: {
    name: 'Swaran Gunda',
    initials: 'SG',
    avatarUrl: '/swaran-transparent.png',
    eyebrow: 'SWARAN GUNDA • AI/ML & FULL-STACK ENGINEERING',
    heroHeadlineLine1: 'I build intelligent systems.',
    heroHeadlineLine2: 'From research to reality.',
    heroSubheadline:
      "I'm a Computer Science student at KMIT building explainable machine learning systems and full-stack applications. My work spans healthcare AI, cybersecurity and computational engineering.",
    heroInterests: ['Multimodal ML', 'Explainable AI', 'Full-Stack Engineering'],
    availability: {
      isAvailable: true,
      status: availabilityMode === 'remote' ? REMOTE_AVAILABILITY : CAMPUS_AVAILABILITY,
      remoteStatus: REMOTE_AVAILABILITY,
      detail:
        "I'm currently open to AI/ML internships, software engineering internships and research collaborations. Feel free to reach out to discuss an opportunity or project.",
    },
    aboutParagraphs: [
      "I'm Swaran Gunda, a Computer Science undergraduate at Keshav Memorial Institute of Technology, Hyderabad, with a growing interest in artificial intelligence, software development and computational research.",
      "My interest in building software often starts with everyday problems. Watching my family manage their nutrition centre through manual records inspired me to develop NutriSphere, a platform designed to simplify daily business operations.",
      "One of my most meaningful engineering experiences was LUMOVITA. What began as a working solar-powered LED prototype for a college project exhibition became the foundation for computational research two years later. Revisiting the idea encouraged me to explore how an engineering concept could be investigated beyond its initial implementation.",
      "I'm continuously working towards becoming a more independent, thoughtful and capable software engineer.",
    ],
    about: {
      eyebrow: 'BEHIND THE WORK',
      heading: 'Beyond the code',
      subtitle:
        'A computer science student driven by curiosity, practical problem-solving and the ambition to build useful technology.',
      storyHeading: "Hi, I'm Swaran.",
      metadata: [
        'Based in Hyderabad, India',
        'Computer Science Undergraduate',
        'Expected Graduation 2028',
      ],
      drives: [
        {
          number: '01',
          title: 'Curiosity',
          description:
            'I enjoy exploring unfamiliar technologies and understanding how systems work.',
          icon: 'Search',
        },
        {
          number: '02',
          title: 'Practical Problem-Solving',
          description:
            'I look for opportunities to simplify everyday challenges through software.',
          icon: 'Lightbulb',
        },
        {
          number: '03',
          title: 'Research',
          description:
            "I'm interested in exploring questions through experimentation, modelling and machine learning.",
          icon: 'FlaskConical',
        },
        {
          number: '04',
          title: 'Continuous Learning',
          description:
            "I'm working to strengthen my fundamentals and become more independent in implementation and debugging.",
          icon: 'TrendingUp',
        },
      ],
      workflow: {
        description:
          'I use AI-assisted development tools to turn ideas into working applications, explore implementation approaches and refine features through iteration.',
        steps: [
          {
            step: '01',
            title: 'Understand',
            description: 'Identify the problem and define what the application should solve.',
            icon: 'Target',
          },
          {
            step: '02',
            title: 'Specify',
            description: 'Translate requirements into structured instructions and prompts.',
            icon: 'FileCode2',
          },
          {
            step: '03',
            title: 'Build',
            description: 'Use AI-assisted development tools to implement and explore solutions.',
            icon: 'Sparkles',
          },
          {
            step: '04',
            title: 'Review & Refine',
            description: 'Try the application, identify issues and refine the implementation.',
            icon: 'RefreshCw',
          },
          {
            step: '05',
            title: 'Learn',
            description: 'Study the underlying technologies and strengthen independent development skills.',
            icon: 'BookOpen',
          },
        ],
        relatedProjectIds: ['samvaad', 'radc'],
      },
      exploring: {
        description:
          'Strengthening my computer science foundations while exploring the technologies behind the applications I build.',
        items: [
          {
            id: 'dsa',
            title: 'Data Structures & Algorithms',
            description: 'Improving problem-solving and algorithmic thinking.',
          },
          {
            id: 'system-design',
            title: 'System Design',
            description: 'Understanding how applications handle data, traffic and growth.',
          },
          {
            id: 'applied-ml',
            title: 'Applied Machine Learning',
            description: 'Learning how models are trained, evaluated and interpreted.',
          },
          {
            id: 'generative-ai',
            title: 'Generative AI',
            description: 'Exploring language models and retrieval-assisted applications.',
          },
          {
            id: 'backend-eng',
            title: 'Backend Engineering',
            description: 'Understanding APIs, databases and application workflows.',
          },
          {
            id: 'software-arch',
            title: 'Software Architecture',
            description: 'Exploring how components and services work together.',
          },
        ],
      },
      whatsNext: {
        heading: "What's next for me?",
        description:
          "I'm looking for opportunities to work alongside experienced engineers, contribute to useful products and deepen my understanding of software engineering and applied AI.",
      },
    },
    education: {
      degree: 'B.Tech in Computer Science and Engineering',
      field: 'Computer Science and Engineering (CSE)',
      institution: 'Keshav Memorial Institute of Technology',
      institutionShort: 'KMIT, Hyderabad',
      cohort: 'Project School Cohort',
      location: 'Hyderabad, Telangana',
      status: 'Pursuing',
      cgpa: '8.7',
      cgpaScale: '10',
      cgpaNote: 'Latest documented',
      period: 'August 2024 – May 2028',
      expectedGraduation: '2028',
      previousEducation: {
        level: 'Intermediate Education (MPC)',
        institution: 'Sri Chaitanya College of Education',
        period: 'June 2022 – May 2024',
        score: '97.1%',
        location: 'Hyderabad, India',
      },
    },
    contact: {
      email: 'swarangunda023@gmail.com',
      github: 'https://github.com/SWARANGUNDA',
      linkedin: 'https://www.linkedin.com/in/swarangunda023/',
      location: 'Hyderabad, India',
      timezone: 'IST (UTC+5:30)',
    },
  },

  navigation: [
    { label: 'Home', href: '#hero' },
    { label: 'Projects', href: '#projects' },
    { label: 'Research', href: '#research' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  projects: [
    {
      id: 'healthprism',
      slug: 'healthprism',
      number: '01',
      title: 'Generative AI-Assisted Telemedicine & Multimodal Decision-Support Platform',
      shortTitle: '!healthprism',
      subtitle: 'Associated academic research identity: TeleMed-M3',
      cardCategory: '01 / HEALTHCARE AI',
      cardDescription:
        'A multimodal healthcare decision-support platform that combines clinical, wearable and gut microbiome data to estimate metabolic health risks and generate explainable, retrieval-grounded reports.',
      cardStatus: 'Completed',
      engineeringHighlight: '100,000 synthetic records · 82 input features · 3 modalities',
      filterCategories: ['AI / ML', 'Research'],
      visual: {
        type: 'healthprism',
        accent: '#21E6D2',
        secondaryAccent: '#00BFA6',
        glow: 'rgba(33, 230, 210, 0.22)',
        asset: '/images/projects/telemed/telemed-visual.png',
        visualLabel: 'Conceptual AI Visualization',
        visualKind: 'conceptual-render',
        primaryTechnologies: ['Python', 'CatBoost', 'XGBoost', 'SHAP', 'FAISS', 'FastAPI'],
        enableParallax: true,
        enableAnimation: true,
      },
      category: 'Healthcare AI / Machine Learning / Generative AI',
      badge: 'Research Prototype',
      role: 'Team Lead & First-Listed Author (5-member student team)',
      featured: true,
      developmentPeriod: 'Nov 2026',
      status: 'Completed',
      accentColor: '#35E6B0',
      researchId: 'telemed-m3',
      repositoryUrl: 'https://github.com/SWARANGUNDA/TeleMed-M3',
      repositoryStatus: 'Public GitHub Repository',
      demoUrl: 'https://tele-med-omega.vercel.app',
      demoStatus: 'Live Interactive Demo (cold start ~30–45s)',
      shortDescription:
        'A multimodal healthcare decision-support platform that combines clinical, wearable and gut microbiome data to estimate metabolic health risks and generate explainable, retrieval-grounded reports.',
      overview:
        '!healthprism is a generative AI-assisted telemedicine and healthcare decision-support platform developed to assess metabolic health risks using clinical information, wearable and continuous glucose monitoring data, and gut microbiome features. The platform combines modality-specific machine learning models, SHAP-based explanations, semantic medical knowledge retrieval and LLM-assisted report generation within a unified web application. Its objective is to make predictive health assessments more interpretable and accessible through dedicated patient, doctor and administrator interfaces.',
      problemStatement:
        'Metabolic health is influenced by multiple interconnected clinical, physiological and microbiome factors. Evaluating these sources independently can overlook relationships between them, while complex machine learning predictions can be difficult to interpret. The project investigates how multimodal prediction, explainable AI and retrieval-grounded reporting can be integrated into a unified healthcare decision-support workflow.',
      targetAudience:
        'Machine learning researchers, healthcare evaluators, patients, doctors and administrators exploring interpretable decision-support workflows.',
      motivation:
        'Combine modality-specific predictive modelling, transparent SHAP explanations and retrieval-grounded reporting into a single web platform spanning patient, doctor and admin interfaces.',
      proposedSolution:
        'Built an eight-stage workflow pairing modality-specific gradient-boosted models (Clinical CatBoost, Wearable/CGM XGBoost, Gut Microbiome CatBoost) across seven modality/pathway combinations and five prediction targets with SHAP/TreeSHAP explanations, FAISS semantic retrieval over medical reference materials (ADA, EASD and AASLD — no endorsement implied), and LLM-assisted structured reporting.',
      architecture: {
        overview:
          'Eight-stage workflow: Multimodal Data Input (82 features across 3 modalities, 100,000 synthetic records) → Data Processing → Predictive Modelling (Clinical CatBoost, Wearable XGBoost, Microbiome CatBoost) → Multimodal Assessment (7 pathways, 5 targets) → Explainable AI (SHAP/TreeSHAP) → Medical Knowledge Retrieval (FAISS) → Generative Reporting (RAG + LLM) → Application Interface (Patient, Doctor & Admin portals).',
        layers: [
          {
            name: 'Multimodal Data & Modelling',
            description:
              '100,000 synthetic healthcare records (70,000 train / 15,000 validation / 15,000 test) spanning 82 features: Clinical (18, CatBoost), Wearable & CGM (15, XGBoost), and Gut Microbiome (49 = 40 taxonomic + 9 derived indices, CatBoost).',
            tech: ['Python', 'CatBoost', 'XGBoost'],
          },
          {
            name: 'Explainability & Knowledge Retrieval',
            description:
              'SHAP / TreeSHAP explains feature contributions to model predictions. FAISS performs vector similarity search over medical reference materials associated with ADA, EASD and AASLD (no endorsement or partnership implied).',
            tech: ['SHAP', 'TreeSHAP', 'FAISS', 'RAG'],
          },
          {
            name: 'Generative Reporting & Role Portals',
            description:
              'LLM-assisted reporting combines retrieved reference context with prediction explanations inside FastAPI services and React/Vite interfaces serving patient, doctor and admin portals.',
            tech: ['FastAPI', 'React', 'Vite', 'PostgreSQL'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'Multimodal Data Input',
            role: 'Clinical, Wearable & Microbiome',
            details: 'Ingests 82 input features from 100,000 synthetic healthcare records: Clinical (18), Wearable & CGM (15), and Gut Microbiome (49: 40 taxonomic + 9 derived indices).',
            tech: ['Python', 'Synthetic Dataset'],
            status: 'Research Prototype',
          },
          {
            step: '02',
            name: 'Data Processing',
            role: 'Preparation & Organization',
            details: 'Performs input preparation, modality-specific preprocessing, and structured feature organization across 70,000 / 15,000 / 15,000 train/validation/test partitions.',
            tech: ['Python'],
            status: 'Research Prototype',
          },
          {
            step: '03',
            name: 'Predictive Modelling',
            role: 'Modality-Specific Models',
            details: 'Clinical data uses CatBoost; Wearable & CGM data uses XGBoost; Gut Microbiome data uses CatBoost to produce predictive outputs.',
            tech: ['CatBoost', 'XGBoost'],
            status: 'Research Prototype',
          },
          {
            step: '04',
            name: 'Multimodal Assessment',
            role: '7 Pathways · 5 Targets',
            details: 'Target-specific risk assessments supporting seven modality/pathway combinations across Type 2 Diabetes (T2D), Prediabetes, High Adiposity, Metabolic Syndrome, and NAFLD (risk estimates, not autonomous diagnoses).',
            tech: ['Python', 'CatBoost', 'XGBoost'],
            status: 'Research Prototype',
          },
          {
            step: '05',
            name: 'Explainable AI',
            role: 'Feature Contribution Analysis',
            details: 'Applies SHAP and TreeSHAP to describe how observed features contribute to model behaviour.',
            tech: ['SHAP', 'TreeSHAP'],
            status: 'Research Prototype',
          },
          {
            step: '06',
            name: 'Medical Knowledge Retrieval',
            role: 'Semantic Vector Search',
            details: 'Uses FAISS to retrieve relevant reference information associated with ADA, EASD and AASLD materials (no endorsement or formal partnership implied).',
            tech: ['FAISS'],
            status: 'Research Prototype',
          },
          {
            step: '07',
            name: 'Generative Reporting',
            role: 'RAG + LLM Structured Reports',
            details: 'Combines retrieved knowledge with prediction context so the LLM generates structured, understandable assessment reports requiring professional review. The LLM never serves as the primary disease predictor.',
            tech: ['RAG', 'LLM'],
            status: 'Research Prototype',
          },
          {
            step: '08',
            name: 'Application Interface',
            role: 'Patient, Doctor & Admin Portals',
            details: 'Unified React + Vite web application backed by FastAPI and relational storage for patient, doctor and administrator workflows.',
            tech: ['React', 'Vite', 'FastAPI', 'PostgreSQL'],
            status: 'Software Implementation',
          },
        ],
      },
      technologies: [
        'Python',
        'CatBoost',
        'XGBoost',
        'SHAP',
        'TreeSHAP',
        'FAISS',
        'RAG',
        'LLM Integration',
        'FastAPI',
        'React',
        'Vite',
        'PostgreSQL',
      ],
      keyFeatures: [
        'Three health-data modalities totaling 82 input features across 100,000 synthetic records (70,000 train / 15,000 validation / 15,000 test)',
        'Modality-specific predictive modelling: Clinical (CatBoost), Wearable & CGM (XGBoost), Gut Microbiome (CatBoost)',
        'Risk estimates (not autonomous diagnoses) for five targets: Type 2 Diabetes (T2D), Prediabetes, High Adiposity, Metabolic Syndrome, and NAFLD',
        'Seven modality/pathway assessment combinations across available inputs',
        'SHAP / TreeSHAP explanations describing feature contributions alongside FAISS + RAG LLM-assisted report generation',
        'Dedicated patient, doctor and administrator web portal interfaces',
      ],
      swaranContribution: [
        'First-listed author on the associated TeleMed-M3 manuscript and lead coordinator of the five-member student team',
        'Contributed to multimodal problem framing, model workflow integration, SHAP explainability and FAISS retrieval-grounded reporting',
        'Coordinated platform architecture connecting FastAPI services with the React/Vite decision-support web portals',
      ],
      developmentApproach: {
        label: 'Team Academic Research & Engineering',
        description:
          'Developed within a five-member KMIT Project School team combining multimodal machine learning experimentation, explainability analysis, retrieval integration and web portal engineering.',
      },
      technicalChallenges: [
        {
          challenge: 'Separating Prediction From Narrative Generation',
          solution: 'Restricted CatBoost and XGBoost strictly to risk estimation while confining the LLM to retrieval-grounded report drafting backed by FAISS.',
        },
        {
          challenge: 'Making Multimodal Outputs Interpretable Across Roles',
          solution: 'Paired risk estimates with SHAP / TreeSHAP feature contributions and clear human-review guidance across patient, doctor and admin views.',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'Modality-Specific Gradient-Boosted Models',
          rationale: 'Assigned CatBoost to clinical and gut microbiome tabular blocks and XGBoost to wearable/CGM signals, enabling native TreeSHAP explainability.',
        },
        {
          decision: 'FAISS Semantic Retrieval Before LLM Drafting',
          rationale: 'Grounds structured reports in reference medical knowledge rather than relying solely on parametric model generation.',
        },
      ],
      implementationNotes: {
        implemented: [
          'Synthetic dataset organization: 100,000 records (70,000 train / 15,000 validation / 15,000 test) and 82 features',
          'Modality-specific predictive modelling (Clinical CatBoost, Wearable/CGM XGBoost, Gut Microbiome CatBoost)',
          'SHAP / TreeSHAP explainability and FAISS semantic medical knowledge retrieval',
          'LLM-assisted retrieval-grounded reporting and web portal interfaces (FastAPI, React, Vite)',
        ],
        planned: [
          'Real-world clinical validation on appropriately consented patient cohorts',
          'Archived reproducible evaluation reports linking every target, split and metric before publishing test scores',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'Synthetic Dataset', value: '100,000 Records', note: '70k train · 15k val · 15k test' },
          { label: 'Input Features', value: '82 Features', note: '18 Clin · 15 Wear · 49 Micro' },
          { label: 'Pathway Scope', value: '7 Combinations', note: 'Across 3 data modalities' },
          { label: 'Prediction Targets', value: '5 Targets', note: 'Risk estimates, not diagnoses' },
        ],
        methodology:
          'Research Configuration & Evaluation: The current technical handover documents dataset partitions, feature structure (including 40 microbial taxonomic features and 9 derived microbiome indices) and model roles without finalized numerical test-set performance. Unverified historical AUROC values are omitted until verified saved evaluation artifacts establish target, split, metric and experimental configuration.',
        limitations: [
          'The current research configuration uses synthetic healthcare records. Evaluation on real-world clinical data is required before claims of clinical effectiveness can be made.',
          'SHAP explanations describe model behaviour, and AI-generated reports require appropriate professional review.',
          'Reference knowledge materials associated with ADA, EASD and AASLD do not imply endorsement, certification or formal partnership.',
          'Live demo services may experience a 30–45 second cold start when idle.',
        ],
      },
      demoNotice:
        'The current research configuration uses synthetic healthcare records. Evaluation on real-world clinical data is required before claims of clinical effectiveness can be made. SHAP explanations describe model behaviour, and AI-generated reports require appropriate professional review.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Evaluate predictive models on real-world clinical cohorts under formal ethical oversight',
        'Publish reproducible benchmark artifacts with explicit target, split and metric provenance',
      ],
      metricsOrHighlights: [
        { label: 'Dataset', value: '100,000 Synthetic' },
        { label: 'Input Features', value: '82 (18 / 15 / 49)' },
        { label: 'Models', value: 'CatBoost · XGBoost' },
        { label: 'Targets', value: '5 Risk Estimates' },
      ],
    },
    {
      id: 'nutrisphere',
      slug: 'nutrisphere',
      number: '02',
      title: 'Nutrition & Wellness Business Management SaaS',
      shortTitle: 'NutriSphere',
      subtitle: 'One platform. Every aspect of nutrition management.',
      cardCategory: '02 / FULL-STACK SAAS',
      cardDescription:
        'A nutrition centre management platform designed to bring customer records, attendance, wellness tracking, inventory and business operations into one connected workspace.',
      cardStatus: 'In Development',
      engineeringHighlight: 'Multi-role SaaS workflows · Inspired by SVH Nutrition Centre',
      filterCategories: ['Full-Stack'],
      visual: {
        type: 'nutrisphere',
        accent: '#A3F635',
        secondaryAccent: '#35E6B0',
        glow: 'rgba(163, 246, 53, 0.2)',
        asset: '/images/projects/nutrisphere/nutrisphere-visual.jpg',
        visualLabel: 'Illustrative Product Interface',
        visualKind: 'conceptual-render',
        previewImages: [
          {
            src: '/images/projects/nutrisphere/nutrisphere-visual.jpg',
            alt: 'Illustrative dark-mode laptop and smartphone interface showcasing NutriSphere',
            caption: 'Illustrative dark-mode laptop and mobile interface for NutriSphere. No real customer counts or revenue figures are shown.',
            disclosureLabel: 'Illustrative Product Interface',
          },
        ],
        primaryTechnologies: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
        enableParallax: true,
        enableAnimation: true,
      },
      category: 'Full-Stack Engineering / SaaS',
      badge: 'Business Software SaaS',
      role: 'Solo Full-Stack Developer',
      featured: true,
      developmentPeriod: 'Dec 2026 – Present',
      status: 'In Development',
      accentColor: '#A3F635',
      repositoryUrl: 'https://github.com/SWARANGUNDA/nutriclub',
      repositoryStatus: 'Public GitHub Repository',
      shortDescription:
        "Inspired by the operational challenges of my family's nutrition centre, SVH Nutrition Centre, I started building NutriSphere to simplify everyday business processes and reduce dependence on fragmented manual records.",
      overview:
        'NutriSphere is a full-stack business management platform being developed to digitize the daily operations of nutrition and wellness centres. The system is designed around practical business workflows, including customer onboarding, membership management, attendance, wellness assessments, inventory tracking and financial reporting. Its broader objective is to provide a structured operational platform for nutrition centre owners, coaches and customers.',
      problemStatement:
        'Small, family-run nutrition centres often manage attendance, membership renewals, wellness check-ins, product stock and daily accounts across paper logs, spreadsheets and chat messages — making reconciliation slow and error-prone.',
      targetAudience:
        'Nutrition centre owners, coaches and staff seeking unified daily operational workflows.',
      motivation:
        "Inspired by the operational challenges of my family's nutrition centre (SVH Nutrition Centre), I started building NutriSphere to simplify everyday business processes and reduce dependence on fragmented manual records.",
      proposedSolution:
        'Designing a modular React and TypeScript application backed by Supabase and PostgreSQL, with role-based access control, row-level security policies, structured domain services, and unit/end-to-end test tooling (Vitest and Playwright).',
      architecture: {
        overview:
          'Application Interfaces (React + TypeScript + Tailwind CSS) → Business Workflows & Service Layer → Access Control & Authentication (Supabase Auth, RBAC) → Database & Persistence (PostgreSQL with RLS) → Reporting & Analytics.',
        layers: [
          {
            name: 'Application Interfaces & Business Workflows',
            description:
              'Responsive React, TypeScript and Tailwind CSS views structured around customer, coach and owner operations with React Hook Form and Zod validation.',
            tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
          },
          {
            name: 'Service Layer & Access Control',
            description:
              'Domain service modules paired with Supabase Auth, role-based access control and PostgreSQL row-level security policies.',
            tech: ['Supabase', 'PostgreSQL', 'REST APIs'],
          },
          {
            name: 'Reporting, Analytics & Testing',
            description:
              'Operational reporting charts built with Recharts, backed by Vitest and Playwright test configurations in the repository.',
            tech: ['Recharts', 'Vitest', 'Playwright'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'Customer & Attendance',
            role: 'Core Operational Modules',
            details: 'Registration, profiles, membership records, daily attendance, trial plans and renewal workflows.',
            tech: ['React', 'TypeScript'],
            status: 'In Development',
          },
          {
            step: '02',
            name: 'Wellness & Inventory',
            role: 'Tracking & Stock Modules',
            details: 'Tracks weight, body fat, visceral fat, BMI, BMR, metabolic age, product catalogue, stock and consumption records.',
            tech: ['TypeScript', 'Supabase'],
            status: 'In Development',
          },
          {
            step: '03',
            name: 'Finance & Coach Network',
            role: 'Ledgers & Role Hierarchy',
            details: 'Revenue, purchase expenditure, operating expenses, financial reporting, coach registration, owner approval and role-based visibility.',
            tech: ['PostgreSQL', 'SQL'],
            status: 'In Development',
          },
          {
            step: '04',
            name: 'Access Control & Persistence',
            role: 'Supabase & PostgreSQL RLS',
            details: 'Authentication and row-level security schema separating centre records. Production multi-tenancy validation remains in progress.',
            tech: ['Supabase', 'PostgreSQL'],
            status: 'Implemented',
          },
          {
            step: '05',
            name: 'Rewards & Multi-Centre Scope',
            role: 'Broader SaaS Roadmap',
            details: 'Configurable reward rules, acquisition challenges, independent centre operations and aggregated performance views.',
            tech: ['React', 'PostgreSQL'],
            status: 'Planned',
          },
        ],
      },
      technologies: [
        'React',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Tailwind CSS',
        'Vite',
        'SQL',
        'Playwright',
        'Vitest',
      ],
      keyFeatures: [
        'Customer Management (In Development): registration, profiles, memberships, subscriptions and history',
        'Attendance & Memberships (In Development): daily attendance, usage tracking, trial plans and renewals',
        'Wellness Tracking (In Development): weight, body fat %, visceral fat, BMI, BMR, metabolic age and progress history',
        'Product & Inventory Management (In Development): catalogue, categories, stock, purchase/retail pricing and consumption',
        'Financial Management (In Development): revenue, purchase expenditure, operating expenses and reporting',
        'Coach Network Management (In Development): registration, owner approval, hierarchy and role-based visibility',
        'Rewards & Challenges + Multi-Centre Management (Planned): configurable reward rules, centre-level separation and aggregated performance',
      ],
      swaranContribution: [
        'Gathered everyday operational requirements directly from SVH Nutrition Centre',
        'Guided design of the frontend workflow structure, relational schema and role-based modules while deepening TypeScript and backend database familiarity',
        'Organized testing configurations (Vitest and Playwright) and iterative domain service modules',
      ],
      developmentApproach: {
        label: 'Iterative Requirements-Driven Development',
        description:
          'Actively built around operational requirements observed at SVH Nutrition Centre, evolving incrementally across domain modules and schema definitions.',
      },
      technicalChallenges: [
        {
          challenge: 'Modelling Role Hierarchy & Centre-Level Separation',
          solution: 'Structured owner, coach and customer scopes with PostgreSQL row-level security definitions inside Supabase migrations.',
        },
        {
          challenge: 'Distinguishing Demo Seed Data From Live Centre Records',
          solution: 'Maintained explicit separation between sample operational workflows and production readiness verification.',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'React + TypeScript + Supabase/PostgreSQL',
          rationale: 'Provides strong typing across evolving business modules with managed authentication and relational SQL policies.',
        },
      ],
      implementationNotes: {
        implemented: [
          'Repository foundation with React, TypeScript, Tailwind CSS, Vite, Supabase Auth and PostgreSQL RLS schema',
          'Vitest and Playwright testing setup and GitHub Actions workflow configuration',
        ],
        inProgress: [
          'Customer, attendance, membership, wellness, inventory, financial and coach-network domain modules',
          'Verification of persistent storage and end-to-end API coverage across every operational module',
        ],
        planned: [
          'Rewards and customer-acquisition challenges',
          'Production-verified multi-centre separation and commercial onboarding',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'Development Status', value: 'In Development' },
          { label: 'Frontend Stack', value: 'React · TypeScript' },
          { label: 'Persistence', value: 'Supabase · PostgreSQL' },
          { label: 'Test Tooling', value: 'Vitest · Playwright' },
        ],
        methodology:
          'Active development guided by SVH Nutrition Centre workflows. No commercial customer counts, revenue or active SaaS adoption metrics are claimed.',
        limitations: [
          'Not all functional scope modules are completed; demo data is not production business data.',
          'Production multi-tenancy isolation requires comprehensive automated testing and rollout verification.',
        ],
      },
      demoNotice:
        'Illustrative Product Interface preview without real customer records, revenue figures or growth statistics.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Complete end-to-end persistence and test verification across core operational modules',
        'Validate multi-centre data isolation prior to external onboarding',
      ],
      metricsOrHighlights: [
        { label: 'Status', value: 'In Development' },
        { label: 'Stack', value: 'React · TypeScript' },
        { label: 'Backend / DB', value: 'Supabase · PostgreSQL' },
        { label: 'Testing', value: 'Vitest · Playwright' },
      ],
    },
    {
      id: 'samvaad',
      slug: 'samvaad',
      number: '03',
      title: 'Full-Stack Social Networking & Communication Platform',
      shortTitle: 'SAMVAAD',
      subtitle: 'Content sharing, conversations and community interaction.',
      cardCategory: '03 / FULL-STACK WEB',
      cardDescription:
        'A full-stack social networking application designed to bring content sharing, conversations and community interaction into a unified web experience.',
      cardStatus: 'Completed',
      engineeringHighlight: 'Real-time messaging · Community feeds · Containerized backend',
      filterCategories: ['Full-Stack'],
      visual: {
        type: 'samvaad',
        accent: '#C084FC',
        secondaryAccent: '#D946EF',
        glow: 'rgba(217, 70, 239, 0.24)',
        asset: '/images/projects/samvaad/samvaad-visual.jpg',
        visualLabel: 'Illustrative Product Interface',
        visualKind: 'conceptual-render',
        primaryTechnologies: ['React', 'Node.js', 'Socket.IO', 'PostgreSQL'],
        enableParallax: true,
        enableAnimation: true,
      },
      category: 'Full-Stack Web Development',
      badge: 'Full-Stack Web App',
      role: 'Full-Stack Developer',
      featured: true,
      developmentPeriod: 'Dec 2025 – Dec 2026',
      status: 'Completed',
      accentColor: '#C084FC',
      repositoryUrl: 'https://github.com/SWARANGUNDA/Samvaad',
      repositoryStatus: 'Public GitHub Repository',
      shortDescription:
        'A full-stack social networking application designed to bring content sharing, conversations and community interaction into a unified web experience.',
      overview:
        'SAMVAAD explores the engineering behind social networking applications, including interactive user interfaces, content management, backend services and communication workflows. Built with React, Vite and Tailwind CSS on the frontend paired with Node.js, Express, PostgreSQL, Sequelize, JWT authentication and Socket.IO real-time communication on the backend.',
      problemStatement:
        'Building a social networking platform requires coordinating relational data persistence, authenticated WebSocket rooms, media upload handling and responsive client-side state updates cleanly.',
      targetAudience:
        'Users sharing content and conversations, and engineers reviewing full-stack real-time architecture.',
      motivation:
        'Apply full-stack engineering patterns across REST APIs, relational modeling with Sequelize, WebSocket event routing via Socket.IO, security middleware and containerized local orchestration.',
      proposedSolution:
        'Separated client SPA and Express/Socket.IO backend services using PostgreSQL via Sequelize, JWT authentication, Helmet and rate-limiting middleware, Cloudinary/Multer media upload support, Recharts analytics views, optional Redis adapter support with fallback, and Docker Compose.',
      architecture: {
        overview:
          'React + Vite SPA (Tailwind CSS, React Router, Recharts, Socket.IO Client) → Node.js / Express REST API & Socket.IO Server → PostgreSQL (Sequelize) with optional Redis adapter and Docker Compose.',
        layers: [
          {
            name: 'Frontend (React + Vite)',
            description:
              'JavaScript SPA styled with Tailwind CSS featuring routing (React Router), interactive social views, analytics charts (Recharts) and Socket.IO Client integration.',
            tech: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
          },
          {
            name: 'Backend API & Real-Time Layer',
            description:
              'Node.js and Express REST controllers with Socket.IO real-time events, JWT auth, bcryptjs, Helmet, rate limiting and express-validator input checks.',
            tech: ['Node.js', 'Express.js', 'Socket.IO', 'JWT'],
          },
          {
            name: 'Persistence, Media & Containers',
            description:
              'PostgreSQL via Sequelize ORM, Multer/Cloudinary media handling, optional Redis adapter package, Winston logging, prom-client metrics and Docker Compose.',
            tech: ['PostgreSQL', 'Sequelize', 'Redis', 'Docker'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'React + Vite Client',
            role: 'Social UI & Routing',
            details: 'Feed, discovery, messaging, group conversation and analytics views powered by React Router and Recharts.',
            tech: ['React', 'JavaScript', 'Vite'],
            status: 'Implemented',
          },
          {
            step: '02',
            name: 'Express REST API',
            role: 'Auth & Content Services',
            details: 'Authentication (JWT, bcryptjs), Helmet headers, express-rate-limit, express-validator and Multer/Cloudinary upload handling.',
            tech: ['Node.js', 'Express.js', 'JWT'],
            status: 'Implemented',
          },
          {
            step: '03',
            name: 'Socket.IO Communication',
            role: 'Real-Time Messaging',
            details: 'WebSocket communication via Socket.IO supporting direct messaging, group conversations and real-time updates.',
            tech: ['Socket.IO', 'Redis (optional)'],
            status: 'Implemented',
          },
          {
            step: '04',
            name: 'PostgreSQL & Sequelize',
            role: 'Relational Data Layer',
            details: 'Structured relational persistence managed through Sequelize ORM (`pg`, `pg-hstore`).',
            tech: ['PostgreSQL', 'Sequelize'],
            status: 'Implemented',
          },
          {
            step: '05',
            name: 'Docker Compose',
            role: 'Containerized Setup',
            details: 'Local multi-service orchestration defined in `docker-compose.yml`.',
            tech: ['Docker'],
            status: 'Implemented',
          },
        ],
      },
      technologies: [
        'React',
        'JavaScript',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Sequelize',
        'JWT',
        'Socket.IO',
        'Redis',
        'Docker',
      ],
      keyFeatures: [
        'User authentication and protected routes using JWT and bcryptjs',
        'Content feeds, posts, likes, comments and multimedia upload integration (Multer / Cloudinary)',
        'Real-time communication via Socket.IO supporting direct and group conversations',
        'Optional Redis Socket.IO adapter dependency for presence scaling',
        'Input validation (express-validator), rate limiting (express-rate-limit) and Helmet security headers',
        'Analytics charts (Recharts) and Docker Compose local packaging',
      ],
      swaranContribution: [
        'Defined application requirements, user flows and feature scope across feeds, messaging, groups and account views',
        'Drove iterative feature implementation, testing and UI refinements using an AI-assisted development workflow while strengthening full-stack JavaScript understanding',
      ],
      developmentApproach: {
        label: 'AI-Assisted Development',
        description:
          'Built SAMVAAD using an AI-assisted development workflow, translating application requirements into iterative implementation prompts and refining the resulting application through successive development cycles.',
        isAiAssisted: true,
      },
      technicalChallenges: [
        {
          challenge: 'Coordinating REST Persistence With Socket.IO Events',
          solution: 'Structured Express controllers and Socket.IO handlers around shared PostgreSQL/Sequelize records.',
        },
        {
          challenge: 'Keeping Local Development Simple Without Mandatory External Keys',
          solution: 'Treated Redis adapter and external media providers as optional integrations.',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'PostgreSQL + Sequelize',
          rationale: 'Relational constraints match user accounts, social relationships and conversation memberships cleanly.',
        },
        {
          decision: 'JavaScript + React + Vite',
          rationale: 'Rapid full-stack iteration with shared language across client and Node.js server.',
        },
      ],
      implementationNotes: {
        implemented: [
          'Verified frontend dependencies: React, Vite, Tailwind CSS, React Router, Recharts, socket.io-client',
          'Verified backend dependencies: Express, PostgreSQL (`pg`), Sequelize, JWT, Socket.IO, optional Redis adapter, Helmet, rate limiting, Multer/Cloudinary, Docker Compose',
        ],
        planned: [
          'Automated integration and end-to-end test coverage in CI',
          'Reproducible concurrency benchmarking prior to publishing any latency or throughput figures',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'Frontend', value: 'React · Vite · Tailwind' },
          { label: 'Backend', value: 'Node.js · Express' },
          { label: 'Real-Time', value: 'Socket.IO' },
          { label: 'Storage', value: 'PostgreSQL · Sequelize' },
        ],
        methodology:
          'Verified against repository structure and `package.json` dependencies. No unverified latency, user count, message count or production traffic claims are displayed.',
        limitations: [
          'No measured API response time, throughput or concurrent-user benchmark is published.',
          'Preview artwork illustrates the interface concept without real user conversations or engagement counts.',
        ],
      },
      demoNotice:
        'Illustrative Product Interface preview only. No fabricated engagement statistics, user conversations or response-time claims are shown.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Add automated test coverage across authentication, feed and messaging routes',
        'Run reproducible load testing for Socket.IO concurrency',
      ],
      metricsOrHighlights: [
        { label: 'Real-Time', value: 'Socket.IO' },
        { label: 'Backend', value: 'Node.js · Express' },
        { label: 'Database', value: 'PostgreSQL · Sequelize' },
        { label: 'Frontend', value: 'React · Vite' },
      ],
    },
    {
      id: 'lumovita',
      slug: 'lumovita',
      number: '04',
      title: 'Solar-Powered Wound-Care Prototype & Multiphysics Research',
      shortTitle: 'LUMOVITA',
      subtitle: 'From a working exhibition hardware prototype to computational multiphysics research.',
      cardCategory: '04 / HARDWARE & RESEARCH',
      cardDescription:
        'A solar-powered LED wound-care prototype developed for an academic engineering exhibition and subsequently extended into computational research on optical delivery, thermal behaviour and energy efficiency.',
      cardStatus: 'Completed',
      engineeringHighlight: 'Working Hardware Prototype · Prakalp Consolation Prize · Research Manuscript Submitted',
      filterCategories: ['Research', 'Engineering'],
      visual: {
        type: 'lumovita',
        accent: '#FBBF24',
        secondaryAccent: '#F97316',
        glow: 'rgba(249, 115, 22, 0.24)',
        asset: '/images/projects/lumovita/lumovita-visual.png',
        visualLabel: 'Conceptual Engineering Render',
        visualKind: 'conceptual-render',
        previewImages: [
          {
            src: '/images/projects/lumovita/lumovita-visual.png',
            alt: 'Conceptual exploded-view engineering render illustrating optical, emitter, circuit and thermal layers for LUMOVITA',
            caption: 'Conceptual engineering render illustrating a solar-powered multi-wavelength LED system. Not a photograph of the original exhibition prototype.',
            disclosureLabel: 'Conceptual Engineering Render',
          },
        ],
        primaryTechnologies: ['Hardware Prototyping', 'Solar Energy', 'LED Systems', 'Python', 'Multiphysics Simulation'],
        enableParallax: true,
        enableAnimation: true,
      },
      category: 'Hardware Engineering / Computational Research',
      badge: 'Physical Prototype & Computational Research',
      role: 'Hardware Prototype Contributor & Research Author',
      featured: false,
      developmentPeriod: 'Prakalp Expo – Dec 2026',
      status: 'Completed',
      accentColor: '#FBBF24',
      researchId: 'lumovita',
      repositoryUrl: 'https://github.com/SWARANGUNDA/Lumovita',
      repositoryStatus: 'Public GitHub Repository',
      shortDescription:
        'A solar-powered LED wound-care prototype developed for an academic engineering exhibition and subsequently extended into computational research on optical delivery, thermal behaviour and energy efficiency.',
      overview:
        'LUMOVITA began as a working solar-powered LED wound-care prototype developed for the Prakalp Project Expo at KMIT. The project explored the integration of solar charging with LED-based wound-care technology and received a consolation prize at the exhibition. Two years later, I revisited the original engineering concept through computational research. With the original prototype unavailable for further experimentation, I developed a simulation-based framework to investigate optical delivery, thermal behaviour and energy consumption in multi-wavelength LED systems. The project connects practical hardware development with computational engineering and academic research.',
      overviewParagraphs: [
        'LUMOVITA began as a working solar-powered LED wound-care prototype developed for the Prakalp Project Expo at KMIT. The project explored the integration of solar charging with LED-based wound-care technology and received a consolation prize at the exhibition.',
        'Two years later, I revisited the original engineering concept through computational research. With the original prototype unavailable for further experimentation, I developed a simulation-based framework to investigate optical delivery, thermal behaviour and energy consumption in multi-wavelength LED systems.',
        'The project connects practical hardware development with computational engineering and academic research.',
      ],
      engineeringJourney: [
        {
          step: '01',
          title: 'Concept Development',
          description: 'Explored the possibility of integrating solar charging with an LED-based wound-care device.',
          icon: 'Lightbulb',
        },
        {
          step: '02',
          title: 'Working Hardware Prototype',
          description: 'Developed and demonstrated a functional physical prototype at the Prakalp Project Expo.',
          detail: 'Consolation Prize — KMIT',
          icon: 'Cpu',
        },
        {
          step: '03',
          title: 'Computational Investigation',
          description: 'Approximately two years later, revisited the concept through mathematical modelling and integrated computational simulation.',
          icon: 'LineChart',
        },
        {
          step: '04',
          title: 'Research Manuscript',
          description: 'Submitted the resulting computational research manuscript to Health and Technology.',
          detail: 'Submitted 17 December 2026',
          icon: 'FileText',
        },
      ],
      physicalHardwareView: {
        summary:
          'Confirmed functional hardware elements from the original Prakalp Project Expo prototype demonstrated at Keshav Memorial Institute of Technology (Consolation Prize).',
        note:
          'Only confirmed hardware functions are listed below. Specific battery capacities, controller part numbers, exact LED wavelengths, and circuit measurements are intentionally omitted where documentation is unavailable.',
        components: [
          {
            component: 'Solar Charging Source',
            function: 'Integrated solar energy input providing power harvesting for portable charging.',
          },
          {
            component: 'Electrical Power Delivery',
            function: 'Electrical supply routing between the charging source and the LED illumination assembly.',
          },
          {
            component: 'LED-Based Illumination',
            function: 'LED-based wound-care illumination unit built into the exhibition prototype.',
          },
          {
            component: 'Physical Prototype Assembly',
            function: 'Integrated hardware enclosure constructed for live academic exhibition demonstration.',
          },
          {
            component: 'Functional Demonstration',
            function: 'Demonstrated live at the KMIT Prakalp Project Expo, earning a Consolation Prize.',
          },
        ],
      },
      dualResults: {
        physical: [
          'Working physical prototype developed.',
          'Solar charging incorporated.',
          'Demonstrated at the Prakalp Project Expo.',
          'Received a Consolation Prize.',
        ],
        computational: [
          'Computational multiphysics framework developed.',
          'Optical and thermal behaviour investigated.',
          'Energy consumption and optimisation studied.',
          'Research manuscript submitted to Health and Technology (17 December 2026).',
        ],
      },
      problemStatement:
        'Exploring how solar charging can power an LED-based wound-care prototype for low-resource settings, and later investigating how optical delivery, thermal behaviour and energy consumption interact when the original prototype is unavailable for further experimentation.',
      targetAudience:
        'Engineering reviewers, academic faculty and researchers examining how an initial exhibition prototype progressed into computational multiphysics research.',
      motivation:
        'Build a working solar-powered LED demonstration for the Prakalp Project Expo, then revisit the concept two years later through reproducible numerical simulation.',
      proposedSolution:
        'First constructed and demonstrated a working solar-powered LED hardware prototype at KMIT. Two years later, developed a coupled Python computational framework with 122 documented parameters across solar/electrical, optical, thermal and energy-optimisation subsystems paired with a Streamlit virtual laboratory.',
      architecture: {
        overview:
          'Two distinct engineering phases connected by the same concept: (A) the original Prakalp Expo working physical prototype, and (B) the subsequent computational multiphysics framework implemented in Python.',
        layers: [
          {
            name: 'System Parameters & Solar/Electrical Models',
            description:
              'Centralized parameter registry (122 documented parameters) paired with environmental solar inputs, electrical power modelling and battery behaviour simulations.',
            tech: ['Python', 'Scientific Computing'],
          },
          {
            name: 'Optical & Thermal Simulation',
            description:
              'Multi-wavelength LED optical power distribution and dosimetry modelling coupled to thermal modelling and predictive thermal management.',
            tech: ['Optical Modelling', 'Thermal Simulation', 'Numerical Simulation'],
          },
          {
            name: 'Energy Optimisation & Virtual Lab',
            description:
              'Integrated simulation evaluation and energy consumption analysis over hourly solar simulation inputs surfaced in an interactive Streamlit virtual laboratory.',
            tech: ['Energy Optimisation', 'Streamlit', 'Python'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'System Parameters & Inputs',
            role: '122 Documented Parameters',
            details: 'Centralized parameter configuration paired with environmental solar irradiance inputs.',
            tech: ['Python', 'Scientific Computing'],
            status: 'Simulated',
          },
          {
            step: '02',
            name: 'Solar & Electrical Model',
            role: 'Power & Battery Behaviour',
            details: 'Models photovoltaic charging, electrical power flow and battery constraints computationally.',
            tech: ['Python'],
            status: 'Simulated',
          },
          {
            step: '03',
            name: 'LED Optical Modelling',
            role: 'Distribution & Dosimetry',
            details: 'Simulates multi-wavelength optical power distribution and adaptive dosimetry behaviour.',
            tech: ['Optical Modelling'],
            status: 'Simulated',
          },
          {
            step: '04',
            name: 'Thermal Modelling',
            role: 'Heat Dissipation Model',
            details: 'Models thermal response under varying electrical and optical operating states.',
            tech: ['Thermal Simulation'],
            status: 'Simulated',
          },
          {
            step: '05',
            name: 'Predictive Thermal Management',
            role: 'Control Simulation',
            details: 'Evaluates predictive control policies to study thermal limits computationally.',
            tech: ['Numerical Simulation'],
            status: 'Simulated',
          },
          {
            step: '06',
            name: 'Integrated Simulation',
            role: 'Coupled Model Evaluation',
            details: 'Combines optical, thermal and electrical behaviour inside one unified simulation run.',
            tech: ['Python', 'Scientific Computing'],
            status: 'Computationally Evaluated',
          },
          {
            step: '07',
            name: 'Energy Optimisation & Analysis',
            role: 'Virtual Lab Outputs',
            details: 'Interactive Streamlit dashboard presenting simulated energy consumption and trade-off analysis.',
            tech: ['Energy Optimisation', 'Streamlit'],
            status: 'Software Implementation',
          },
        ],
      },
      technologies: [
        'Hardware Prototyping',
        'Solar Energy',
        'LED Systems',
        'Python',
        'Multiphysics Simulation',
        'Optical Modelling',
        'Thermal Simulation',
        'Energy Optimisation',
        'Streamlit',
      ],
      keyFeatures: [
        'Working solar-powered LED wound-care hardware prototype demonstrated at KMIT Prakalp Project Expo (Consolation Prize)',
        'Subsequent computational multiphysics study with 122 documented parameters',
        'Solar energy, electrical power and battery behaviour modelling',
        'Multi-wavelength LED optical power distribution and dosimetry simulation',
        'Integrated thermal modelling, predictive thermal management and energy optimisation over hourly solar inputs (8,784 hours)',
        'Interactive Streamlit virtual laboratory for reproducible parameterized simulation runs',
      ],
      swaranContribution: [
        'Contributed to the working solar-powered LED wound-care prototype demonstrated at the KMIT Prakalp Project Expo (Consolation Prize)',
        'Approximately two years later, formulated the coupled computational multiphysics study and centralized 122-parameter registry',
        'Coordinated the Python simulation modules, Streamlit virtual laboratory and manuscript submission to Health and Technology',
      ],
      developmentApproach: {
        label: 'Hardware Prototyping & Computational Research',
        description:
          'Combines an initial hands-on physical exhibition prototype with a later simulation-based computational research framework developed when the original hardware was unavailable for further experimentation.',
      },
      technicalChallenges: [
        {
          challenge: 'Investigating the Concept Without the Original Prototype',
          solution: 'Revisited the exhibition concept through parameterized computational modelling and coupled multiphysics simulation rather than claiming unperformed hardware tests.',
        },
        {
          challenge: 'Eliminating Parameter Drift Across Coupled Models',
          solution: 'Consolidated 122 documented parameters into a single centralized configuration referenced across simulation modules.',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'Separate Physical Exhibition Outcomes From Simulation Research',
          rationale: 'Preserves credit for the working Prakalp Expo prototype while explicitly documenting that the later computational framework was not experimentally compared against it.',
        },
      ],
      implementationNotes: {
        implemented: [
          'Working solar-powered LED wound-care hardware prototype (Prakalp Project Expo · Consolation Prize)',
          'Centralized 122-parameter Python computational multiphysics framework and Streamlit virtual laboratory',
          'Research manuscript submitted to Health and Technology (17 December 2026)',
        ],
        planned: [
          'Experimental comparison between computational predictions and instrumented physical hardware',
          'Formal biological or clinical evaluation outside the current academic scope',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'Hardware Prototype', value: 'Completed', note: 'Prakalp Expo · Consolation' },
          { label: 'Parameter Registry', value: '122 Parameters', note: 'Computational framework' },
          { label: 'Solar Input Series', value: '8,784 Hours', note: 'Simulation time series' },
          { label: 'Manuscript', value: 'Submitted', note: 'Health & Technology · Dec 2026' },
        ],
        methodology:
          'LUMOVITA spans two distinct engineering accomplishments: functional hardware operation demonstrated at the KMIT Prakalp Project Expo, and a subsequent computational simulation study in Python. The computational model was not experimentally compared against the original physical prototype.',
        limitations: [
          'The computational study extends the original hardware concept through numerical simulation. The original prototype was unavailable for experimental comparison, and clinical effectiveness has not been established through this study.',
          'LUMOVITA is neither a certified medical device nor a clinically validated treatment.',
        ],
      },
      demoNotice:
        'Image shown is a Conceptual Engineering Render illustrating the multi-wavelength LED concept — not a photograph of the original exhibition prototype. No verified photograph of the original prototype is currently uploaded.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Instrumented bench comparison against physical hardware prototypes',
        'Upload verified original exhibition prototype photographs to the project gallery if recovered',
      ],
      metricsOrHighlights: [
        { label: 'Hardware', value: 'Prakalp Consolation' },
        { label: 'Parameters', value: '122 Documented' },
        { label: 'Status', value: 'Completed' },
        { label: 'Manuscript', value: 'Submitted Dec 2026' },
      ],
    },
    {
      id: 'radc',
      slug: 'radc',
      number: '05',
      title: 'Ransomware Analysis, Detection and Classification',
      shortTitle: 'RADC',
      subtitle: 'Team cybersecurity application inspired by SRDC (AAAI 2025).',
      cardCategory: '05 / CYBERSECURITY RESEARCH',
      cardDescription:
        'A cybersecurity research application that analyzes software behavioural logs using domain-adapted language models to classify ransomware families and investigate previously unseen threats.',
      cardStatus: 'Completed',
      engineeringHighlight: '7 feature channels · 12-class classification · Explainable predictions',
      filterCategories: ['AI / ML', 'Research'],
      visual: {
        type: 'radc',
        accent: '#38BDF8',
        secondaryAccent: '#2563EB',
        glow: 'rgba(56, 189, 248, 0.22)',
        asset: '/images/projects/srdc/srdc-visual.png',
        visualLabel: 'Conceptual Security Visualization',
        visualKind: 'conceptual-render',
        primaryTechnologies: ['Python', 'GPT-2', 'PyTorch', 'Hugging Face', 'FastAPI', 'Next.js'],
        enableParallax: true,
        enableAnimation: true,
      },
      category: 'Cybersecurity / Machine Learning / Natural Language Processing',
      badge: 'Academic Research Implementation · 5-Member Team',
      role: 'Team Member (5-member academic project team)',
      featured: false,
      developmentPeriod: '2025 – 2026',
      status: 'Completed',
      accentColor: '#38BDF8',
      repositoryStatus: 'Code Available on Request',
      shortDescription:
        'A cybersecurity research application that analyzes software behavioural logs using domain-adapted language models to classify ransomware families and investigate previously unseen threats.',
      overview:
        'RADC is a team-developed cybersecurity application inspired by the SRDC research framework presented at AAAI 2025 ("SRDC: Semantics-based Ransomware Detection and Classification with LLM-assisted Pre-training", Zhou et al.). The project investigates how semantic representations of software behaviour can support ransomware detection and family classification. It combines domain-adapted language modelling, behavioural feature processing and explainable predictions within an interactive web-based analysis platform. The original published SRDC paper is strictly credited as the reference framework — not our authored paper.',
      problemStatement:
        'Investigate how semantic representations learned from software behavioural logs using domain-adapted language models can support family classification and evaluation on previously unseen ransomware families within an interactive experimental platform.',
      targetAudience:
        'Academic cybersecurity reviewers and researchers examining experimental log-analysis and explainable classification workflows.',
      motivation:
        'Build an engineering implementation and interactive analysis interface inspired by the AAAI 2025 SRDC reference paper while transparently documenting dataset limits and experimental trade-offs.',
      proposedSolution:
        'Implemented a behavioural log-analysis pipeline using GPT-2 with LLM-assisted Task-Adaptive Pre-training (SRDC-GPT encoder), seven-channel feature processing (5,376 dimensions), SectionMeanPool, neural classification heads across 12 classes (11 ransomware families + 1 benign class), SHAP prediction explanations, and a Next.js + FastAPI web application packaged with Docker, Nginx and Supervisord.',
      architecture: {
        overview:
          'Behavioural log input → Seven-channel feature processing (5,376 dims) → Domain-adapted SRDC-GPT encoder (GPT-2 with LLM-assisted Task-Adaptive Pre-training) → SectionMeanPool → 12-class neural classification head (11 families + benign) → SHAP explanations → Next.js + FastAPI web dashboard.',
        layers: [
          {
            name: 'Reference Framework & Encoding',
            description:
              'Inspired by SRDC (Zhou et al., AAAI 2025). Processes seven behavioural feature channels (5,376 dimensions) using GPT-2 with LLM-assisted Task-Adaptive Pre-training (SRDC-GPT encoder) and SectionMeanPool.',
            tech: ['Python', 'GPT-2', 'PyTorch', 'Hugging Face Transformers'],
          },
          {
            name: 'Classification & Explainability',
            description:
              'Neural classification heads across 12 classes (11 ransomware families + 1 benign class) paired with SHAP-based prediction explanations.',
            tech: ['PyTorch', 'SHAP', 'Python'],
          },
          {
            name: 'Experimental Web Platform',
            description:
              'Interactive log-analysis and prediction dashboard built with Next.js, React, TypeScript, Tailwind CSS and FastAPI, containerized with Docker, Nginx and Supervisord (no DB auth or live endpoint monitoring).',
            tech: ['Next.js', 'TypeScript', 'FastAPI', 'Docker'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'Behavioural Log Analysis',
            role: '7 Feature Channels (5,376 Dims)',
            details: 'Processes software behavioural logs across seven structured feature channels (architecture specification, not a benchmark).',
            tech: ['Python'],
            status: 'Experimental',
          },
          {
            step: '02',
            name: 'SRDC-GPT Encoder',
            role: 'GPT-2 Task-Adaptive Pre-training',
            details: 'Uses a domain-adapted GPT-2 encoder inspired by SRDC (Zhou et al., AAAI 2025) with LLM-assisted Task-Adaptive Pre-training.',
            tech: ['GPT-2', 'PyTorch', 'Hugging Face Transformers'],
            status: 'Experimental',
          },
          {
            step: '03',
            name: 'Pooling & 12-Class Head',
            role: '11 Families + 1 Benign Class',
            details: 'Applies SectionMeanPool followed by neural classification heads across 12 total classes.',
            tech: ['PyTorch'],
            status: 'Experimental',
          },
          {
            step: '04',
            name: 'SHAP Explanations',
            role: 'Prediction Interpretation',
            details: 'Surfaces feature-level explanations describing model classification outputs.',
            tech: ['SHAP'],
            status: 'Experimental',
          },
          {
            step: '05',
            name: 'Web Analysis Platform',
            role: 'Next.js + FastAPI Container',
            details: 'Experimental log-analysis UI served via Docker, Nginx and Supervisord. No authentication database, continuous endpoint monitoring or automated incident response is implemented.',
            tech: ['Next.js', 'FastAPI', 'Docker', 'Nginx'],
            status: 'Software Implementation',
          },
        ],
      },
      technologies: [
        'Python',
        'GPT-2',
        'PyTorch',
        'Hugging Face Transformers',
        'NLP',
        'SHAP',
        'FastAPI',
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Docker',
        'Nginx',
        'Supervisord',
      ],
      keyFeatures: [
        'Behavioural log analysis with seven-channel feature processing (5,376 dimensions)',
        'Domain-adapted SRDC-GPT encoder built on GPT-2 with LLM-assisted Task-Adaptive Pre-training and SectionMeanPool',
        '12-class classification setup: 11 ransomware families plus 1 benign software class',
        'SHAP-based prediction explanations inside an interactive Next.js + FastAPI analysis dashboard',
        'Evaluation workflow exploring previously unseen ransomware families',
        'Containerized deployment stack using Docker, Nginx and Supervisord',
      ],
      swaranContribution: [
        'Five-member academic team project inspired by SRDC (Zhou et al., AAAI 2025) — the original published methodology is credited to Zhou et al., not claimed as student-invented research',
        'Contributed within the student team through AI-assisted implementation and prompt engineering; individual per-module ownership breakdown is kept conservative without commit-level attribution',
      ],
      developmentApproach: {
        label: 'AI-Assisted Research Implementation',
        description:
          'Contributed to the development of RADC using AI-assisted implementation and prompt engineering, working from a published ransomware detection framework to develop a behavioural analysis application.',
        isAiAssisted: true,
      },
      technicalChallenges: [
        {
          challenge: 'Limited Experimental Dataset & Class Imbalance',
          solution: 'Evaluated cautiously across 582 documented ransomware samples and tracked adjusted balanced accuracy separately from standard classification accuracy.',
        },
        {
          challenge: 'Distinguishing Reference Paper From Student Implementation',
          solution: 'Explicitly separated Zhou et al. (AAAI 2025) published results from the team’s own experimental findings and web platform.',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'Scope Platform Strictly as Experimental Log Analysis',
          rationale: 'Focuses on offline behavioural log analysis and explanation without implying live endpoint protection, incident response or threat-intel feeds.',
        },
      ],
      implementationNotes: {
        implemented: [
          'Experimental GPT-2 / SRDC-GPT seven-channel pipeline, SectionMeanPool, 12-class head and SHAP explanation workflow',
          'Next.js + React + TypeScript + Tailwind CSS frontend with FastAPI backend packaged via Docker, Nginx and Supervisord',
        ],
        planned: [
          'Expanded balanced evaluation datasets and commit-level team contribution documentation',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'Adjusted Balanced Acc.', value: '62%', note: 'NOT standard accuracy' },
          { label: 'Ransomware Samples', value: '582 Samples', note: 'Limited dataset' },
          { label: 'Classification Scope', value: '12 Classes', note: '11 families + 1 benign' },
          { label: 'Feature Vector', value: '5,376 Dims', note: '7 behavioural channels' },
        ],
        methodology:
          'Reported from the five-member team handover. The documented 62% adjusted balanced accuracy applies strictly to the team’s experimental task and must NOT be presented as standard accuracy or equated to the published AAAI 2025 SRDC paper results.',
        limitations: [
          'Limited experimental dataset (582 ransomware samples) with class imbalance and sparse coverage for some families.',
          'Experimental generalisation limitations apply; no claim of superior performance over the published SRDC paper is made.',
          'No database-backed user management, authentication, continuous endpoint monitoring, automated incident response, live threat intelligence or production endpoint protection is implemented.',
          'RADC is NOT an authored journal manuscript; SRDC belongs to Zhou et al. (AAAI 2025).',
        ],
      },
      demoNotice:
        'Experimental log-analysis and prediction platform inspired by SRDC (Zhou et al., AAAI 2025). Conceptual Security Visualization only — no operational malware artifacts are displayed.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Evaluate with larger, balanced behavioural corpora and reproducible benchmark releases',
        'Document commit-level individual component attribution across the five-member team',
      ],
      metricsOrHighlights: [
        { label: 'Adjusted Bal. Acc.', value: '62% (Experimental)' },
        { label: 'Classes', value: '11 Families + 1 Benign' },
        { label: 'Channels', value: '7 Channels (5,376 dims)' },
        { label: 'Reference Paper', value: 'SRDC · AAAI 2025' },
      ],
    },
  ],

  manuscripts,

  researchInterests: [
    {
      id: 'multimodal-ml',
      title: 'Multimodal Machine Learning',
      domain: 'Applied AI',
      summary: 'Combining clinical, wearable/CGM and gut microbiome signals for metabolic risk estimation.',
      methods: ['CatBoost', 'XGBoost'],
      relatedProjectId: 'healthprism',
    },
    {
      id: 'explainable-ai',
      title: 'Explainable Artificial Intelligence',
      domain: 'Interpretability',
      summary: 'Feature-level attributions via SHAP and TreeSHAP describing structured model behaviour.',
      methods: ['SHAP', 'TreeSHAP'],
      relatedProjectId: 'healthprism',
    },
    {
      id: 'medical-rag',
      title: 'Medical Retrieval-Augmented Generation',
      domain: 'Healthcare AI',
      summary: 'Grounding LLM-assisted structured reporting in semantic medical knowledge retrieved via FAISS.',
      methods: ['FAISS', 'RAG'],
      relatedProjectId: 'healthprism',
    },
    {
      id: 'computational-multiphysics',
      title: 'Computational Multiphysics',
      domain: 'Simulation',
      summary: 'Coupled optical, thermal, electrical and energy modelling for solar-powered LED systems.',
      methods: ['Optical Dosimetry', 'Thermal Modelling'],
      relatedProjectId: 'lumovita',
    },
    {
      id: 'scientific-computing',
      title: 'Scientific Computing',
      domain: 'Numerical Engineering',
      summary: 'Parameterized reproducible Python simulations and virtual research laboratories.',
      methods: ['Numerical Simulation', 'Python'],
      relatedProjectId: 'lumovita',
    },
    {
      id: 'energy-optimization',
      title: 'Energy Optimisation',
      domain: 'Solar Systems',
      summary: 'Hourly solar irradiance modelling and energy consumption optimisation.',
      methods: ['Energy Optimisation'],
      relatedProjectId: 'lumovita',
    },
    {
      id: 'applied-cybersecurity',
      title: 'Applied Cybersecurity Research',
      domain: 'Defensive NLP',
      summary: 'Exploring semantic behavioural log analysis inspired by SRDC (Zhou et al., AAAI 2025).',
      methods: ['GPT-2', 'SHAP'],
      relatedProjectId: 'radc',
    },
  ],

  milestones: [
    {
      id: 'lumovita-framework',
      period: 'Prakalp Expo – Dec 2026',
      dateNote: 'Research repo published 15 Dec 2026 · Manuscript submitted 17 Dec 2026',
      type: 'Engineering & Research',
      categories: ['Engineering & Research', 'Research', 'Product Development', 'Award'],
      title: 'LUMOVITA — From Hardware Prototype to Computational Research',
      organization: 'Keshav Memorial Institute of Technology',
      location: 'Hyderabad, India',
      description:
        'Developed a working solar-powered LED wound-care prototype that received a consolation prize at the Prakalp Project Expo. Subsequently extended the concept through computational research into optical delivery, thermal management and energy optimisation.',
      nestedAchievement: 'Consolation Prize — Prakalp Project Expo',
      researchMilestone: {
        summary: 'Manuscript submitted to Health and Technology, December 2026.',
        editorialStatus: 'With Editor · 20 December 2026',
      },
      tags: ['Hardware Prototype', 'Solar Energy', 'Multiphysics Simulation'],
      isCurrent: false,
      isPrimary: true,
      projectId: 'lumovita',
      researchId: 'lumovita',
      linkUrl: 'https://github.com/SWARANGUNDA/Lumovita',
      linkLabel: 'GitHub',
    },
    {
      id: 'healthprism-platform',
      period: 'Nov 2026',
      dateNote: 'Repo published 10 Nov 2026 · Manuscript submitted 12 Nov 2026',
      type: 'Research & Development',
      categories: ['Research & Development', 'Research', 'Product Development'],
      title: '!healthprism — Multimodal Healthcare Decision-Support Platform',
      organization: 'KMIT Project School · Five-member student team',
      location: 'Hyderabad, India',
      description:
        'Developed a multimodal healthcare decision-support platform integrating CatBoost, XGBoost, TreeSHAP, FAISS-based medical knowledge retrieval and generative AI reporting for metabolic health risk assessment.',
      contribution:
        'Team lead and first-listed author across problem framing, platform architecture coordination, explainability and retrieval integration, and manuscript drafting.',
      researchMilestone: {
        summary:
          'Submitted the associated TeleMed-M3 manuscript to SN Computer Science on 12 November 2026.',
        editorialStatus: 'Editor Assigned · 14 November 2026',
      },
      tags: ['Research Prototype', 'CatBoost', 'XGBoost', 'TreeSHAP', 'FAISS'],
      isCurrent: false,
      isPrimary: true,
      projectId: 'healthprism',
      researchId: 'telemed-m3',
      linkUrl: 'https://github.com/SWARANGUNDA/TeleMed-M3',
      linkLabel: 'GitHub',
    },
    {
      id: 'nutrisphere-development',
      period: 'Dec 2026 – Present',
      type: 'Product Development',
      categories: ['Product Development'],
      title: 'NutriSphere — Nutrition & Wellness Business Management SaaS',
      organization: 'Inspired by SVH Nutrition Centre',
      location: 'Hyderabad, India',
      description:
        'Active full-stack development of a centre management workspace using React, TypeScript, Supabase and PostgreSQL for member records, attendance, wellness tracking and inventory workflows.',
      tags: ['TypeScript', 'Supabase', 'PostgreSQL'],
      isCurrent: false,
      isPrimary: true,
      projectId: 'nutrisphere',
      linkUrl: 'https://github.com/SWARANGUNDA/nutriclub',
      linkLabel: 'GitHub',
    },
    {
      id: 'kmit-btech',
      period: 'Aug 2024 – May 2028',
      type: 'Education',
      categories: ['Education'],
      title: 'B.Tech in Computer Science and Engineering',
      organization: 'Keshav Memorial Institute of Technology (KMIT)',
      location: 'Hyderabad, India',
      description:
        'Undergraduate program in the Project School Cohort with an 8.7 / 10 CGPA across core computer science and applied AI coursework.',
      tags: ['8.7 CGPA', 'Expected 2028'],
      isCurrent: true,
      isPrimary: true,
    },
    {
      id: 'samvaad-platform',
      period: 'Dec 2025 – Dec 2026',
      type: 'Product Development',
      categories: ['Product Development'],
      title: 'SAMVAAD — Full-Stack Social Platform',
      organization: 'Independent Engineering Project',
      location: 'Hyderabad, India',
      description:
        'Developed a social networking and messaging application through an AI-assisted iterative workflow, combining React, Node.js, Express, PostgreSQL, Socket.IO and Docker Compose.',
      tags: ['AI-Assisted Development', 'Engineering Project'],
      isCurrent: false,
      isPrimary: false,
      projectId: 'samvaad',
      linkUrl: 'https://github.com/SWARANGUNDA/Samvaad',
      linkLabel: 'GitHub',
    },
    {
      id: 'radc-implementation',
      period: '2025 – 2026',
      type: 'Research & Development',
      categories: ['Research & Development', 'Research'],
      title: 'RADC — Cybersecurity Research Implementation',
      organization: 'KMIT Project School · Five-member academic team',
      location: 'Hyderabad, India',
      description:
        'Contributed to a behavioural log-analysis web platform inspired by the SRDC reference paper (Zhou et al., AAAI 2025) using AI-assisted implementation and prompt engineering.',
      tags: ['AI-Assisted Development', 'Team Project'],
      isCurrent: false,
      isPrimary: false,
      projectId: 'radc',
    },
    {
      id: 'intermediate-mpc',
      period: 'Jun 2022 – May 2024',
      type: 'Education',
      categories: ['Education'],
      title: 'Intermediate (MPC) — 97.1%',
      organization: 'Sri Chaitanya College of Education',
      location: 'Hyderabad, India',
      description: 'Completed Mathematics, Physics and Chemistry curriculum with a 97.1% aggregate score.',
      tags: ['97.1%', 'MPC'],
      isPrimary: false,
    },
  ],
};
