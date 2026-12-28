import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, FileText, Maximize2 } from 'lucide-react';
import { Manuscript } from '../../types/portfolio';
import { TelemedResearchVisual } from './TelemedResearchVisual';
import { isSafeExternalUrl } from '../../utils/links';
import { useMotionPreference } from '../../context/MotionContext';
import { useViewportVisibility } from '../../hooks/useViewportVisibility';
import { isTouchDevice } from '../../animations/animationUtils';

interface ResearchShowcaseCardProps {
  manuscript: Manuscript;
  onExploreResearch: (manuscript: Manuscript, triggerEl: HTMLElement) => void;
  onExpandVisual: (manuscript: Manuscript, triggerEl: HTMLElement) => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const ResearchShowcaseCard: React.FC<ResearchShowcaseCardProps> = ({
  manuscript,
  onExploreResearch,
  onExpandVisual,
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const { reducedMotion, allowMotion } = useMotionPreference();
  const isVisible = useViewportVisibility(cardRef, { threshold: 0.1, rootMargin: '80px 0px' });
  const touch = isTouchDevice();
  const [isHovered, setIsHovered] = useState(false);

  const allowParallax = allowMotion && !touch;
  const allowActiveEffects = allowMotion && isVisible;

  // Motion-value pointer parallax (±7px X, ±5px Y, ±1.4° tilt — visual layer only)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sx = useSpring(rawX, { stiffness: 100, damping: 24, mass: 0.65 });
  const sy = useSpring(rawY, { stiffness: 100, damping: 24, mass: 0.65 });

  const px = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const py = useTransform(sy, [-0.5, 0.5], [-5, 5]);
  const rotX = useTransform(sy, [-0.5, 0.5], [1.4, -1.4]);
  const rotY = useTransform(sx, [-0.5, 0.5], [-1.4, 1.4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!allowParallax || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const isEmerald = manuscript.accentTheme === 'emerald-cyan';
  const statusPillClass = isEmerald
    ? 'bg-emerald-500/12 border-emerald-400/35 text-emerald-300'
    : 'bg-violet-500/12 border-violet-400/35 text-violet-200';

  const { visual } = manuscript;
  const scaleDesktop = isHovered ? visual.hoverScale : visual.desktopScale;

  return (
    <motion.article
      ref={cardRef}
      style={
        {
          '--research-accent': manuscript.accentColor,
          '--research-secondary': manuscript.secondaryAccent,
          '--research-glow': manuscript.glowColor,
        } as React.CSSProperties
      }
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.68, ease: EASE_OUT }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="research-showcase-card group relative isolate w-full rounded-[22px] sm:rounded-[26px] border overflow-hidden bg-[#0B1016] transition-all duration-300 ease-out hover:-translate-y-1"
    >
      {/* Layer 1: Dark scientific surface base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(128deg, rgba(16,24,32,0.9) 0%, rgba(11,16,22,0.98) 54%, rgba(8,12,18,1) 100%)',
        }}
      />

      {/* Layer 2: Ambient project-specific scientific glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[6%] -top-[20%] w-[72%] h-[140%] rounded-full transition-opacity duration-500"
        style={{
          background: `radial-gradient(closest-side, ${manuscript.glowColor} 0%, ${manuscript.secondaryGlow} 46%, transparent 74%)`,
          opacity: isHovered ? 1 : 0.72,
        }}
      />

      {/* Layer 3: Subtle decorative engineering grid (LUMOVITA research card) */}
      {!isEmerald && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%] opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(251,191,36,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.05) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage: 'linear-gradient(to right, transparent 0%, black 28%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 28%, black 100%)',
          }}
        />
      )}

      {/* Expand visualization control (top-right) */}
      <button
        type="button"
        onClick={(e) => onExpandVisual(manuscript, e.currentTarget)}
        aria-label={`Expand research visualization for ${manuscript.shortTitle}`}
        title="Expand Visualization"
        className="group/exp absolute top-4 right-4 sm:top-5 sm:right-5 z-30 h-10 w-10 rounded-full bg-[#080C12]/80 hover:bg-[#080C12]/95 border border-white/15 hover:border-white/40 text-white/85 hover:text-white inline-flex items-center justify-center backdrop-blur-md transition-all duration-200 hover:scale-105 cursor-pointer"
      >
        <Maximize2 className="w-4 h-4 transition-transform duration-200 group-hover/exp:scale-110" />
      </button>

      {/* Responsive Split:
          Mobile order: 1. Category/Status -> 2. Title -> 3. Illustration -> 4. Desc/Tags/Journal/Actions
          Desktop split: 45% left text, 55% right visual */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[45%_55%] lg:grid-rows-[auto_1fr] items-stretch min-h-0 lg:min-h-[400px] xl:min-h-[425px]">
        {/* TOP LEFT: Index, Status, Name, Short Research Title */}
        <div className="flex flex-col justify-end gap-2.5 sm:gap-3 px-5 pt-5 pb-3 sm:px-9 sm:pt-8 lg:pl-11 lg:pr-6 lg:pt-10 lg:pb-2 order-1 lg:col-start-1 lg:row-start-1">
          <div className="flex flex-wrap items-center gap-2 pr-12 lg:pr-0">
            <span
              className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.09em]"
              style={{ color: manuscript.accentColor }}
            >
              {manuscript.researchIndex}
            </span>
          </div>

