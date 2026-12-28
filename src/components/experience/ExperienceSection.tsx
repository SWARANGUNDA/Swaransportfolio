import React, { useState } from 'react';
import { GraduationCap, FlaskConical, Code2, Award, Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { portfolioData } from '../../data/portfolioData';
import { MilestoneType } from '../../types/portfolio';
import { isSafeExternalUrl } from '../../utils/links';

const getTypeMeta = (type: MilestoneType) => {
  switch (type) {
    case 'Education':
      return { icon: GraduationCap, color: 'text-cyan-400', border: 'border-cyan-400/30 bg-cyan-400/10' };
    case 'Research':
      return { icon: FlaskConical, color: 'text-amber-300', border: 'border-amber-400/30 bg-amber-400/10' };
    case 'Award':
      return { icon: Award, color: 'text-lime-brand', border: 'border-lime-brand/30 bg-lime-brand/10' };
    default:
      return { icon: Code2, color: 'text-emerald-400', border: 'border-emerald-400/30 bg-emerald-400/10' };
  }
};

export const ExperienceSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const primaryItems = portfolioData.milestones.filter((m) => m.isPrimary);
  const visibleItems = showAll ? portfolioData.milestones : primaryItems;
  const hiddenCount = portfolioData.milestones.length - primaryItems.length;

  return (
    <section id="experience" className="relative py-16 sm:py-24 bg-dark-950/70">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <SectionHeading
          number="04"
          category="TIMELINE & RECOGNITION"
          title="Experience & Milestones"
          subtitle="A concise, verified chronology of education, research leadership, awards, and product engineering."
        />

        <div className="relative border-l border-white/15 ml-3 sm:ml-5 pl-6 sm:pl-9 space-y-6">
          {visibleItems.map((item) => {
            const meta = getTypeMeta(item.type);
            const Icon = meta.icon;

            return (
              <article key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[43px] top-6 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-dark-950"
                />

                <div className="rounded-2xl bg-dark-900 border border-white/10 p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-semibold ${meta.border} ${meta.color}`}>
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.type}</span>
                      </span>
                      {item.isCurrent && (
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
                    <p className="font-mono text-xs text-cyan-400 mt-0.5">{item.organization}</p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed max-w-[72ch]">
                    {item.description}
                  </p>

                  {item.contribution && (
                    <p className="text-xs sm:text-sm text-slate-300">
                      <strong className="text-white font-semibold">Contribution:</strong>{' '}
                      {item.contribution}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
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

                    {isSafeExternalUrl(item.linkUrl) && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-lime-brand hover:underline inline-flex items-center gap-1"
                      >
                        <span>{item.linkLabel || 'View link'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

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
