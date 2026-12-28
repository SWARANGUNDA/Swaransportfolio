export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectDecision {
  decision: string;
  rationale: string;
}

export type ArchitectureNodeStatus =
  | 'Implemented'
  | 'Software Implementation'
  | 'Simulated'
  | 'Computationally Evaluated'
  | 'Research Prototype'
  | 'Experimental'
  | 'In Development'
  | 'Planned';

export interface ArchitectureNode {
  step: string;
  name: string;
  role: string;
  details: string;
  tech: string[];
  status: ArchitectureNodeStatus;
}

export type ProjectStatus = 'Completed' | 'In Development';

export type ProjectCategory =
  | 'AI / Healthcare'
  | 'Healthcare AI / Machine Learning / Generative AI'
  | 'Full-Stack Product'
  | 'Full-Stack Engineering / SaaS'
  | 'Full-Stack Web'
  | 'Full-Stack Web Development'
  | 'Cybersecurity / NLP'
  | 'Cybersecurity / Machine Learning / Natural Language Processing'
  | 'Computational Simulation'
  | 'Computational Engineering / Scientific Computing';

export type ProjectFilterCategory =
  | 'All'
  | 'AI / ML'
  | 'Full-Stack'
  | 'Research'
  | 'Engineering';

export type ProjectVisualType =
  | 'healthprism'
  | 'nutrisphere'
  | 'samvaad'
  | 'lumovita'
  | 'radc';

export type ProjectVisualKind =
  | 'screenshot'
  | 'illustration'
  | 'conceptual-render'
  | 'simulation'
  | 'interactive';

export interface ProjectPreviewImage {
  src: string;
  alt: string;
  caption?: string;
  disclosureLabel: string;
}

export interface ProjectVisualConfig {
  type: ProjectVisualType;
  accent: string;
  secondaryAccent: string;
  glow: string;
  asset?: string;
  fallbackAsset?: string;
  visualLabel?: string;
  visualKind: ProjectVisualKind;
  previewImages?: ProjectPreviewImage[];
  primaryTechnologies: string[];
  enableParallax?: boolean;
  enableAnimation?: boolean;
}

export interface ProjectVersionNote {
  version: string;
  summary: string;
}

export interface ProjectDevelopmentApproach {
  label: string;
  description: string;
  isAiAssisted?: boolean;
}

export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  cardCategory: string;
  cardDescription: string;
  cardStatus: string;
  filterCategories: Exclude<ProjectFilterCategory, 'All'>[];
  visual: ProjectVisualConfig;
  category: ProjectCategory;
  badge: string;
  role: string;
  featured: boolean;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  targetAudience: string;
  motivation: string;
  proposedSolution: string;
  versionHistory?: ProjectVersionNote[];
  architecture: {
    overview: string;
    layers: { name: string; description: string; tech: string[] }[];
    pipelineNodes?: ArchitectureNode[];
  };
  technologies: string[];
  keyFeatures: string[];
  swaranContribution: string[];
  developmentApproach?: ProjectDevelopmentApproach;
  technicalChallenges: ProjectChallenge[];
  engineeringDecisions: ProjectDecision[];
  implementationNotes: {
    implemented: string[];
    inProgress?: string[];
    planned?: string[];
  };
  evaluationSummary?: {
    metrics: { label: string; value: string; note?: string }[];
    methodology: string;
    limitations: string[];
  };
  demoNotice?: string;
  mockupIsIllustrative?: boolean;
  previewImage?: string;
  previewImageAlt?: string;
  futureImprovements: string[];
  repositoryUrl?: string;
  repositoryStatus: string;
  demoUrl?: string;
  demoStatus?: string;
  researchId?: string;
  engineeringHighlight?: string;
  developmentPeriod: string;
  status: ProjectStatus;
  accentColor: string;
  metricsOrHighlights: { label: string; value: string }[];
}

export type SkillEvidenceLabel =
  | 'Applied in Projects'
  | 'Research Experience'
  | 'Academic Experience'
  | 'Currently Learning';

export interface SkillItem {
  name: string;
  evidence: SkillEvidenceLabel;
  projectIds: string[];
  includePortfolio?: boolean;
}

export interface SkillGroup {
  id: string;
  number: string;
  category: string;
  description: string;
  skills: SkillItem[];
}

export type MilestoneType =
  | 'Education'
  | 'Research & Development'
  | 'Research'
  | 'Product Development'
  | 'Award'
  | 'Certification';