          <div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10px] sm:text-[11px] font-semibold ${statusPillClass}`}
            >
              <FileText className="w-3 h-3" aria-hidden="true" />
              <span>{manuscript.publicStatus}</span>
            </span>
          </div>

          <h3
            className="font-editorial font-bold text-white leading-[1.05] mt-0.5"
            style={{
              fontSize: 'clamp(1.75rem, 2.8vw, 2.85rem)',
              letterSpacing: '-0.035em',
            }}
          >
            {manuscript.shortTitle}
          </h3>

          <p className="font-sans text-sm sm:text-[15px] font-semibold text-slate-200 leading-snug max-w-[440px]">
            {manuscript.shortResearchTitle}
          </p>
        </div>

        {/* RIGHT / MIDDLE: Scientific Illustration */}
        <div className="relative flex flex-col lg:flex-row items-center justify-center order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 px-3 sm:px-5 lg:px-0 lg:pr-6 overflow-hidden">
          <button
            type="button"
            onClick={(e) => onExpandVisual(manuscript, e.currentTarget)}
            aria-label={`Open full-screen research visualization for ${manuscript.shortTitle}`}
            className="relative w-full h-[220px] sm:h-[300px] lg:h-full flex items-center justify-center cursor-zoom-in bg-transparent border-0 p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-cyan-400 rounded-2xl perspective-1200"
          >
            <motion.div
              style={
                allowParallax
                  ? { x: px, y: py, rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }
                  : undefined
              }
              initial={reducedMotion ? false : { opacity: 0, x: 20, scale: 0.97 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Subtle optical/thermal ambient pulse for LUMOVITA */}
              {!isEmerald && (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-[12%] rounded-full transition-opacity duration-700 ${
                    allowActiveEffects ? 'research-thermal-breathe' : ''
                  }`}
                  style={{
                    background:
                      'radial-gradient(closest-side, rgba(239,68,68,0.22) 0%, rgba(251,191,36,0.12) 48%, rgba(56,189,248,0.08) 72%, transparent 88%)',
                    opacity: isHovered ? 0.95 : 0.65,
                  }}
                />
              )}

              <div
                className="relative w-full h-full flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `scale(${scaleDesktop})`,
                }}
              >
                {visual.type === 'multimodal-routing' ? (
                  <TelemedResearchVisual
                    animate={allowActiveEffects}
                    isHovered={isHovered}
                  />
                ) : (
                  <picture className="relative w-full h-full flex items-center justify-center p-2 sm:p-4">
                    {visual.webpSrcSet && (
                      <source
                        type="image/webp"
                        srcSet={visual.webpSrcSet}
                        sizes={visual.sizes}
                      />
                    )}
                    <img
                      src={visual.src}
                      alt={visual.alt}
                      width={visual.width}
                      height={visual.height}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-contain select-none"
                      style={{
                        objectPosition: visual.objectPosition,
                        filter: 'drop-shadow(0 16px 32px rgba(249, 115, 22, 0.22))',
                      }}
                    />
                  </picture>
                )}
              </div>
            </motion.div>
          </button>

          {/* Discreet visualization disclosure — below image on mobile, bottom-right on desktop */}
          <span className="pointer-events-none mt-2 self-end mr-1 lg:mt-0 lg:mr-0 lg:absolute lg:bottom-4 lg:right-6 z-20 px-2.5 py-1 rounded-full bg-[#080C12]/80 border border-white/12 font-mono text-[10px] text-slate-300 backdrop-blur-sm">
            {visual.caption}
          </span>
        </div>

        {/* BOTTOM LEFT: Summary, Methodology Tags, Journal Info, Actions */}
        <div className="flex flex-col justify-start gap-4 px-5 pt-3 pb-6 sm:px-9 sm:pb-8 lg:pl-11 lg:pr-6 lg:pt-2 lg:pb-10 order-3 lg:col-start-1 lg:row-start-2">
          <p className="font-sans text-sm sm:text-[15px] text-slate-300 leading-[1.6] max-w-[440px]">
            {manuscript.cardSummary}
          </p>

          <ul className="flex flex-wrap items-center gap-2" aria-label="Research methodologies">
            {manuscript.methodologyTags.map((tag) => (
              <li
                key={tag}
                className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/12 font-sans text-xs font-medium text-slate-200"
              >
                {tag}
              </li>
            ))}
          </ul>

          {/* Compact Journal & Submission Metadata */}
          <div className="font-mono text-[11px] sm:text-xs text-slate-400 pt-1 space-y-0.5">
            <p>
              <span className="text-white font-semibold">{manuscript.journal}</span>
              <span className="mx-1.5 text-slate-500">·</span>
              <span>Submitted {manuscript.submissionDate}</span>
            </p>
            <p className="text-slate-400/90">
              Last documented status: {manuscript.statusDate}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={(e) => onExploreResearch(manuscript, e.currentTarget)}
              className="group/cta h-11 sm:h-12 px-5 sm:px-6 rounded-xl bg-lime-brand text-midnight font-sans font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-6px_rgba(216,255,88,0.42)] active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              <span>Explore Research</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-[2.5px] group-hover/cta:-translate-y-[2.5px]" />
            </button>

            {isSafeExternalUrl(manuscript.repositoryUrl) && (
              <a
                href={manuscript.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 sm:h-12 px-4 rounded-xl border border-white/15 bg-white/[0.04] hover:border-white/35 text-slate-200 hover:text-white font-mono text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Github className="w-4 h-4" style={{ color: manuscript.accentColor }} />
                <span>Research Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};
