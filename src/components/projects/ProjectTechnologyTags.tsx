import React from 'react';

interface ProjectTechnologyTagsProps {
  technologies: string[];
}

export const ProjectTechnologyTags: React.FC<ProjectTechnologyTagsProps> = ({
  technologies,
}) => {
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Primary technologies">
      {technologies.slice(0, 4).map((tech) => (
        <li
          key={tech}
          className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/12 font-sans text-xs sm:text-[13px] font-medium text-slate-200"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
};
