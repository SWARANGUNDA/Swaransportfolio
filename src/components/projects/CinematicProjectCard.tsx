import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { Project } from '../../types/portfolio';
import { projectVisualConfigs } from '../../data/projectVisuals';
import { ProjectAmbientGlow } from './ProjectAmbientGlow';
import { ProjectImageShowcase } from './ProjectImageShowcase';
import { ProjectTechnologyTags } from './ProjectTechnologyTags';
import { ProjectActions } from './ProjectActions';
import { useProjectParallax } from '../../hooks/useProjectParallax';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useViewportVisibility } from '../../hooks/useViewportVisibility';
import { isTouchDevice } from '../../animations/animationUtils';

interface CinematicProjectCardProps {
  project: Project;
  index: number;
  enableStickyStack: boolean;
  motionPaused: boolean;
  isFiltered?: boolean;
  onViewCaseStudy: (project: Project, triggerEl: HTMLButtonElement) => void;
  onExpandPreview: (project: Project, triggerEl: HTMLElement) => void;
  onOpenResearch?: (manuscriptId: string) => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const CinematicProjectCard = React.forwardRef<
  HTMLDivElement,
  CinematicProjectCardProps
>(function CinematicProjectCard(
  {
    project,
    index,
    enableStickyStack,
    motionPaused,
    isFiltered = false,
    onViewCaseStudy,
    onExpandPreview,
    onOpenResearch,
  },
  forwardedRef
) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const setWrapperRef = (node: HTMLDivElement | null) => {
    (wrapperRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };
  const reducedMotion = useReducedMotion();
  const touch = isTouchDevice();
  const isVisible = useViewportVisibility(cardRef, { threshold: 0.08, rootMargin: '80px 0px' });

  const [isHovered, setIsHovered] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);

  const visualConfig = projectVisualConfigs[project.id];
  const allowMotion = !reducedMotion && !motionPaused;
  const allowParallax = allowMotion && !touch;
  const allowIdleFloat = allowMotion && !touch;
  const allowSweep = allowMotion && !touch;

  const {
    x,
    y,
    rotateX,
    rotateY,
    glowX,
    glowY,
    spotlightBackground,
    handleMouseMove,
    handleMouseLeave: resetParallax,
  } = useProjectParallax(cardRef, {
    strength: visualConfig.parallaxStrength,
    disabled: !allowParallax,
  });

  // Scroll-linked subtle depth compression when sticky stacking is enabled
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });
  const stackScale = useTransform(scrollYProgress, [0, 1], [1, 0.968]);
  const stackOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  const handleEnter = () => {
    setIsHovered(true);
    if (allowSweep) setSweepKey((k) => k + 1);
  };

  const handleLeave = () => {
    setIsHovered(false);
    resetParallax();
  };

  const stickyWrapperStyle: React.CSSProperties | undefined = enableStickyStack
    ? {
        position: 'sticky',
        top: `${96 + Math.min(index, 4) * 14}px`,
        zIndex: 10 + index,
      }
    : undefined;

  const itemTransition = (delay: number) => ({
    duration: 0.56,
    delay,
    ease: EASE_OUT,
  });

  return (
    <div ref={setWrapperRef} style={stickyWrapperStyle} className="w-full">
      <motion.article
        ref={cardRef}
        style={
          {
            '--project-accent': visualConfig.accent,
            '--project-secondary': visualConfig.secondaryAccent,
            '--project-glow': visualConfig.glowColor,
            '--project-spotlight': visualConfig.spotlightColor,
            scale: enableStickyStack ? stackScale : undefined,
            opacity: enableStickyStack ? stackOpacity : undefined,
          } as React.CSSProperties
        }
        initial={reducedMotion || isFiltered ? false : { opacity: 0, y: 24, scale: 0.985 }}
        animate={reducedMotion || isFiltered ? { opacity: 1, y: 0, scale: 1 } : undefined}
        whileInView={reducedMotion || isFiltered ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className="project-showcase-card group relative isolate w-full rounded-[20px] sm:rounded-[26px] border overflow-hidden bg-[#0B1016] transition-transform duration-300 ease-out hover:-translate-y-[3px]"
      >
        {/* Background surface + ambient radial lighting + localized spotlight */}
        <ProjectAmbientGlow
          config={visualConfig}
          glowX={glowX}
          glowY={glowY}
          spotlightBackground={spotlightBackground}
          motionEnabled={allowParallax}
          isHovered={isHovered}
        />

        {/* Top-right expand full-screen preview control */}
        <button
          type="button"
          onClick={(e) => onExpandPreview(project, e.currentTarget)}
          aria-label={`Expand preview for ${project.shortTitle}`}
          title="Expand Preview"
          className="group/exp absolute top-4 right-4 sm:top-5 sm:right-5 z-30 h-10 w-10 rounded-full bg-[#080C12]/78 hover:bg-[#080C12]/95 border border-white/15 hover:border-white/40 text-white/85 hover:text-white inline-flex items-center justify-center backdrop-blur-md transition-all duration-200 hover:scale-105 cursor-pointer"
        >
          <Maximize2 className="w-4 h-4 transition-transform duration-200 group-hover/exp:scale-110" />
        </button>

        {/* Responsive Grid:
            Mobile order: 1. Category/Status -> 2. Title -> 3. Desc -> 4. Visual -> 5. Tech -> 6. Actions
            Desktop split: ~44% left content column, ~56% right cinematic visual */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[44%_56%] lg:grid-rows-[1fr_auto] items-stretch min-h-0 lg:min-h-[385px] xl:min-h-[410px]">
          {/* CONTENT TOP (Category, Title, Description) */}
          <div className="flex flex-col justify-end gap-3 sm:gap-4 px-5 pt-5 pb-3 sm:px-9 sm:pt-8 lg:pl-11 lg:pr-6 lg:pt-9 lg:pb-3 order-1 lg:col-start-1 lg:row-start-1">
            <motion.div
              initial={reducedMotion || isFiltered ? false : { opacity: 0, y: 10 }}
              animate={reducedMotion || isFiltered ? { opacity: 1, y: 0 } : undefined}
              whileInView={reducedMotion || isFiltered ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={itemTransition(0.08)}
              className="flex flex-wrap items-center gap-2.5 pr-12 lg:pr-0"
            >
              <span
                className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em]"
                style={{ color: visualConfig.accent }}
              >
                {project.cardCategory}
              </span>
              {project.cardStatus && (
                <span className="font-mono text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-full border border-white/12 bg-white/[0.04] text-slate-300">
                  {project.cardStatus}
                </span>
              )}
            </motion.div>

            <motion.h3
              initial={reducedMotion || isFiltered ? false : { opacity: 0, y: 14 }}
              animate={reducedMotion || isFiltered ? { opacity: 1, y: 0 } : undefined}
              whileInView={reducedMotion || isFiltered ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={itemTransition(0.14)}
              className="font-editorial font-bold text-white leading-[1.05]"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 3.15rem)',
                letterSpacing: '-0.035em',
              }}
            >
              {project.shortTitle}
            </motion.h3>

            <motion.p
              initial={reducedMotion || isFiltered ? false : { opacity: 0, y: 12 }}
              animate={reducedMotion || isFiltered ? { opacity: 1, y: 0 } : undefined}
              whileInView={reducedMotion || isFiltered ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={itemTransition(0.2)}
              className="font-sans text-[15px] sm:text-[16px] lg:text-[17px] text-slate-300 leading-[1.55] max-w-[430px]"
            >
              {project.cardDescription}
            </motion.p>

            {project.engineeringHighlight && (
              <p
                className="font-mono text-[11px] text-slate-400 tracking-wide"
                style={{ color: `color-mix(in srgb, ${visualConfig.accent} 78%, #E2E8F0)` }}
              >
                {project.engineeringHighlight}
              </p>
            )}
          </div>

          {/* RIGHT / MIDDLE CINEMATIC IMAGE */}
          <div className="relative flex flex-col lg:flex-row items-center justify-center order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:h-full lg:min-h-[385px] xl:min-h-[410px] px-3 sm:px-4 lg:px-0 lg:pr-4">
            <div className="relative w-full h-[210px] sm:h-[290px] lg:h-full flex items-center justify-center">
              <ProjectImageShowcase
                config={visualConfig}
                x={x}
                y={y}
                rotateX={rotateX}
                rotateY={rotateY}
                allowParallax={allowParallax}
                allowIdleFloat={allowIdleFloat}
                allowSweep={allowSweep}
                reducedMotion={reducedMotion}
                skipReveal={isFiltered}
                isVisible={isVisible}
                isHovered={isHovered}
                sweepKey={sweepKey}
                onOpenPreview={(el) => onExpandPreview(project, el)}
              />
            </div>

            {/* Subtle disclosure pill: cleanly below visual on mobile, overlaid bottom-right on desktop */}
            <span className="pointer-events-none mt-2 self-end mr-1 lg:mt-0 lg:mr-0 lg:absolute lg:bottom-3.5 lg:right-5 z-20 px-2.5 py-1 rounded-full bg-[#080C12]/80 border border-white/12 font-mono text-[10px] text-slate-300 backdrop-blur-sm">
              {visualConfig.visualLabel}
            </span>
          </div>

          {/* CONTENT BOTTOM (Tech Chips + CTA Actions) */}
          <div className="flex flex-col justify-start gap-4 px-5 pt-3 pb-5 sm:px-9 sm:pb-8 lg:pl-11 lg:pr-6 lg:pt-2 lg:pb-9 order-3 lg:col-start-1 lg:row-start-2">
            <motion.div
              initial={reducedMotion || isFiltered ? false : { opacity: 0, y: 10 }}
              animate={reducedMotion || isFiltered ? { opacity: 1, y: 0 } : undefined}
              whileInView={reducedMotion || isFiltered ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={itemTransition(0.25)}
            >
              <ProjectTechnologyTags technologies={project.visual.primaryTechnologies} />
            </motion.div>

            <motion.div
              initial={reducedMotion || isFiltered ? false : { opacity: 0, y: 10 }}
              animate={reducedMotion || isFiltered ? { opacity: 1, y: 0 } : undefined}
              whileInView={reducedMotion || isFiltered ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={itemTransition(0.3)}
            >
              <ProjectActions
                projectTitle={project.shortTitle}
                repositoryUrl={project.repositoryUrl}
                repositoryStatus={project.repositoryStatus}
                demoUrl={project.demoUrl}
                researchId={project.researchId}
                accentColor={visualConfig.accent}
                onViewCaseStudy={(el) => onViewCaseStudy(project, el)}
                onOpenResearch={onOpenResearch}
              />
            </motion.div>
          </div>
        </div>
      </motion.article>
    </div>
  );
});
