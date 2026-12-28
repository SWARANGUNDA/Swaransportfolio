import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  MapPin,
  Calendar,
  Search,
  Lightbulb,
  FlaskConical,
  TrendingUp,
  Target,
  FileCode2,
  Sparkles,
  RefreshCw,
  BookOpen,
  ArrowUpRight,
  FileText,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { BentoCard } from './BentoCard';
import { ScoreCountUp } from './ScoreCountUp';
import { useMotionPreference } from '../../context/MotionContext';

interface AboutSectionProps {
  onOpenProject?: (projectId: string) => void;
  onOpenResume?: () => void;
}

const DRIVE_ICONS = {
  Search,
  Lightbulb,
  FlaskConical,
  TrendingUp,
} as const;

const WORKFLOW_ICONS = {
  Target,
  FileCode2,
  Sparkles,
  RefreshCw,
  BookOpen,
} as const;

const renderHighlightedStory = (
  text: string,
  onOpenProject?: (projectId: string) => void
): React.ReactNode => {
  const tokenRegex = /(Computer Science|artificial intelligence|NutriSphere|LUMOVITA|computational research)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (part === 'NutriSphere' || part === 'LUMOVITA') {
      const targetId = part === 'NutriSphere' ? 'nutrisphere' : 'lumovita';
      return (
        <button
          key={i}
          type="button"
          onClick={() => onOpenProject?.(targetId)}
          className="inline-flex items-baseline gap-0.5 font-semibold text-lime-brand underline decoration-lime-brand/40 underline-offset-4 hover:decoration-lime-brand transition-colors cursor-pointer"
        >
          <span>{part}</span>
          <ArrowUpRight className="w-3 h-3 shrink-0 self-center" aria-hidden="true" />
        </button>
      );
    }
    if (
      part === 'Computer Science' ||
      part === 'artificial intelligence' ||
      part === 'computational research'
    ) {
      return (
        <strong key={i} className="font-semibold text-emerald-400">
          {part}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
};

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenProject,
  onOpenResume,
}) => {
  const { personal, projects } = portfolioData;
  const { about, education, availability } = personal;
  const { reducedMotion, allowMotion } = useMotionPreference();

  const [activeInterestId, setActiveInterestId] = useState<string>(
    about.exploring.items[0]?.id ?? 'dsa'
  );

  const activeInterest =
    about.exploring.items.find((item) => item.id === activeInterestId) ??
    about.exploring.items[0];

  const workflowProjects = projects.filter((p) =>
    about.workflow.relatedProjectIds.includes(p.id)
  );

  const cgpaNum = Number.parseFloat(education.cgpa);
  const interScoreNum = Number.parseFloat(education.previousEducation.score.replace('%', ''));

  const handleConnectClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById('contact');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section id="about" className="relative py-16 sm:py-24 bg-[#080B10]">
      <div className="section-divider absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Compact Editorial Header aligned with Projects, Research & Skills */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="space-y-2.5 mb-10 sm:mb-12"
        >
          <span className="font-mono text-xs sm:text-[13px] tracking-[0.14em] text-lime-brand uppercase font-semibold block">
            {about.eyebrow}
          </span>
          <h2
            className="font-editorial font-bold text-white leading-[1.05]"
            style={{
              fontSize: 'clamp(2.4rem, 4vw, 3.85rem)',
              letterSpacing: '-0.04em',
            }}
          >
            {about.heading}
            <span className="text-lime-brand">.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl leading-relaxed">
            {about.subtitle}
          </p>
        </motion.div>

        {/* 12-Column Responsive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* CARD 01 — MY STORY (7 cols desktop) */}
          <BentoCard
            className="md:col-span-2 lg:col-span-7"
            glowColor="rgba(53, 230, 176, 0.16)"
            borderAccent="rgba(53, 230, 176, 0.45)"
            delay={0}
          >
            {/* Subtle abstract geometric dot pattern (no artificial/reused hero portrait) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 w-48 h-48 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(53, 230, 176, 0.45) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
                maskImage: 'radial-gradient(circle at top right, black 0%, transparent 72%)',
                WebkitMaskImage: 'radial-gradient(circle at top right, black 0%, transparent 72%)',
              }}
            />

            <div className="flex flex-col justify-between h-full gap-6">
              <div className="space-y-4">
                <span className="font-mono text-xs text-emerald-400 font-semibold tracking-[0.1em] uppercase block">
                  01 / MY STORY
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {about.storyHeading}
                </h3>

                <div className="space-y-3.5 font-sans text-sm sm:text-[15.5px] text-slate-300 leading-[1.68] max-w-[62ch]">
                  {personal.aboutParagraphs.map((para, idx) => (
                    <p key={idx}>{renderHighlightedStory(para, onOpenProject)}</p>
                  ))}
                </div>
              </div>

              {/* Compact Metadata Footer */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10 font-mono text-[11px] sm:text-xs text-slate-300">
                {about.metadata.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-dark-950/75 border border-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* CARD 02 — ACADEMIC JOURNEY (5 cols desktop) */}
          <BentoCard
            className="md:col-span-2 lg:col-span-5"
            glowColor="rgba(54, 217, 245, 0.14)"
            borderAccent="rgba(54, 217, 245, 0.45)"
            delay={0.07}
          >
            <div className="flex flex-col h-full gap-5">
              <div className="space-y-1">
                <span className="font-mono text-xs text-cyan-400 font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>02 / EDUCATION</span>
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Academic Journey
                </h3>
              </div>

              <div className="relative pl-6 space-y-6 flex-1">
                {/* One-time animated vertical cyan timeline line */}
                <motion.span
                  aria-hidden="true"
                  initial={reducedMotion ? false : { scaleY: 0 }}
                  whileInView={reducedMotion ? undefined : { scaleY: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top' }}
                  className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400 via-cyan-400/50 to-transparent"
                />

                {/* Entry 1 — B.Tech CSE */}
                <div className="relative space-y-2">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-1.5 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-[#101820] shadow-[0_0_12px_rgba(54,217,245,0.6)]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-400/35 text-emerald-400 font-semibold">
                      {education.status}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Calendar className="w-3 h-3 text-cyan-400" aria-hidden="true" />
                      <span>{education.period}</span>
                    </span>
                  </div>

                  <div>
                    <h4 className="font-editorial text-base font-bold text-white leading-snug">
                      {education.degree}
                    </h4>
                    <p className="text-sm text-cyan-400 font-medium mt-0.5">
                      {education.institution}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400 inline-flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      <span>{education.location}</span>
                    </p>
                  </div>

                  <div className="inline-flex flex-wrap items-baseline gap-2 px-3 py-1.5 rounded-xl bg-dark-950/75 border border-cyan-400/20">
                    <span className="font-editorial text-lg font-bold text-lime-brand">
                      <ScoreCountUp value={cgpaNum} decimals={1} /> / {education.cgpaScale} CGPA
                    </span>
                    {education.cgpaNote && (
                      <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                        {education.cgpaNote}
                      </span>
                    )}
                  </div>
                </div>

                {/* Entry 2 — Intermediate Education */}
                <div className="relative space-y-2 pt-2 border-t border-white/5">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[21px] top-3.5 w-2.5 h-2.5 rounded-full bg-cyan-400/75 ring-4 ring-[#101820]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
                    <span className="text-slate-300 font-semibold">Completed</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-cyan-400" aria-hidden="true" />
                      <span>{education.previousEducation.period}</span>
                    </span>
                  </div>

                  <div>
                    <h4 className="font-editorial text-base font-bold text-white leading-snug">
                      {education.previousEducation.level}
                    </h4>
                    <p className="text-sm text-slate-300 mt-0.5">
                      {education.previousEducation.institution}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400 inline-flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      <span>{education.previousEducation.location}</span>
                    </p>
                  </div>

                  <div className="inline-flex items-baseline gap-2 px-3 py-1.5 rounded-xl bg-dark-950/75 border border-white/10">
                    <span className="font-editorial text-lg font-bold text-white">
                      <ScoreCountUp value={interScoreNum} decimals={1} suffix="%" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* CARD 03 — WHAT DRIVES ME (4 cols desktop) */}
          <BentoCard
            className="md:col-span-1 lg:col-span-4"
            glowColor="rgba(216, 255, 88, 0.1)"
            borderAccent="rgba(216, 255, 88, 0.35)"
            delay={0.14}
          >
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-lime-brand font-semibold tracking-[0.1em] uppercase block">
                  03 / MOTIVATION
                </span>
                <h3 className="font-editorial text-xl font-bold text-white tracking-tight">
                  What Drives Me
                </h3>
              </div>

              <ul className="space-y-1">
                {about.drives.map((drive) => {
                  const Icon = DRIVE_ICONS[drive.icon];
                  return (
                    <li
                      key={drive.number}
                      className="group/row flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-white/[0.04] transition-colors"
                    >
                      <span className="w-9 h-9 rounded-lg bg-dark-950/80 border border-white/10 flex items-center justify-center text-lime-brand shrink-0 transition-transform duration-200 group-hover/row:scale-105 group-hover/row:-rotate-3">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="space-y-0.5">
                        <h4 className="font-editorial text-sm font-bold text-white">
                          <span className="font-mono text-[11px] text-slate-400 mr-1.5">
                            {drive.number}.
                          </span>
                          {drive.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                          {drive.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </BentoCard>

          {/* CARD 04 — HOW I BUILD (4 cols desktop) */}
          <BentoCard
            className="md:col-span-1 lg:col-span-4"
            glowColor="rgba(167, 139, 250, 0.14)"
            borderAccent="rgba(167, 139, 250, 0.45)"
            delay={0.21}
          >
            <div className="flex flex-col justify-between h-full gap-4">
              <div className="space-y-3.5">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-violet-300 font-semibold tracking-[0.1em] uppercase block">
                    04 / DEVELOPMENT APPROACH
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-white tracking-tight">
                    How I Build
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed pt-0.5">
                    {about.workflow.description}
                  </p>
                </div>

                {/* Connected Vertical 5-Step Workflow (all text always visible) */}
                <div className="relative pl-6 space-y-2.5">
                  <motion.span
                    aria-hidden="true"
                    initial={reducedMotion ? false : { scaleY: 0 }}
                    whileInView={reducedMotion ? undefined : { scaleY: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'top' }}
                    className="absolute left-[10px] top-3 bottom-3 w-px bg-gradient-to-b from-violet-400 via-emerald-400/60 to-transparent"
                  />

                  {about.workflow.steps.map((s, idx) => {
                    const Icon = WORKFLOW_ICONS[s.icon];
                    return (
                      <motion.div
                        key={s.step}
                        initial={reducedMotion ? false : { opacity: 0, x: -6 }}
                        whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: idx * 0.08 }}
                        className="relative flex items-start gap-2.5"
                      >
                        <span className="absolute -left-[24px] top-0.5 w-5 h-5 rounded-md bg-dark-950 border border-violet-400/35 flex items-center justify-center text-violet-300">
                          <Icon className="w-3 h-3" aria-hidden="true" />
                        </span>
                        <div className="leading-snug">
                          <h4 className="font-mono text-xs font-semibold text-white">
                            <span className="text-violet-300 mr-1">{s.step}</span>
                            {s.title}
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                            {s.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {workflowProjects.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10 font-mono text-[11px]">
                  <span className="text-slate-400">Examples:</span>
                  {workflowProjects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onOpenProject?.(p.id)}
                      className="inline-flex items-center gap-0.5 text-cyan-400 hover:underline cursor-pointer"
                    >
                      <span>{p.shortTitle}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </BentoCard>

          {/* CARD 05 — CURRENTLY EXPLORING (4 cols desktop) */}
          <BentoCard
            className="md:col-span-2 lg:col-span-4"
            glowColor="rgba(54, 217, 245, 0.13)"
            borderAccent="rgba(54, 217, 245, 0.4)"
            delay={0.28}
          >
            <div className="flex flex-col justify-between h-full gap-4">
              <div className="space-y-3">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-cyan-400 font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-2">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      {allowMotion && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-50" />
                      )}
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
                    </span>
                    <span>05 / LEARNING</span>
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-white tracking-tight">
                    Currently Exploring
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed pt-0.5">
                    {about.exploring.description}
                  </p>
                </div>

                {/* Accessible interactive rows (click / hover / keyboard focus reveals detail below) */}
                <div className="space-y-1.5" role="group" aria-label="Learning interests">
                  {about.exploring.items.map((item) => {
                    const isActive = activeInterest?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveInterestId(item.id)}
                        onMouseEnter={() => setActiveInterestId(item.id)}
                        onFocus={() => setActiveInterestId(item.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl border font-mono text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isActive
                            ? 'bg-cyan-500/10 border-cyan-400/45 text-white font-semibold'
                            : 'bg-dark-950/60 border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span>{item.title}</span>
                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                            isActive ? 'bg-cyan-400' : 'bg-white/20'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Always-visible explanation panel (no hover-only dependency on mobile) */}
              {activeInterest && (
                <div className="rounded-xl bg-dark-950/80 border border-cyan-400/20 p-3.5 space-y-0.5">
                  <span className="font-mono text-[11px] font-semibold text-cyan-400 block">
                    {activeInterest.title}
                  </span>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    {activeInterest.description}
                  </p>
                </div>
              )}
            </div>
          </BentoCard>

          {/* CARD 06 — WHAT'S NEXT (Full-width closing card, 12 cols desktop) */}
          <BentoCard
            className="md:col-span-2 lg:col-span-12"
            glowColor="rgba(216, 255, 88, 0.14)"
            borderAccent="rgba(216, 255, 88, 0.42)"
            delay={0.34}
            closingCard
          >
            {/* Minimal geometric accent grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(216,255,88,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,230,176,0.14) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
                maskImage: 'linear-gradient(to left, black 0%, transparent 78%)',
                WebkitMaskImage: 'linear-gradient(to left, black 0%, transparent 78%)',
              }}
            />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-lime-brand font-semibold tracking-[0.1em] uppercase">
                    06 / LOOKING AHEAD
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:py-0.5 rounded-lg sm:rounded-full bg-emerald-500/12 border border-emerald-400/35 font-mono text-[11px] font-medium text-emerald-400 leading-snug">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>{availability.status}</span>
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-white tracking-tight leading-tight">
                  {about.whatsNext.heading}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {about.whatsNext.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#contact"
                  onClick={handleConnectClick}
                  className="h-12 px-6 rounded-xl bg-lime-brand text-dark-950 font-sans font-bold text-sm inline-flex items-center gap-1.5 hover:bg-lime-hover transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-6px_rgba(216,255,88,0.42)] whitespace-nowrap"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {onOpenResume && (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="h-12 px-5 rounded-xl bg-dark-950/80 border border-white/15 hover:border-cyan-400/50 text-white font-mono text-xs font-semibold inline-flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                    <span>View Resume</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};
