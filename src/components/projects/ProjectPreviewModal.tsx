import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  ArrowUpRight,
} from 'lucide-react';
import { Project } from '../../types/portfolio';
import { projectVisualConfigs } from '../../data/projectVisuals';
import { ProjectStatusBadge } from '../common/ProjectStatusBadge';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProjectPreviewModalProps {
  project: Project | null;
  totalProjects: number;
  currentIndex: number;
  onClose: () => void;
  onNavigateProject: (direction: 'prev' | 'next') => void;
  onOpenCaseStudy: (project: Project) => void;
}

export const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({
  project,
  totalProjects,
  currentIndex,
  onClose,
  onNavigateProject,
  onOpenCaseStudy,
}) => {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setZoomed(false);
  }, [project?.id]);

  // Body scroll lock, initial focus, Escape/Arrow navigation, and simple focus trap
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && totalProjects > 1) {
        onNavigateProject('prev');
      } else if (e.key === 'ArrowRight' && totalProjects > 1) {
        onNavigateProject('next');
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
  }, [project, totalProjects, onClose, onNavigateProject]);

  if (!project) return null;

  const config = projectVisualConfigs[project.id];
  const imgSrc = config?.image || project.previewImage || '';
  const imgAlt = config?.alt || project.previewImageAlt || `${project.shortTitle} visual preview`;
  const disclosure = config?.visualLabel || project.visual.visualLabel || 'Illustrative Preview';
  const accent = config?.accent || project.visual.accent;

  return (
    <AnimatePresence>
      <motion.div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-modal-title"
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
              <span style={{ color: accent }} className="font-semibold uppercase">
                {project.cardCategory}
              </span>
              <ProjectStatusBadge status={project.status} />
              <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 text-slate-200 text-[10px]">
                {disclosure}
              </span>
            </div>
            <h2
              id="preview-modal-title"
              className="font-editorial text-lg sm:text-xl font-bold text-white truncate mt-0.5"
            >
              {project.shortTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Reset zoom' : 'Zoom image'}
              className="h-10 w-10 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/10 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCaseStudy(project);
              }}
              className="hidden sm:inline-flex h-10 px-4 rounded-xl bg-lime-brand text-midnight font-sans font-bold text-xs items-center gap-1.5 hover:bg-lime-hover transition-colors cursor-pointer"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close visual preview"
              className="h-10 w-10 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/10 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center High-Resolution Original Stage */}
        <div
          className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-auto"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || totalProjects <= 1) return;
            const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (delta > 50) onNavigateProject('prev');
            else if (delta < -50) onNavigateProject('next');
            touchStartX.current = null;
          }}
        >
          {totalProjects > 1 && (
            <button
              type="button"
              onClick={() => onNavigateProject('prev')}
              aria-label="Previous project visual"
              className="hidden sm:flex absolute left-5 z-10 h-11 w-11 rounded-full bg-dark-900/90 border border-white/15 text-white hover:border-lime-brand/60 items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <motion.figure
            key={project.id}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl w-full flex flex-col items-center gap-3"
          >
            <div
              className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-[#080C12] flex items-center justify-center p-2 sm:p-4"
              style={{
                background: config?.transparent
                  ? `radial-gradient(60% 70% at 50% 50%, ${config.glowColor} 0%, #080C12 72%)`
                  : '#080C12',
              }}
            >
              <img
                src={imgSrc}
                alt={imgAlt}
                width={config?.width || 1672}
                height={config?.height || 941}
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[70vh] w-auto max-w-full object-contain transition-transform duration-300 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              />
            </div>
            <figcaption className="text-center text-xs sm:text-sm text-slate-300 font-sans max-w-2xl">
              {disclosure} — {project.cardDescription}
            </figcaption>
          </motion.figure>

          {totalProjects > 1 && (
            <button
              type="button"
              onClick={() => onNavigateProject('next')}
              aria-label="Next project visual"
              className="hidden sm:flex absolute right-5 z-10 h-11 w-11 rounded-full bg-dark-900/90 border border-white/15 text-white hover:border-lime-brand/60 items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Bottom Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-3.5 border-t border-white/10 shrink-0 font-mono text-xs text-slate-400">
          <span>
            {currentIndex + 1} / {totalProjects} · {disclosure}
          </span>
          <div className="flex items-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={() => onNavigateProject('prev')}
              className="h-9 px-3 rounded-lg border border-white/15 text-white"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => onNavigateProject('next')}
              className="h-9 px-3 rounded-lg border border-white/15 text-white"
            >
              Next
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCaseStudy(project);
              }}
              className="h-9 px-3 rounded-lg bg-lime-brand text-midnight font-sans font-bold text-xs inline-flex items-center gap-1"
            >
              <span>Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="hidden sm:inline">Esc to close · Arrow keys to navigate</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
