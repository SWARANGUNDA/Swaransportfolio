import React from 'react';

export type PreviewBadgeLabel =
  | 'Research Architecture Preview'
  | 'Architecture Preview'
  | 'Illustrative Interface'
  | 'Illustrative Product Interface'
  | 'Synthetic Data Preview'
  | 'Virtual Prototype'
  | 'Simulation Preview'
  | 'Research Workflow'
  | 'Conceptual Security Workflow'
  | 'Conceptual Engineering Render'
  | 'Application Preview'
  | 'Actual Application Screenshot';

interface IllustrativePreviewBadgeProps {
  label: PreviewBadgeLabel;
  tone?: 'emerald' | 'cyan' | 'lime' | 'amber' | 'slate';
}

const TONE_MAP: Record<NonNullable<IllustrativePreviewBadgeProps['tone']>, string> = {
  emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  lime: 'bg-lime-brand/10 text-lime-brand border-lime-brand/30',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-400/30',
  slate: 'bg-white/5 text-slate-300 border-white/15',
};

export const IllustrativePreviewBadge: React.FC<IllustrativePreviewBadgeProps> = ({
  label,
  tone = 'cyan',
}) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full border font-mono text-[10px] font-semibold tracking-wide whitespace-nowrap ${TONE_MAP[tone]}`}
    >
      {label}
    </span>
  );
};
