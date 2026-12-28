import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { Project, ProjectFilterCategory } from '../../types/portfolio';
import { ProjectFilters } from './ProjectFilters';
import { CinematicProjectCard } from './CinematicProjectCard';
import { useMotionPreference } from '../../context/MotionContext';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

const ProjectPreviewModal = lazy(() =>
  import('./ProjectPreviewModal').then((m) => ({ default: m.ProjectPreviewModal }))
);

const FILTER_CATEGORIES: ProjectFilterCategory[] = [
  'All',
  'AI / ML',
  'Full-Stack',
  'Research',
  'Engineering',
];

const PROJECT_ALIASES: Record<string, string> = {
  'telemed-m3': 'healthprism',
  svh360: 'nutrisphere',
  'svh-360': 'nutrisphere',
  srdc: 'radc',
};

const resolveProjectByKey = (projects: Project[], rawKey: string): Project | undefined => {
  const normalized = PROJECT_ALIASES[rawKey] ?? rawKey;
  return projects.find((p) => p.slug === normalized || p.id === normalized);
};

interface ProjectsSectionProps {
  externalSelectedProjectId?: string | null;
  onClearExternalSelection?: () => void;
  onOpenResearch?: (manuscriptId: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  externalSelectedProjectId,
  onClearExternalSelection,
  onOpenResearch,
}) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [enableStickyStack, setEnableStickyStack] = useState(false);
  const { reducedMotion, motionPaused, toggleMotionPaused } = useMotionPreference();

  const savedScrollYRef = useRef<number>(0);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // Enable subtle sticky stacking only on tall desktop screens with motion enabled & unfiltered list
  useEffect(() => {
    const evaluate = () => {
      const eligible =
        window.innerWidth >= 1024 &&
        window.innerHeight >= 760 &&
        !reducedMotion &&
        !motionPaused &&
        activeFilter === 'All';
      setEnableStickyStack(eligible);
    };
    evaluate();
    window.addEventListener('resize', evaluate, { passive: true });
    return () => window.removeEventListener('resize', evaluate);
  }, [activeFilter, reducedMotion, motionPaused]);

  // External open trigger (CommandPalette, Skills, ResearchModal)
  useEffect(() => {
    if (!externalSelectedProjectId) return;
    const found = resolveProjectByKey(portfolioData.projects, externalSelectedProjectId);
    if (found) {
      savedScrollYRef.current = window.scrollY;
      setSelectedProject(found);
      window.history.pushState(null, '', `#project/${found.slug}`);
    }
    onClearExternalSelection?.();
  }, [externalSelectedProjectId, onClearExternalSelection]);

  // Direct #project/<slug> deep links (+ backward-compatible aliases) + Back/Forward support
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const rawSlug = hash.replace('#project/', '');
        const found = resolveProjectByKey(portfolioData.projects, rawSlug);
        if (found) {
          setSelectedProject(found);
          if (rawSlug !== found.slug) {
            window.history.replaceState(null, '', `#project/${found.slug}`);
          }
          return;
        }
      }
      setSelectedProject(null);
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const openCaseStudy = (project: Project, triggerEl?: HTMLElement | null) => {
    savedScrollYRef.current = window.scrollY;
    if (triggerEl) lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
    window.history.pushState(null, '', `#project/${project.slug}`);
  };

  const closeCaseStudy = () => {
    const restoreY = savedScrollYRef.current;
    const triggerEl = lastTriggerRef.current;
    setSelectedProject(null);

    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', '#projects');
    }

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: restoreY, behavior: 'instant' as ScrollBehavior });
      triggerEl?.focus?.();
    });
  };

  const openPreview = (project: Project, triggerEl: HTMLElement) => {
    savedScrollYRef.current = window.scrollY;
    lastTriggerRef.current = triggerEl;
    setPreviewProject(project);
  };

  const closePreview = () => {
    const triggerEl = lastTriggerRef.current;
    setPreviewProject(null);
    window.requestAnimationFrame(() => {
      triggerEl?.focus?.();
    });
  };

  const navigatePreview = (direction: 'prev' | 'next') => {
    if (!previewProject) return;
    const idx = portfolioData.projects.findIndex((p) => p.id === previewProject.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % portfolioData.projects.length
        : (idx - 1 + portfolioData.projects.length) % portfolioData.projects.length;
    setPreviewProject(portfolioData.projects[nextIdx]);
  };

  const navigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const idx = portfolioData.projects.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % portfolioData.projects.length
        : (idx - 1 + portfolioData.projects.length) % portfolioData.projects.length;
    const next = portfolioData.projects[nextIdx];
    setSelectedProject(next);
    window.history.replaceState(null, '', `#project/${next.slug}`);
  };

  const filteredProjects =
    activeFilter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.filterCategories.includes(activeFilter));

  const totalProjects = portfolioData.projects.length;
  const completedCount = portfolioData.projects.filter((p) => p.status === 'Completed').length;
  const inDevCount = portfolioData.projects.filter((p) => p.status === 'In Development').length;
  const submittedManuscriptsCount = portfolioData.manuscripts.length;

  return (
    <section id="projects" className="relative py-16 sm:py-24 bg-[#080B10]">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Clean Header aligned with cards */}
        <div className="space-y-4 mb-8 sm:mb-10">
          <div className="space-y-2">
            <span className="font-mono text-xs sm:text-[13px] tracking-[0.14em] text-lime-brand uppercase font-semibold block">
              02 / PROJECTS
            </span>
            <h2
              className="font-editorial font-bold text-white leading-[1.05]"
              style={{
                fontSize: 'clamp(2.4rem, 4vw, 4rem)',
                letterSpacing: '-0.04em',
              }}
            >
              Selected Work<span className="text-lime-brand">.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl">
              A selection of software products, applied AI research and computational engineering projects.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px] sm:text-xs">
              <span className="px-3 py-1 rounded-full bg-dark-900 border border-white/12 text-slate-200">
                <strong className="text-white">{totalProjects}</strong> Engineering Projects
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-400">
                <strong className="font-bold">{completedCount}</strong> Completed
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300">
                <strong className="font-bold">{inDevCount}</strong> In Development
              </span>
              <span className="px-3 py-1 rounded-full bg-dark-900 border border-white/12 text-slate-200">
                <strong className="text-white">{submittedManuscriptsCount}</strong> Submitted Manuscripts
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <ProjectFilters
              categories={FILTER_CATEGORIES}
              activeCategory={activeFilter}
              onSelectCategory={(cat) => {
                setHasFiltered(true);
                setActiveFilter(cat);
              }}
            />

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

        {/* Ordered Cinematic Horizontal Showcase Cards */}
        <motion.div
          key={activeFilter}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-col ${enableStickyStack ? 'gap-9 sm:gap-11 pb-10' : 'gap-7 sm:gap-9'}`}
        >
          {filteredProjects.map((project, index) => (
            <CinematicProjectCard
              key={project.id}
              project={project}
              index={index}
              enableStickyStack={enableStickyStack}
              motionPaused={motionPaused}
              isFiltered={hasFiltered}
              onViewCaseStudy={openCaseStudy}
              onExpandPreview={openPreview}
              onOpenResearch={onOpenResearch}
            />
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="py-12 text-center font-mono text-sm text-slate-400">
            No projects match the selected category.
          </p>
        )}
      </div>

      {/* Lazy-loaded Full-Screen Visual Preview Modal */}
      {previewProject && (
        <Suspense fallback={null}>
          <ProjectPreviewModal
            project={previewProject}
            totalProjects={portfolioData.projects.length}
            currentIndex={Math.max(
              0,
              portfolioData.projects.findIndex((p) => p.id === previewProject.id)
            )}
            onClose={closePreview}
            onNavigateProject={navigatePreview}
            onOpenCaseStudy={(proj) => openCaseStudy(proj)}
          />
        </Suspense>
      )}

      {/* Lazy-loaded Existing Case Study Modal */}
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            totalProjects={portfolioData.projects.length}
            onClose={closeCaseStudy}
            onNavigateProject={navigateProject}
            onOpenResearch={onOpenResearch}
          />
        </Suspense>
      )}
    </section>
  );
};
