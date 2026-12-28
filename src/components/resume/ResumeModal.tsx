import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Copy, Check, ExternalLink, Printer, FileText } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { personalSkillGroups } from '../../data/skills';
import { ProjectStatusBadge } from '../common/ProjectStatusBadge';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [view, setView] = useState<'pdf' | 'summary'>('pdf');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const { personal, site, projects, manuscripts } = portfolioData;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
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
          className="relative w-full max-w-5xl bg-dark-900 border border-white/10 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden h-[95svh] sm:h-[90svh] flex flex-col"
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-dark-950 shrink-0">
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-lime-brand" />
              <h2 id="resume-modal-title" className="font-editorial text-base sm:text-lg font-bold text-white">
                {personal.name} — Resume
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="h-9 px-3 rounded-lg border border-white/10 bg-dark-800 text-xs font-mono text-slate-200 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="h-9 w-9 rounded-lg border border-white/10 bg-dark-800 text-slate-200 hover:text-white hidden sm:inline-flex items-center justify-center cursor-pointer"
                aria-label="Print resume"
              >
                <Printer className="w-4 h-4" />
              </button>

              <a
                href={site.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3 rounded-lg border border-white/10 bg-dark-800 text-xs font-mono text-slate-200 hover:text-white inline-flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">Open PDF</span>
              </a>

              <a
                href={site.resumePdfUrl}
                download="Swaran_Gunda_Resume.pdf"
                className="h-9 px-3.5 rounded-lg bg-lime-brand text-dark-950 font-mono font-bold text-xs inline-flex items-center gap-1.5 hover:bg-lime-hover transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="h-9 w-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                aria-label="Close resume modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Toggle between PDF embed and accessible HTML summary */}
          <div className="flex items-center gap-2 px-4 sm:px-6 py-2 border-b border-white/10 bg-dark-900 font-mono text-xs shrink-0">
            <button
              type="button"
              onClick={() => setView('pdf')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                view === 'pdf' ? 'bg-lime-brand text-dark-950 font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              PDF Preview
            </button>
            <button
              type="button"
              onClick={() => setView('summary')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                view === 'summary' ? 'bg-lime-brand text-dark-950 font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              Accessible HTML View
            </button>
          </div>

          {/* Body */}
          {view === 'pdf' ? (
            <div className="flex-1 bg-dark-950 flex flex-col">
              <iframe
                src={site.resumePdfUrl}
                title="Swaran Gunda Resume PDF"
                className="w-full h-full flex-1 border-0"
              />
              <div className="px-4 py-2 text-center font-mono text-[11px] text-slate-400 border-t border-white/10 bg-dark-950">
                If the inline PDF preview doesn&apos;t render on your browser/device, use &ldquo;Open PDF&rdquo;, &ldquo;Download PDF&rdquo;, or switch to &ldquo;Accessible HTML View&rdquo;.
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-sm text-slate-300">
              <header className="border-b border-white/10 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-editorial text-2xl font-bold text-white">{personal.name}</h3>
                  <p className="font-mono text-xs text-cyan-400 mt-0.5">
                    B.Tech CSE · Applied AI/ML &amp; Full-Stack Engineering
                  </p>
                </div>
                <div className="font-mono text-xs text-slate-300 space-y-0.5 sm:text-right">
                  <div>{personal.contact.email}</div>
                  <div>{personal.contact.location}</div>
                </div>
              </header>

              <section className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-lime-brand font-bold">
                  Education
                </h4>
                <div className="p-4 rounded-xl bg-dark-950 border border-white/10 space-y-1">
                  <div className="flex flex-wrap justify-between gap-2 text-white font-semibold">
                    <span>{personal.education.institution}</span>
                    <span className="font-mono text-xs text-slate-400">{personal.education.period}</span>
                  </div>
                  <div className="text-slate-300">
                    {personal.education.degree} in {personal.education.field} · {personal.education.cohort} · CGPA: {personal.education.cgpa}/{personal.education.cgpaScale}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-dark-950/60 border border-white/5 flex flex-wrap justify-between gap-2 text-xs">
                  <span className="text-slate-200">
                    {personal.education.previousEducation.institution} — {personal.education.previousEducation.level} ({personal.education.previousEducation.score})
                  </span>
                  <span className="font-mono text-slate-400">{personal.education.previousEducation.period}</span>
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-lime-brand font-bold">
                  Research &amp; Manuscripts
                </h4>
                {manuscripts.map((m) => (
                  <div key={m.id} className="p-4 rounded-xl bg-dark-950 border border-white/10 space-y-1">
                    <div className="flex flex-wrap justify-between gap-2 font-semibold text-white">
                      <span>{m.shortTitle}</span>
                      <span className="font-mono text-xs text-cyan-400">{m.publicStatus}</span>
                    </div>
                    <div className="text-xs text-slate-200 leading-relaxed">{m.fullTitle}</div>
                    <div className="font-mono text-[11px] text-slate-400">
                      Manuscript submitted to {m.journal}, {m.submissionMonthYear}.
                    </div>
                  </div>
                ))}
              </section>

              <section className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-lime-brand font-bold">
                  Selected Projects
                </h4>
                <div className="space-y-2.5">
                  {projects.map((p) => (
                    <div key={p.id} className="p-3.5 rounded-xl bg-dark-950 border border-white/10 space-y-1">
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="font-semibold text-white">
                          {p.title !== p.shortTitle ? `${p.shortTitle} — ${p.title}` : p.shortTitle}
                        </span>
                        <ProjectStatusBadge status={p.status} />
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{p.shortDescription}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-lime-brand font-bold">
                  Skills &amp; Technologies
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {personalSkillGroups.map((g) => (
                    <div key={g.id} className="p-3 rounded-xl bg-dark-950 border border-white/10">
                      <div className="font-mono text-xs font-bold text-white mb-1">{g.category}</div>
                      <div className="text-xs text-slate-300">
                        {[...g.primarySkills, ...(g.workingKnowledge ?? [])]
                          .map((s) => s.name)
                          .join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
