export type ProjectSweepType = 'none' | 'glass' | 'metallic' | 'scan';

export interface ProjectImageVisualConfig {
  id: string;
  image: string;
  webpSrcSet: string;
  sizes: string;
  alt: string;
  width: number;
  height: number;
  accent: string;
  secondaryAccent: string;
  tertiaryAccent?: string;
  glowColor: string;
  secondaryGlow: string;
  spotlightColor: string;
  dropShadow: string;
  imageScale: number;
  hoverScale: number;
  objectPosition: string;
  floatDistance: number;
  floatDuration: number;
  parallaxStrength: number;
  transparent: boolean;
  visualLabel: string;
  sweepType: ProjectSweepType;
  maskClass?: string;
  streamOverlay?: boolean;
  ledCoreGlow?: boolean;
}

const DEFAULT_SIZES = '(max-width: 1023px) 100vw, 800px';

export const projectVisualConfigs: Record<string, ProjectImageVisualConfig> = {
  healthprism: {
    id: 'healthprism',
    image: '/images/projects/telemed/telemed-visual.png',
    webpSrcSet: [
      '/images/projects/telemed/telemed-visual-480.webp 480w',
      '/images/projects/telemed/telemed-visual-768.webp 768w',
      '/images/projects/telemed/telemed-visual-1024.webp 1024w',
      '/images/projects/telemed/telemed-visual-1440.webp 1440w',
    ].join(', '),
    sizes: DEFAULT_SIZES,
    alt: 'Conceptual cyan neural visualization with three converging data streams representing !healthprism multimodal healthcare decision support',
    width: 1672,
    height: 941,
    accent: '#21E6D2',
    secondaryAccent: '#00BFA6',
    glowColor: 'rgba(33, 230, 210, 0.17)',
    secondaryGlow: 'rgba(0, 191, 166, 0.11)',
    spotlightColor: 'rgba(33, 230, 210, 0.09)',
    dropShadow: 'drop-shadow(0 16px 32px rgba(0, 191, 166, 0.24))',
    imageScale: 1.0,
    hoverScale: 1.045,
    objectPosition: 'center center',
    floatDistance: 6,
    floatDuration: 7,
    parallaxStrength: 1.0,
    transparent: true,
    visualLabel: 'Conceptual AI Visualization',
    sweepType: 'none',
    streamOverlay: true,
  },

  nutrisphere: {
    id: 'nutrisphere',
    image: '/images/projects/nutrisphere/nutrisphere-visual.jpg',
    webpSrcSet: [
      '/images/projects/nutrisphere/nutrisphere-visual-480.webp 480w',
      '/images/projects/nutrisphere/nutrisphere-visual-768.webp 768w',
      '/images/projects/nutrisphere/nutrisphere-visual-1024.webp 1024w',
      '/images/projects/nutrisphere/nutrisphere-visual-1440.webp 1440w',
    ].join(', '),
    sizes: DEFAULT_SIZES,
    alt: 'Illustrative dark-mode laptop and smartphone interface showcasing NutriSphere nutrition and wellness management software',
    width: 1672,
    height: 941,
    accent: '#A3F635',
    secondaryAccent: '#35E6B0',
    glowColor: 'rgba(163, 246, 53, 0.13)',
    secondaryGlow: 'rgba(53, 230, 176, 0.09)',
    spotlightColor: 'rgba(163, 246, 53, 0.08)',
    dropShadow: 'none',
    imageScale: 1.0,
    hoverScale: 1.035,
    objectPosition: 'right center',
    floatDistance: 3.5,
    floatDuration: 8,
    parallaxStrength: 0.72,
    transparent: false,
    visualLabel: 'Illustrative Product Interface',
    sweepType: 'glass',
    maskClass: 'project-blend-nutrisphere',
  },

  samvaad: {
    id: 'samvaad',
    image: '/images/projects/samvaad/samvaad-visual.jpg',
    webpSrcSet: [
      '/images/projects/samvaad/samvaad-visual-480.webp 480w',
      '/images/projects/samvaad/samvaad-visual-768.webp 768w',
      '/images/projects/samvaad/samvaad-visual-1024.webp 1024w',
      '/images/projects/samvaad/samvaad-visual-1440.webp 1440w',
    ].join(', '),
    sizes: DEFAULT_SIZES,
    alt: 'Illustrative trio of smartphones displaying the SAMVAAD branding screen, social feed, and group chat interface',
    width: 1672,
    height: 941,
    accent: '#C084FC',
    secondaryAccent: '#EC4899',
    glowColor: 'rgba(192, 132, 252, 0.18)',
    secondaryGlow: 'rgba(236, 72, 153, 0.13)',
    spotlightColor: 'rgba(192, 132, 252, 0.09)',
    dropShadow: 'none',
    imageScale: 1.0,
    hoverScale: 1.04,
    objectPosition: 'center center',
    floatDistance: 4.5,
    floatDuration: 8,
    parallaxStrength: 0.85,
    transparent: false,
    visualLabel: 'Illustrative Product Interface',
    sweepType: 'glass',
    maskClass: 'project-blend-samvaad',
  },

  lumovita: {
    id: 'lumovita',
    image: '/images/projects/lumovita/lumovita-visual.png',
    webpSrcSet: [
      '/images/projects/lumovita/lumovita-visual-480.webp 480w',
      '/images/projects/lumovita/lumovita-visual-768.webp 768w',
      '/images/projects/lumovita/lumovita-visual-1024.webp 1024w',
      '/images/projects/lumovita/lumovita-visual-1440.webp 1440w',
    ].join(', '),
    sizes: DEFAULT_SIZES,
    alt: 'Conceptual exploded-view render of the LUMOVITA optical cover, multi-wavelength LED array, circuit board, and finned heatsink',
    width: 1672,
    height: 941,
    accent: '#FBBF24',
    secondaryAccent: '#F97316',
    tertiaryAccent: '#EF4444',
    glowColor: 'rgba(249, 115, 22, 0.17)',
    secondaryGlow: 'rgba(239, 68, 68, 0.13)',
    spotlightColor: 'rgba(251, 191, 36, 0.09)',
    dropShadow: 'drop-shadow(0 18px 34px rgba(249, 115, 22, 0.22))',
    imageScale: 1.02,
    hoverScale: 1.06,
    objectPosition: 'center center',
    floatDistance: 5,
    floatDuration: 8,
    parallaxStrength: 0.9,
    transparent: true,
    visualLabel: 'Conceptual Render · Virtual Prototype',
    sweepType: 'metallic',
    ledCoreGlow: true,
  },

  radc: {
    id: 'radc',
    image: '/images/projects/srdc/srdc-visual.png',
    webpSrcSet: [
      '/images/projects/srdc/srdc-visual-480.webp 480w',
      '/images/projects/srdc/srdc-visual-768.webp 768w',
      '/images/projects/srdc/srdc-visual-1024.webp 1024w',
      '/images/projects/srdc/srdc-visual-1440.webp 1440w',
    ].join(', '),
    sizes: DEFAULT_SIZES,
    alt: 'Conceptual glowing blue digital shield and padlock with particle trails representing RADC cybersecurity research',
    width: 1672,
    height: 941,
    accent: '#38BDF8',
    secondaryAccent: '#2563EB',
    tertiaryAccent: '#22D3EE',
    glowColor: 'rgba(56, 189, 248, 0.18)',
    secondaryGlow: 'rgba(37, 99, 235, 0.14)',
    spotlightColor: 'rgba(56, 189, 248, 0.09)',
    dropShadow: 'drop-shadow(0 16px 32px rgba(37, 99, 235, 0.28))',
    imageScale: 1.02,
    hoverScale: 1.065,
    objectPosition: 'center center',
    floatDistance: 5.5,
    floatDuration: 7,
    parallaxStrength: 0.92,
    transparent: true,
    visualLabel: 'Conceptual Security Visualization',
    sweepType: 'scan',
  },
};
