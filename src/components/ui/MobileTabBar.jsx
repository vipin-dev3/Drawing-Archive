import React from 'react';
import { Compass, Search, Palette, Mail } from 'lucide-react';
import { getTheme } from '../../data/themesData';

/**
 * Compact thumb-first mobile bottom tab bar (< md screens).
 * Keeps primary gallery actions reachable one-handed with safe-area-inset-bottom clearance.
 */
export default function MobileTabBar({
  currentTheme = 'atelier',
  onCycleTheme,
  onFocusSearch,
  onJumpToCommission,
}) {
  const activeTheme = getTheme(currentTheme);
  const isLight = activeTheme.isLight;

  const scrollToGallery = () => {
    const el = document.getElementById('gallery-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className={`md:hidden fixed bottom-0 inset-x-0 z-35 pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] border-t backdrop-blur-2xl backdrop-saturate-180 transition-colors duration-300 ${
        isLight
          ? 'bg-[#f5f5f7]/88 border-black/8 text-zinc-700 shadow-[0_-6px_24px_rgba(0,0,0,0.06)]'
          : 'bg-[#09090c]/88 border-white/10 text-zinc-300 shadow-[0_-8px_32px_rgba(0,0,0,0.55)]'
      }`}
    >
      <div className="grid grid-cols-4 gap-1 px-2 py-1.5">
        <button
          type="button"
          onClick={scrollToGallery}
          aria-label="Jump to Archive"
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10px] font-medium transition-all active:scale-95 cursor-pointer ${
            isLight ? 'hover:bg-black/5 text-zinc-700' : 'hover:bg-white/8 text-zinc-200'
          }`}
        >
          <Compass className="w-4 h-4 text-amber-500" />
          <span>Archive</span>
        </button>

        <button
          type="button"
          onClick={onFocusSearch}
          aria-label="Focus Search"
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10px] font-medium transition-all active:scale-95 cursor-pointer ${
            isLight ? 'hover:bg-black/5 text-zinc-700' : 'hover:bg-white/8 text-zinc-200'
          }`}
        >
          <Search className="w-4 h-4 opacity-80" />
          <span>Search</span>
        </button>

        <button
          type="button"
          onClick={onCycleTheme}
          aria-label="Cycle Ambience"
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10px] font-medium transition-all active:scale-95 cursor-pointer ${
            isLight ? 'hover:bg-black/5 text-zinc-700' : 'hover:bg-white/8 text-zinc-200'
          }`}
        >
          <span className="relative inline-flex items-center justify-center">
            <Palette className="w-4 h-4 opacity-85" />
            <span
              className="w-2 h-2 rounded-full ring-1 ring-black/25 absolute -top-0.5 -right-1"
              style={{ backgroundColor: activeTheme.primaryColor }}
            />
          </span>
          <span className="truncate max-w-[72px]">Ambience</span>
        </button>

        <button
          type="button"
          onClick={onJumpToCommission}
          aria-label="Jump to Commission"
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10px] font-semibold transition-all active:scale-95 cursor-pointer ${
            isLight
              ? 'text-amber-800 hover:bg-amber-500/10'
              : 'text-amber-300 hover:bg-amber-500/10'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Inquire</span>
        </button>
      </div>
    </nav>
  );
}
