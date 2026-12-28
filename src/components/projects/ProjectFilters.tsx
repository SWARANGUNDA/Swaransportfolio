import React from 'react';
import { motion } from 'framer-motion';
import { ProjectFilterCategory } from '../../types/portfolio';

interface ProjectFiltersProps {
  categories: ProjectFilterCategory[];
  activeCategory: ProjectFilterCategory;
  onSelectCategory: (category: ProjectFilterCategory) => void;
}

export const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center gap-2.5"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectCategory(category)}
            className={`relative h-9 sm:h-10 px-4 sm:px-5 rounded-full font-mono text-xs sm:text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap border ${
              isActive
                ? 'border-lime-brand text-midnight font-semibold'
                : 'border-white/15 bg-transparent text-slate-200 hover:border-white/35 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="projects-active-filter-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-lime-brand shadow-[0_0_20px_rgba(216,255,88,0.28)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
};
