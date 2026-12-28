import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  FlaskConical,
  Code2,
  Award,
  Calendar,
  MapPin,
  FileText,
  FolderGit2,
  Github,
  Layers,
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectStatusBadge } from '../common/ProjectStatusBadge';
import { portfolioData } from '../../data/portfolioData';
import { MilestoneType } from '../../types/portfolio';
import { isSafeExternalUrl } from '../../utils/links';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type TimelineFilter =
  | 'All'
  | 'Engineering & Research'
  | 'Research & Development'
  | 'Research'
  | 'Product Development'
  | 'Education'
  | 'Award';

const TIMELINE_FILTERS: TimelineFilter[] = [
  'All',
  'Engineering & Research',
  'Research & Development',
  'Research',
  'Product Development',
  'Education',
  'Award',
];

const getTypeMeta = (type: MilestoneType) => {
  switch (type) {
    case 'Education':
      return {
        icon: GraduationCap,
        color: 'text-cyan-400',
        border: 'border-cyan-400/30 bg-cyan-400/10',
        dot: 'bg-cyan-400',
      };
    case 'Engineering & Research':
      return {
        icon: Layers,
        color: 'text-amber-300',
        border: 'border-amber-400/35 bg-amber-500/10',
        dot: 'bg-amber-300',
      };
    case 'Research & Development':
      return {
        icon: Layers,
        color: 'text-emerald-400',
        border: 'border-emerald-400/30 bg-emerald-400/10',
        dot: 'bg-emerald-400',
      };
    case 'Research':
      return {
        icon: FlaskConical,
        color: 'text-amber-300',
        border: 'border-amber-400/30 bg-amber-400/10',
        dot: 'bg-amber-300',
      };
    case 'Award':
      return {
        icon: Award,
        color: 'text-lime-brand',
        border: 'border-lime-brand/30 bg-lime-brand/10',
        dot: 'bg-lime-brand',
      };
    default:
      return {
        icon: Code2,
        color: 'text-violet-300',
        border: 'border-violet-400/30 bg-violet-400/10',
        dot: 'bg-violet-300',
      };
  }
};

