import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, X, Mail, FileText, Github, Linkedin, Sun, Moon } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { personalSkillGroups } from '../../data/skills';
import { useTheme } from '../../context/ThemeContext';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectResearch?: (manuscriptId: string) => void;
  onOpenResume: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  group: string;
  keywords?: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onSelectResearch,
  onOpenResume,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { theme, lightThemeEnabled, toggleTheme } = useTheme();

  const items = useMemo<PaletteItem[]>(() => {
    const scrollTo = (href: string) => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const sectionItems: PaletteItem[] = portfolioData.navigation.map((n) => ({
      id: `section-${n.href}`,
      label: n.label,
      group: 'Section',
      action: () => scrollTo(n.href),
    }));

    const projectItems: PaletteItem[] = portfolioData.projects.map((p) => ({
      id: `project-${p.id}`,
      label: `${p.shortTitle} — ${p.category} (${p.status})`,
      group: 'Project',
      keywords: `${p.title} ${p.subtitle} ${p.status} ${p.researchId ?? ''}`,
      action: () => onSelectProject(p.id),
    }));

    const researchItems: PaletteItem[] = onSelectResearch
      ? portfolioData.manuscripts.map((m) => ({
          id: `research-${m.id}`,
          label: `${m.shortTitle} — ${m.journal} (${m.publicStatus})`,
          group: 'Research',
          action: () => onSelectResearch(m.id),
        }))
      : [];

    const seenSkillNames = new Set<string>();
    const skillItems: PaletteItem[] = personalSkillGroups.flatMap((g) =>
      [...g.primarySkills, ...(g.workingKnowledge ?? [])]
        .filter((s) => {
          if (!s.visible || seenSkillNames.has(s.name.toLowerCase())) return false;
          seenSkillNames.add(s.name.toLowerCase());
          return true;
        })
        .map((s) => ({
          id: `skill-${s.id}`,
          label: s.name,
          group: 'Skill',
          keywords: `${s.classification} ${s.category}`,
          action: () => scrollTo('#skills'),
        }))
    );

    const actionItems: PaletteItem[] = [
      ...(portfolioData.site.resumeEnabled
        ? [{ id: 'act-resume', label: 'View / Download Resume (PDF)', group: 'Action', action: onOpenResume }]
        : []),
      {
        id: 'act-copy-email',
        label: `Copy Email (${portfolioData.personal.contact.email})`,
        group: 'Action',
        action: () => {
          navigator.clipboard?.writeText(portfolioData.personal.contact.email).catch(() => {});
        },
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile',
        group: 'Link',
        action: () => window.open(portfolioData.personal.contact.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Link',
        action: () => window.open(portfolioData.personal.contact.linkedin, '_blank', 'noopener,noreferrer'),
      },
      ...(lightThemeEnabled
        ? [
            {
              id: 'act-theme',
              label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
              group: 'Theme',
              action: toggleTheme,
            },
          ]
        : []),
    ];

    return [...sectionItems, ...projectItems, ...researchItems, ...actionItems, ...skillItems];
  }, [onSelectProject, onSelectResearch, onOpenResume, theme, lightThemeEnabled, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          (item.keywords?.toLowerCase().includes(q) ?? false)
      )
      .slice(0, 18);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        const chosen = filtered[activeIndex];
        onClose();
        chosen.action();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, filtered, activeIndex]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-dark-950/85 backdrop-blur-md"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -12 }}
          transition={{ duration: 0.18 }}
          className="w-full max-w-2xl bg-dark-900 border border-white/15 rounded-2xl shadow-2xl overflow-hidden font-mono"
        >
          <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-dark-950">
            <Search className="w-4 h-4 text-lime-brand shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sections, projects, skills, or actions..."
              className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close command palette"
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-5 py-2 bg-dark-950/60 border-b border-white/5 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
            <span>↑↓ Navigate</span>
            <span>Enter Select</span>
            <span>Esc Close</span>
            <div className="ml-auto flex items-center gap-2.5">
              {portfolioData.site.resumeEnabled && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenResume();
                  }}
                  className="hover:text-lime-brand inline-flex items-center gap-1 cursor-pointer"
                >
                  <FileText className="w-3 h-3" />
                  <span>Resume</span>
                </button>
              )}
              <a
                href={portfolioData.personal.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 inline-flex items-center gap-1"
              >
                <Github className="w-3 h-3" />
              </a>
              <a
                href={portfolioData.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 inline-flex items-center gap-1"
              >
                <Linkedin className="w-3 h-3" />
              </a>
              <a
                href={`mailto:${portfolioData.personal.contact.email}`}
                className="hover:text-cyan-400 inline-flex items-center gap-1"
              >
                <Mail className="w-3 h-3" />
              </a>
              {lightThemeEnabled && (
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="hover:text-amber-300 cursor-pointer"
                >
                  {theme === 'dark' ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
                </button>
              )}
            </div>
          </div>

          <ul role="listbox" className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filtered.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      onClose();
                      item.action();
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between text-xs transition-colors cursor-pointer ${
                      selected
                        ? 'bg-lime-brand text-dark-950 font-bold'
                        : 'text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded uppercase shrink-0 ${
                          selected
                            ? 'bg-dark-950/15 text-dark-950'
                            : 'bg-dark-950 text-cyan-400 border border-white/10'
                        }`}
                      >
                        {item.group}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 ml-2" />
                  </button>
                </li>
              );
            })}

            {filtered.length === 0 && (
              <li className="py-8 text-center text-xs text-slate-400">
                No matching sections, projects, skills, or actions for &ldquo;{query}&rdquo;.
              </li>
            )}
          </ul>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
