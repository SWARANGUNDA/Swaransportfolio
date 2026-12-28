import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { Manuscript } from '../../types/portfolio';
import { TelemedResearchVisual } from './TelemedResearchVisual';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ResearchLightboxModalProps {
  manuscript: Manuscript | null;
  onClose: () => void;
  onExploreResearch: (manuscript: Manuscript) => void;
}

export const ResearchLightboxModal: React.FC<ResearchLightboxModalProps> = ({
  manuscript,
  onClose,
  onExploreResearch,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!manuscript) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [manuscript, onClose]);

  if (!manuscript) return null;

  const { visual } = manuscript;

  return (
    <AnimatePresence>
      <motion.div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="research-lightbox-title"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reducedMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="fixed inset-0 z-50 flex flex-col bg-[#05080D]/95 backdrop-blur-xl"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-white/10 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span style={{ color: manuscript.accentColor }} className="font-semibold uppercase">
                {manuscript.researchIndex}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 text-slate-200 text-[10px]">
                {visual.caption}
              </span>
            </div>
            <h2
              id="research-lightbox-title"
              className="font-editorial text-lg sm:text-xl font-bold text-white truncate mt-0.5"
            >
              {manuscript.shortTitle} — {manuscript.shortResearchTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreResearch(manuscript);
              }}
              className="hidden sm:inline-flex h-10 px-4 rounded-xl bg-lime-brand text-midnight font-sans font-bold text-xs items-center gap-1.5 hover:bg-lime-hover transition-colors cursor-pointer"
            >
              <span>Explore Research</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close research visualization"
              className="h-10 w-10 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/10 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center Stage */}
        <div
          className="flex-1 flex items-center justify-center p-4 sm:p-8 overflow-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <figure className="max-w-5xl w-full flex flex-col items-center gap-4">
            <div
              className="w-full rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center p-3 sm:p-6 min-h-[260px] sm:min-h-[420px]"
              style={{
                background: `radial-gradient(60% 70% at 50% 50%, ${manuscript.glowColor} 0%, #080C12 72%)`,
              }}
            >
              {visual.type === 'multimodal-routing' ? (
                <TelemedResearchVisual animate={!reducedMotion} isHovered />
              ) : (
                <img
                  src={visual.src}
                  alt={visual.alt}
                  width={visual.width}
                  height={visual.height}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              )}
            </div>
            <figcaption className="text-center text-xs sm:text-sm text-slate-300 font-sans max-w-2xl">
              {visual.caption} — {manuscript.journal} ({manuscript.submissionMonthYear}).
            </figcaption>
          </figure>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-3.5 border-t border-white/10 shrink-0 font-mono text-xs text-slate-400">
          <span>{manuscript.publicStatus}</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onExploreResearch(manuscript);
            }}
            className="sm:hidden h-9 px-3 rounded-lg bg-lime-brand text-midnight font-sans font-bold text-xs inline-flex items-center gap-1"
          >
            <span>Explore Research</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <span className="hidden sm:inline">Esc to close</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
