import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, FileDown } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { fadeUpVariants } from '../../animations/heroVariants';

interface HeroActionsProps {
  onOpenResume: () => void;
  onExploreWork: () => void;
  onConnect: () => void;
}

export const HeroActions: React.FC<HeroActionsProps> = ({
  onOpenResume,
  onExploreWork,
  onConnect,
}) => {
  const { personal, site } = portfolioData;

  return (
    <div className="text-left z-[25] max-w-[740px]">
      {/* Eyebrow & Availability */}
      <motion.div
        variants={fadeUpVariants}
        className="flex flex-wrap items-center gap-2.5"
      >
        <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-cyan-400 font-semibold">
          {personal.eyebrow}
        </span>
        {personal.availability.isAvailable && (
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-900/90 border border-emerald-400/30 text-xs font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{personal.availability.status}</span>
          </span>
        )}
      </motion.div>

      {/* Primary Headline (Compact 3-line target on desktop) */}
      <motion.h1
        variants={fadeUpVariants}
        className="mt-5 sm:mt-6 font-editorial font-bold"
        style={{
          fontSize: 'clamp(1.85rem, 3.85vw, 3.85rem)',
          lineHeight: 1.08,
          letterSpacing: '-0.035em',
          textWrap: 'balance',
        }}
      >
        <span className="block text-white">{personal.heroHeadlineLine1}</span>
        <span className="block text-lime-brand text-glow-lime mt-1.5">
          {personal.heroHeadlineLine2}
        </span>
      </motion.h1>

      {/* Supporting Description */}
      <motion.p
        variants={fadeUpVariants}
        className="mt-5 sm:mt-6 font-sans text-base sm:text-[17px] lg:text-[18px] text-slate-300 leading-[1.6] max-w-[600px]"
      >
        {personal.heroSubheadline}
      </motion.p>

      {/* Primary, Secondary, and Tertiary CTAs */}
      <motion.div
        variants={fadeUpVariants}
        className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5"
      >
        <button
          type="button"
          onClick={onExploreWork}
          className="h-[50px] px-6 rounded-full bg-lime-brand text-dark-950 font-mono font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:bg-lime-hover transition-colors cursor-pointer"
        >
          <span>Explore My Work</span>
          <ArrowDown className="w-4 h-4" />
        </button>

        {site.resumeEnabled && (
          <button
            type="button"
            onClick={onOpenResume}
            className="h-[50px] px-6 rounded-full bg-dark-900/90 border border-white/15 text-white hover:border-cyan-400/60 hover:text-cyan-400 font-mono font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Download Resume</span>
          </button>
        )}

        <button
          type="button"
          onClick={onConnect}
          className="h-[50px] px-3 text-slate-300 hover:text-cyan-400 font-mono font-semibold text-xs sm:text-sm inline-flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Let&apos;s Connect</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </motion.div>

      {/* Concise Technical Interests */}
      <motion.div
        variants={fadeUpVariants}
        className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-slate-400"
      >
        {personal.heroInterests.map((interest, idx) => (
          <React.Fragment key={interest}>
            <span className="text-slate-300">{interest}</span>
            {idx < personal.heroInterests.length - 1 && (
              <span className="text-cyan-400/60" aria-hidden="true">
                •
              </span>
            )}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
