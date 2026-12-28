import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { FlaskConical, Pause, Play } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { Manuscript } from '../../types/portfolio';
import { ResearchShowcaseCard } from './ResearchShowcaseCard';
import { useMotionPreference } from '../../context/MotionContext';

const ResearchModal = lazy(() =>
  import('./ResearchModal').then((m) => ({ default: m.ResearchModal }))
);

const ResearchLightboxModal = lazy(() =>
  import('./ResearchLightboxModal').then((m) => ({ default: m.ResearchLightboxModal }))
);

interface ResearchSectionProps {
  onOpenProject?: (projectId: string) => void;
  externalSelectedManuscriptId?: string | null;
  onClearExternalManuscript?: () => void;
}

const findManuscriptByKey = (manuscripts: Manuscript[], key: string): Manuscript | undefined =>
  manuscripts.find(
    (m) =>
      m.id === key ||
      m.projectId === key ||
      `${m.id}-manuscript` === key
  );

export const ResearchSection: React.FC<ResearchSectionProps> = ({
  onOpenProject,
  externalSelectedManuscriptId,
  onClearExternalManuscript,
}) => {
  const { manuscripts, researchInterests } = portfolioData;
  const { reducedMotion, motionPaused, toggleMotionPaused } = useMotionPreference();

  const [selectedManuscript, setSelectedManuscript] = useState<Manuscript | null>(null);
  const [lightboxManuscript, setLightboxManuscript] = useState<Manuscript | null>(null);
  const savedScrollYRef = useRef<number>(0);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const submittedCount = manuscripts.length;
  const domainGroupCount = new Set(manuscripts.map((m) => m.primaryDomainGroup)).size;

  // External open triggers (Project card "Related Research", ProjectModal cross-link)
  useEffect(() => {
    if (!externalSelectedManuscriptId) return;
    const found = findManuscriptByKey(manuscripts, externalSelectedManuscriptId);
    if (found) {
      savedScrollYRef.current = window.scrollY;
      setSelectedManuscript(found);
      window.history.pushState(null, '', `#research/${found.id}`);
    }
    onClearExternalManuscript?.();
  }, [externalSelectedManuscriptId, manuscripts, onClearExternalManuscript]);

  // Direct #research/<slug> deep links and browser Back/Forward
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#research/')) {
        const key = hash.replace('#research/', '');
        const found = findManuscriptByKey(manuscripts, key);
        if (found) {
          setSelectedManuscript(found);
          if (key !== found.id) {
            window.history.replaceState(null, '', `#research/${found.id}`);
          }
          return;
        }
      }
      setSelectedManuscript(null);
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, [manuscripts]);

  const openManuscript = (m: Manuscript, triggerEl?: HTMLElement | null) => {
    savedScrollYRef.current = window.scrollY;
    lastTriggerRef.current = triggerEl ?? null;
    setLightboxManuscript(null);
    setSelectedManuscript(m);
    window.history.pushState(null, '', `#research/${m.id}`);
  };

  const closeManuscript = () => {
    const restoreY = savedScrollYRef.current;
    const triggerEl = lastTriggerRef.current;
    setSelectedManuscript(null);
    if (window.location.hash.startsWith('#research/')) {
      window.history.replaceState(null, '', '#research');
    }
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: restoreY, behavior: 'instant' as ScrollBehavior });
      triggerEl?.focus?.();
    });
  };

  const openLightbox = (m: Manuscript, triggerEl: HTMLElement) => {
    savedScrollYRef.current = window.scrollY;
    lastTriggerRef.current = triggerEl;
    setLightboxManuscript(m);
  };

  const closeLightbox = () => {
    const triggerEl = lastTriggerRef.current;
    setLightboxManuscript(null);
    window.requestAnimationFrame(() => {
      triggerEl?.focus?.();
    });
  };

  const navigateManuscript = (direction: 'prev' | 'next') => {
    if (!selectedManuscript) return;
    const idx = manuscripts.findIndex((m) => m.id === selectedManuscript.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % manuscripts.length
        : (idx - 1 + manuscripts.length) % manuscripts.length;
    const next = manuscripts[nextIdx];
    setSelectedManuscript(next);
    window.history.replaceState(null, '', `#research/${next.id}`);
  };

  return (
    <section id="research" className="relative py-16 sm:py-24 bg-[#080B10]">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 relative z-10 space-y-10">
        {/* Clean Header aligned with Selected Work */}
        <div className="space-y-4">
          <div className="space-y-2">
            <span className="font-mono text-xs sm:text-[13px] tracking-[0.14em] text-lime-brand uppercase font-semibold block">
              RESEARCH / MANUSCRIPTS
            </span>
            <h2
              className="font-editorial font-bold text-white leading-[1.05]"
              style={{
                fontSize: 'clamp(2.4rem, 4vw, 4rem)',
                letterSpacing: '-0.04em',
              }}
            >
              Research &amp; Manuscripts<span className="text-lime-brand">.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
              Exploring explainable machine learning and computational engineering through interdisciplinary research, modelling and experimentation.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Compact honest summary (NO publication counts) */}
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="px-3.5 py-1.5 rounded-full bg-dark-900 border border-white/12 text-slate-200">
                <strong className="text-white">{submittedCount}</strong> Submitted Manuscripts
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-dark-900 border border-white/12 text-slate-200">
                <strong className="text-white">{domainGroupCount}</strong> Research Domains
              </span>
            </div>

            {!reducedMotion && (
              <button
                type="button"
                aria-pressed={motionPaused}
                onClick={toggleMotionPaused}
                className="projects-motion-toggle h-9 px-3.5 rounded-full border border-white/15 bg-transparent hover:border-white/35 text-slate-300 hover:text-white font-mono text-[11px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                title={motionPaused ? 'Resume decorative motion' : 'Pause decorative motion'}
              >
                {motionPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                <span>{motionPaused ? 'Resume motion' : 'Pause motion'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Two Full-Width Horizontal Cinematic Research Cards */}
        <div className="flex flex-col gap-7 sm:gap-8">
          {manuscripts.map((m) => (
            <ResearchShowcaseCard
              key={m.id}
              manuscript={m}
              onExploreResearch={openManuscript}
              onExpandVisual={openLightbox}
            />
          ))}
        </div>

        {/* Compact Research Interests (strictly separated from submitted manuscripts) */}
        <div className="pt-2 space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <FlaskConical className="w-3.5 h-3.5 text-cyan-400" />
            <span>Research Interests</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {researchInterests.map((interest) => (
              <span
                key={interest.id}
                className="px-3 py-1.5 rounded-xl bg-dark-900 border border-white/10 font-mono text-xs text-slate-200"
                title={interest.summary}
              >
                {interest.title}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Lazy-loaded Full-Screen Visualization Lightbox */}
      {lightboxManuscript && (
        <Suspense fallback={null}>
          <ResearchLightboxModal
            manuscript={lightboxManuscript}
            onClose={closeLightbox}
            onExploreResearch={(m) => openManuscript(m)}
          />
        </Suspense>
      )}

      {/* Lazy-loaded Research Manuscript Modal */}
      {selectedManuscript && (
        <Suspense fallback={null}>
          <ResearchModal
            manuscript={selectedManuscript}
            totalManuscripts={manuscripts.length}
            onClose={closeManuscript}
            onNavigate={navigateManuscript}
            onOpenProject={onOpenProject}
          />
        </Suspense>
      )}
    </section>
  );
};
