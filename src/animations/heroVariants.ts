import { Variants } from 'framer-motion';
import { TRANSITION_EASE } from './motionConfig';

export const containerStaggerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0,
    },
  },
};

export const heroContainerVariants = containerStaggerVariants;

export const textMaskVariants: Variants = {
  hidden: { opacity: 0.01, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: TRANSITION_EASE.cinematic,
    },
  },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0.01, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: TRANSITION_EASE.cinematic,
    },
  },
};

export const portraitContainerVariants: Variants = {
  hidden: { opacity: 0.01, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: TRANSITION_EASE.cinematic,
    },
  },
};

export const redHaloVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: TRANSITION_EASE.cinematic },
  },
};

export const orbitalRingVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: TRANSITION_EASE.cinematic },
  },
};

export const floatingBadgeVariants = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay, ease: TRANSITION_EASE.cinematic },
  },
});
