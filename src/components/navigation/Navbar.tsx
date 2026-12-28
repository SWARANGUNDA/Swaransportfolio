import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Search, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  onOpenCommandPalette,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { theme, lightThemeEnabled, toggleTheme } = useTheme();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const navLinks = portfolioData.navigation;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = navLinks.map((l) => l.href.substring(1));
      const readingLine = window.innerHeight * 0.32;

      if (window.scrollY < 100) {
        setActiveSection('hero');
        return;
      }

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= readingLine && rect.bottom > readingLine) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  // Close mobile drawer on Escape or outside click and restore focus
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node) &&
        !menuButtonRef.current?.contains(e.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const targetId = href.substring(1);
    setActiveSection(targetId);

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (window.location.hash !== href) {
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          isScrolled
            ? 'py-3 bg-dark-950/90 backdrop-blur-lg border-b border-white/10 shadow-[0_6px_24px_rgba(0,0,0,0.45)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
          {/* SG Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="flex items-center gap-2.5 group shrink-0"
            aria-label={`${portfolioData.personal.name} — Home`}
          >
            <div className="px-2.5 py-1 rounded-lg bg-dark-900 border border-cyan-400/40 font-mono font-extrabold text-sm text-cyan-400 group-hover:border-lime-brand/60 transition-colors">
              {portfolioData.personal.initials}
            </div>
            <span className="hidden sm:inline font-editorial text-sm font-bold text-white tracking-wide">
              {portfolioData.personal.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-dark-900/80 border border-white/10 backdrop-blur-md font-mono text-xs"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-lime-brand text-dark-950 font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Utility Controls */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="h-9 px-3 rounded-full bg-dark-900/85 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors flex items-center gap-2 text-xs font-mono cursor-pointer"
              title="Open command palette (Ctrl+K / Cmd+K)"
              aria-label="Open search command palette"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden xl:inline text-slate-400">Ctrl+K</span>
            </button>

            {lightThemeEnabled && (
              <button
                type="button"
                onClick={toggleTheme}
                className="h-9 w-9 rounded-full bg-dark-900/85 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors flex items-center justify-center cursor-pointer"
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-300" />
                ) : (
                  <Moon className="w-4 h-4 text-cyan-400" />
                )}
              </button>
            )}

            {portfolioData.site.resumeEnabled && (
              <button
                type="button"
                onClick={onOpenResume}
                data-resume-trigger="true"
                className="h-9 px-4 rounded-full bg-lime-brand text-dark-950 hover:bg-lime-hover text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="h-10 w-10 rounded-xl bg-dark-900 border border-white/10 text-cyan-400 flex items-center justify-center cursor-pointer"
              aria-label="Open search command palette"
            >
              <Search className="w-4 h-4" />
            </button>

            {lightThemeEnabled && (
              <button
                type="button"
                onClick={toggleTheme}
                className="h-10 w-10 rounded-xl bg-dark-900 border border-white/10 text-slate-200 flex items-center justify-center cursor-pointer"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-300" />
                ) : (
                  <Moon className="w-4 h-4 text-cyan-400" />
                )}
              </button>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="h-10 w-10 rounded-xl bg-dark-900 border border-white/10 text-slate-200 flex items-center justify-center cursor-pointer"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={drawerRef}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-30 bg-dark-950/98 backdrop-blur-xl px-6 py-8 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className={`w-full text-left py-3.5 px-3 rounded-xl font-editorial text-xl font-bold transition-colors border-b border-white/5 ${
                      isActive ? 'text-lime-brand' : 'text-white hover:text-cyan-400'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            <div className="space-y-4 pt-6">
              {portfolioData.site.resumeEnabled && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full h-12 rounded-xl bg-lime-brand text-dark-950 font-mono font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View / Download Resume</span>
                </button>
              )}
              <div className="text-center font-mono text-xs text-slate-400">
                {portfolioData.personal.education.institutionShort} · {portfolioData.personal.education.cgpa}/{portfolioData.personal.education.cgpaScale} CGPA · Class of {portfolioData.personal.education.expectedGraduation}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