interface ExperienceSectionProps {
  onOpenProject?: (projectId: string) => void;
  onOpenResearch?: (manuscriptId: string) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onOpenProject,
  onOpenResearch,
}) => {
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState<TimelineFilter>('All');
  const reducedMotion = useReducedMotion();

  const matchesFilter = (categories: Exclude<MilestoneType, 'Certification'>[]) =>
    activeFilter === 'All' || categories.includes(activeFilter);

  const filteredAll = portfolioData.milestones.filter((m) => matchesFilter(m.categories));
  const primaryItems = filteredAll.filter((m) => m.isPrimary);
  const visibleItems = activeFilter === 'All' && !showAll ? primaryItems : filteredAll;
  const hiddenCount = activeFilter === 'All' ? filteredAll.length - primaryItems.length : 0;

  return (
    <section id="experience" className="relative py-16 sm:py-24 bg-dark-950/70">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <SectionHeading
          number="04"
          category="TIMELINE & RECOGNITION"
          title="Experience & Milestones"
          subtitle="A unified chronology where each engineering project appears once, with associated manuscript submissions nested as research milestones."
        />

        {/* Multi-Category Timeline Filters */}
        <div
          role="group"
          aria-label="Filter experience and milestones"
          className="flex flex-wrap items-center gap-2 mb-8 -mt-2"
        >
          {TIMELINE_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter)}
                className={`h-9 px-3.5 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                  active
                    ? 'bg-lime-brand text-dark-950 border-lime-brand font-bold shadow-[0_6px_20px_-6px_rgba(216,255,88,0.4)]'
                    : 'bg-dark-900/70 border-white/12 text-slate-300 hover:border-white/30 hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeFilter}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative border-l border-white/15 ml-3 sm:ml-5 pl-6 sm:pl-9 space-y-6"
        >
          {visibleItems.map((item) => {
            const meta = getTypeMeta(item.type);
            const Icon = meta.icon;
            const hasProjectAction = Boolean(item.projectId && onOpenProject);
            const hasResearchAction = Boolean(item.researchId && onOpenResearch);
            const hasGithubAction = isSafeExternalUrl(item.linkUrl);
            const linkedProject = item.projectId
              ? portfolioData.projects.find((p) => p.id === item.projectId)
              : undefined;

            return (
              <article key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] sm:-left-[43px] top-6 w-3 h-3 rounded-full ring-4 ring-dark-950 ${meta.dot}`}
                />

                <div className="rounded-2xl bg-dark-900 border border-white/10 p-5 sm:p-6 space-y-3.5 hover:border-white/20 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-semibold ${meta.border} ${meta.color}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.type}</span>
                      </span>
                      {linkedProject && <ProjectStatusBadge status={linkedProject.status} />}
                      {item.isCurrent && !linkedProject && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 text-[11px]">
                          Current
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{item.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.location}</span>
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-0.5 font-mono text-xs">
                      <span className="text-cyan-400">{item.organization}</span>
                      {item.dateNote && (
                        <>
                          <span className="hidden sm:inline text-slate-600" aria-hidden="true">·</span>
                          <span className="text-slate-400">{item.dateNote}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed max-w-[74ch]">
                    {item.description}
                  </p>

                  {item.contribution && (
                    <p className="text-xs sm:text-sm text-slate-300 max-w-[74ch]">
                      <strong className="text-white font-semibold">Contribution:</strong>{' '}
                      {item.contribution}
                    </p>
                  )}

                  {item.nestedAchievement && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-dark-950/80 border border-lime-brand/30 font-mono text-xs text-lime-brand font-semibold">
                      <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.nestedAchievement}</span>
                    </div>
                  )}

                  {/* Nested Research Manuscript Milestone (avoids duplicate timeline cards) */}
                  {item.researchMilestone && (
                    <div className="rounded-xl bg-dark-950/80 border border-cyan-400/20 p-4 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1.5 text-cyan-400 font-semibold uppercase tracking-wider">
                          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Research Milestone</span>
                        </span>
                        <span className="px-2.5 py-1 sm:py-0.5 rounded-lg sm:rounded-full bg-dark-900 border border-white/12 text-emerald-400 font-semibold leading-snug">
                          Editorial Status: {item.researchMilestone.editorialStatus}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {item.researchMilestone.summary}
                      </p>
                    </div>
                  )}

                  {/* Tags & Direct Destination Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-lg bg-dark-950 border border-white/10 text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {(hasProjectAction || hasResearchAction || hasGithubAction) && (
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {hasProjectAction && (
                          <button
                            type="button"
                            onClick={() => onOpenProject!(item.projectId!)}
                            className="h-9 px-3 rounded-lg bg-lime-brand text-dark-950 font-mono font-bold text-xs inline-flex items-center gap-1.5 hover:bg-lime-hover transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <FolderGit2 className="w-3.5 h-3.5" />
                            <span>View Project</span>
                          </button>
                        )}
                        {hasResearchAction && (
                          <button
                            type="button"
                            onClick={() => onOpenResearch!(item.researchId!)}
                            className="h-9 px-3 rounded-lg bg-dark-800 border border-cyan-400/35 hover:border-cyan-400 text-cyan-400 font-mono font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Explore Research</span>
                          </button>
                        )}
                        {hasGithubAction && (
                          <a
                            href={item.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-9 px-3 rounded-lg bg-dark-800 border border-white/15 hover:border-white/35 text-slate-200 hover:text-white font-mono text-xs inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>{item.linkLabel || 'GitHub'}</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>

        {hiddenCount > 0 && (
          <div className="mt-8 pl-6 sm:pl-9">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="h-10 px-5 rounded-xl bg-dark-900 border border-white/15 hover:border-cyan-400/50 text-xs font-mono text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              {showAll ? 'Show Fewer Milestones' : `Show ${hiddenCount} More Milestones`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
