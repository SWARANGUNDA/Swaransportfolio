import React from 'react';
import { Brain, Code2 } from 'lucide-react';

interface FloatingBadgesProps {
  parallaxOffset?: { x: number; y: number };
}

export const FloatingBadges: React.FC<FloatingBadgesProps> = ({
  parallaxOffset = { x: 0, y: 0 },
}) => {
  return (
    <div
      className="hidden md:block absolute inset-0 pointer-events-none select-none z-[20]"
      style={{
        transform: `translate(${parallaxOffset.x * 0.2}px, ${parallaxOffset.y * 0.2}px)`,
        transition: 'transform 0.2s ease-out',
      }}
      aria-hidden="true"
    >
      {/* Badge 1: Applied AI / ML */}
      <div className="absolute top-[15%] -left-2 lg:-left-10">
        <div className="badge-float-1 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-dark-950/85 backdrop-blur-md border border-white/15 shadow-md">
          <Brain className="w-3.5 h-3.5 text-lime-brand shrink-0" />
          <span className="font-mono text-xs font-semibold text-white whitespace-nowrap">
            Applied AI / ML
          </span>
        </div>
      </div>

      {/* Badge 2: Full-Stack */}
      <div className="absolute bottom-[24%] -right-2 lg:-right-6">
        <div className="badge-float-2 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-dark-950/85 backdrop-blur-md border border-white/15 shadow-md">
          <Code2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="font-mono text-xs font-semibold text-white whitespace-nowrap">
            Full-Stack
          </span>
        </div>
      </div>
    </div>
  );
};
