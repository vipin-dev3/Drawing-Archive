import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Mail, Menu, X } from 'lucide-react';
import StudioAudio from './StudioAudio';
import TempleLogo from './TempleLogo';
import ThemeSelector from './ThemeSelector';
import { THEMES } from '../../data/themesData';

export default function Navbar({
  currentTheme = 'atelier',
  onSelectTheme,
  onOpenCommission,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isLight = currentTheme === 'light';

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 pt-[env(safe-area-inset-top)] backdrop-blur-2xl backdrop-saturate-180 transition-all duration-300 ease-apple ${
        isLight
          ? isScrolled
            ? 'bg-[#f5f5f7]/84 border-b border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.05)]'
            : 'bg-[#f5f5f7]/72 border-b border-black/5'
          : isScrolled
          ? 'bg-[#09090c]/84 border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-[#070709]/72 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
        {/* Brand / Atelier Logo */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="min-h-[44px] flex items-center gap-2.5 sm:gap-3 group cursor-pointer active:scale-[0.98] transition-transform duration-200 rounded-xl pr-1"
          aria-label="Scroll to top"
        >
          <div
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center transition-all duration-300 ease-apple p-1 shrink-0 ${
              isLight
                ? 'bg-gradient-to-br from-amber-50 via-white to-amber-100/60 border-amber-500/30 shadow-[0_2px_14px_rgba(212,175,55,0.18)] group-hover:border-amber-500/60 group-hover:shadow-[0_4px_20px_rgba(212,175,55,0.28)]'
                : 'bg-gradient-to-br from-amber-950/40 via-zinc-900/90 to-black border-amber-500/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_20px_rgba(212,175,55,0.22)] group-hover:border-amber-400/60 group-hover:shadow-[0_0_26px_rgba(212,175,55,0.38)]'
            }`}
          >
            <TempleLogo
              className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(212,175,55,0.45)] transition-transform duration-300 ease-apple group-hover:scale-105"
              id="nav-temple-logo"
            />
          </div>
          <span
            className={`font-display tracking-[0.18em] sm:tracking-[0.2em] text-sm sm:text-lg font-bold uppercase transition-colors duration-300 ${
              isLight ? 'text-[#1d1d1f]' : 'text-zinc-100'
            }`}
          >
            AVATAR
          </span>
        </button>

        {/* Desktop Navigation Links (lg+ to prevent 768px tablet header crowding/wrapping) */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center gap-6 xl:gap-8 text-xs uppercase tracking-widest ${
            isLight ? 'text-zinc-600' : 'text-zinc-400'
          }`}
        >
          <button
            type="button"
            onClick={() => scrollToSection('gallery-section')}
            className={`min-h-[44px] px-2 whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer active:scale-95 rounded-lg ${
              isLight ? 'hover:text-[#1d1d1f]' : 'hover:text-amber-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Exhibition Archive</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('commission-section')}
            className={`min-h-[44px] px-2 whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer active:scale-95 rounded-lg ${
              isLight ? 'hover:text-[#1d1d1f]' : 'hover:text-amber-200'
            }`}
          >
            <Mail className="w-3.5 h-3.5 opacity-70 shrink-0" />
            <span>Custom Requests</span>
          </button>
        </nav>

        {/* Right Action Bar */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Studio Audio */}
          <StudioAudio isLight={isLight} />

          {/* Gallery Ambient Theme Selector */}
          <ThemeSelector
            currentTheme={currentTheme}
            onSelectTheme={onSelectTheme}
          />

          {/* Commission Request CTA button */}
          <button
            type="button"
            onClick={onOpenCommission}
            className={`hidden sm:flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 ease-apple active:scale-[0.97] cursor-pointer ${
              isLight
                ? 'text-amber-950 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border border-amber-500/50 hover:brightness-105 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_2px_12px_rgba(212,175,55,0.28)]'
                : 'text-amber-100 bg-gradient-to-b from-amber-600/70 to-amber-800/75 border border-amber-400/40 hover:border-amber-300/70 hover:brightness-110 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_0_20px_rgba(245,158,11,0.22)]'
            }`}
          >
            <span>Request Drawing</span>
          </button>

          {/* Mobile/Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full transition-all active:scale-95 ${
              isLight
                ? 'text-zinc-700 hover:text-black hover:bg-black/5'
                : 'text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Sheet with fluid Apple spring reveal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
            className={`lg:hidden max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto px-[max(1.25rem,env(safe-area-inset-left))] py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4 backdrop-blur-2xl backdrop-saturate-180 border-b ${
              isLight
                ? 'bg-white/94 border-zinc-200 shadow-[0_18px_40px_rgba(0,0,0,0.08)]'
                : 'bg-[#0d0d12]/94 border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.6)]'
            }`}
          >
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => scrollToSection('gallery-section')}
                className={`min-h-[44px] flex items-center gap-2.5 w-full text-left text-sm uppercase tracking-widest px-2 rounded-xl transition-colors ${
                  isLight ? 'text-zinc-800 hover:text-amber-700 hover:bg-black/4' : 'text-zinc-200 hover:text-amber-300 hover:bg-white/6'
                }`}
              >
                <Compass className="w-4 h-4 text-amber-500" />
                <span>Exhibition Archive</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('commission-section')}
                className={`min-h-[44px] flex items-center gap-2.5 w-full text-left text-sm uppercase tracking-widest px-2 rounded-xl transition-colors ${
                  isLight ? 'text-zinc-800 hover:text-amber-700 hover:bg-black/4' : 'text-zinc-200 hover:text-amber-300 hover:bg-white/6'
                }`}
              >
                <Mail className="w-4 h-4 text-amber-500/80" />
                <span>Custom Commissions</span>
              </button>
            </div>

            <div
              className={`pt-3 border-t space-y-2.5 ${
                isLight ? 'border-zinc-200' : 'border-white/10'
              }`}
            >
              <span
                className={`text-[10px] font-mono-tech uppercase tracking-widest block px-1 ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                Theme Ambience
              </span>
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2">
                {THEMES.map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => {
                      onSelectTheme(t.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`min-h-[44px] flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-mono-tech border transition-all active:scale-[0.97] ${
                      currentTheme === t.id
                        ? isLight
                          ? 'bg-amber-50 border-amber-300 text-amber-950 font-bold shadow-xs'
                          : 'bg-white/12 border-white/25 text-white'
                        : isLight
                        ? 'bg-zinc-100/80 border-zinc-200 text-zinc-700'
                        : 'bg-zinc-900/60 border-white/5 text-zinc-300'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full ring-1 ring-black/20 shrink-0"
                      style={{ backgroundColor: t.primaryColor }}
                    />
                    <span className="truncate">{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommission();
                }}
                className={`w-full min-h-[48px] py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-center transition-all active:scale-[0.98] ${
                  isLight
                    ? 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-amber-950 border border-amber-500/50 shadow-xs'
                    : 'bg-amber-500/20 text-amber-200 border border-amber-500/40'
                }`}
              >
                Request Custom Drawing
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
