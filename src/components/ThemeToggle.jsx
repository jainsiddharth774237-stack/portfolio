import React, { useState } from 'react';
import { useTheme, THEMES } from '../context/ThemeContext';
import { Sun, Moon, Sparkles, ChevronDown } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, setTheme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const getThemeDetails = (currentTheme) => {
    switch (currentTheme) {
      case THEMES.LIGHT:
        return {
          name: 'Crisp Light',
          icon: <Sun className="w-4 h-4 text-amber-500" />,
          desc: 'Clean & high-contrast light mode',
          badge: 'Light'
        };
      case THEMES.DARK:
        return {
          name: 'Obsidian Dark',
          icon: <Moon className="w-4 h-4 text-sky-400" />,
          desc: 'Deep minimalist dark mode',
          badge: 'Dark'
        };
      case THEMES.DEEP:
      default:
        return {
          name: 'Deep Blue & Purple',
          icon: <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />,
          desc: 'Signature Deep Indigo & Neon Purple',
          badge: 'Default / Active'
        };
    }
  };

  const activeDetails = getThemeDetails(theme);

  return (
    <div className="relative flex items-center">
      {/* Quick 1-Click Toggle: Deep Blue/Purple <-> Light */}
      <button
        onClick={toggleTheme}
        aria-label="Toggle theme between Deep Blue/Purple and Light"
        title={`Current: ${activeDetails.name}. Click to switch to ${theme === THEMES.LIGHT ? 'Deep Blue & Purple' : 'Light'}`}
        className="group relative flex items-center justify-center md:gap-1.5 lg:gap-2 p-2 md:px-2.5 lg:px-3 md:py-1.5 rounded-full glass-subcard hover:border-purple-500/60 transition-all duration-300 shadow-sm hover:shadow-glow-purple whitespace-nowrap"
      >
        <span className="flex items-center justify-center w-5 h-5 group-hover:scale-110 transition-transform shrink-0">
          {activeDetails.icon}
        </span>
        <span className="text-[11px] lg:text-xs font-semibold tracking-wide hidden md:inline-block text-primary">
          {theme === THEMES.DEEP ? 'Deep Blue & Purple' : theme === THEMES.LIGHT ? 'Light Mode' : 'Dark Mode'}
        </span>
        <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping hidden lg:inline-block opacity-75 shrink-0" />
      </button>

      {/* Dropdown Opener for explicit theme selection */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open theme options menu"
        className="hidden md:inline-flex items-center justify-center ml-1 p-1.5 rounded-full glass-subcard hover:border-purple-400/50 transition-all text-muted hover:text-primary"
      >
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-purple-400' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="hidden md:block">
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-12 z-50 w-64 p-2 rounded-2xl glass-panel shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="px-3 py-2 border-b border-main mb-1">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-purple-400">
                Choose Aesthetic Theme
              </p>
              <p className="text-[11px] text-muted">
                Initial theme is Deep Blue & Purple
              </p>
            </div>

            {/* Option 1: Deep Blue & Purple (Signature Initial Default) */}
            <button
              onClick={() => {
                setTheme(THEMES.DEEP);
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all mb-1 ${
                theme === THEMES.DEEP
                  ? 'bg-gradient-to-r from-indigo-950/80 to-purple-950/80 border border-purple-500/50 text-white shadow-glow-purple'
                  : 'hover:bg-purple-500/10 text-secondary'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg icon-box">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </span>
                <div>
                  <div className={`text-xs font-bold flex items-center gap-1.5 ${theme === THEMES.DEEP ? 'text-white' : 'text-primary'}`}>
                    Deep Blue & Purple
                    <span className={`text-[9px] px-1.5 py-0.2 rounded-full border ${theme === THEMES.DEEP ? 'bg-purple-500/20 text-purple-300 border-purple-500/30' : 'badge-pill'}`}>
                      Default
                    </span>
                  </div>
                  <div className={`text-[10px] ${theme === THEMES.DEEP ? 'text-slate-300' : 'text-muted'}`}>Midnight Indigo & Purple Neon</div>
                </div>
              </div>
            </button>

            {/* Option 2: Clean Modern Light */}
            <button
              onClick={() => {
                setTheme(THEMES.LIGHT);
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all mb-1 ${
                theme === THEMES.LIGHT
                  ? 'bg-purple-100/70 border border-purple-300 text-purple-950 shadow-sm'
                  : 'hover:bg-purple-500/10 text-secondary'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg bg-amber-100 border border-amber-300">
                  <Sun className="w-4 h-4 text-amber-600" />
                </span>
                <div>
                  <div className={`text-xs font-bold ${theme === THEMES.LIGHT ? 'text-slate-900' : 'text-primary'}`}>Crisp Light Mode</div>
                  <div className={`text-[10px] ${theme === THEMES.LIGHT ? 'text-slate-600' : 'text-muted'}`}>Clean, crisp & high contrast</div>
                </div>
              </div>
            </button>

            {/* Option 3: Obsidian OLED Dark */}
            <button
              onClick={() => {
                setTheme(THEMES.DARK);
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                theme === THEMES.DARK
                  ? 'bg-slate-900/90 border border-sky-400/50 text-white shadow-glow-blue'
                  : 'hover:bg-purple-500/10 text-secondary'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg bg-slate-800 border border-sky-400/30">
                  <Moon className="w-4 h-4 text-sky-400" />
                </span>
                <div>
                  <div className={`text-xs font-bold ${theme === THEMES.DARK ? 'text-white' : 'text-primary'}`}>Obsidian Dark</div>
                  <div className={`text-[10px] ${theme === THEMES.DARK ? 'text-slate-400' : 'text-muted'}`}>Minimal dark slate mode</div>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
