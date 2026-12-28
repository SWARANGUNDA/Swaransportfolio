import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  AlertTriangle,
  FileText,
  FolderGit2,
  CheckCircle2,
} from 'lucide-react';
import { Manuscript } from '../../types/portfolio';
import { isSafeExternalUrl } from '../../utils/links';

interface ResearchModalProps {
  manuscript: Manuscript | null;
  totalManuscripts: number;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  onOpenProject?: (projectId: string) => void;
}

type ResearchTab = 'overview' | 'methodology' | 'architecture' | 'evaluation' | 'details';

const TABS: { id: ResearchTab; label: string }[] = [
  { id: 'overview', label: '01. Overview' },
  { id: 'methodology', label: '02. Methodology' },
  { id: 'architecture', label: '03. Research Architecture' },
  { id: 'evaluation', label: '04. Evaluation & Limitations' },
  { id: 'details', label: '05. Manuscript Details' },
];

export const ResearchModal: React.FC<ResearchModalProps> = ({
  manuscript,
  totalManuscripts,
  onClose,
  onNavigate,
  onOpenProject,
}) => {
  const [activeTab, setActiveTab] = useState<ResearchTab>('overview');
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setActiveTab('overview');
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [manuscript?.id]);

  // Reset scroll container to top whenever switching research tabs
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [activeTab]);

  useEffect(() => {
    if (!manuscript) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && onNavigate) onNavigate('prev');
      else if (e.key === 'ArrowRight' && onNavigate) onNavigate('next');
    };

    window.addEventListener('keydown', onKeyDown);
    const crossLinkLabel =
    manuscript.projectId === 'healthprism'
      ? 'Explore !healthprism ↗'
      : 'View Engineering Case Study ↗';

  return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [manuscript, onClose, onNavigate]);

  if (!manuscript) return null;

  const isEmerald = manuscript.accentTheme === 'emerald-cyan';
  const accentText = isEmerald ? 'text-emerald-400' : 'text-violet-300';
  const statusBadge = isEmerald
    ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-400'
    : 'bg-violet-500/10 border-violet-400/35 text-violet-300';

  const crossLinkLabel =
    manuscript.projectId === 'healthprism'
      ? 'Explore !healthprism ↗'
      : 'View Engineering Case Study ↗';

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="research-modal-title"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 md:p-6 bg-dark-950/90 backdrop-blur-lg"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.22 }}
          className="relative w-full max-w-5xl bg-dark-900 border border-white/10 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden h-[96svh] sm:h-auto sm:max-h-[90svh] flex flex-col"
        >
          {/* Sticky Header */}
          <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-dark-950/95 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <FileText className={`w-4 h-4 shrink-0 ${accentText}`} />
              <span className="font-mono text-xs font-bold text-white truncate">
                {manuscript.shortTitle} · {manuscript.journal}
              </span>
              <span className={`hidden sm:inline-flex px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-semibold ${statusBadge}`}>
                {manuscript.publicStatus}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {onNavigate && totalManuscripts > 1 && (
                <div className="hidden sm:flex items-center rounded-lg bg-dark-800 border border-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('prev')}
                    aria-label="Previous manuscript"
                    className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('next')}
                    aria-label="Next manuscript"
                    className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {isSafeExternalUrl(manuscript.repositoryUrl) && (
                <a
                  href={manuscript.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-3 rounded-lg border border-white/10 bg-dark-800 hover:bg-dark-700 text-xs font-mono text-slate-200 inline-flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="hidden sm:inline">Research Code</span>
                </a>
              )}

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close research details"
                className="h-9 w-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div
            role="tablist"
            aria-label="Research manuscript sections"
            className="flex items-center gap-1.5 px-4 sm:px-6 py-2.5 border-b border-white/10 bg-dark-900 font-mono text-xs overflow-x-auto shrink-0"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              const crossLinkLabel =
    manuscript.projectId === 'healthprism'
      ? 'Explore !healthprism ↗'
      : 'View Engineering Case Study ↗';

  return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'bg-lime-brand text-dark-950 font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Body */}
          <div
            ref={bodyRef}
            className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 text-slate-300 scroll-pt-6"
          >
            <header className="space-y-2 border-b border-white/10 pb-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className={`px-2.5 py-0.5 rounded-full border font-semibold ${statusBadge}`}>
                  {manuscript.publicStatus}
                </span>
                <span className="text-slate-400">Submitted {manuscript.submissionMonthYear}</span>
                <span className="text-slate-400">• {manuscript.journal}</span>
              </div>
              <h2
                id="research-modal-title"
                className="font-editorial text-xl sm:text-2xl lg:text-[26px] font-bold text-white leading-snug"
              >
                {manuscript.fullTitle}
              </h2>
            </header>

            {activeTab === 'overview' && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                    Research Motivation &amp; Problem
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed max-w-[72ch]">
                    {manuscript.researchProblem}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-dark-950/80 border border-white/10 space-y-1.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-lime-brand font-semibold">
                    Research Question
                  </h4>
                  <p className="text-sm text-white leading-relaxed">{manuscript.researchQuestion}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Summary
                  </h4>
                  <p className="text-sm leading-relaxed max-w-[72ch]">
                    {manuscript.abstractSummary}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-dark-950/70 border border-white/10 space-y-1.5">
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold block">
                    Individual Contribution
                  </span>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {manuscript.individualContribution}
                  </p>
                </div>

                {onOpenProject && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenProject(manuscript.projectId);
                    }}
                    className="h-10 px-4 rounded-xl bg-dark-800 border border-white/15 hover:border-cyan-400/50 text-xs font-mono text-white inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <FolderGit2 className="w-4 h-4 text-cyan-400" />
                    <span>{crossLinkLabel}</span>
                  </button>
                )}
              </div>
            )}

            {activeTab === 'methodology' && (
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-editorial text-lg font-bold text-white">Approach</h3>
                  <ul className="space-y-2 text-sm">
                    {manuscript.methodology.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-dark-950/70 border border-white/5">
                        <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${accentText}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                    Key Research Contributions
                  </h4>
                  <ul className="space-y-1.5 text-sm">
                    {manuscript.contributions.map((c, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-lime-brand">→</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  {manuscript.architecture.map((node) => (
                    <div
                      key={node.step}
                      className="p-4 rounded-xl bg-dark-950/85 border border-white/10 space-y-2"
                    >
                      <span className={`font-mono text-xs font-bold block ${accentText}`}>
                        STAGE {node.step}
                      </span>
                      <h4 className="font-editorial text-sm font-bold text-white leading-snug">
                        {node.label}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{node.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {manuscript.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-dark-800 border border-white/10 text-xs font-mono text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'evaluation' && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-400/30 flex items-start gap-2.5 text-sm text-amber-100">
                  <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{manuscript.disclosureNote}</span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-dark-950 text-slate-400 uppercase">
                      <tr>
                        <th className="px-4 py-3">Item / Target</th>
                        <th className="px-4 py-3">Metric / Type</th>
                        <th className="px-4 py-3">Value</th>
                        <th className="px-4 py-3">Context</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 bg-dark-900">
                      {manuscript.verifiedResults.map((row) => (
                        <tr key={row.label}>
                          <td className="px-4 py-3 text-white font-semibold">{row.label}</td>
                          <td className="px-4 py-3 text-cyan-400">{row.metric}</td>
                          <td className="px-4 py-3 text-lime-brand font-bold">{row.value}</td>
                          <td className="px-4 py-3 text-slate-300">{row.context}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {manuscript.evaluationMethodology}
                </p>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-amber-300 font-semibold">
                    Limitations &amp; Disclosures
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-300">
                    {manuscript.limitations.map((lim, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-300">•</span>
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div className="space-y-5">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                  <div className="p-4 rounded-xl bg-dark-950 border border-white/10">
                    <dt className="text-slate-400 uppercase mb-1">Journal</dt>
                    <dd className="text-white text-sm font-semibold">{manuscript.journal}</dd>
                  </div>
                  <div className="p-4 rounded-xl bg-dark-950 border border-white/10">
                    <dt className="text-slate-400 uppercase mb-1">Current Editorial Status</dt>
                    <dd className={`text-sm font-semibold ${accentText}`}>{manuscript.publicStatus}</dd>
                  </div>
                  <div className="p-4 rounded-xl bg-dark-950 border border-white/10">
                    <dt className="text-slate-400 uppercase mb-1">Initial Submission Date</dt>
                    <dd className="text-white text-sm">{manuscript.submissionDate}</dd>
                  </div>
                  <div className="p-4 rounded-xl bg-dark-950 border border-white/10">
                    <dt className="text-slate-400 uppercase mb-1">Last Documented Status</dt>
                    <dd className="text-white text-sm">{manuscript.statusDate}</dd>
                  </div>
                  <div className="p-4 rounded-xl bg-dark-950 border border-white/10 sm:col-span-2">
                    <dt className="text-slate-400 uppercase mb-1">Authors</dt>
                    <dd className="text-white text-sm leading-relaxed">{manuscript.authors}</dd>
                  </div>
                  <div className="p-4 rounded-xl bg-dark-950 border border-white/10 sm:col-span-2">
                    <dt className="text-slate-400 uppercase mb-1">Institution</dt>
                    <dd className="text-slate-200 text-sm">{manuscript.institution}</dd>
                  </div>
                  <div className="p-4 rounded-xl bg-dark-950 border border-white/10 sm:col-span-2">
                    <dt className="text-slate-400 uppercase mb-1">Research Domains</dt>
                    <dd className="flex flex-wrap gap-1.5 pt-1">
                      {manuscript.researchDomain.map((d) => (
                        <span
                          key={d}
                          className="px-2.5 py-0.5 rounded bg-dark-800 border border-white/10 text-slate-200"
                        >
                          {d}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {isSafeExternalUrl(manuscript.repositoryUrl) && (
                    <a
                      href={manuscript.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-xl bg-lime-brand text-dark-950 font-mono font-bold text-xs inline-flex items-center gap-2 hover:bg-lime-hover transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Research Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {onOpenProject && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenProject(manuscript.projectId);
                      }}
                      className="h-10 px-4 rounded-xl bg-dark-800 border border-white/15 hover:border-cyan-400/50 text-white font-mono text-xs inline-flex items-center gap-2 cursor-pointer"
                    >
                      <FolderGit2 className="w-4 h-4 text-cyan-400" />
                      <span>{crossLinkLabel}</span>
                    </button>
                  )}
                </div>

                <p className="text-[11px] font-mono text-slate-400">
                  Private editorial tracking identifiers and submission screenshots are intentionally excluded from public pages.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
