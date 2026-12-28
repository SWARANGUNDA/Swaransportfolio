import React from 'react';
import { Compass, Zap, ShieldCheck, GraduationCap, MapPin, Calendar } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { portfolioData } from '../../data/portfolioData';

const iconMap = {
  Compass,
  Zap,
  ShieldCheck,
} as const;

export const AboutSection: React.FC = () => {
  const { personal } = portfolioData;
  const { education } = personal;

  return (
    <section id="about" className="relative py-16 sm:py-24 bg-dark-950">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10 space-y-12">
        <SectionHeading
          number="05"
          category="PROFILE"
          title="About Me"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Concise Authentic Bio */}
          <div className="lg:col-span-7 space-y-4 text-base text-slate-300 leading-relaxed max-w-[65ch]">
            {personal.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Profile Snapshot */}
          <aside className="lg:col-span-5 rounded-2xl bg-dark-900 border border-white/10 p-6 space-y-5">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <img
                src={personal.avatarUrl}
                alt={personal.name}
                width={64}
                height={64}
                loading="lazy"
                className="w-16 h-16 rounded-xl object-cover object-top border border-white/15 bg-dark-950"
              />
              <div>
                <h3 className="font-editorial text-lg font-bold text-white">{personal.name}</h3>
                <p className="font-mono text-xs text-cyan-400">{education.institutionShort}</p>
              </div>
            </div>

            <dl className="space-y-3 font-mono text-xs">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400 inline-flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Degree</span>
                </dt>
                <dd className="text-white text-right">B.Tech CSE ({education.cohort})</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400">CGPA</dt>
                <dd className="text-lime-brand font-bold">
                  {education.cgpa} / {education.cgpaScale}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400 inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Graduation</span>
                </dt>
                <dd className="text-white text-right">
                  {education.period} (Expected {education.expectedGraduation})
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400 inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Location</span>
                </dt>
                <dd className="text-white text-right">{personal.contact.location}</dd>
              </div>
              <div className="flex items-start justify-between gap-3 pt-2 border-t border-white/10">
                <dt className="text-slate-400">Previous</dt>
                <dd className="text-slate-200 text-right">
                  {education.previousEducation.level} · {education.previousEducation.score}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* Compact Integrated Beyond Code Subsection */}
        <div className="space-y-4 pt-2">
          <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">
            {personal.beyondCode.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {personal.beyondCode.items.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Compass;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-dark-900 border border-white/10 space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-dark-950 border border-white/10 flex items-center justify-center text-cyan-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="font-editorial text-base font-bold text-white">{item.title}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
