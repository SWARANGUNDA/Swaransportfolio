import { Manuscript } from '../types/portfolio';

export const manuscripts: Manuscript[] = [
  {
    id: 'telemed-m3',
    projectId: 'healthprism',
    shortTitle: 'TeleMed-M3',
    fullTitle:
      'TeleMed-M3: Dynamic Imputation-Free Multimodal Learning for Explainable Metabolic Disease Risk Stratification',
    cardCategory: 'Multimodal ML · Healthcare AI',
    researchIndex: '01 / MULTIMODAL MACHINE LEARNING',
    shortResearchTitle: 'Explainable Multimodal Learning for Metabolic Disease Risk Assessment',
    methodologyTags: [
      'Multimodal Learning',
      'CatBoost',
      'XGBoost',
      'TreeSHAP',
    ],
    accentTheme: 'emerald-cyan',
    accentColor: '#21E6D2',
    secondaryAccent: '#34D399',
    glowColor: 'rgba(33, 230, 210, 0.17)',
    secondaryGlow: 'rgba(52, 211, 153, 0.12)',
    visual: {
      type: 'multimodal-routing',
      alt: 'Conceptual scientific diagram illustrating Clinical (CatBoost), Wearable/CGM (XGBoost), and Gut Microbiome (CatBoost) modalities flowing into multimodal risk assessment, SHAP explanations, and FAISS retrieval-augmented reporting',
      objectPosition: 'center center',
      objectFit: 'contain',
      desktopScale: 1,
      mobileScale: 1,
      hoverScale: 1.03,
      caption: 'Conceptual Research Visualization',
      visualizationType: 'multimodal-architecture',
    },
    journal: 'SN Computer Science',
    submissionDate: '12 November 2026',
    submissionMonthYear: 'November 2026',
    statusDate: '14 November 2026',
    editorialStatus: 'Editor Assigned',
    publicStatus: 'Submitted · Editor Assigned',
    primaryDomainGroup: 'Explainable Multimodal Healthcare AI',
    researchDomain: [
      'Multimodal Machine Learning',
      'Explainable AI',
      'Healthcare Informatics',
    ],
    researchProblem:
      'Metabolic health is influenced by interconnected clinical, physiological and gut microbiome factors. Evaluating these modalities independently can overlook relationships across sources, while opaque model outputs make risk estimates difficult to interpret.',
    researchQuestion:
      'How can clinical, wearable and continuous glucose monitoring, and gut microbiome features be combined within an explainable, retrieval-grounded research workflow for metabolic disease risk stratification?',
    cardSummary:
      'Investigating how clinical, wearable and gut microbiome information can be combined to estimate metabolic disease risk and explain the features contributing to model predictions.',
    abstractSummary:
      'Investigates multimodal metabolic disease risk stratification across five prediction targets — Type 2 Diabetes (T2D), Prediabetes, High Adiposity, Metabolic Syndrome, and Non-Alcoholic Fatty Liver Disease (NAFLD) — using 100,000 synthetic healthcare records (82 input features across three modalities), modality-specific CatBoost and XGBoost models, SHAP/TreeSHAP explanations, and FAISS-backed retrieval-augmented reporting.',
    methodology: [
      '100,000 synthetic healthcare records partitioned into 70,000 training / 15,000 validation / 15,000 testing splits',
      '82 input features across three health-data modalities: Clinical (18), Wearable & CGM (15), and Gut Microbiome (49: 40 taxonomic + 9 derived indices)',
      'Modality-specific predictive modelling: Clinical (CatBoost), Wearable & CGM (XGBoost), and Gut Microbiome (CatBoost)',
      'Seven modality/pathway combinations evaluated across five metabolic-health prediction targets (risk estimates, not autonomous diagnoses)',
      'Feature-contribution explanations via SHAP / TreeSHAP describing model behaviour',
      'Semantic medical knowledge retrieval via FAISS referencing guideline materials associated with ADA, EASD, and AASLD (no endorsement implied)',
    ],
    contributions: [
      'Integrates clinical, wearable/CGM, and gut microbiome features under a unified multimodal decision-support research workflow (!healthprism)',
      'Separates predictive modelling (CatBoost/XGBoost), explainability (SHAP/TreeSHAP), retrieval (FAISS), and structured LLM report generation',
      'Clearly documents synthetic-data constraints and human-review requirements for generated reports',
    ],
    individualContribution:
      'First-listed author contributing to research problem framing, multimodal platform coordination (!healthprism), explainability and retrieval integration, and manuscript preparation within a five-member team.',
    architecture: [
      {
        step: '01',
        label: 'Multimodal Inputs',
        detail: '100,000 synthetic records spanning Clinical (18), Wearable/CGM (15), and Gut Microbiome (49 = 40 taxonomic + 9 derived) features.',
      },
      {
        step: '02',
        label: 'Modality Modelling',
        detail: 'Clinical CatBoost, Wearable/CGM XGBoost, and Gut Microbiome CatBoost generating modality-specific risk signals.',
      },
      {
        step: '03',
        label: 'Multimodal Assessment',
        detail: 'Evaluates seven modality/pathway combinations across five metabolic-health risk prediction targets.',
      },
      {
        step: '04',
        label: 'Explainable AI',
        detail: 'SHAP and TreeSHAP analyses surface individual feature contributions driving each prediction.',
      },
      {
        step: '05',
        label: 'Retrieval & Reporting',
        detail: 'FAISS semantic search retrieves reference guideline context combined via RAG for LLM-assisted structured reporting.',
      },
    ],
    verifiedResults: [
      { label: 'Synthetic Dataset Size', metric: 'Record Count', value: '100,000 Records', context: '70,000 train · 15,000 validation · 15,000 test (synthetic)' },
      { label: 'Total Input Features', metric: 'Architecture Count', value: '82 Features', context: '18 Clinical · 15 Wearable/CGM · 49 Microbiome' },
      { label: 'Microbiome Breakdown', metric: 'Feature Structure', value: '40 + 9', context: '40 taxonomic features + 9 derived indices' },
      { label: 'Pathways & Targets', metric: 'Assessment Scope', value: '7 Pathways · 5 Targets', context: 'T2D, Prediabetes, High Adiposity, MetSyn, NAFLD' },
    ],
    evaluationMethodology:
      'The current technical handover establishes dataset partitions and architecture configuration without finalized test-set numerical scores. Previously displayed numerical performance figures are omitted until backed by reproducible evaluation artifacts linked to target, split, and experimental configuration.',
    limitations: [
      'The current research configuration uses synthetic healthcare records. Evaluation on real-world clinical data is required before claims of clinical effectiveness can be made.',
      'Final test-set numerical performance metrics are withheld pending verified saved evaluation artifacts.',
      'SHAP explanations describe model behaviour, and AI-generated reports require appropriate professional review.',
      'Last documented editorial status is Submitted · Editor Assigned (14 November 2026); external peer review, acceptance, and publication have not occurred.',
    ],
    disclosureNote:
      'The current research configuration uses synthetic healthcare records. Evaluation on real-world clinical data is required before claims of clinical effectiveness can be made. SHAP explanations describe model behaviour, and AI-generated reports require appropriate professional review.',
    technologies: [
      'Python',
      'CatBoost',
      'XGBoost',
      'SHAP',
      'TreeSHAP',
      'FAISS',
      'RAG',
    ],
    repositoryUrl: 'https://github.com/SWARANGUNDA/TeleMed-M3',
    authors:
      'Gunda Swaran (First-Listed Author), Kolipaka Vishal, Pagidipalli Sunny Kiran, Chikyala Medhansh Rao, Aitha Thadhagath Ram, and Dr. K. V. Rajani',
    institution: 'Department of Computer Science and Engineering, Keshav Memorial Institute of Technology, Hyderabad',
    featured: true,
  },
  {
    id: 'lumovita',
    projectId: 'lumovita',
    shortTitle: 'LUMOVITA',
    fullTitle:
      'LUMOVITA: A Computational Multiphysics Framework for Adaptive Optical Dosimetry, Predictive Thermal Management, and Energy Optimization of Solar-Powered Multi-Wavelength LED Systems',
    cardCategory: 'Computational Multiphysics · Energy',
    researchIndex: '02 / COMPUTATIONAL MULTIPHYSICS',
    shortResearchTitle: 'Multiphysics Simulation of Solar-Powered LED Systems',
    methodologyTags: [
      'Optical Dosimetry',
      'Thermal Modelling',
      'Scientific Computing',
      'Energy Optimisation',
    ],
    accentTheme: 'violet-amber',
    accentColor: '#FBBF24',
    secondaryAccent: '#F97316',
    glowColor: 'rgba(249, 115, 22, 0.18)',
    secondaryGlow: 'rgba(56, 189, 248, 0.10)',
    visual: {
      type: 'lumovita-multiphysics',
      src: '/images/projects/lumovita/lumovita-visual.png',
      webpSrcSet: [
        '/images/projects/lumovita/lumovita-visual-480.webp 480w',
        '/images/projects/lumovita/lumovita-visual-768.webp 768w',
        '/images/projects/lumovita/lumovita-visual-1024.webp 1024w',
        '/images/projects/lumovita/lumovita-visual-1440.webp 1440w',
      ].join(', '),
      sizes: '(max-width: 1023px) 100vw, 760px',
      width: 1672,
      height: 941,
      alt: 'Conceptual exploded-view engineering render illustrating optical, emitter, circuit and thermal layers of the LUMOVITA computational simulation study',
      objectPosition: 'center center',
      objectFit: 'contain',
      desktopScale: 1.02,
      mobileScale: 1,
      hoverScale: 1.05,
      caption: 'Computational Model · Simulation Study',
      visualizationType: 'exploded-multiphysics',
    },
    journal: 'Health and Technology',
    submissionDate: '17 December 2026',
    submissionMonthYear: 'December 2026',
    statusDate: '20 December 2026',
    editorialStatus: 'With Editor',
    publicStatus: 'Submitted · With Editor',
    primaryDomainGroup: 'Computational Multiphysics & Energy Optimization',
    researchDomain: [
      'Computational Multiphysics',
      'Biomedical Engineering',
      'Scientific Computing',
      'Energy Optimization',
    ],
    researchProblem:
      'Designing solar-powered multi-wavelength LED illumination systems requires balancing coupled optical power delivery, thermal limits, electrical storage constraints, and variable solar energy availability prior to physical fabrication.',
    researchQuestion:
      'How can an integrated, parameterized computational framework model the relationship between adaptive optical dosimetry, predictive thermal management, and solar energy optimisation in multi-wavelength LED systems?',
    cardSummary:
      'Building on an earlier working hardware prototype, this research investigates adaptive optical dosimetry, predictive thermal management and energy optimisation through computational multiphysics modelling.',
    abstractSummary:
      'Revisiting an earlier working solar-powered LED wound-care prototype demonstrated at KMIT Prakalp Project Expo, this study develops a reproducible computational multiphysics framework coupling solar energy and electrical battery modelling, multi-wavelength LED optical distribution modelling, thermal simulation with predictive thermal management, and energy optimisation using a centralized parameter registry.',
    methodology: [
      'Centralized engineering parameter registry documenting 122 parameters to preserve consistency across subsystems',
      'Solar energy and electrical power modelling including battery behaviour constraints',
      'Multi-wavelength LED optical power distribution and adaptive optical dosimetry modelling',
      'Integrated thermal modelling and predictive thermal management',
      'Energy consumption analysis and computational optimisation over hourly solar simulation inputs',
      'Interactive virtual research laboratory for reproducible parameterized simulation runs',
    ],
    contributions: [
      'Extends an earlier working hardware exhibition prototype into a parameterized computational research study',
      'Couples optical, thermal, electrical, and solar-energy subsystems under one centralized 122-parameter registry',
      'Clearly separates computational simulation outputs from the earlier hardware prototype and avoids unsupported clinical claims',
    ],
    individualContribution:
      'Author responsible for designing the computational multiphysics framework, integrating optical/thermal/electrical/solar simulation modules, building the interactive virtual laboratory, and drafting the manuscript.',
    architecture: [
      {
        step: '01',
        label: 'Parameters & Inputs',
        detail: 'Centralized parameter registry (122 documented parameters) paired with environmental solar inputs.',
      },
      {
        step: '02',
        label: 'Solar & Electrical',
        detail: 'Models photovoltaic charging, electrical power flow, and battery behaviour.',
      },
      {
        step: '03',
        label: 'LED Optical Model',
        detail: 'Simulates multi-wavelength optical power distribution and adaptive dosimetry.',
      },
      {
        step: '04',
        label: 'Thermal Management',
        detail: 'Integrated thermal simulation and predictive control to evaluate dissipation requirements.',
      },
      {
        step: '05',
        label: 'Energy Optimisation',
        detail: 'Coupled simulation analysis and virtual laboratory output reporting.',
      },
    ],
    verifiedResults: [
      { label: 'Parameter Registry', metric: 'Documented Count', value: '122 Parameters', context: 'Centralized simulation configuration' },
      { label: 'Simulation Horizon', metric: 'Time Series', value: '8,784 Hours', context: 'Hourly solar dataset (simulation input)' },
      { label: 'Subsystem Coupling', metric: 'Model Scope', value: '4 Domains', context: 'Electrical · Optical · Thermal · Energy' },
      { label: 'Evaluation Mode', metric: 'Evidence Type', value: 'Computational Only', context: 'No physical hardware measurements' },
    ],
    evaluationMethodology:
      'The computational manuscript evaluates the modelled LED system through numerical simulation in Python. Because the original physical prototype was unavailable for experimentation, no experimental comparison against the original prototype, measured temperatures, biological assays, or clinical trials were performed for this study.',
    limitations: [
      'The computational study extends the original hardware concept through numerical simulation. The original prototype was unavailable for experimental comparison, and clinical effectiveness has not been established through this study.',
      'Last documented editorial status is Submitted · With Editor (20 December 2026); external peer review, acceptance, and publication have not occurred.',
    ],
    disclosureNote:
      'The computational study extends the original hardware concept through numerical simulation. The original prototype was unavailable for experimental comparison, and clinical effectiveness has not been established through this study.',
    technologies: [
      'Python',
      'Scientific Computing',
      'Optical Modelling',
      'Thermal Modelling',
      'Energy Optimisation',
    ],
    repositoryUrl: 'https://github.com/SWARANGUNDA/Lumovita',
    authors: 'Gunda Swaran',
    institution: 'Department of Computer Science and Engineering, Keshav Memorial Institute of Technology, Hyderabad',
    previewImage: '/images/projects/lumovita/lumovita-visual.png',
    previewImageAlt: 'Conceptual exploded-view engineering render for the LUMOVITA computational simulation study',
    featured: true,
  },
];
