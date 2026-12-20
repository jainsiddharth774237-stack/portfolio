import React, { createContext, useContext, useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ThemeContext = createContext();

export const THEMES = {
  DEEP: 'deep', // Initial default: Deep Blue & Purple Combination
  LIGHT: 'light', // Modern crisp light theme
  DARK: 'dark', // Obsidian dark theme
};

export const ThemeProvider = ({ children }) => {
  // Initial theme is explicitly 'deep' (Deep Blue and Purple combination)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('sj-portfolio-theme');
      if (saved && Object.values(THEMES).includes(saved)) {
        return saved;
      }
    } catch (e) {
      // Safe fallback if localStorage is unavailable
    }
    return THEMES.DEEP;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-deep', 'theme-light', 'theme-dark', 'dark');

    if (theme === THEMES.LIGHT) {
      root.classList.add('theme-light');
    } else if (theme === THEMES.DARK) {
      root.classList.add('theme-dark', 'dark');
    } else {
      // Default & Initial: Deep Blue & Purple
      root.classList.add('theme-deep', 'dark');
    }

    try {
      localStorage.setItem('sj-portfolio-theme', theme);
    } catch (e) {
      // Safe fallback
    }

    // Re-enable smooth transitions after initial paint settles
    const rafId = requestAnimationFrame(() => {
      root.classList.remove('no-theme-transition');
      try {
        ScrollTrigger.refresh();
      } catch (e) {
        // Safe fallback
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [theme]);

  // Main toggle function: switches between the primary deep-blue-purple theme and light theme
  const toggleTheme = () => {
    setTheme(prev => (prev === THEMES.LIGHT ? THEMES.DEEP : THEMES.LIGHT));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, THEMES }}>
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
