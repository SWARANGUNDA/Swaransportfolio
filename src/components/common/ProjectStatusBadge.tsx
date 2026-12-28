import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ProjectStatus } from '../../types/portfolio';

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

export const ProjectStatusBadge: React.FC<ProjectStatusBadgeProps> = ({
  status,
  className = '',
}) => {
  const isCompleted = status === 'Completed';

  return (
    <span
      className={`project-status-badge inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10px] sm:text-[11px] font-semibold whitespace-nowrap ${
        isCompleted
          ? 'project-status-completed bg-emerald-500/12 border-emerald-400/35 text-emerald-400'
          : 'project-status-indev bg-amber-500/12 border-amber-400/35 text-amber-300'
      } ${className}`}
    >
      {isCompleted ? (
        <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
      ) : (
        <span
          className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0 project-status-dot"
          aria-hidden="true"
        />
      )}
      <span>{status}</span>
    </span>
  );
};
