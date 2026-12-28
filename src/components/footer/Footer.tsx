import React, { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const [time, setTime] = useState('');
  const { personal } = portfolioData;

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: true,
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateTime();
    const interval = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <footer className="bg-dark-950 border-t border-white/10 py-10 text-slate-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="px-2 py-0.5 rounded bg-dark-900 border border-cyan-400/40 font-bold text-cyan-400">
                {personal.initials}
              </span>
              <span className="font-editorial text-base font-bold text-white">
                {personal.name}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Applied AI, explainable machine learning &amp; full-stack engineering · {personal.contact.location}
              {time ? ` · ${time} IST` : ''}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={personal.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="h-10 w-10 rounded-xl bg-dark-900 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="h-10 w-10 rounded-xl bg-dark-900 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.contact.email}`}
              aria-label="Send email"
              className="h-10 w-10 rounded-xl bg-dark-900 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="h-10 px-3.5 rounded-xl bg-dark-900 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>© {new Date().getFullYear()} {personal.name}.</span>
          <span>{personal.education.institution}</span>
        </div>
      </div>
    </footer>
  );
};
