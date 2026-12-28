import { Manuscript } from '../types/portfolio';

export const manuscripts: Manuscript[] = [
  {
    id: 'telemed-m3-manuscript',
    projectId: 'telemed-m3',
    shortTitle: 'TeleMed-M3',
    fullTitle:
      'TeleMed-M3: Dynamic Imputation-Free Multimodal Learning for Explainable Metabolic Disease Risk Stratification',
    cardCategory: 'Multimodal ML · Healthcare AI',
    researchIndex: '01 / MACHINE LEARNING RESEARCH',
    shortResearchTitle: 'Explainable Multimodal Learning for Metabolic Disease Risk Assessment',
    methodologyTags: [
      'Multimodal ML',
      'Dynamic Routing',
      'TreeSHAP',
      'Ensemble Learning',
    ],
    accentTheme: 'emerald-cyan',
    accentColor: '#21E6D2',
    secondaryAccent: '#34D399',
    glowColor: 'rgba(33, 230, 210, 0.17)',
    secondaryGlow: 'rgba(52, 211, 153, 0.12)',
    visual: {
      type: 'multimodal-routing',
      alt: 'Conceptual scientific diagram showing Clinical, Wearable/CGM, and Gut Microbiome data streams routed into specialized ensemble expert nodes with TreeSHAP explainability links',
      objectPosition: 'center center',
      objectFit: 'contain',
      desktopScale: 1,
      mobileScale: 1,
      hoverScale: 1.03,
      caption: 'Conceptual Research Visualization',
      visualizationType: 'routing-architecture',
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
      'Clinical, wearable/CGM, and gut microbiome modalities are rarely all present for every individual. Numerical imputation of entire missing blocks can distort downstream risk estimates and obscure which observed features actually drive a prediction.',
    researchQuestion:
      'Can deterministic modality-subset routing combined with specialized tree ensembles and out-of-fold probability stacking maintain reliable metabolic risk discrimination across incomplete multimodal profiles without imputing absent modalities?',
    cardSummary:
      'Investigating how machine learning models can estimate metabolic disease risk when entire health data sources are unavailable, using dynamic modality routing and explainable predictions.',
    abstractSummary:
      'Evaluates a modular, imputation-free multimodal framework predicting five metabolic conditions (T2D, Prediabetes, High Adiposity Risk, Metabolic Syndrome, and NAFLD) across three input blocks (82 features) using 15 expert classifiers, seven non-empty routing pathways, five-fold stratified out-of-fold L2 logistic regression stacking, TreeSHAP attributions, and guideline-grounded Medical RAG.',
    methodology: [
      'Three input modalities totaling 82 features: Clinical (18), Wearable & CGM (15), and Gut Microbiome (49)',
      '100,000-record de-clamped Gaussian Copula synthetic cohort partitioned into 70k train / 15k validation / 15k held-out test splits',
      'Fifteen modality-specific expert classifiers: CatBoost (Clinical & Wearable/CGM) and LightGBM (Gut Microbiome)',
      'Deterministic 7-pathway dynamic routing across all non-empty modality combinations (2³ − 1 subsets)',
      'Five-fold stratified out-of-fold L2-regularized logistic regression probability stacking across five metabolic risk targets',
      'Polynomial-time TreeSHAP feature attributions coupled with FAISS-backed guideline-grounded Medical RAG',
    ],
    contributions: [
      'Formulates an imputation-free dynamic routing architecture across all seven non-empty modality combinations',
      'Compares dynamic routing against median imputation under 30% simulated MCAR modality missingness',
      'Pairs fused probability predictions with TreeSHAP explanations and guideline-grounded retrieval summaries',
    ],
    individualContribution:
      'First-listed author responsible for problem framing, dynamic 7-pathway routing design, stacking experiments, TreeSHAP integration, reproducibility verification scripts, and manuscript preparation.',
    architecture: [
      {
        step: '01',
        label: 'Three Input Modalities',
        detail: 'Clinical (18 features), Wearable & CGM (15 features), Gut Microbiome (49 features) = 82 total inputs.',
      },
      {
        step: '02',
        label: 'Dynamic Subset Router',
        detail: 'Routes each sample to one of 7 non-empty modality pathways without imputing absent blocks.',
      },
      {
        step: '03',
        label: '15 Expert Classifiers',
        detail: 'CatBoost experts (Clinical, Wearable/CGM) and LightGBM experts (Gut Microbiome) across 5 targets.',
      },
      {
        step: '04',
        label: 'Stacking Meta-Learner',
        detail: 'L2-regularized logistic regression trained on five-fold stratified out-of-fold expert probabilities.',
      },
      {
        step: '05',
        label: 'Explainability & RAG',
        detail: 'TreeSHAP feature attributions paired with FAISS retrieval-augmented clinical guideline summaries.',
      },
    ],
    verifiedResults: [
      { label: 'Type 2 Diabetes', metric: 'AUROC', value: '0.7834', context: 'Full C+W+G · 15k synthetic test cohort' },
      { label: 'NAFLD', metric: 'AUROC', value: '0.7772', context: 'Full C+W+G · 15k synthetic test cohort' },
      { label: 'Metabolic Syndrome', metric: 'AUROC', value: '0.7586', context: 'Full C+W+G · 15k synthetic test cohort' },
      { label: 'High Adiposity Risk', metric: 'AUROC', value: '0.7547', context: 'Full C+W+G · 15k synthetic test cohort' },
      { label: 'Prediabetes', metric: 'AUROC', value: '0.5875', context: 'Full C+W+G · 15k synthetic test cohort' },
      { label: 'T2D (30% MCAR Missingness)', metric: 'AUROC', value: '0.7743 vs 0.7722', context: 'Dynamic routing vs median imputation baseline' },
    ],
    evaluationMethodology:
      'Values are AUROC (not accuracy) reproduced from Table 1 and Table 3 of the TeleMed-M3 repository README on the 15,000-record held-out synthetic test split.',
    limitations: [
      'Evaluated using synthetic cohorts. Clinical validation on real-world patient data remains future work.',
      'External peer review, acceptance, and publication have not occurred; current editorial status is Submitted · Editor Assigned.',
      'Synthetic AUROC reflects model discrimination on generated distributions and does not establish clinical sensitivity, specificity, or diagnostic efficacy.',
    ],
    disclosureNote:
      'Evaluated using synthetic cohorts. Clinical validation on real-world patient data remains future work.',
    technologies: [
      'CatBoost',
      'LightGBM',
      'Logistic Stacking',
      'TreeSHAP',
      'FAISS RAG',
    ],
    repositoryUrl: 'https://github.com/SWARANGUNDA/TeleMed-M3',
    authors:
      'Gunda Swaran (First-Listed Author), Kolipaka Vishal, Pagidipalli Sunny Kiran, Chikyala Medhansh Rao, Aitha Thadhagath Ram, and Dr. K. V. Rajani',
    institution: 'Department of Computer Science and Engineering, Keshav Memorial Institute of Technology, Hyderabad',
    featured: true,
  },
  {
    id: 'lumovita-manuscript',
    projectId: 'lumovita',
    shortTitle: 'LUMOVITA',
    fullTitle:
      'LUMOVITA: A Computational Multiphysics Framework for Adaptive Optical Dosimetry, Predictive Thermal Management, and Energy Optimization of Solar-Powered Multi-Wavelength LED Systems',
    cardCategory: 'Computational Multiphysics · Energy',
    researchIndex: '02 / COMPUTATIONAL ENGINEERING',
    shortResearchTitle: 'Multiphysics Simulation of Solar-Powered LED Systems',
    methodologyTags: [
      'Multiphysics Modelling',
      'Optical Dosimetry',
      'Thermal Simulation',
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
      alt: 'Exploded multi-wavelength LED module illustrating the optical cover, emitter array, simulation PCB, and finned heatsink of the LUMOVITA V3 computational virtual prototype',
      objectPosition: 'center center',
      objectFit: 'contain',
      desktopScale: 1.02,
      mobileScale: 1,
      hoverScale: 1.05,
      caption: 'Computational Model · Virtual Prototype',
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
      'Designing portable, solar-powered multi-wavelength LED illumination systems requires balancing coupled optical uniformity, thermal junction limits, constant-current driver constraints, and variable photovoltaic energy budgets before committing to physical fabrication.',
    researchQuestion:
      'How can a single parameterized multiphysics simulation framework couple optical dosimetry, predictive thermal management, electrical storage limits, and hourly solar energy dispatch to study system feasibility computationally?',
    cardSummary:
      'Investigating the interaction between optical delivery, thermal behaviour and energy consumption in solar-powered multi-wavelength LED systems through computational modelling.',
    abstractSummary:
      'Presents LUMOVITA V3.0, a reproducible computational research platform unifying 122 documented parameters across electrical/battery storage models, 6×6 multi-wavelength Lambertian optical optimization, 3-node predictive thermal ODE control, and hourly solar energy dispatch policies for Hyderabad (2024).',
    methodology: [
      'Centralized parameter registry (`config/parameters.json`) documenting 122 engineering parameters to maintain version consistency across models',
      'Electrical and battery modeling (`1S2P` lithium-ion storage, protection circuitry, and constant-current boost converter limits)',
      'Optical modeling and checkerboard optimization across a 6×6 Lambertian array (660 nm Red, 850 nm NIR, 451 nm Blue) with droop and fluence quadrature',
      'Dynamic 3-node thermal ODE modeling (`T_j`, `T_hs`, `T_air`) enforcing energy conservation with SLSQP receding-horizon predictive control',
      'Photovoltaic charging and energy-dispatch evaluation over 8,784 hourly irradiance records (Hyderabad, 2024)',
      'Interactive 8-page Streamlit virtual research laboratory executing parameterized simulations reproducibly',
    ],
    contributions: [
      'Resolves numerical and figure-version inconsistencies identified in the internal V2.0 scientific audit',
      'Couples optical, thermal, electrical, and solar-energy subsystems under one centralized 122-parameter registry',
      'Provides an open virtual prototype framework separating computational evaluation from future physical fabrication',
    ],
    individualContribution:
      'Author responsible for auditing V2.0 modeling discrepancies, architecting the V3.0 multiphysics simulation framework, implementing energy/thermal/optical coupling, building the virtual laboratory, and drafting the manuscript.',
    architecture: [
      {
        step: '01',
        label: 'Parameter Registry',
        detail: 'Centralized configuration (`config/parameters.json`) holding 122 documented parameters.',
      },
      {
        step: '02',
        label: 'Electrical & Battery',
        detail: 'Storage cell state, protection limits, and constant-current boost driver simulation.',
      },
      {
        step: '03',
        label: 'Optical Dosimetry',
        detail: '6×6 multi-wavelength Lambertian array optimization with temperature-dependent output droop.',
      },
      {
        step: '04',
        label: 'Predictive Thermal ODEs',
        detail: '3-node energy-conserving thermal model with receding-horizon SLSQP control.',
      },
      {
        step: '05',
        label: 'Energy Dispatch & Lab',
        detail: '8,784-hour solar policy comparison coupled to an interactive Streamlit virtual laboratory.',
      },
    ],
    verifiedResults: [
      { label: 'Parameter Registry', metric: 'Verified Count', value: '122 Parameters', context: 'LUMOVITA_V3/config/parameters.json' },
      { label: 'Optical Array Scope', metric: 'Simulation Grid', value: '6 × 6 LEDs', context: '660 nm · 850 nm · 451 nm Lambertian model' },
      { label: 'Solar Dispatch Horizon', metric: 'Time Series', value: '8,784 Hours', context: 'Hyderabad 2024 hourly simulation dataset' },
      { label: 'Optical Uniformity Note', metric: 'Simulation Output', value: 'CV 3.061%', context: 'Checkerboard optimization (virtual study)' },
    ],
    evaluationMethodology:
      'All results originate from reproducible Python simulations inside `LUMOVITA_V3/`. No physical V3.0 hardware measurements, biological assays, or clinical trials have been conducted.',
    limitations: [
      'LUMOVITA V3 is a computational research study. Physical fabrication, biological testing and clinical validation have not been performed for this version.',
      'The historical V1.0 (2025) qualitative physical LED demonstrator does not validate the V3.0 design or computational claims.',
      'External peer review, acceptance, and publication have not occurred; current editorial status is Submitted · With Editor.',
    ],
    disclosureNote:
      'LUMOVITA V3 is a computational research study. Physical fabrication, biological testing and clinical validation have not been performed for this version.',
    technologies: [
      'Python',
      'Scientific Computing',
      'Optical Modeling',
      'Thermal ODEs',
      'Energy Optimization',
    ],
    repositoryUrl: 'https://github.com/SWARANGUNDA/Lumovita',
    authors: 'Gunda Swaran',
    institution: 'Department of Computer Science and Engineering, Keshav Memorial Institute of Technology, Hyderabad',
    previewImage: '/images/projects/lumovita/lumovita-visual.png',
    previewImageAlt: 'Exploded multi-wavelength LED module render for the LUMOVITA V3 computational virtual prototype',
    featured: true,
  },
];
