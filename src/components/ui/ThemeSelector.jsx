import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check, ChevronDown } from 'lucide-react';
import { THEMES } from '../../data/themesData';

export default function ThemeSelector({ currentTheme, onSelectTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const activeTheme = THEMES.find((t) => t.id === currentTheme) || THEMES[0];
  const isLight = currentTheme === 'light';

  // Close on outside click or Escape key
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className={`min-h-[44px] min-w-[44px] whitespace-nowrap shrink-0 flex items-center justify-center gap-2 px-3 sm:px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 ease-apple active:scale-[0.97] cursor-pointer border backdrop-blur-xl ${
          currentTheme === 'darkroom'
            ? 'bg-red-950/70 border-red-500/45 text-red-200 shadow-[0_0_16px_rgba(239,68,68,0.22)] hover:border-red-400/70'
            : currentTheme === 'midnight'
            ? 'bg-sky-950/70 border-sky-500/45 text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.22)] hover:border-sky-400/70'
            : currentTheme === 'sepia'
            ? 'bg-amber-950/70 border-amber-600/45 text-amber-200 shadow-[0_0_16px_rgba(217,119,6,0.22)] hover:border-amber-500/70'
            : isLight
            ? 'bg-white/85 border-black/10 text-zinc-800 hover:bg-white hover:border-amber-500/60 shadow-[0_2px_12px_rgba(0,0,0,0.05)]'
            : 'bg-zinc-900/80 border-white/12 text-amber-200 hover:bg-zinc-800/85 hover:border-amber-400/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_4px_16px_rgba(0,0,0,0.3)]'
        }`}
        title="Change Exhibition Gallery Theme (Shortcut: [T])"
      >
        {/* Color Dot Swatch */}
        <span
          className="w-2.5 h-2.5 rounded-full shadow-xs ring-1 ring-black/20 shrink-0"
          style={{ backgroundColor: activeTheme.primaryColor }}
        />
        <Palette className="w-3.5 h-3.5 opacity-80 shrink-0" />
        <span className="hidden sm:inline font-mono-tech tracking-wide text-[11px]">
          {activeTheme.name}
        </span>
        <ChevronDown
          className={`w-3 h-3 opacity-60 transition-transform duration-300 ease-apple shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Floating Apple Liquid-Glass Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 440, damping: 32 }}
            className={`absolute right-0 mt-2.5 w-[min(18.5rem,calc(100vw-2rem))] rounded-2xl backdrop-blur-2xl backdrop-saturate-180 border p-2 z-50 overflow-hidden ${
              isLight
                ? 'bg-white/94 border-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_24px_60px_rgba(0,0,0,0.14)]'
                : 'bg-[#111116]/94 border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_60px_rgba(0,0,0,0.75)]'
            }`}
          >
            <div
              className={`px-3 py-2 border-b flex items-center justify-between ${
                isLight ? 'border-black/6' : 'border-white/8'
              }`}
            >
              <span
                className={`text-[10px] uppercase tracking-widest font-mono-tech font-semibold ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                Exhibition Ambience
              </span>
              <span
                className={`text-[9px] font-mono-tech px-1.5 py-0.5 rounded-md ${
                  isLight ? 'bg-black/5 text-zinc-500' : 'bg-white/5 text-zinc-400'
                }`}
              >
                [T] to cycle
              </span>
            </div>

            <div className="space-y-1 pt-1.5">
              {THEMES.map((theme) => {
                const isSelected = theme.id === currentTheme;
                return (
                  <button
                    type="button"
                    key={theme.id}
                    onClick={() => {
                      onSelectTheme(theme.id);
                      setIsOpen(false);
                    }}
                    className={`w-full min-h-[44px] flex items-center justify-between p-2.5 rounded-xl text-left transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                      isSelected
                        ? isLight
                          ? 'bg-amber-50/95 border border-amber-400/50 shadow-xs'
                          : 'bg-white/12 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                        : isLight
                        ? 'hover:bg-black/4 border border-transparent'
                        : 'hover:bg-white/6 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* 3-color Palette Preview Swatch */}
                      <div className="flex -space-x-1.5 items-center shrink-0">
                        {theme.swatches.map((col, idx) => (
                          <span
                            key={idx}
                            className="w-3.5 h-3.5 rounded-full ring-1 ring-black/20 shadow-xs"
                            style={{ backgroundColor: col }}
                          />
                        ))}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`text-xs font-semibold ${
                              isSelected
                                ? isLight
                                  ? 'text-amber-950 font-bold'
                                  : 'text-white'
                                : isLight
                                ? 'text-zinc-800'
                                : 'text-zinc-200'
                            }`}
                          >
                            {theme.name}
                          </span>
                          {theme.badge && (
                            <span
                              className={`text-[9px] font-mono-tech px-1.5 py-0.5 rounded-md border ${
                                isLight
                                  ? 'bg-zinc-100 text-zinc-600 border-zinc-200'
                                  : 'bg-white/6 text-zinc-400 border-white/10'
                              }`}
                            >
                              {theme.badge}
                            </span>
                          )}
                        </div>
                        <span
                          className={`text-[11px] block font-serif-elegant italic truncate ${
                            isLight ? 'text-zinc-600' : 'text-zinc-400'
                          }`}
                        >
                          {theme.subtitle}
                        </span>
                      </div>
                    </div>

                    {isSelected && (
                      <Check
                        className="w-4 h-4 ml-2 shrink-0"
                        style={{ color: theme.primaryColor }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
