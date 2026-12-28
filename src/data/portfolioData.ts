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
      "I'm a Computer Science student at KMIT working on multimodal machine learning, explainable AI and full-stack applications for healthcare and business operations.",
    heroInterests: ['Multimodal ML', 'Explainable AI', 'Full-Stack Engineering'],
    availability: {
      isAvailable: true,
      status: availabilityMode === 'remote' ? REMOTE_AVAILABILITY : CAMPUS_AVAILABILITY,
      remoteStatus: REMOTE_AVAILABILITY,
      detail:
        "I'm open to internship opportunities, software engineering projects and relevant research collaborations.",
    },
    aboutParagraphs: [
      "I'm Swaran Gunda, a Computer Science undergraduate at Keshav Memorial Institute of Technology, Hyderabad.",
      "My interest in engineering comes from observing everyday problems and finding practical ways to solve them. One example is SVH 360, a platform I'm building to simplify operations at my family's nutrition centre.",
      "Alongside full-stack development, I explore explainable machine learning, cybersecurity and computational modelling through research-driven projects, with manuscripts submitted to SN Computer Science and Health and Technology.",
      "I'm currently seeking opportunities to contribute to engineering teams, deepen my technical skills and build software that people can genuinely use.",
    ],
    beyondCode: {
      title: 'How I Work',
      items: [
        {
          title: 'Evidence-First Engineering',
          description:
            'Prefer clear benchmarks, honest disclosures, and reproducible pipelines—whether evaluating synthetic cohorts in TeleMed-M3 or auditing multiphysics models in LUMOVITA V3.',
          icon: 'Compass',
        },
        {
          title: 'Practical Product Building',
          description:
            'Translate real operational needs into maintainable software features, normalized schemas, and straightforward interfaces.',
          icon: 'Zap',
        },
        {
          title: 'Applied Impact',
          description:
            'Drawn to projects spanning healthcare AI, defensive cybersecurity research, and small-business operations software.',
          icon: 'ShieldCheck',
        },
      ],
    },
    education: {
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Computer Science and Engineering (CSE)',
      institution: 'Keshav Memorial Institute of Technology (KMIT)',
      institutionShort: 'KMIT, Hyderabad',
      cohort: 'Project School Cohort',
      location: 'Hyderabad, India',
      cgpa: '8.7',
      cgpaScale: '10',
      period: 'Aug 2024 – May 2028',
      expectedGraduation: '2028',
      previousEducation: {
        level: 'Intermediate (MPC)',
        institution: 'Sri Chaitanya College of Education',
        period: 'Jun 2022 – May 2024',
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
      id: 'telemed-m3',
      slug: 'telemed-m3',
      number: '01',
      title: 'TeleMed-M3 — Explainable Multimodal Healthcare AI',
      shortTitle: 'TeleMed-M3',
      subtitle: 'Dynamic multimodal learning for metabolic disease risk stratification.',
      cardCategory: '01 / AI RESEARCH',
      cardDescription:
        'Explainable multimodal machine learning for metabolic disease risk estimation with incomplete health data.',
      cardStatus: 'Research Prototype',
      engineeringHighlight: '3 Modalities · 7 Routing Pathways · 15 Expert Classifiers',
      filterCategories: ['AI / ML', 'Research'],
      visual: {
        type: 'telemed',
        accent: '#21E6D2',
        secondaryAccent: '#00BFB3',
        glow: 'rgba(33, 230, 210, 0.22)',
        asset: '/images/projects/telemed/telemed-visual.png',
        visualLabel: 'Conceptual AI Visualization',
        visualKind: 'conceptual-render',
        primaryTechnologies: ['Python', 'CatBoost', 'LightGBM', 'TreeSHAP'],
        enableParallax: true,
        enableAnimation: true,
      },
      category: 'AI / Healthcare',
      badge: 'Research Prototype · Team Lead',
      role: 'First-Listed Author & Team Lead (5-member student team)',
      featured: true,
      developmentPeriod: 'Aug 2024 – Present',
      status: 'Research Prototype',
      accentColor: '#35E6B0',
      researchId: 'telemed-m3-manuscript',
      repositoryUrl: 'https://github.com/SWARANGUNDA/TeleMed-M3',
      repositoryStatus: 'Public GitHub Repository',
      demoUrl: 'https://tele-med-omega.vercel.app',
      demoStatus: 'Live Interactive Research Demo (cold-start ~30–45s)',
      shortDescription:
        'Co-developed a multimodal machine learning research framework that combines clinical, wearable and gut microbiome data to estimate metabolic disease risk. The framework dynamically selects available data modalities and combines specialized classifiers without artificially reconstructing missing modalities.',
      overview:
        'TeleMed-M3 (paired with the !healthprism interactive portal) investigates metabolic disease risk stratification across five conditions: Type 2 Diabetes (T2D), Prediabetes, High Adiposity Risk, Metabolic Syndrome, and NAFLD. It deploys 15 modality-specific expert classifiers across Clinical (18 features), Wearable/CGM (15 features), and Gut Microbiome (49 features) blocks, fusing available probability outputs via an L2-regularized logistic regression meta-learner trained on five-fold stratified out-of-fold predictions.',
      problemStatement:
        'Metabolic disease risk models often assume complete clinical, wearable, and microbiome records. When a modality is absent, median or mean imputation can distort risk signals, and opaque predictions lack interpretable feature-level context for reviewers.',
      targetAudience:
        'Machine learning researchers and evaluators studying imputation-free multimodal risk modeling and explainable decision-support interfaces.',
      motivation:
        'Investigate dynamic modality routing across incomplete multimodal inputs while pairing predictions with polynomial-time TreeSHAP attributions and retrieval-augmented clinical guideline summaries.',
      proposedSolution:
        'Designed a deterministic 7-pathway routing layer covering all non-empty modality combinations (2³ − 1), 15 specialized expert classifiers (CatBoost for Clinical and Wearable/CGM; LightGBM for Gut Microbiome), L2-regularized logistic regression stacking, TreeSHAP explanations, and a FAISS + LLM Medical RAG module evaluated on a 100,000-record synthetic cohort.',
      architecture: {
        overview:
          'Three input blocks (Clinical 18, Wearable/CGM 15, Gut Microbiome 49 = 82 features) → 7-pathway dynamic modality router → 15 expert classifiers (CatBoost & LightGBM) → L2 logistic regression stacking meta-learner → TreeSHAP attributions & FAISS-grounded Medical RAG.',
        layers: [
          {
            name: 'Synthetic Cohort & Intake Validation',
            description:
              'De-clamped Gaussian Copula generator producing 100,000 synthetic records (70k train / 15k validation / 15k held-out test) with physiological boundary and schema checks.',
            tech: ['Python', 'Pandas', 'NumPy', 'Pydantic'],
          },
          {
            name: '7-Pathway Routing & 15 Expert Classifiers',
            description:
              'Clinical (18) and Wearable/CGM (15) CatBoost experts alongside Gut Microbiome (49) LightGBM experts fused via 5-fold stratified out-of-fold L2 logistic regression stacking across 5 metabolic targets.',
            tech: ['CatBoost', 'LightGBM', 'Scikit-learn'],
          },
          {
            name: 'Explainability & Medical RAG',
            description:
              'Polynomial-time TreeSHAP feature attributions paired with a FAISS retrieval-augmented generation service grounded in clinical guideline references, surfaced via the !healthprism web demo.',
            tech: ['TreeSHAP', 'FAISS', 'LangChain', 'RAG'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'Multimodal Intake',
            role: '82 Features Across 3 Modalities',
            details: 'Validates Clinical (18), Wearable/CGM (15), and Gut Microbiome (49) inputs with physiological bounds.',
            tech: ['Python', 'Pydantic'],
            status: 'Implemented',
          },
          {
            step: '02',
            name: '7-Pathway Router',
            role: 'Imputation-Free Selection',
            details: 'Routes each record to the exact non-empty modality subset (2³ − 1 = 7 pathways) without imputing absent blocks.',
            tech: ['v3_scientific_router.py'],
            status: 'Implemented',
          },
          {
            step: '03',
            name: '15 Expert Classifiers',
            role: '5 Targets × 3 Modalities',
            details: 'CatBoost experts for Clinical & Wearable/CGM; LightGBM experts for Gut Microbiome.',
            tech: ['CatBoost', 'LightGBM'],
            status: 'Implemented',
          },
          {
            step: '04',
            name: 'Stacking Meta-Learner',
            role: '5-Fold OOF Probability Fusion',
            details: 'Combines available expert probabilities using L2-regularized logistic regression stacking.',
            tech: ['Scikit-learn'],
            status: 'Implemented',
          },
          {
            step: '05',
            name: 'TreeSHAP & Medical RAG',
            role: 'Explanations & Reporting',
            details: 'Computes TreeSHAP attributions and retrieves clinical guideline context via FAISS for structured reporting.',
            tech: ['TreeSHAP', 'FAISS', 'RAG'],
            status: 'Research Prototype',
          },
        ],
      },
      technologies: [
        'Python',
        'CatBoost',
        'LightGBM',
        'Scikit-learn',
        'TreeSHAP',
        'FAISS',
        'Retrieval-Augmented Generation',
        'LangChain',
        'Pydantic',
        'pytest',
      ],
      keyFeatures: [
        'Imputation-free dynamic routing across all 7 non-empty combinations of Clinical (18), Wearable/CGM (15), and Gut Microbiome (49) features',
        '15 specialized expert classifiers (CatBoost & LightGBM) predicting 5 metabolic risk targets',
        'Five-fold stratified out-of-fold L2-regularized logistic regression probability stacking',
        'Polynomial-time TreeSHAP attributions explaining individual feature contributions',
        'FAISS-backed Retrieval-Augmented Generation grounded in clinical guideline references',
        'Reproducible scripts (test_reproducibility.py, test_fusion_reproducibility.py) for the 15,000-record held-out synthetic test split',
      ],
      swaranContribution: [
        'First-listed author leading architecture design, dynamic routing formulation, and manuscript preparation',
        'Built and coordinated the 5-member student engineering team across ML pipeline integration and the !healthprism portal',
        'Implemented reproducibility benchmarks verifying the 7-pathway stacker across the 15,000 held-out synthetic test split',
        'Integrated TreeSHAP explainability and FAISS guideline-grounded reporting services',
      ],
      technicalChallenges: [
        {
          challenge: 'Handling Incomplete Modalities Without Imputation Bias',
          solution: 'Implemented deterministic 7-pathway routing so predictions rely strictly on observed modality experts rather than median-filled placeholders.',
        },
        {
          challenge: 'Reproducing Paper Tables Across Splits',
          solution: 'Stored explicit train/val/test partition IDs (70k / 15k / 15k) and verification scripts in the repository.',
        },
        {
          challenge: 'Keeping Generated Narratives Grounded',
          solution: 'Paired LLM output with TreeSHAP feature attributions and FAISS-retrieved guideline snippets.',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'CatBoost & LightGBM Over Single Monolithic Neural Networks',
          rationale: 'Gradient-boosted tree experts work well on structured tabular biomarkers and support exact/polynomial-time TreeSHAP attributions.',
        },
        {
          decision: 'L2-Regularized Logistic Stacking on Out-of-Fold Probabilities',
          rationale: 'Prevents target leakage while calibrating probability fusion across whichever subset of the 3 modalities is available.',
        },
      ],
      implementationNotes: {
        implemented: [
          '100,000-record de-clamped Gaussian Copula synthetic cohort generator with saved 70k/15k/15k split IDs',
          '15 modality-specific CatBoost/LightGBM experts and 7-pathway L2 logistic regression stackers',
          'Polynomial-time TreeSHAP explainability engine (unified_xai_engine.py)',
          'FAISS + LLM guideline-grounded Medical RAG module',
          'Reproducibility scripts and live !healthprism research demo hosted on Vercel',
        ],
        planned: [
          'Clinical validation on real-world, IRB-approved patient cohorts',
          'Prospective external calibration studies beyond synthetic data',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'T2D · AUROC', value: '0.7834', note: 'Full C+W+G · 15k synthetic test' },
          { label: 'NAFLD · AUROC', value: '0.7772', note: 'Full C+W+G · 15k synthetic test' },
          { label: 'Metabolic Syndrome · AUROC', value: '0.7586', note: 'Full C+W+G · 15k synthetic test' },
          { label: 'High Adiposity · AUROC', value: '0.7547', note: 'Full C+W+G · 15k synthetic test' },
          { label: 'Prediabetes · AUROC', value: '0.5875', note: 'Full C+W+G · 15k synthetic test' },
          { label: 'T2D · 30% Missingness', value: '0.7743 vs 0.7722', note: 'Dynamic routing vs median imputation' },
        ],
        methodology:
          'Reported directly from TeleMed-M3 Table 1 and Table 3 on the 15,000 held-out synthetic test cohort (split from 100,000 synthetic records generated via Gaussian Copula). Values are AUROC (not accuracy) for fused multi-modality pathways.',
        limitations: [
          'Evaluated using synthetic cohorts. Clinical validation on real-world patient data remains future work.',
          'AUROC reflects discrimination on synthetic distributions, not real-world clinical sensitivity or specificity.',
          'Live demo backend sleeps when idle; expect a 30–45 second cold start on the first request.',
        ],
      },
      demoNotice:
        'Evaluated using synthetic cohorts. Clinical validation on real-world patient data remains future work. Demo login credentials for evaluators are documented in the GitHub repository README.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Validation on real, de-identified hospital cohorts under ethical review',
        'Interoperability exploration using HL7/FHIR schemas',
      ],
      metricsOrHighlights: [
        { label: 'T2D AUROC (Synthetic)', value: '0.7834' },
        { label: 'NAFLD AUROC (Synthetic)', value: '0.7772' },
        { label: 'Architecture', value: '7 Pathways · 15 Experts' },
        { label: 'Evaluation Split', value: '15k Held-Out Test' },
      ],
    },
    {
      id: 'svh360',
      slug: 'svh360',
      number: '02',
      title: 'SVH 360 — Nutrition Centre Management Platform',
      shortTitle: 'SVH 360',
      subtitle: 'Operations software for a family-run nutrition centre.',
      cardCategory: '02 / BUSINESS SOFTWARE',
      cardDescription:
        'A management platform for customer records, attendance, inventory and daily nutrition centre operations.',
      cardStatus: 'In Development',
      engineeringHighlight: 'Multi-Tenant Architecture · PostgreSQL RLS',
      filterCategories: ['Full-Stack'],
      visual: {
        type: 'svh360',
        accent: '#A3F635',
        secondaryAccent: '#35E6B0',
        glow: 'rgba(163, 246, 53, 0.2)',
        asset: '/images/projects/svh360/svh360-visual.jpg',
        visualLabel: 'Illustrative Product Interface',
        visualKind: 'conceptual-render',
        previewImages: [
          {
            src: '/images/projects/svh360/svh360-visual.jpg',
            alt: 'Illustrative dark-mode laptop and smartphone interface showcasing SVH 360',
            caption: 'Illustrative dark-mode laptop and mobile interface for SVH 360. No real customer data or revenue figures are shown.',
            disclosureLabel: 'Illustrative Product Interface',
          },
        ],
        primaryTechnologies: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
        enableParallax: true,
        enableAnimation: true,
      },
      category: 'Full-Stack Product',
      badge: 'In Development · Real Business Use Case',
      role: 'Solo Full-Stack Developer',
      featured: true,
      developmentPeriod: '2025 – Present',
      status: 'In Development',
      accentColor: '#36D9F5',
      repositoryUrl: 'https://github.com/SWARANGUNDA/nutriclub',
      repositoryStatus: 'Public GitHub Repository',
      shortDescription:
        "I began developing SVH 360 after observing the manual processes involved in running my family's nutrition centre. The platform brings customer management, attendance, membership tracking, inventory and financial reporting into a unified application designed around real operational requirements.",
      overview:
        'Designed around SVH Nutrition Centre operations and structured as a multi-tenant SaaS architecture built with React, TypeScript, Supabase, and PostgreSQL (row-level security and composite foreign keys). Covers core club workflows, role-based access control (Customer, Coach, Club Admin, Super Admin), attendance, wellness records, inventory batches, and integer-paise financial ledgers.',
      problemStatement:
        'Small, family-run nutrition centres often manage attendance, membership renewals, wellness check-ins, product stock, and daily accounts across paper logs, spreadsheets, and chat messages—making reconciliation slow and error-prone.',
      targetAudience:
        'Nutrition centre owners, coaches, and staff running daily member and inventory operations.',
      motivation:
        'Solve an actual operational problem inside my family business while gaining hands-on experience in TypeScript, PostgreSQL RLS, role-based access control, and automated testing.',
      proposedSolution:
        'Built a modular React + TypeScript application backed by Supabase and PostgreSQL with row-level security policies for tenant isolation, dedicated operational services for customers, attendance, memberships, inventory, and ledgers, plus Vitest and Playwright test configurations.',
      architecture: {
        overview:
          'React + TypeScript SPA → Modular domain services (`src/services/p1/*`) → Supabase Auth & PostgreSQL database with multi-tenant RLS policies and composite foreign keys.',
        layers: [
          {
            name: 'React + TypeScript Interface',
            description:
              'Responsive web application styled with Tailwind CSS supporting role-scoped views for Customer, Coach, Club Admin, and Super Admin workflows.',
            tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
          },
          {
            name: 'Auth, RBAC & Multi-Tenant Policies',
            description:
              'Supabase Auth with role-based access control, tenant isolation via PostgreSQL RLS and composite foreign keys, and audit logging.',
            tech: ['Supabase', 'PostgreSQL', 'SQL', 'PL/pgSQL'],
          },
          {
            name: 'Automated Testing & CI',
            description:
              'Configured unit and multi-viewport end-to-end test tooling using Vitest and Playwright alongside GitHub Actions CI.',
            tech: ['Vitest', 'Playwright', 'GitHub Actions'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'Operations UI',
            role: 'React + TypeScript Client',
            details: 'Covers customer records, QR/manual attendance, memberships, wellness entries, and staff actions.',
            tech: ['React', 'TypeScript'],
            status: 'In Development',
          },
          {
            step: '02',
            name: 'Inventory & Ledgers',
            role: 'Domain Service Modules',
            details: 'Tracks product batches, FEFO deductions, and integer-paise financial ledger entries.',
            tech: ['TypeScript', 'SQL'],
            status: 'In Development',
          },
          {
            step: '03',
            name: 'Supabase & RLS',
            role: 'Multi-Tenant Isolation',
            details: 'PostgreSQL row-level security policies and composite foreign keys enforcing tenant separation.',
            tech: ['Supabase', 'PostgreSQL'],
            status: 'Implemented',
          },
          {
            step: '04',
            name: 'Test Suites',
            role: 'Vitest & Playwright Config',
            details: 'Unit and E2E verification configurations included in the repository.',
            tech: ['Vitest', 'Playwright'],
            status: 'In Development',
          },
        ],
      },
      technologies: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'SQL', 'Tailwind CSS', 'Playwright', 'Vitest'],
      keyFeatures: [
        'Customer, coach, membership, and QR/manual attendance workflows',
        'Wellness record tracking with body analysis revisions',
        'Product inventory, batch tracking, and integer-paise financial ledgers',
        'Role-based access (Customer, Coach, Club Admin, Super Admin) with PostgreSQL RLS tenant isolation',
        'TypeScript codebase with Vitest and Playwright testing setup',
      ],
      swaranContribution: [
        'Gathered real operational requirements directly from the family-run nutrition centre',
        'Architected the multi-tenant Supabase/PostgreSQL schema, RLS policies, and modular TypeScript services',
        'Built responsive staff and customer interfaces and configured Playwright/Vitest verification',
      ],
      technicalChallenges: [
        {
          challenge: 'Multi-Tenant Data Isolation Without Custom Middleware Servers',
          solution: 'Enforced tenant boundaries directly in PostgreSQL using Row-Level Security (RLS) and composite foreign keys.',
        },
        {
          challenge: 'Avoiding Floating-Point Errors in Billing Ledgers',
          solution: 'Modeled financial amounts as integer paise across ledger tables.',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'TypeScript + Supabase/PostgreSQL',
          rationale: 'Strong type checking across operational modules paired with managed Postgres auth and RLS on a zero-cost initial tier.',
        },
      ],
      implementationNotes: {
        implemented: [
          'Supabase Auth, RBAC roles, and PostgreSQL RLS schema in the public nutriclub repo',
          'Modular TypeScript service layers for customer, attendance, membership, inventory, and ledger operations',
          'Playwright and Vitest test configurations with GitHub Actions workflow',
        ],
        inProgress: [
          'End-to-end production validation with centre staff before claiming active multi-centre adoption',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'Development Status', value: 'In Development' },
          { label: 'Primary Stack', value: 'React · TypeScript' },
          { label: 'Database', value: 'Supabase / PostgreSQL' },
          { label: 'Test Tooling', value: 'Vitest · Playwright' },
        ],
        methodology:
          'Active development validated against real family-run centre workflows. Active customer counts, revenue, and operational savings claims are intentionally omitted until verified in production.',
        limitations: [
          'No production customer count, revenue, or cost-savings metrics are claimed at this stage.',
          'Demo and live services are distinguished during rollout; inspect the repository for current module maturity.',
        ],
      },
      demoNotice:
        'Application Preview uses neutral module cards without real customer data, revenue figures, or medical records.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Complete rollout verification for daily centre operations',
        'Expand automated E2E coverage across billing and attendance flows',
      ],
      metricsOrHighlights: [
        { label: 'Stack', value: 'React · TypeScript' },
        { label: 'Backend / DB', value: 'Supabase · PostgreSQL' },
        { label: 'Testing', value: 'Playwright · Vitest' },
        { label: 'Status', value: 'In Development' },
      ],
    },
    {
      id: 'samvaad',
      slug: 'samvaad',
      number: '03',
      title: 'SAMVAAD — Real-Time Social Networking Platform',
      shortTitle: 'SAMVAAD',
      subtitle: 'Multimedia publishing, real-time communication and creator tools.',
      cardCategory: '03 / SOCIAL PLATFORM',
      cardDescription:
        'A real-time social networking platform for multimedia sharing, messaging and group conversations.',
      cardStatus: 'Completed',
      engineeringHighlight: 'Socket.IO Real-Time · Optional Redis · Docker Compose',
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
      category: 'Full-Stack Web',
      badge: 'Full-Stack Web App',
      role: 'Full-Stack Developer',
      featured: true,
      developmentPeriod: '2025',
      status: 'Completed',
      accentColor: '#D8FF58',
      repositoryUrl: 'https://github.com/SWARANGUNDA/Samvaad',
      repositoryStatus: 'Public GitHub Repository',
      shortDescription:
        'Developed a full-stack social networking platform supporting multimedia publishing, real-time messaging, group conversations and interactive social feeds. The application integrates a React frontend with a Node.js backend, PostgreSQL persistence and Socket.IO-based communication.',
      overview:
        'Built with React 19, Vite 7, and Tailwind CSS v4 on the frontend, paired with Node.js, Express 4, PostgreSQL, Sequelize 6, and Socket.IO 4 on the backend. Features unified social feeds (photos, vertical Reels, audio, blogs), 1:1 DMs and group chats with typing indicators, read receipts, and online presence (optional Redis adapter with in-memory fallback), creator analytics, JWT tokenVersion revocation, and Docker Compose orchestration.',
      problemStatement:
        'Implementing a full-stack social app requires coordinating REST persistence, authenticated WebSocket rooms, multimedia uploads, and responsive feed state updates while handling optional services gracefully.',
      targetAudience:
        'Users sharing multimedia posts and developers reviewing real-time full-stack architecture.',
      motivation:
        'Apply full-stack engineering patterns across REST APIs, relational modeling with Sequelize, WebSocket event routing via Socket.IO, security middleware, and Docker Compose.',
      proposedSolution:
        'Separated client SPA and Express/Socket.IO API services with parameterized SQL/Sequelize models, JWT `tokenVersion` revocation, membership checks on WebSocket rooms, rate limiting, Helmet headers, optional Redis presence with in-memory fallback, and Cloudinary/local upload fallback.',
      architecture: {
        overview:
          'React 19 + Vite 7 SPA (Socket.IO Client, Recharts) → Node.js / Express 4 + Socket.IO 4 + Sequelize 6 → PostgreSQL persistence, optional Redis adapter for presence, and Docker Compose setup.',
        layers: [
          {
            name: 'Frontend (React 19 + Vite 7)',
            description:
              'Responsive social feed, vertical Reels player, Explore, messaging UI, creator analytics with Recharts, and lazy-loaded route code splitting.',
            tech: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
          },
          {
            name: 'API & Real-Time Layer',
            description:
              'Express 4 REST controllers and Socket.IO 4 rooms supporting 1:1 DMs, group chats, typing indicators, read receipts, and JWT tokenVersion revocation.',
            tech: ['Node.js', 'Express.js', 'Socket.IO', 'JWT'],
          },
          {
            name: 'Data, Optional Redis & Containers',
            description:
              'PostgreSQL via Sequelize 6, optional Redis presence/Socket.IO adapter with automatic in-memory fallback, Prometheus client metrics, and Docker Compose.',
            tech: ['PostgreSQL', 'Sequelize', 'Redis', 'Docker'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'React 19 SPA',
            role: 'Feed, Reels & Messaging UI',
            details: 'Supports photos, video Reels, audio, blogs, optimistic interface updates, and creator analytics.',
            tech: ['React', 'Vite', 'Tailwind CSS'],
            status: 'Implemented',
          },
          {
            step: '02',
            name: 'Express REST API',
            role: 'Auth, Feeds & Security',
            details: 'Helmet, rate limiting, express-validator, bcryptjs, JWT tokenVersion revocation, and upload limits.',
            tech: ['Node.js', 'Express.js', 'JWT'],
            status: 'Implemented',
          },
          {
            step: '03',
            name: 'Socket.IO Real-Time',
            role: 'DMs, Groups & Presence',
            details: '1:1 and group messaging with typing indicators, read receipts, live engagement updates, and membership checks.',
            tech: ['Socket.IO', 'Redis (optional)'],
            status: 'Implemented',
          },
          {
            step: '04',
            name: 'PostgreSQL & Sequelize',
            role: 'Relational Persistence',
            details: 'Normalized tables managed through Sequelize 6 with parameterized queries and seed data.',
            tech: ['PostgreSQL', 'Sequelize'],
            status: 'Implemented',
          },
          {
            step: '05',
            name: 'Docker Compose',
            role: 'Containerized Local Stack',
            details: 'Full-stack compose configuration running frontend and backend with health endpoints.',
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
        'Socket.IO',
        'JWT',
        'Redis',
        'Docker',
      ],
      keyFeatures: [
        'Unified social feed & Explore supporting photos, vertical Reels video, audio tracks, and written blogs',
        'Real-time communication through Socket.IO: 1:1 DMs, group chats, typing indicators, read receipts, and online presence',
        'Optional Redis presence & Socket.IO adapter with automatic in-memory fallback',
        'Creator analytics dashboard (Recharts) and Activity History (liked, commented, saved)',
        'AI Studio integration (Mistral AI companion & content ideas) with offline fallback mode',
        'Security controls: JWT tokenVersion revocation, Helmet, rate limiting, CORS allowlist, and MIME/size upload checks',
      ],
      swaranContribution: [
        'Built the full-stack application end to end across React 19 frontend, Express 4 API, Sequelize/PostgreSQL schema, and Socket.IO messaging',
        'Implemented authentication hardening (JWT tokenVersion revocation, rate limiting, WebSocket room membership checks)',
        'Added graceful fallback modes for Redis, Cloudinary media uploads, and Mistral AI API',
        'Packaged the full stack with Docker Compose',
      ],
      technicalChallenges: [
        {
          challenge: 'Running Real-Time Presence Without Mandatory External Services',
          solution: 'Configured Redis as an optional Socket.IO adapter with an automatic in-memory presence fallback for local setups.',
        },
        {
          challenge: 'Securing Both REST Endpoints and WebSocket Rooms',
          solution: 'Enforced JWT tokenVersion revocation and explicit conversation membership checks on REST and Socket.IO handlers.',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'PostgreSQL + Sequelize 6',
          rationale: 'Structured relational constraints fit user relationships, conversations, memberships, and saved/liked activity history.',
        },
        {
          decision: 'Optional External Integrations With Fallbacks',
          rationale: 'Local development works cleanly without requiring Redis, Cloudinary, or Mistral API keys.',
        },
      ],
      implementationNotes: {
        implemented: [
          'Social feed, Explore, vertical Reels player, and optimistic interface updates',
          'Real-time 1:1 DMs & group chats via Socket.IO with typing indicators, read receipts, and presence',
          'Optional Redis presence adapter with in-memory fallback',
          'Creator analytics (Recharts) and AI Studio (Mistral AI with fallback)',
          'JWT tokenVersion revocation, Helmet, rate limiting, and Docker Compose setup',
        ],
        planned: [
          'Automated CI test suite covering REST and WebSocket integration paths',
          'Load benchmarking under concurrent Socket.IO connections before claiming throughput metrics',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'Real-Time Layer', value: 'Socket.IO 4' },
          { label: 'ORM / Database', value: 'Sequelize 6 · PostgreSQL' },
          { label: 'Optional Presence', value: 'Redis (w/ fallback)' },
          { label: 'Packaging', value: 'Docker Compose' },
        ],
        methodology:
          'Verified against the public SAMVAAD repository README and source layout. No synthetic latency, impression, or production-traffic claims are published.',
        limitations: [
          'No measured concurrent-user or API latency benchmark is published; throughput is not claimed without load tests.',
        ],
      },
      demoNotice:
        'Illustrative Interface card preview without fabricated engagement counts, user conversations, or latency numbers.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Add automated end-to-end tests in CI for messaging and media upload paths',
        'Run reproducible load testing for Socket.IO room concurrency',
      ],
      metricsOrHighlights: [
        { label: 'Real-Time', value: 'Socket.IO · DMs & Groups' },
        { label: 'Backend', value: 'Node.js · Express · Sequelize' },
        { label: 'Database', value: 'PostgreSQL · Optional Redis' },
        { label: 'Frontend', value: 'React 19 · Vite 7' },
      ],
    },
    {
      id: 'lumovita',
      slug: 'lumovita',
      number: '04',
      title: 'LUMOVITA V3 — Computational Multiphysics Simulation Platform',
      shortTitle: 'LUMOVITA',
      subtitle: 'Virtual engineering of a solar-powered photobiomodulation system.',
      cardCategory: '04 / COMPUTATIONAL ENGINEERING',
      cardDescription:
        'A virtual multiphysics platform for simulating optical, thermal and energy behaviour in solar-powered LED systems.',
      cardStatus: 'Virtual Prototype',
      engineeringHighlight: '122-Parameter Registry · 8,784-Hour Solar Simulation',
      filterCategories: ['Research', 'Engineering'],
      visual: {
        type: 'lumovita',
        accent: '#FBBF24',
        secondaryAccent: '#F97316',
        glow: 'rgba(249, 115, 22, 0.24)',
        asset: '/images/projects/lumovita/lumovita-visual.png',
        fallbackAsset: '/lumovita.jpg',
        visualLabel: 'Conceptual Render · Virtual Prototype',
        visualKind: 'conceptual-render',
        previewImages: [
          {
            src: '/lumovita.jpg',
            alt: 'Conceptual device render of the LUMOVITA solar-powered multi-wavelength LED system',
            caption: 'Conceptual device render for the LUMOVITA system. V3.0 is a computational simulation study; physical fabrication has not been performed.',
            disclosureLabel: 'Conceptual Device Render',
          },
        ],
        primaryTechnologies: ['Python', 'Scientific Computing', 'Simulation'],
        enableParallax: true,
        enableAnimation: true,
      },
      category: 'Computational Simulation',
      badge: 'Virtual Prototype · Computational Research',
      role: 'Author & Computational Modeling Developer',
      featured: false,
      developmentPeriod: '2025 – 2026',
      status: 'Computational Research · Virtual Prototype',
      accentColor: '#FBBF24',
      researchId: 'lumovita-manuscript',
      repositoryUrl: 'https://github.com/SWARANGUNDA/Lumovita',
      repositoryStatus: 'Public GitHub Repository',
      previewImage: '/lumovita.jpg',
      previewImageAlt: 'Conceptual device render of the LUMOVITA solar-powered photobiomodulation system',
      shortDescription:
        'Developed a computational research platform integrating electrical, optical, thermal and energy-system models to investigate the engineering feasibility of a solar-powered LED photobiomodulation system. The project uses parameterized simulations and a virtual laboratory to study system behaviour before physical fabrication.',
      overview:
        'LUMOVITA V3.0 coordinates four coupled Python simulation models derived from a centralized parameter registry (`config/parameters.json`, 122 documented parameters): electrical/battery storage, Lambertian optical arrays, dynamic 3-node predictive thermal ODEs, and hourly solar energy dispatch for Hyderabad, surfaced through an 8-page Streamlit virtual research laboratory.',
      problemStatement:
        'Before fabricating solar-powered optical hardware, engineers need consistent, coupled electrical, thermal, optical, and energy-budget simulations to identify design conflicts early.',
      targetAudience:
        'Engineering reviewers evaluating computational reproducibility, multiphysics modeling, and solar-energy simulation.',
      motivation:
        'Resolve mathematical and version-control inconsistencies identified during an internal V2.0 audit by building a unified, reproducible V3.0 virtual prototype.',
      proposedSolution:
        'Centralized 122 documented parameters across electrical/battery (`INR18650-25R`, `TPS61165`), optical (`6×6` Red/NIR/Blue array), 3-node thermal (`SLSQP` receding-horizon control), and solar dispatch (`5.0 Wp` PV over 8,784 hourly records) models, paired with an interactive Streamlit dashboard.',
      versionHistory: [
        {
          version: 'V1.0 (2025)',
          summary: 'Preliminary qualitative physical LED illumination demonstrator presented at KMIT Prakalp Project Expo (Consolation Prize). Does not validate V3.0.',
        },
        {
          version: 'V2.0',
          summary: 'Computational engineering iteration followed by an independent scientific and engineering audit documenting numerical/figure discrepancies.',
        },
        {
          version: 'V3.0 (Primary)',
          summary: 'Integrated computational multiphysics simulation and virtual prototype study. Not physically manufactured or clinically tested.',
        },
      ],
      architecture: {
        overview:
          'Centralized parameter registry (122 parameters) feeding coupled Electrical, Battery, Optical, Thermal, and Solar/Energy simulation modules inside a Python + Streamlit Virtual Laboratory.',
        layers: [
          {
            name: 'Electrical & Battery Models',
            description: 'Models 1S2P battery storage, protection circuitry, and constant-current boost conversion limits (`models/electrical.py`, `models/battery.py`).',
            tech: ['Python', 'Scientific Computing'],
          },
          {
            name: 'Optical & Thermal Models',
            description: '6×6 Lambertian array (`660 nm`, `850 nm`, `451 nm`) with droop modeling and dynamic 3-node thermal ODEs with SLSQP receding-horizon control.',
            tech: ['Numerical Simulation', 'Thermal Modelling', 'Optical Modelling'],
          },
          {
            name: 'Energy Dispatch & Virtual Lab',
            description: 'Simulates 5.0 Wp PV charging over 8,784 hourly records for Hyderabad (2024) with an 8-page Streamlit virtual research laboratory.',
            tech: ['Energy Systems', 'Python', 'Streamlit'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'Electrical & Battery Model',
            role: '1S2P Storage & Boost Driver',
            details: 'Models voltage, current, and boost-converter limits computationally.',
            tech: ['Python'],
            status: 'Simulated',
          },
          {
            step: '02',
            name: 'Optical Array Model',
            role: '6×6 Multi-Wavelength Grid',
            details: 'Simulates 660 nm Red, 850 nm NIR, and 451 nm Blue Lambertian irradiance.',
            tech: ['Optical Modelling'],
            status: 'Simulated',
          },
          {
            step: '03',
            name: 'Thermal ODE Model',
            role: '3-Node Thermal Control',
            details: 'Simulates junction, heatsink, and ambient nodes with SLSQP receding-horizon control.',
            tech: ['Thermal Modelling'],
            status: 'Simulated',
          },
          {
            step: '04',
            name: 'Solar Energy Dispatch',
            role: '8,784 Hourly Records (2024)',
            details: 'Evaluates energy-dispatch policies for Hyderabad solar irradiance data.',
            tech: ['Energy Systems'],
            status: 'Simulated',
          },
          {
            step: '05',
            name: 'Virtual Laboratory',
            role: '8-Page Streamlit Dashboard',
            details: 'Interactive software interface running parameterized simulations live.',
            tech: ['Python', 'Streamlit'],
            status: 'Software Implementation',
          },
        ],
      },
      technologies: [
        'Python',
        'Scientific Computing',
        'Numerical Simulation',
        'Thermal Modelling',
        'Optical Modelling',
        'Energy Systems',
        'Streamlit',
      ],
      keyFeatures: [
        'Centralized registry with 122 documented parameters (`config/parameters.json`)',
        'Coupled electrical, battery, optical, thermal ODE, and solar dispatch simulations',
        'Parameterized 8-page interactive Streamlit virtual laboratory',
        'Explicit version lineage separating V1.0 demonstrator from V3.0 simulation study',
      ],
      swaranContribution: [
        'Audited V2.0 mathematical and figure discrepancies and built the reproducible V3.0 simulation codebase',
        'Implemented electrical, battery, optical, thermal, energy-dispatch modules, and the virtual lab interface',
        'Co-developed the preliminary V1.0 qualitative LED demonstrator recognized at KMIT Prakalp Project Expo',
      ],
      technicalChallenges: [
        {
          challenge: 'Eliminating Parameter Drift Across Figures and Modules',
          solution: 'Centralized 122 documented parameters in `config/parameters.json` sourced across all simulation scripts.',
        },
        {
          challenge: 'Enforcing Energy Conservation in Thermal Simulations',
          solution: 'Coupled optical output droop and thermal ODE power terms (`Q_total = P_in − Phi_e`).',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'Simulate Fully Before Any V3.0 Fabrication',
          rationale: 'Identifies electrical, thermal, and autonomy constraints computationally without misrepresenting virtual results as hardware validation.',
        },
      ],
      implementationNotes: {
        implemented: [
          'LUMOVITA V3.0 Python computational models and centralized 122-parameter registry',
          'Interactive 8-page Streamlit Virtual Research Laboratory (software implementation)',
          'Historical V1.0 (2025) qualitative LED illumination demonstrator (KMIT Prakalp Expo)',
        ],
        planned: [
          'Physical fabrication, bench measurement, and formal regulatory/biological evaluation of V3.0',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'Parameter Registry', value: '122 Parameters', note: 'Centralized V3.0 config' },
          { label: 'Solar Time Series', value: '8,784 Hours', note: 'Hyderabad 2024 dataset' },
          { label: 'Virtual Lab', value: '8 Streamlit Pages', note: 'Software implementation' },
          { label: 'V1.0 Expo Award', value: 'Prakalp Consolation', note: 'Preliminary LED demo' },
        ],
        methodology:
          'All V3.0 outputs are computational simulations. No measured hardware performance, biological testing, or clinical efficacy claims are made.',
        limitations: [
          'V3 is a computational simulation study. Physical fabrication, biological testing and clinical evaluation of this version have not been performed.',
          'The V1.0 (2025) physical LED demonstrator does not validate the V3.0 design.',
          'The displayed image is a conceptual device render.',
        ],
      },
      demoNotice:
        'V3 is a computational simulation study. Physical fabrication, biological testing and clinical evaluation of this version have not been performed. Image shown is a Conceptual Device Render.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Bench-level electrical and thermal prototyping of V3.0 hardware',
        'Instrument-calibrated optical irradiance validation',
      ],
      metricsOrHighlights: [
        { label: 'Parameters', value: '122 Documented' },
        { label: 'Coupled Models', value: 'Elec · Opt · Therm · Solar' },
        { label: 'Status', value: 'Virtual Prototype (V3.0)' },
        { label: 'V1.0 Award', value: 'Prakalp Consolation' },
      ],
    },
    {
      id: 'srdc',
      slug: 'srdc',
      number: '05',
      title: 'SRDC — Semantic Machine Learning for Ransomware Classification',
      shortTitle: 'SRDC',
      subtitle: 'Defensive cybersecurity research using language models.',
      cardCategory: '05 / CYBERSECURITY RESEARCH',
      cardDescription:
        'Exploring transformer-based language models for ransomware classification and defensive cybersecurity research.',
      cardStatus: 'Research Project',
      engineeringHighlight: 'Defensive NLP · Transformer Representation Study',
      filterCategories: ['AI / ML', 'Research'],
      visual: {
        type: 'srdc',
        accent: '#38BDF8',
        secondaryAccent: '#2563EB',
        glow: 'rgba(56, 189, 248, 0.22)',
        asset: '/images/projects/srdc/srdc-visual.png',
        visualLabel: 'Conceptual Security Visualization',
        visualKind: 'conceptual-render',
        primaryTechnologies: ['NLP', 'Transformers', 'PyTorch'],
        enableParallax: true,
        enableAnimation: true,
      },
      category: 'Cybersecurity / NLP',
      badge: 'Research Prototype · Defensive ML',
      role: 'Student Researcher & Web Demo Developer',
      featured: false,
      developmentPeriod: '2024 – Present',
      status: 'Research Prototype',
      accentColor: '#38BDF8',
      repositoryStatus: 'Code Available on Request',
      shortDescription:
        'A cybersecurity research project exploring the application of transformer-based language models to ransomware classification. The research investigates whether learned representations can support the identification and differentiation of malware families.',
      overview:
        'Developed within KMIT Project School, SRDC investigates semantic representations for defensive ransomware classification using transformer-based language models (GPT-2 and DistilGPT-2) trained on LATAP behavioral representations, alongside an interactive web demo.',
      problemStatement:
        'Signature-based classification approaches can be brittle when code structure varies. This project explores whether learned semantic representations can assist defensive family differentiation.',
      targetAudience:
        'Academic cybersecurity researchers and evaluators reviewing defensive ML methodology.',
      motivation:
        'Explore applied NLP and transformer fine-tuning in a defensive software-classification setting.',
      proposedSolution:
        'Prepared LATAP behavioral sequence representations, addressed class imbalance during model training, compared GPT-2 and DistilGPT-2 classifiers using PyTorch and Hugging Face Transformers, and wrapped the pipeline in a high-level demonstration UI.',
      architecture: {
        overview:
          'Defensive behavioral representations (LATAP) → Tokenization → GPT-2 / DistilGPT-2 language-model research (PyTorch, Hugging Face) → Classification & experimental evaluation.',
        layers: [
          {
            name: 'Behavioral Representation',
            description: 'High-level LATAP sequence preprocessing and class-imbalance mitigation prior to training.',
            tech: ['Python', 'Pandas', 'NumPy'],
          },
          {
            name: 'Language-Model Research',
            description: 'Explores fine-tuned GPT-2 and DistilGPT-2 representations in PyTorch and Hugging Face Transformers.',
            tech: ['PyTorch', 'Transformers', 'GPT-2', 'DistilGPT-2'],
          },
          {
            name: 'Experimental Evaluation & Demo',
            description: 'Evaluates family differentiation at a defensive research level with an internal web demo.',
            tech: ['Scikit-learn', 'Python'],
          },
        ],
        pipelineNodes: [
          {
            step: '01',
            name: 'Behavioral Representations',
            role: 'Input Preparation',
            details: 'Constructs high-level LATAP sequence representations for downstream modeling.',
            tech: ['Python', 'Pandas', 'NumPy'],
            status: 'Research Prototype',
          },
          {
            step: '02',
            name: 'Language-Model Training',
            role: 'GPT-2 & DistilGPT-2',
            details: 'Explores semantic classification with class-imbalance mitigation using PyTorch and Hugging Face.',
            tech: ['PyTorch', 'Hugging Face'],
            status: 'Experimental',
          },
          {
            step: '03',
            name: 'Evaluation & Demo',
            role: 'Defensive Research Review',
            details: 'Assesses classification behaviour conceptually without exposing operational malware artifacts.',
            tech: ['Scikit-learn'],
            status: 'Research Prototype',
          },
        ],
      },
      technologies: ['Python', 'PyTorch', 'Transformers', 'GPT-2', 'DistilGPT-2', 'Scikit-learn', 'Pandas', 'NumPy'],
      keyFeatures: [
        'Compares GPT-2 and DistilGPT-2 transformer representations for defensive classification',
        'Includes class-imbalance mitigation during experimental training',
        'Maintains strict defensive framing with no operational malware samples or instructions',
      ],
      swaranContribution: [
        'Conducted transformer fine-tuning experiments on LATAP behavioral representations using PyTorch and Hugging Face',
        'Developed the preprocessing pipeline and internal web demo for KMIT Project School',
      ],
      technicalChallenges: [
        {
          challenge: 'Class Imbalance in Academic Malware Corpora',
          solution: 'Applied imbalance-mitigation strategies during training and evaluation splits.',
        },
        {
          challenge: 'Model Size vs. Interactive Demo Responsiveness',
          solution: 'Evaluated DistilGPT-2 alongside GPT-2 to examine lighter-weight representations.',
        },
      ],
      engineeringDecisions: [
        {
          decision: 'Keep Public Presentation High-Level & Defensive',
          rationale: 'Focuses on ML methodology and representation learning without disclosing sensitive operational details.',
        },
      ],
      implementationNotes: {
        implemented: [
          'Experimental GPT-2 and DistilGPT-2 training workflow on LATAP representations (per academic resume documentation)',
        ],
        planned: [
          'Sanitized public benchmark repository and reproducible evaluation write-up',
        ],
      },
      evaluationSummary: {
        metrics: [
          { label: 'Models Explored', value: 'GPT-2 · DistilGPT-2' },
          { label: 'Representation', value: 'LATAP' },
          { label: 'Repository', value: 'Available on Request' },
          { label: 'Scope', value: 'Defensive Research' },
        ],
        methodology:
          'Quantitative scores and dataset counts are intentionally withheld from the public site until finalized in a public, reproducible report.',
        limitations: [
          'No public code repository or verified benchmark table is attached yet; no claims about detecting unseen threats are made.',
        ],
      },
      demoNotice:
        'Conceptual Research Workflow preview only. No operational malware code, arbitrary attention scores, or unverified metrics are shown.',
      mockupIsIllustrative: true,
      futureImprovements: [
        'Publish sanitized evaluation artifacts and reproducible split definitions',
      ],
      metricsOrHighlights: [
        { label: 'Models', value: 'GPT-2 · DistilGPT-2' },
        { label: 'Focus', value: 'Defensive ML Research' },
        { label: 'Status', value: 'Research Prototype' },
        { label: 'Source', value: 'Available on Request' },
      ],
    },
  ],

  manuscripts,

  researchInterests: [
    {
      id: 'multimodal-ml',
      title: 'Multimodal Machine Learning',
      domain: 'Applied AI',
      summary: 'Dynamic routing and ensemble fusion across heterogeneous data blocks with missing modalities.',
      methods: ['Modality Routing', 'OOF Stacking'],
      relatedProjectId: 'telemed-m3',
    },
    {
      id: 'explainable-ai',
      title: 'Explainable Artificial Intelligence',
      domain: 'Interpretability',
      summary: 'Feature-level attributions via TreeSHAP for structured tabular risk models.',
      methods: ['TreeSHAP'],
      relatedProjectId: 'telemed-m3',
    },
    {
      id: 'medical-rag',
      title: 'Medical Retrieval-Augmented Generation',
      domain: 'Healthcare AI',
      summary: 'Grounding language-model explanations in retrieved guideline context using FAISS.',
      methods: ['FAISS', 'RAG'],
      relatedProjectId: 'telemed-m3',
    },
    {
      id: 'computational-multiphysics',
      title: 'Computational Multiphysics',
      domain: 'Simulation',
      summary: 'Coupled optical, thermal, electrical, and energy simulation frameworks.',
      methods: ['Thermal ODEs', 'Optical Modeling'],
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
      title: 'Energy Optimization',
      domain: 'Solar Systems',
      summary: 'Solar irradiance dispatch modeling and battery-constrained optimization.',
      methods: ['Energy Dispatch'],
      relatedProjectId: 'lumovita',
    },
    {
      id: 'applied-cybersecurity',
      title: 'Applied Cybersecurity Research',
      domain: 'Defensive NLP',
      summary: 'Investigating language-model representations for defensive malware-family classification.',
      methods: ['GPT-2', 'DistilGPT-2'],
      relatedProjectId: 'srdc',
    },
  ],

  skillGroups: [
    {
      id: 'ai-ml',
      number: '01',
      category: 'AI & Machine Learning',
      description: 'Tabular ensembles, explainability, multimodal routing, RAG, and NLP.',
      skills: [
        { name: 'Python', evidence: 'Research Experience', projectIds: ['telemed-m3', 'srdc', 'lumovita'] },
        { name: 'Scikit-learn', evidence: 'Research Experience', projectIds: ['telemed-m3', 'srdc'] },
        { name: 'CatBoost', evidence: 'Research Experience', projectIds: ['telemed-m3'] },
        { name: 'LightGBM', evidence: 'Research Experience', projectIds: ['telemed-m3'] },
        { name: 'Ensemble Learning', evidence: 'Research Experience', projectIds: ['telemed-m3'] },
        { name: 'Multimodal Learning', evidence: 'Research Experience', projectIds: ['telemed-m3'] },
        { name: 'Explainable AI', evidence: 'Research Experience', projectIds: ['telemed-m3'] },
        { name: 'TreeSHAP', evidence: 'Research Experience', projectIds: ['telemed-m3'] },
        { name: 'FAISS', evidence: 'Research Experience', projectIds: ['telemed-m3'] },
        { name: 'RAG', evidence: 'Research Experience', projectIds: ['telemed-m3'] },
        { name: 'PyTorch', evidence: 'Research Experience', projectIds: ['srdc'] },
        { name: 'Transformers', evidence: 'Research Experience', projectIds: ['srdc'] },
      ],
    },
    {
      id: 'programming-fundamentals',
      number: '02',
      category: 'Programming & Fundamentals',
      description: 'Core languages and computer science coursework.',
      skills: [
        { name: 'JavaScript', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'] },
        { name: 'TypeScript', evidence: 'Applied in Projects', projectIds: ['svh360'], includePortfolio: true },
        { name: 'SQL', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'] },
        { name: 'C', evidence: 'Academic Experience', projectIds: [] },
        { name: 'C++', evidence: 'Academic Experience', projectIds: [] },
        { name: 'Data Structures & Algorithms', evidence: 'Academic Experience', projectIds: [] },
        { name: 'Object-Oriented Programming', evidence: 'Academic Experience', projectIds: [] },
      ],
    },
    {
      id: 'frontend',
      number: '03',
      category: 'Frontend Engineering',
      description: 'Modern component architectures, styling, routing, and interactive visuals.',
      skills: [
        { name: 'React', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'], includePortfolio: true },
        { name: 'HTML5', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'], includePortfolio: true },
        { name: 'CSS3', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'], includePortfolio: true },
        { name: 'Tailwind CSS', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'], includePortfolio: true },
        { name: 'Vite', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'], includePortfolio: true },
        { name: 'Framer Motion', evidence: 'Applied in Projects', projectIds: [], includePortfolio: true },
        { name: 'Three.js', evidence: 'Applied in Projects', projectIds: [], includePortfolio: true },
        { name: 'GSAP', evidence: 'Applied in Projects', projectIds: [], includePortfolio: true },
      ],
    },
    {
      id: 'backend',
      number: '04',
      category: 'Backend Engineering',
      description: 'REST APIs, real-time WebSockets, authentication, and ORM layers.',
      skills: [
        { name: 'Node.js', evidence: 'Applied in Projects', projectIds: ['samvaad'] },
        { name: 'Express.js', evidence: 'Applied in Projects', projectIds: ['samvaad'] },
        { name: 'Socket.IO', evidence: 'Applied in Projects', projectIds: ['samvaad'] },
        { name: 'Sequelize', evidence: 'Applied in Projects', projectIds: ['samvaad'] },
        { name: 'JWT', evidence: 'Applied in Projects', projectIds: ['samvaad'] },
        { name: 'REST APIs', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'] },
        { name: 'FastAPI', evidence: 'Academic Experience', projectIds: [] },
      ],
    },
    {
      id: 'databases',
      number: '05',
      category: 'Databases & Architecture',
      description: 'Relational storage, tenant isolation, and optional caching/presence.',
      skills: [
        { name: 'PostgreSQL', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'] },
        { name: 'Supabase', evidence: 'Applied in Projects', projectIds: ['svh360'] },
        { name: 'Redis', evidence: 'Applied in Projects', projectIds: ['samvaad'] },
        { name: 'Multi-Tenant Architecture', evidence: 'Applied in Projects', projectIds: ['svh360'] },
        { name: 'Database Design', evidence: 'Applied in Projects', projectIds: ['samvaad', 'svh360'] },
      ],
    },
    {
      id: 'tools-research',
      number: '06',
      category: 'Tools, Testing & Computational Research',
      description: 'Version control, containers, automated tests, and multiphysics simulation.',
      skills: [
        { name: 'Git & GitHub', evidence: 'Applied in Projects', projectIds: ['telemed-m3', 'svh360', 'samvaad', 'lumovita'], includePortfolio: true },
        { name: 'Docker', evidence: 'Applied in Projects', projectIds: ['samvaad'] },
        { name: 'Playwright', evidence: 'Applied in Projects', projectIds: ['svh360'] },
        { name: 'Vitest', evidence: 'Applied in Projects', projectIds: ['svh360'] },
        { name: 'Scientific Computing', evidence: 'Research Experience', projectIds: ['lumovita'] },
        { name: 'Numerical Simulation', evidence: 'Research Experience', projectIds: ['lumovita'] },
        { name: 'Streamlit', evidence: 'Applied in Projects', projectIds: ['lumovita'] },
      ],
    },
  ],

  milestones: [
    {
      id: 'lumovita-manuscript-milestone',
      period: '17 Dec 2026',
      type: 'Research',
      title: 'LUMOVITA Manuscript Submitted',
      organization: 'Health and Technology',
      location: 'Status: With Editor (20 Dec 2026)',
      description:
        'Submitted "LUMOVITA: A Computational Multiphysics Framework for Adaptive Optical Dosimetry, Predictive Thermal Management, and Energy Optimization of Solar-Powered Multi-Wavelength LED Systems."',
      tags: ['Submitted · With Editor', 'Multiphysics', 'Virtual Prototype'],
      isCurrent: true,
      isPrimary: true,
      linkUrl: 'https://github.com/SWARANGUNDA/Lumovita',
      linkLabel: 'View Repo',
    },
    {
      id: 'telemed-manuscript-milestone',
      period: '12 Nov 2026',
      type: 'Research',
      title: 'TeleMed-M3 Manuscript Submitted',
      organization: 'SN Computer Science',
      location: 'Status: Editor Assigned (14 Nov 2026)',
      description:
        'Submitted "TeleMed-M3: Dynamic Imputation-Free Multimodal Learning for Explainable Metabolic Disease Risk Stratification" as first-listed author.',
      contribution: 'Led architecture design, routing experiments, TreeSHAP integration, and manuscript drafting.',
      tags: ['Submitted · Editor Assigned', 'Multimodal ML', 'Explainable AI'],
      isCurrent: true,
      isPrimary: true,
      linkUrl: 'https://github.com/SWARANGUNDA/TeleMed-M3',
      linkLabel: 'View Repo',
    },
    {
      id: 'kmit-project-school',
      period: 'Aug 2024 – Present',
      type: 'Product Development',
      title: 'Project School — Applied AI & Full-Stack Development',
      organization: 'Keshav Memorial Institute of Technology (KMIT)',
      location: 'Hyderabad, India',
      description:
        'Co-developed TeleMed-M3 (!healthprism) with a 5-member student team and investigated transformer-based semantic classification in SRDC.',
      contribution: 'Team lead and multimodal ML / full-stack contributor.',
      tags: ['Project School', 'Team Lead', 'Applied AI'],
      isCurrent: true,
      isPrimary: true,
    },
    {
      id: 'prakalp-award',
      period: '2025',
      type: 'Award',
      title: 'Consolation Prize — Prakalp Project Expo (LUMOVITA V1.0)',
      organization: 'Keshav Memorial Institute of Technology (KMIT)',
      location: 'Hyderabad, India',
      description:
        'Awarded for the preliminary V1.0 qualitative physical LED illumination demonstrator presented at KMIT Prakalp Project Expo. (V1.0 does not validate V3.0.)',
      tags: ['V1.0 Demonstrator', 'Prakalp'],
      isPrimary: true,
    },
    {
      id: 'kmit-btech',
      period: 'Aug 2024 – May 2028',
      type: 'Education',
      title: 'B.Tech in Computer Science and Engineering (CSE)',
      organization: 'Keshav Memorial Institute of Technology (KMIT)',
      location: 'Hyderabad, India',
      description:
        'Project School Cohort with an 8.7 / 10 CGPA across core computer science and applied AI coursework.',
      tags: ['8.7 CGPA', 'Expected 2028'],
      isCurrent: true,
      isPrimary: true,
    },
    {
      id: 'svh360-build',
      period: '2025 – Present',
      type: 'Product Development',
      title: 'SVH 360 — Nutrition Centre Operations Software',
      organization: 'Family-Run Nutrition Centre',
      location: 'Hyderabad, India',
      description:
        'Developing multi-tenant management software using React, TypeScript, Supabase, and PostgreSQL RLS to digitize manual club workflows.',
      tags: ['TypeScript', 'Supabase', 'PostgreSQL'],
      isCurrent: true,
      isPrimary: false,
      linkUrl: 'https://github.com/SWARANGUNDA/nutriclub',
      linkLabel: 'View Repo',
    },
    {
      id: 'samvaad-release',
      period: '2025',
      type: 'Product Development',
      title: 'SAMVAAD — Real-Time Social Networking Platform',
      organization: 'Independent Engineering Project',
      location: 'Hyderabad, India',
      description:
        'Built a full-stack social platform with React 19, Node.js, Express 4, PostgreSQL/Sequelize, Socket.IO real-time messaging, optional Redis presence, and Docker Compose.',
      tags: ['React', 'Socket.IO', 'PostgreSQL'],
      isPrimary: false,
      linkUrl: 'https://github.com/SWARANGUNDA/Samvaad',
      linkLabel: 'View Repo',
    },
    {
      id: 'intermediate-mpc',
      period: 'Jun 2022 – May 2024',
      type: 'Education',
      title: 'Intermediate (MPC) — 97.1%',
      organization: 'Sri Chaitanya College of Education',
      location: 'Hyderabad, India',
      description: 'Completed Mathematics, Physics, and Chemistry curriculum with a 97.1% aggregate score.',
      tags: ['97.1%', 'MPC'],
      isPrimary: false,
    },
  ],
};
