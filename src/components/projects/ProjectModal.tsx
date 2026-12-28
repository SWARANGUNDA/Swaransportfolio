import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Share2,
  Check,
  AlertTriangle,
  Info,
  FileText,
  Lightbulb,
  Cpu,
  LineChart,
  Award,
} from 'lucide-react';
import { Project } from '../../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ProjectStatusBadge } from '../common/ProjectStatusBadge';
import { isSafeExternalUrl } from '../../utils/links';
import {
  HealthPrismMockup,
  RadcMockup,
  LumovitaMockup,
  SamvaadMockup,
  NutriSphereMockup,
} from './ProjectMockups';

interface ProjectModalProps {
  project: Project | null;
  totalProjects: number;
  onClose: () => void;
  onNavigateProject?: (direction: 'prev' | 'next') => void;
  onOpenResearch?: (manuscriptId: string) => void;
}

type ModalTab = 'overview' | 'architecture' | 'engineering' | 'results' | 'demo';

const TABS: { id: ModalTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'results', label: 'Results & Limitations' },
  { id: 'demo', label: 'Demo' },
];

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  totalProjects,
  onClose,
  onNavigateProject,
  onOpenResearch,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [archView, setArchView] = useState<'hardware' | 'computational'>('hardware');
  const [copiedLink, setCopiedLink] = useState(false);
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Reset tab & scroll body to top whenever project changes
  useEffect(() => {
    setActiveTab('overview');
    setArchView('hardware');
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  // Reset modal scroll container whenever switching tabs so headings stay visible
  useEffect(() => {
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  // Body scroll lock, Escape / Arrow keys, initial focus
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && onNavigateProject) {
        onNavigateProject('prev');
      } else if (e.key === 'ArrowRight' && onNavigateProject) {
        onNavigateProject('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigateProject]);

  if (!project) return null;

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}#project/${project.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: project.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2000);
      } catch {
        // Ignore clipboard denial
      }
    }
  };

  const renderVisual = () => {
    switch (project.id) {
      case 'healthprism':
        return <HealthPrismMockup />;
      case 'nutrisphere':
        return <NutriSphereMockup />;
      case 'samvaad':
        return <SamvaadMockup />;
      case 'radc':
        return <RadcMockup />;
      case 'lumovita':
        return <LumovitaMockup />;
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 md:p-6 bg-dark-950/90 backdrop-blur-lg"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-5xl bg-dark-900 border border-white/10 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden h-[96svh] sm:h-auto sm:max-h-[90svh] flex flex-col"
        >
          {/* Sticky Header */}
          <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-dark-950/95 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-white/10 text-white font-bold shrink-0">
                {project.number} / {String(totalProjects).padStart(2, '0')}
              </span>
              <span className="font-mono text-xs text-cyan-400 truncate hidden md:inline">
                {project.category}
              </span>
              <ProjectStatusBadge status={project.status} className="hidden sm:inline-flex" />
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {onNavigateProject && (
                <div className="hidden sm:flex items-center rounded-lg bg-dark-800 border border-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => onNavigateProject('prev')}
                    aria-label="Previous project"
                    className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateProject('next')}
                    aria-label="Next project"
                    className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleShare}
                className="h-9 px-3 rounded-lg border border-white/10 bg-dark-800 hover:bg-dark-700 text-xs font-mono text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
                aria-label="Copy link to this project case study"
              >
                {copiedLink ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Share2 className="w-3.5 h-3.5 text-cyan-400" />
                )}
                <span className="hidden sm:inline">{copiedLink ? 'Copied' : 'Share'}</span>
              </button>

              {isSafeExternalUrl(project.repositoryUrl) && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-3 rounded-lg border border-white/10 bg-dark-800 hover:bg-dark-700 text-xs font-mono text-slate-200 flex items-center gap-1.5 transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
              )}

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="h-9 w-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Clear Tab Bar */}
          <div
            role="tablist"
            aria-label="Case study sections"
            className="flex items-center gap-1.5 px-4 sm:px-6 py-2.5 border-b border-white/10 bg-dark-900 font-mono text-xs overflow-x-auto shrink-0"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-lime-brand text-dark-950 font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Scrollable Body */}
          <div
            ref={bodyScrollRef}
            className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8 text-slate-300 scroll-pt-6"
          >
            {/* Title Banner */}
            <header className="space-y-2 border-b border-white/10 pb-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                <ProjectStatusBadge status={project.status} />
                <span className="text-cyan-400 font-semibold">{project.badge}</span>
                <span>•</span>
                <span>{project.developmentPeriod}</span>
                <span>•</span>
                <span>Role: {project.role}</span>
              </div>
              <h2
                id="project-modal-title"
                className="font-editorial text-2xl sm:text-3xl font-bold text-white"
              >
                {project.shortTitle}
              </h2>
              {project.title !== project.shortTitle && (
                <p className="text-sm sm:text-base font-medium text-slate-200 leading-snug max-w-[70ch]">
                  {project.title}
                </p>
              )}
              {project.subtitle && project.subtitle !== project.title && (
                <p className="text-xs sm:text-sm font-mono text-cyan-400 leading-relaxed max-w-[70ch]">
                  {project.subtitle}
                </p>
              )}
            </header>

            {/* OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-editorial text-lg font-bold text-white">Overview</h3>
                  {project.overviewParagraphs && project.overviewParagraphs.length > 0 ? (
                    <div className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[72ch]">
                      {project.overviewParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[72ch]">
                      {project.overview}
                    </p>
                  )}
                </div>

                {project.engineeringJourney && project.engineeringJourney.length > 0 && (
                  <div className="p-5 rounded-xl bg-dark-950/80 border border-amber-400/20 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-amber-300 font-semibold">
                        From Prototype to Research
                      </h4>
                      <span className="font-mono text-[10px] text-slate-400">
                        Connected Engineering Journey
                      </span>
                    </div>

                    <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4">
                      {/* Horizontal connector line on desktop */}
                      <span
                        aria-hidden="true"
                        className="hidden md:block absolute top-5 left-6 right-6 h-px bg-gradient-to-r from-amber-400/40 via-cyan-400/40 to-emerald-400/40 pointer-events-none"
                      />
                      {/* Vertical connector line on mobile */}
                      <span
                        aria-hidden="true"
                        className="md:hidden absolute left-[19px] top-6 bottom-6 w-px bg-gradient-to-b from-amber-400/40 via-cyan-400/40 to-emerald-400/40 pointer-events-none"
                      />

                      {project.engineeringJourney.map((m, idx) => {
                        const JourneyIcon =
                          m.icon === 'Lightbulb'
                            ? Lightbulb
                            : m.icon === 'Cpu'
                            ? Cpu
                            : m.icon === 'LineChart'
                            ? LineChart
                            : FileText;
                        return (
                          <motion.div
                            key={m.step}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.06 }}
                            className="relative flex md:flex-col items-start gap-3 md:gap-2.5"
                          >
                            <span className="relative z-10 w-10 h-10 rounded-xl bg-dark-900 border border-amber-400/35 flex items-center justify-center text-amber-300 shrink-0">
                              <JourneyIcon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div className="space-y-1">
                              <span className="font-mono text-[10px] text-amber-300/90 font-semibold block">
                                MILESTONE {m.step}
                              </span>
                              <h5 className="font-editorial text-sm font-bold text-white leading-snug">
                                {m.title}
                              </h5>
                              <p className="text-xs text-slate-300 leading-relaxed">
                                {m.description}
                              </p>
                              {m.detail && (
                                <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-dark-900 border border-white/12 font-mono text-[10px] text-lime-brand">
                                  {m.detail}
                                </span>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-dark-950/80 border border-white/10 space-y-2">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                      Problem
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.problemStatement}
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-dark-950/80 border border-white/10 space-y-2">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                      Solution
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.proposedSolution}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-dark-950/70 border border-white/10 space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-lime-brand font-semibold">
                    My Individual Contribution
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {project.swaranContribution.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.developmentApproach && (
                  <div
                    className={`p-5 rounded-xl border space-y-1.5 ${
                      project.developmentApproach.isAiAssisted
                        ? 'bg-violet-500/5 border-violet-400/25'
                        : 'bg-dark-950/70 border-white/10'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="uppercase tracking-wider text-slate-400 font-semibold">
                        Development Approach
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border font-semibold ${
                          project.developmentApproach.isAiAssisted
                            ? 'bg-violet-500/12 border-violet-400/35 text-violet-300'
                            : 'bg-cyan-500/10 border-cyan-400/30 text-cyan-400'
                        }`}
                      >
                        {project.developmentApproach.label}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed max-w-[72ch]">
                      {project.developmentApproach.description}
                    </p>
                  </div>
                )}

                {project.versionHistory && project.versionHistory.length > 0 && (
                  <div className="p-5 rounded-xl bg-dark-950/70 border border-white/10 space-y-2.5">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                      Project Evolution
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-300">
                      {project.versionHistory.map((v) => (
                        <li key={v.version} className="leading-relaxed">
                          <strong className="text-white font-mono text-xs mr-2">{v.version}</strong>
                          <span>{v.summary}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.researchId && onOpenResearch && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenResearch(project.researchId!);
                    }}
                    className="h-10 px-4 rounded-xl bg-dark-800 border border-cyan-400/35 hover:border-cyan-400 text-xs font-mono text-cyan-400 inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View Related Research Manuscript</span>
                  </button>
                )}

                <div className="space-y-2">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-slate-200 font-semibold">
                      Project Technology Stack
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Technologies and frameworks used in the implementation of this project.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-dark-800 border border-white/10 text-xs font-mono text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ARCHITECTURE */}
            {activeTab === 'architecture' && (
              <div className="space-y-6">
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[72ch]">
                  {project.architecture.overview}
                </p>

                {project.physicalHardwareView && (
                  <div
                    role="tablist"
                    aria-label="Engineering architecture view"
                    className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-dark-950 border border-white/10 font-mono text-xs"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={archView === 'hardware'}
                      onClick={() => setArchView('hardware')}
                      className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                        archView === 'hardware'
                          ? 'bg-lime-brand text-dark-950 font-bold'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      Physical Hardware
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={archView === 'computational'}
                      onClick={() => setArchView('computational')}
                      className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                        archView === 'computational'
                          ? 'bg-lime-brand text-dark-950 font-bold'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      Computational Framework
                    </button>
                  </div>
                )}

                {project.physicalHardwareView && archView === 'hardware' ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-dark-950/85 border border-emerald-400/25 flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{project.physicalHardwareView.summary}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {project.physicalHardwareView.components.map((item) => (
                        <div
                          key={item.component}
                          className="p-5 rounded-xl bg-dark-950/80 border border-white/10 space-y-1.5"
                        >
                          <h4 className="font-editorial text-sm font-bold text-white">
                            {item.component}
                          </h4>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {item.function}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs font-mono text-slate-400 leading-relaxed">
                      {project.physicalHardwareView.note}
                    </p>
                  </div>
                ) : (
                  <>
                    <ArchitectureDiagram
                      nodes={project.architecture.pipelineNodes}
                      accentColor={project.accentColor}
                      projectNumber={project.number}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {project.architecture.layers.map((layer) => (
                        <div
                          key={layer.name}
                          className="p-5 rounded-xl bg-dark-950/80 border border-white/10 space-y-2.5"
                        >
                          <h4 className="font-editorial text-sm font-bold text-white">
                            {layer.name}
                          </h4>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {layer.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {layer.tech.map((t) => (
                              <span
                                key={t}
                                className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-cyan-400 border border-white/10"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* ENGINEERING */}
            {activeTab === 'engineering' && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-editorial text-lg font-bold text-white">
                    Key Engineering Decisions
                  </h3>
                  <div className="space-y-3">
                    {project.engineeringDecisions.map((d, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl bg-dark-950/80 border border-white/10 space-y-1.5"
                      >
                        <h4 className="font-semibold text-sm text-white">{d.decision}</h4>
                        <p className="text-sm text-slate-300 leading-relaxed">{d.rationale}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-editorial text-lg font-bold text-white">
                    Technical Challenges &amp; Solutions
                  </h3>
                  <div className="space-y-3">
                    {project.technicalChallenges.map((c, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl bg-dark-950/80 border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4"
                      >
                        <div>
                          <span className="font-mono text-xs text-amber-400 uppercase block mb-1">
                            Challenge
                          </span>
                          <p className="text-sm text-white font-medium">{c.challenge}</p>
                        </div>
                        <div>
                          <span className="font-mono text-xs text-emerald-400 uppercase block mb-1">
                            Approach
                          </span>
                          <p className="text-sm text-slate-300 leading-relaxed">{c.solution}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-dark-950/70 border border-emerald-400/25 space-y-2">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                      Implemented
                    </h4>
                    <ul className="space-y-1.5 text-sm text-slate-300">
                      {project.implementationNotes.implemented.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-5 rounded-xl bg-dark-950/70 border border-white/10 space-y-2">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Planned / In Progress
                    </h4>
                    <ul className="space-y-1.5 text-sm text-slate-300">
                      {[...(project.implementationNotes.inProgress ?? []), ...(project.implementationNotes.planned ?? [])].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-cyan-400 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* RESULTS & LIMITATIONS */}
            {activeTab === 'results' && (
              <div className="space-y-6">
                {project.evaluationSummary ? (
                  <>
                    <div className="space-y-1">
                      <h3 className="font-editorial text-lg font-bold text-white">
                        {project.id === 'healthprism'
                          ? 'Research Configuration & Evaluation'
                          : 'Evaluation & Verification Summary'}
                      </h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {project.evaluationSummary.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-4 rounded-xl bg-dark-950/80 border border-white/10"
                        >
                          <span className="font-mono text-[11px] text-slate-400 uppercase block">
                            {m.label}
                          </span>
                          <span className="font-editorial text-lg font-bold text-white block mt-1">
                            {m.value}
                          </span>
                          {m.note && (
                            <span className="font-mono text-[10px] text-cyan-400 block mt-0.5">
                              {m.note}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {project.dualResults && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-5 rounded-xl bg-dark-950/80 border border-emerald-400/25 space-y-2.5">
                          <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Physical Engineering</span>
                          </h4>
                          <ul className="space-y-1.5 text-sm text-slate-300">
                            {project.dualResults.physical.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-5 rounded-xl bg-dark-950/80 border border-cyan-400/25 space-y-2.5">
                          <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
                            <LineChart className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Computational Research</span>
                          </h4>
                          <ul className="space-y-1.5 text-sm text-slate-300">
                            {project.dualResults.computational.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <div className="p-5 rounded-xl bg-dark-950/80 border border-white/10 space-y-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                        Evaluation Methodology
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {project.evaluationSummary.methodology}
                      </p>
                    </div>

                    <div className="p-5 rounded-xl bg-amber-500/5 border border-amber-400/25 space-y-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-amber-400 font-semibold flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Known Limitations</span>
                      </h4>
                      <ul className="space-y-1.5 text-sm text-slate-300">
                        {project.evaluationSummary.limitations.map((lim, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-amber-400">•</span>
                            <span>{lim}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-slate-300">
                    Evaluation benchmarks are in progress. Check the repository for updates.
                  </p>
                )}

                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Future Work
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-300">
                    {project.futureImprovements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-lime-brand">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* DEMO */}
            {activeTab === 'demo' && (
              <div className="space-y-6">
                {project.demoNotice && (
                  <div className="p-4 rounded-xl bg-dark-950/90 border border-cyan-400/25 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <Info className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{project.demoNotice}</span>
                  </div>
                )}

                <div className="rounded-2xl overflow-hidden">{renderVisual()}</div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {isSafeExternalUrl(project.repositoryUrl) ? (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-11 px-5 rounded-xl bg-lime-brand text-dark-950 font-mono font-bold text-xs inline-flex items-center gap-2 hover:bg-lime-hover transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Open Source Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="h-11 px-4 rounded-xl bg-dark-800 border border-white/10 font-mono text-xs text-slate-300 inline-flex items-center">
                      {project.repositoryStatus}
                    </span>
                  )}
                  {isSafeExternalUrl(project.demoUrl) &&
                    project.demoUrl !== project.repositoryUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-11 px-5 rounded-xl bg-dark-800 border border-emerald-400/35 text-emerald-400 font-mono font-semibold text-xs inline-flex items-center gap-2 hover:bg-dark-700 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Open Live Demo</span>
                      </a>
                    )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
