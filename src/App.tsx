import React, { useState, useEffect, useCallback, useRef, Suspense, lazy } from 'react';
import { Preloader } from './components/loader/Preloader';
import { CustomCursor } from './components/common/CustomCursor';
import { ScrollProgress } from './components/common/ScrollProgress';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { MotionProvider } from './context/MotionContext';
import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './components/home/HeroSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { ResearchSection } from './components/research/ResearchSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { AboutSection } from './components/about/AboutSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/footer/Footer';
import { NotFound } from './components/common/NotFound';

const ResumeModal = lazy(() =>
  import('./components/resume/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);

const CommandPalette = lazy(() =>
  import('./components/navigation/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [is404, setIs404] = useState(false);
  const [externalProjectId, setExternalProjectId] = useState<string | null>(null);
  const [externalManuscriptId, setExternalManuscriptId] = useState<string | null>(null);
  const lastFocusedBeforePalette = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sync404 = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      setIs404(hash === '#404' || path === '/404');
    };

    sync404();
    window.addEventListener('hashchange', sync404);
    window.addEventListener('popstate', sync404);
    return () => {
      window.removeEventListener('hashchange', sync404);
      window.removeEventListener('popstate', sync404);
    };
  }, []);

  // Single global Ctrl+K / Cmd+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const target = e.target as HTMLElement | null;
        const isTyping =
          target?.tagName === 'INPUT' ||
          target?.tagName === 'TEXTAREA' ||
          target?.isContentEditable;
        if (isTyping && !isCommandPaletteOpen) return;

        e.preventDefault();
        setIsCommandPaletteOpen((prev) => {
          if (!prev) {
            lastFocusedBeforePalette.current = document.activeElement as HTMLElement | null;
          }
          return !prev;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen]);

  const closeCommandPalette = useCallback(() => {
    setIsCommandPaletteOpen(false);
    window.requestAnimationFrame(() => {
      lastFocusedBeforePalette.current?.focus?.();
    });
  }, []);

  const openProjectById = useCallback((projectId: string) => {
    setExternalProjectId(projectId);
  }, []);

  const clearExternalProject = useCallback(() => {
    setExternalProjectId(null);
  }, []);

  const openResearchById = useCallback((manuscriptId: string) => {
    setExternalManuscriptId(manuscriptId);
  }, []);

  const clearExternalManuscript = useCallback(() => {
    setExternalManuscriptId(null);
  }, []);

  if (is404) {
    return (
      <NotFound
        onReturnHome={() => {
          window.history.replaceState(null, '', '/');
          setIs404(false);
        }}
      />
    );
  }

  return (
    <MotionProvider>
    <ErrorBoundary fullPage>
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-lime-brand focus:text-dark-950 focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to content
      </a>

      {loading && <Preloader onComplete={() => setLoading(false)} />}

      <CustomCursor />
      <ScrollProgress />

      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenCommandPalette={() => {
          lastFocusedBeforePalette.current = document.activeElement as HTMLElement | null;
          setIsCommandPaletteOpen(true);
        }}
      />

      {/* Information Architecture */}
      <main
        id="main-content"
        className="relative bg-midnight text-txt-primary min-h-screen"
      >
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
        <ProjectsSection
          externalSelectedProjectId={externalProjectId}
          onClearExternalSelection={clearExternalProject}
          onOpenResearch={openResearchById}
        />
        <ResearchSection
          onOpenProject={openProjectById}
          externalSelectedManuscriptId={externalManuscriptId}
          onClearExternalManuscript={clearExternalManuscript}
        />
        <SkillsSection onOpenProject={openProjectById} />
        <ExperienceSection
          onOpenProject={openProjectById}
          onOpenResearch={openResearchById}
        />
        <AboutSection
          onOpenProject={openProjectById}
          onOpenResume={() => setIsResumeOpen(true)}
        />
        <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      <Footer />

      {isResumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
        </Suspense>
      )}

      {isCommandPaletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            isOpen={isCommandPaletteOpen}
            onClose={closeCommandPalette}
            onSelectProject={openProjectById}
            onSelectResearch={openResearchById}
            onOpenResume={() => setIsResumeOpen(true)}
          />
        </Suspense>
      )}
    </ErrorBoundary>
    </MotionProvider>
  );
};

export default App;
