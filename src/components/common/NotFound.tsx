import React from 'react';
import { Home, FolderGit2 } from 'lucide-react';

interface NotFoundProps {
  onReturnHome: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onReturnHome }) => {
  const handleExploreProjects = () => {
    onReturnHome();
    window.requestAnimationFrame(() => {
      const el = document.getElementById('projects');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950 text-slate-100 p-6">
      <div className="max-w-md w-full p-8 sm:p-10 rounded-2xl bg-dark-900 border border-white/10 text-center space-y-5 shadow-xl">
        <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest block">
          Error 404
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-white">
          404 — Page Not Found
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          The page you&apos;re looking for may have moved or no longer exists.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onReturnHome}
            className="h-11 px-5 rounded-xl bg-lime-brand text-dark-950 font-mono font-bold text-xs inline-flex items-center gap-2 hover:bg-lime-hover transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <button
            type="button"
            onClick={handleExploreProjects}
            className="h-11 px-5 rounded-xl bg-dark-800 border border-white/15 text-slate-200 font-mono font-semibold text-xs inline-flex items-center gap-2 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
          >
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span>Explore Projects</span>
          </button>
        </div>
      </div>
    </div>
  );
};
