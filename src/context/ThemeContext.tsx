import React, { createContext, useContext, useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  lightThemeEnabled: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lightThemeEnabled = portfolioData.site.lightThemeEnabled;

  const [theme, setThemeState] = useState<Theme>(() => {
    if (!lightThemeEnabled) return 'dark';
    try {
      const saved = localStorage.getItem('sg_portfolio_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage failures
    }
    return 'dark';
  });

  useEffect(() => {
    const activeTheme: Theme = lightThemeEnabled ? theme : 'dark';
    const root = document.documentElement;
    const body = document.body;

    root.classList.remove('dark', 'light');
    body.classList.remove('dark', 'light');
    root.classList.add(activeTheme);
    body.classList.add(activeTheme);
    root.setAttribute('data-theme', activeTheme);

    try {
      localStorage.setItem('sg_portfolio_theme', activeTheme);
    } catch {
      // Ignore storage failures
    }
  }, [theme, lightThemeEnabled]);

  const toggleTheme = () => {
    if (!lightThemeEnabled) return;
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme: Theme) => {
    if (!lightThemeEnabled && newTheme === 'light') return;
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, lightThemeEnabled, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
