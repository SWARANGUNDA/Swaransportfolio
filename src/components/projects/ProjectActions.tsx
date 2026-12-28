import React from 'react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { isSafeExternalUrl } from '../../utils/links';

interface ProjectActionsProps {
  projectTitle: string;
  repositoryUrl?: string;
  repositoryStatus: string;
  demoUrl?: string;
  researchId?: string;
  accentColor: string;
  onViewCaseStudy: (triggerEl: HTMLButtonElement) => void;
  onOpenResearch?: (manuscriptId: string) => void;
}

export const ProjectActions: React.FC<ProjectActionsProps> = ({
  projectTitle,
  repositoryUrl,
  repositoryStatus,
  demoUrl,
  researchId,
  accentColor,
  onViewCaseStudy,
  onOpenResearch,
}) => {
  const hasValidRepo = isSafeExternalUrl(repositoryUrl);
  const hasDistinctDemo = isSafeExternalUrl(demoUrl) && demoUrl !== repositoryUrl;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={(e) => onViewCaseStudy(e.currentTarget)}
        className="group/cta h-11 sm:h-12 px-5 sm:px-6 rounded-xl bg-lime-brand text-midnight font-sans font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-6px_rgba(216,255,88,0.42)] active:scale-[0.98] cursor-pointer whitespace-nowrap"
      >
        <span>View Case Study</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-[2.5px] group-hover/cta:-translate-y-[2.5px]" />
      </button>

      {hasValidRepo ? (
        <>
          <span className="h-6 w-px bg-white/15 hidden sm:inline-block" aria-hidden="true" />
          <a
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source code for ${projectTitle} on GitHub`}
            title={`View ${projectTitle} Source Code`}
            style={{ '--gh-accent': accentColor } as React.CSSProperties}
            className="project-github-btn h-11 w-11 rounded-xl text-white/90 hover:bg-white/[0.06] inline-flex items-center justify-center transition-all duration-200 hover:scale-[1.06]"
          >
            <Github className="w-5 h-5" />
          </a>
        </>
      ) : (
        <span className="font-mono text-[11px] text-slate-300 px-2.5 py-1.5 rounded-lg border border-white/12 bg-white/[0.04]">
          {repositoryStatus}
        </span>
      )}

      {hasDistinctDemo && (
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live demo for ${projectTitle}`}
          className="h-11 px-3.5 rounded-xl border border-white/15 bg-white/[0.04] hover:border-cyan-400/55 hover:text-white text-slate-200 font-mono text-xs font-medium inline-flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
        >
          <span>Live Demo</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}

      {researchId && onOpenResearch && (
        <button
          type="button"
          onClick={() => onOpenResearch(researchId)}
          className="h-11 px-3.5 rounded-xl border border-white/15 bg-white/[0.04] hover:border-lime-brand/50 text-slate-200 hover:text-lime-brand font-mono text-xs font-medium inline-flex items-center gap-1 transition-all duration-200 cursor-pointer whitespace-nowrap"
        >
          <span>Explore Research</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
