import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Sparkles, X } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { portfolioData } from '../../data/portfolioData';
import { personalSkillGroups, PersonalSkill, SkillClassification } from '../../data/skills';

interface SkillsSectionProps {
  onOpenProject?: (projectId: string) => void;
}

const CLASSIFICATION_STYLE: Record<SkillClassification, string> = {
  'Core Skills': 'bg-emerald-500/12 text-emerald-400 border-emerald-400/30',
  'Working Knowledge': 'bg-cyan-500/12 text-cyan-400 border-cyan-400/30',
  'Academic Fundamentals': 'bg-amber-500/12 text-amber-300 border-amber-400/30',
  'AI-Assisted Development': 'bg-violet-500/12 text-violet-300 border-violet-400/35',
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ onOpenProject }) => {
  const [selectedSkill, setSelectedSkill] = useState<PersonalSkill | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const relatedProjects = selectedSkill
    ? portfolioData.projects.filter((p) => new Set(selectedSkill.projectIds).has(p.id))
    : [];

  return (
    <section id="skills" className="relative py-16 sm:py-24 bg-dark-950">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <SectionHeading
          number="03"
          category="FOUNDATIONS & WORKFLOW"
          title="Skills & Technologies"
          subtitle="My technical foundation spans programming, computer science, machine learning and web development, complemented by hands-on experience with AI-assisted software development."
        />

        {/* Classification Legend (no arbitrary percentages, stars, or counts) */}
        <div className="flex flex-wrap items-center gap-2 mb-6 -mt-3 font-mono text-[11px]">
          {(
            [
              'Core Skills',
              'Working Knowledge',
              'Academic Fundamentals',
              'AI-Assisted Development',
            ] as SkillClassification[]
          ).map((cls) => (
            <span
              key={cls}
              className={`px-2.5 py-0.5 rounded-full border font-medium ${CLASSIFICATION_STYLE[cls]}`}
            >
              {cls}
            </span>
          ))}
          <span className="text-slate-400 sm:ml-2">
            Select any skill to view context. Project-specific stacks live inside each case study.
          </span>
        </div>

        {/* Lightweight Selected Skill Detail Panel */}
        {selectedSkill && (
          <div
            role="region"
            aria-label={`Details for ${selectedSkill.name}`}
            className="relative mb-8 p-5 pr-12 rounded-2xl bg-dark-900 border border-cyan-400/35 transition-all duration-200"
          >
            <div className="space-y-2 max-w-[74ch]">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="font-editorial text-lg font-bold text-white">
                  {selectedSkill.name}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full border font-semibold ${CLASSIFICATION_STYLE[selectedSkill.classification]}`}
                >
                  {selectedSkill.classification}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{selectedSkill.description}</p>

              {selectedSkill.coursework && (
                <p className="font-mono text-xs text-slate-400">
                  <strong className="text-slate-200 font-semibold">Academic Context:</strong>{' '}
                  {selectedSkill.coursework}
                </p>
              )}

              {selectedSkill.note && (
                <p className="font-mono text-xs text-slate-400 leading-relaxed">
                  {selectedSkill.note}
                </p>
              )}

              {(relatedProjects.length > 0 || selectedSkill.includePortfolio) && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-mono text-xs text-slate-400">Relevant projects:</span>
                  {relatedProjects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onOpenProject?.(p.id)}
                      className="px-3 py-1 rounded-lg bg-lime-brand text-dark-950 font-mono font-bold text-xs inline-flex items-center gap-1 hover:bg-lime-hover transition-colors cursor-pointer"
                    >
                      <span>{p.shortTitle}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  ))}
                  {selectedSkill.includePortfolio && (
                    <span className="px-3 py-1 rounded-lg bg-dark-800 border border-white/15 text-slate-200 font-mono text-xs">
                      This Portfolio
                    </span>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close skill details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Six Skill Cards — 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {personalSkillGroups.map((group) => {
            const isAiCard = group.accent === 'violet';
            const isExpanded = Boolean(expandedGroups[group.id]);
            const supportedProjects = group.supportedProjectIds
              ? portfolioData.projects.filter((p) => group.supportedProjectIds!.includes(p.id))
              : [];

            return (
              <article
                key={group.id}
                className={`rounded-2xl bg-dark-900 border p-5 flex flex-col justify-between gap-4 transition-all duration-250 hover:-translate-y-0.5 ${
                  isAiCard
                    ? 'skill-ai-card border-violet-400/25 hover:border-violet-400/55 bg-gradient-to-br from-dark-900 via-dark-900 to-violet-950/20'
                    : 'border-white/10 hover:border-cyan-400/35'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <span
                      className={`font-mono text-xs font-semibold inline-flex items-center gap-1.5 ${
                        isAiCard ? 'text-violet-300' : 'text-lime-brand'
                      }`}
                    >
                      {isAiCard && <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />}
                      <span>
                        {group.number} // {group.category.toUpperCase()}
                      </span>
                    </span>
                    <p className="text-xs text-slate-400 leading-relaxed">{group.description}</p>
                  </div>

                  {/* Primary skills — NO numeric count badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {group.primarySkills.map((skill) => {
                      const isActive = selectedSkill?.id === skill.id;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setSelectedSkill(isActive ? null : skill)}
                          className={`px-2.5 py-1.5 rounded-lg border font-mono text-xs transition-all duration-250 hover:-translate-y-0.5 cursor-pointer ${
                            isActive
                              ? 'bg-lime-brand text-dark-950 border-lime-brand font-bold'
                              : isAiCard
                              ? 'bg-dark-950/80 border-violet-400/20 text-slate-200 hover:border-violet-400/60 hover:text-white'
                              : 'bg-dark-950/80 border-white/10 text-slate-200 hover:border-cyan-400/50 hover:text-white'
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Expandable Working Knowledge Subsection */}
                {group.workingKnowledge && group.workingKnowledge.length > 0 && (
                  <div className="pt-3 border-t border-white/10 space-y-2.5">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleGroup(group.id)}
                      className="w-full flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                    >
                      <span>Working Knowledge</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {group.workingKnowledge.map((skill) => {
                          const isActive = selectedSkill?.id === skill.id;
                          return (
                            <button
                              key={skill.id}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => setSelectedSkill(isActive ? null : skill)}
                              className={`px-2.5 py-1 rounded-lg border font-mono text-[11px] transition-all duration-200 cursor-pointer ${
                                isActive
                                  ? 'bg-lime-brand text-dark-950 border-lime-brand font-bold'
                                  : 'bg-dark-950/70 border-white/10 text-slate-300 hover:border-cyan-400/50 hover:text-white'
                              }`}
                            >
                              {skill.name}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Supported project examples for AI-Assisted Engineering */}
                {supportedProjects.length > 0 && (
                  <div className="pt-3 border-t border-violet-400/15 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-400">
                      Applied in:
                    </span>
                    {supportedProjects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onOpenProject?.(p.id)}
                        className="px-2.5 py-1 rounded-lg bg-violet-500/12 border border-violet-400/30 hover:border-violet-400 text-violet-200 hover:text-white font-mono text-[11px] inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>{p.shortTitle}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
