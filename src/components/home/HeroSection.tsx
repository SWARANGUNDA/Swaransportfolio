import React, { useRef, useState, useEffect, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { HeroPortrait } from './HeroPortrait';
import { HeroActions } from './HeroActions';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { heroContainerVariants } from '../../animations/heroVariants';
import { initHeroScrollChoreography } from '../../animations/scrollAnimations';
import { isTouchDevice, prefersReducedMotion } from '../../animations/animationUtils';

const DigitalWave = lazy(() =>
  import('./DigitalWave').then((m) => ({ default: m.DigitalWave }))
);

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mountWave, setMountWave] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMountWave(true));
    const cleanupScroll = initHeroScrollChoreography();
    return () => {
      window.cancelAnimationFrame(id);
      cleanupScroll?.();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouchDevice() || prefersReducedMotion() || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setMousePos({ x: (x - 0.5) * 2, y: (y - 0.5) * 2 });
    sectionRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    sectionRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] w-full bg-midnight overflow-x-clip flex flex-col justify-center pt-20 sm:pt-24 pb-8 sm:pb-10"
    >
      {/* Subtle Ambient Background Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-1/4 left-8 w-[380px] h-[380px] bg-cyan-500/6 rounded-full blur-[150px]" />
        <div className="absolute top-1/3 right-12 w-[420px] h-[420px] bg-emerald-500/6 rounded-full blur-[160px]" />
        <div className="hero-mouse-spotlight absolute inset-0" />
      </div>

      {/* Single Primary Background Effect: Lazy-loaded Three.js WebGL Digital Wave */}
      {mountWave && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <DigitalWave mousePos={mousePos} className="z-[2]" />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* Left readability scrim lowers wave brightness behind headline, description, and CTAs */}
      <div
        aria-hidden="true"
        className="hero-text-scrim hidden lg:block absolute inset-y-0 left-0 w-[62%] pointer-events-none z-[5]"
      />

      {/* Balanced Desktop Split: Compact Vertical Framing */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        <motion.div
          variants={heroContainerVariants}
          initial={prefersReducedMotion() ? 'visible' : 'hidden'}
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6"
        >
          <div className="lg:col-span-7 order-2 lg:order-1 z-[25] min-w-0">
            <HeroActions
              onOpenResume={onOpenResume}
              onExploreWork={() => scrollToSection('#projects')}
              onConnect={() => scrollToSection('#contact')}
            />
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 z-[15] flex items-center justify-center min-w-0">
            <HeroPortrait />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
