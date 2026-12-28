import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { portfolioData } from '../../data/portfolioData';
import { SkillItem } from '../../types/portfolio';

interface SkillsSectionProps {
  onOpenProject?: (projectId: string) => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ onOpenProject }) => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const relatedProjects = selectedSkill
    ? portfolioData.projects.filter((p) =>
        new Set(selectedSkill.projectIds).has(p.id)
      )
    : [];

  return (
    <section id="skills" className="relative py-16 sm:py-24 bg-dark-950">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <SectionHeading
          number="03"
          category="EVIDENCE-BASED STACK"
          title="Technical Expertise"
          subtitle="Numbers indicate how many projects use each technology. Select a skill to explore the related work."
        />

        {/* Evidence Legend */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 -mt-4 font-mono text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
            <span>Badge count = unique linked projects (+ portfolio where applicable)</span>
          </span>
          <span className="text-slate-500">•</span>
          <span>No arbitrary proficiency scores or percentages</span>
        </div>

        {/* Selected Skill Evidence Panel */}
        {selectedSkill && (
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-dark-900 border border-cyan-400/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="font-bold text-white">{selectedSkill.name}</span>
                <span className="px-2 py-0.5 rounded bg-cyan-400/10 text-cyan-400 border border-cyan-400/25">
                  {selectedSkill.evidence}
                </span>
              </div>
              {relatedProjects.length > 0 || selectedSkill.includePortfolio ? (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-mono text-xs text-slate-400">Applied in:</span>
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
              ) : (
                <p className="font-mono text-xs text-slate-400">
                  Practiced through KMIT CSE coursework and academic lab exercises.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="self-start sm:self-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Clear selected skill"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Compact 6-Group Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl bg-dark-900 border border-white/10 p-5 space-y-3.5"
            >
              <div className="space-y-1">
                <span className="font-mono text-xs text-lime-brand font-semibold">
                  {group.number} // {group.category.toUpperCase()}
                </span>
                <p className="text-xs text-slate-400">{group.description}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => {
                  const isActive = selectedSkill?.name === skill.name;
                  const uniqueProjectCount = new Set(skill.projectIds).size;
                  const count = uniqueProjectCount + (skill.includePortfolio ? 1 : 0);
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedSkill(isActive ? null : skill)}
                      title={
                        count > 0
                          ? `${skill.name} — ${skill.evidence} (${count} linked ${count === 1 ? 'project' : 'projects'})`
                          : `${skill.name} — ${skill.evidence}`
                      }
                      className={`px-2.5 py-1.5 rounded-lg border font-mono text-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-lime-brand text-dark-950 border-lime-brand font-bold'
                          : 'bg-dark-950/80 border-white/10 text-slate-200 hover:border-cyan-400/50 hover:text-white'
                      }`}
                    >
                      <span>{skill.name}</span>
                      {count > 0 && !isActive && (
                        <span className="text-[10px] text-cyan-400 font-semibold" aria-label={`${count} linked projects`}>
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
