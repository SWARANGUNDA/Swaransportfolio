import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowUpRight, Github, FlaskConical, Network } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { portfolioData } from '../../data/portfolioData';
import { Manuscript } from '../../types/portfolio';
import { isSafeExternalUrl } from '../../utils/links';

const ResearchModal = lazy(() =>
  import('./ResearchModal').then((m) => ({ default: m.ResearchModal }))
);

interface ResearchSectionProps {
  onOpenProject?: (projectId: string) => void;
  externalSelectedManuscriptId?: string | null;
  onClearExternalManuscript?: () => void;
}

export const ResearchSection: React.FC<ResearchSectionProps> = ({
  onOpenProject,
  externalSelectedManuscriptId,
  onClearExternalManuscript,
}) => {
  const { manuscripts, researchInterests } = portfolioData;
  const [selectedManuscript, setSelectedManuscript] = useState<Manuscript | null>(null);
  const savedScrollYRef = useRef<number>(0);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // Dynamic counters derived strictly from verified manuscript records
  const submittedCount = manuscripts.length;
  const domainGroupCount = new Set(manuscripts.map((m) => m.primaryDomainGroup)).size;
  const targetJournalCount = new Set(manuscripts.map((m) => m.journal)).size;

  const formatTwoDigits = (n: number) => String(n).padStart(2, '0');

  useEffect(() => {
    if (!externalSelectedManuscriptId) return;
    const found = manuscripts.find((m) => m.id === externalSelectedManuscriptId);
    if (found) {
      savedScrollYRef.current = window.scrollY;
      setSelectedManuscript(found);
      window.history.pushState(null, '', `#research/${found.id}`);
    }
    onClearExternalManuscript?.();
  }, [externalSelectedManuscriptId, manuscripts, onClearExternalManuscript]);

  // Direct #research/<id> deep links and browser Back/Forward
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#research/')) {
        const id = hash.replace('#research/', '');
        const found = manuscripts.find((m) => m.id === id || m.projectId === id);
        if (found) {
          setSelectedManuscript(found);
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
    <section id="research" className="relative py-16 sm:py-24 bg-dark-950/70">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="[&>div]:mb-0">
            <SectionHeading
              number="02"
              category="SUBMITTED MANUSCRIPTS"
              title="Research & Manuscripts"
              subtitle="Exploring explainable machine learning, multimodal intelligence and computational engineering through interdisciplinary research."
            />
          </div>

          {/* Dynamic Overview Counters (NO publication / acceptance claims) */}
          <div className="grid grid-cols-3 gap-3 shrink-0 font-mono">
            <div className="px-4 py-3 rounded-xl bg-dark-900 border border-white/10 text-center">
              <span className="font-editorial text-xl sm:text-2xl font-bold text-white block">
                {formatTwoDigits(submittedCount)}
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 block leading-tight mt-0.5">
                Manuscripts Submitted
              </span>
            </div>
            <div className="px-4 py-3 rounded-xl bg-dark-900 border border-white/10 text-center">
              <span className="font-editorial text-xl sm:text-2xl font-bold text-white block">
                {formatTwoDigits(domainGroupCount)}
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 block leading-tight mt-0.5">
                Research Domains
              </span>
            </div>
            <div className="px-4 py-3 rounded-xl bg-dark-900 border border-white/10 text-center">
              <span className="font-editorial text-xl sm:text-2xl font-bold text-white block">
                {formatTwoDigits(targetJournalCount)}
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 block leading-tight mt-0.5">
                Target Journals
              </span>
            </div>
          </div>
        </div>

        {/* Two Balanced Manuscript Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {manuscripts.map((m) => {
            const isEmerald = m.accentTheme === 'emerald-cyan';
            const cardBorder = isEmerald
              ? 'border-emerald-500/25 hover:border-emerald-400/50'
              : 'border-violet-400/25 hover:border-violet-400/50';
            const statusClass = isEmerald
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-400/30'
              : 'bg-violet-500/10 text-violet-300 border-violet-400/30';
            const catClass = isEmerald ? 'text-cyan-400' : 'text-amber-300';

            return (
              <motion.article
                key={m.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35 }}
                className={`rounded-2xl bg-dark-900 border ${cardBorder} transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-lg h-full`}
              >
                <div className="space-y-4">
                  {/* Top Category & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className={`font-semibold uppercase tracking-wider text-[11px] ${catClass}`}>
                      {m.cardCategory}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${statusClass}`}>
                      <FileText className="w-3 h-3" />
                      <span>{m.publicStatus}</span>
                    </span>
                  </div>

                  {/* Card Visual */}
                  {isEmerald ? (
                    <div className="h-40 rounded-xl bg-dark-950 border border-emerald-500/20 p-4 flex flex-col justify-between relative overflow-hidden">
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                        <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                          <Network className="w-3.5 h-3.5" />
                          <span>Multimodal Routing Overview</span>
                        </span>
                        <span>3 → 7 → 15 → 5</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-center my-auto">
                        <div className="py-2 rounded-lg bg-dark-900 border border-white/10 text-slate-200">
                          Clinical (18)
                        </div>
                        <div className="py-2 rounded-lg bg-dark-900 border border-white/10 text-slate-200">
                          Wearable (15)
                        </div>
                        <div className="py-2 rounded-lg bg-dark-900 border border-white/10 text-slate-200">
                          Microbiome (49)
                        </div>
                      </div>
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-cyan-400">CatBoost · LightGBM · L2 Stack</span>
                        <span className="text-slate-400">TreeSHAP + RAG</span>
                      </div>
                    </div>
                  ) : (
                    <div className="h-40 rounded-xl bg-dark-950 border border-violet-400/20 overflow-hidden relative">
                      {m.previewImage && (
                        <img
                          src={m.previewImage}
                          alt={m.previewImageAlt || m.shortTitle}
                          loading="lazy"
                          width={560}
                          height={240}
                          className="w-full h-full object-cover opacity-90"
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 px-3 py-1.5 bg-dark-950/90 flex items-center justify-between font-mono text-[10px]">
                        <span className="text-violet-300">Virtual Prototype · V3.0</span>
                        <span className="text-amber-300">Conceptual Device Render</span>
                      </div>
                    </div>
                  )}

                  {/* Short Name, Title & Journal */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-400">
                      <span className="text-white font-semibold">{m.shortTitle}</span>
                      <span>
                        {m.journal} · {m.submissionMonthYear}
                      </span>
                    </div>
                    <h3 className="font-editorial text-lg font-bold text-white leading-snug line-clamp-3 min-h-[4.2rem]">
                      {m.fullTitle}
                    </h3>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-4">
                    {m.cardSummary}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {m.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-lg bg-dark-950 border border-white/10 text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={(e) => openManuscript(m, e.currentTarget)}
                    className="h-10 px-4 rounded-xl bg-lime-brand text-dark-950 font-mono font-bold text-xs inline-flex items-center gap-1.5 hover:bg-lime-hover transition-colors cursor-pointer"
                  >
                    <span>View Research</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {isSafeExternalUrl(m.repositoryUrl) && (
                    <a
                      href={m.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-xl bg-dark-800 border border-white/10 text-slate-200 font-mono text-xs inline-flex items-center gap-1.5 hover:bg-dark-700 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Research Code</span>
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Compact Research Interests (strictly separated from manuscripts) */}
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

      {/* Lazy-loaded Research Details Modal */}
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