export interface ResearchMilestoneNote {
  summary: string;
  editorialStatus: string;
}

export interface MilestoneItem {
  id: string;
  period: string;
  dateNote?: string;
  type: MilestoneType;
  categories: Exclude<MilestoneType, 'Certification'>[];
  title: string;
  organization: string;
  location: string;
  description: string;
  contribution?: string;
  researchMilestone?: ResearchMilestoneNote;
  tags: string[];
  isCurrent?: boolean;
  isPrimary?: boolean;
  projectId?: string;
  researchId?: string;
  linkUrl?: string;
  linkLabel?: string;
}

export type EditorialStatus =
  | 'In Preparation'
  | 'Submitted'
  | 'Editor Assigned'
  | 'With Editor'
  | 'Under Review'
  | 'Revision Requested'
  | 'Accepted'
  | 'Published'
  | 'Withdrawn';

export interface ManuscriptArchitectureStep {
  step: string;
  label: string;
  detail: string;
}

export interface ManuscriptResultRow {
  label: string;
  metric: string;
  value: string;
  context: string;
}

export interface Manuscript {
  id: string;
  projectId: string;
  shortTitle: string;
  fullTitle: string;
  cardCategory: string;
  researchIndex: string;
  shortResearchTitle: string;
  methodologyTags: string[];
  accentTheme: 'emerald-cyan' | 'violet-amber';
  accentColor: string;
  secondaryAccent: string;
  glowColor: string;
  secondaryGlow: string;
  visual: {
    type: 'multimodal-routing' | 'lumovita-multiphysics';
    src?: string;
    webpSrcSet?: string;
    sizes?: string;
    width?: number;
    height?: number;
    alt: string;
    objectPosition: string;
    objectFit: 'contain' | 'cover';
    desktopScale: number;
    mobileScale: number;
    hoverScale: number;
    caption: string;
    visualizationType: string;
  };
  journal: string;
  submissionDate: string;
  submissionMonthYear: string;
  statusDate: string;
  editorialStatus: EditorialStatus;
  publicStatus: string;
  primaryDomainGroup: string;
  researchDomain: string[];
  researchProblem: string;
  researchQuestion: string;
  cardSummary: string;
  abstractSummary: string;
  methodology: string[];
  contributions: string[];
  individualContribution: string;
  architecture: ManuscriptArchitectureStep[];
  verifiedResults: ManuscriptResultRow[];
  evaluationMethodology: string;
  limitations: string[];
  disclosureNote: string;
  technologies: string[];
  repositoryUrl?: string;
  preprintUrl?: string;
  publicationUrl?: string;
  doi?: string;
  authors: string;
  institution: string;
  previewImage?: string;
  previewImageAlt?: string;
  featured: boolean;
}

export interface ResearchInterest {
  id: string;
  title: string;
  domain: string;
  summary: string;
  methods: string[];
  relatedProjectId?: string;
}

export interface SiteConfig {
  siteUrl: string;
  contactEndpoint: string;
  contactEnabled: boolean;
  resumeEnabled: boolean;
  resumePdfUrl: string;
  lightThemeEnabled: boolean;
}

export interface PortfolioConfig {
  site: SiteConfig;
  personal: {
    name: string;
    initials: string;
    avatarUrl: string;
    eyebrow: string;
    heroHeadlineLine1: string;
    heroHeadlineLine2: string;
    heroSubheadline: string;
    heroInterests: string[];
    availability: {
      isAvailable: boolean;
      status: string;
      remoteStatus: string;
      detail: string;
    };
    aboutParagraphs: string[];
    beyondCode: {
      title: string;
      items: { title: string; description: string; icon: string }[];
    };
    education: {
      degree: string;
      field: string;
      institution: string;
      institutionShort: string;
      cohort?: string;
      location: string;
      cgpa: string;
      cgpaScale: string;
      period: string;
      expectedGraduation: string;
      previousEducation: {
        level: string;
        institution: string;
        period: string;
        score: string;
        location: string;
      };
    };
    contact: {
      email: string;
      github: string;
      linkedin: string;
      location: string;
      timezone: string;
    };
  };
  navigation: { label: string; href: string }[];
  projects: Project[];
  milestones: MilestoneItem[];
  manuscripts: Manuscript[];
  researchInterests: ResearchInterest[];
}
