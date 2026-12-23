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
      className={`fixed top-0 left-0 right-0 z-40 backdrop-blur-2xl backdrop-saturate-180 transition-all duration-300 ease-apple ${
        isLight
          ? isScrolled
            ? 'bg-[#f5f5f7]/82 border-b border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.05)]'
            : 'bg-[#f5f5f7]/70 border-b border-black/5'
          : isScrolled
          ? 'bg-[#09090c]/82 border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-[#070709]/70 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand / Atelier Logo */}
        <div
          className="flex items-center gap-3 group cursor-pointer active:scale-[0.98] transition-transform duration-200"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div
            className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-300 ease-apple p-1 ${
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
            className={`font-display tracking-[0.2em] text-base sm:text-lg font-bold uppercase transition-colors duration-300 ${
              isLight ? 'text-[#1d1d1f]' : 'text-zinc-100'
            }`}
          >
            AVATAR
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav
          className={`hidden md:flex items-center gap-8 text-xs uppercase tracking-widest ${
            isLight ? 'text-zinc-600' : 'text-zinc-400'
          }`}
        >
          <button
            onClick={() => scrollToSection('gallery-section')}
            className={`transition-all duration-200 flex items-center gap-1.5 cursor-pointer active:scale-95 ${
              isLight ? 'hover:text-[#1d1d1f]' : 'hover:text-amber-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-amber-500" />
            <span>Exhibition Archive</span>
          </button>
          <button
            onClick={() => scrollToSection('commission-section')}
            className={`transition-all duration-200 flex items-center gap-1.5 cursor-pointer active:scale-95 ${
              isLight ? 'hover:text-[#1d1d1f]' : 'hover:text-amber-200'
            }`}
          >
            <Mail className="w-3.5 h-3.5 opacity-70" />
            <span>Custom Requests</span>
          </button>
        </nav>

        {/* Right Action Bar */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Studio Audio */}
          <StudioAudio isLight={isLight} />

          {/* Gallery Ambient Theme Selector */}
          <ThemeSelector
            currentTheme={currentTheme}
            onSelectTheme={onSelectTheme}
          />

          {/* Commission Request CTA button */}
          <button
            onClick={onOpenCommission}
            className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 ease-apple active:scale-[0.97] cursor-pointer ${
              isLight
                ? 'text-amber-950 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border border-amber-500/50 hover:brightness-105 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_2px_12px_rgba(212,175,55,0.28)]'
                : 'text-amber-100 bg-gradient-to-b from-amber-600/70 to-amber-800/75 border border-amber-400/40 hover:border-amber-300/70 hover:brightness-110 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_0_20px_rgba(245,158,11,0.22)]'
            }`}
          >
            <span>Request Drawing</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-full transition-all active:scale-95 ${
              isLight
                ? 'text-zinc-700 hover:text-black hover:bg-black/5'
                : 'text-zinc-400 hover:text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu with fluid Apple spring reveal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
            className={`md:hidden px-6 py-6 space-y-4 backdrop-blur-2xl backdrop-saturate-180 border-b ${
              isLight
                ? 'bg-white/92 border-zinc-200 shadow-[0_18px_40px_rgba(0,0,0,0.08)]'
                : 'bg-[#0d0d12]/92 border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.6)]'
            }`}
          >
            <button
              onClick={() => scrollToSection('gallery-section')}
              className={`block w-full text-left text-sm uppercase tracking-widest py-1.5 transition-colors ${
                isLight ? 'text-zinc-800 hover:text-amber-700' : 'text-zinc-300 hover:text-amber-300'
              }`}
            >
              Exhibition Archive
            </button>
            <button
              onClick={() => scrollToSection('commission-section')}
              className={`block w-full text-left text-sm uppercase tracking-widest py-1.5 transition-colors ${
                isLight ? 'text-zinc-800 hover:text-amber-700' : 'text-zinc-300 hover:text-amber-300'
              }`}
            >
              Custom Commissions
            </button>

            <div
              className={`pt-3 border-t space-y-2 ${
                isLight ? 'border-zinc-200' : 'border-white/10'
              }`}
            >
              <span
                className={`text-[10px] font-mono-tech uppercase tracking-widest block ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                Theme Ambience
              </span>
              <div className="grid grid-cols-2 gap-2">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      onSelectTheme(t.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-mono-tech border transition-all active:scale-[0.97] ${
                      currentTheme === t.id
                        ? isLight
                          ? 'bg-amber-50 border-amber-300 text-amber-950 font-bold shadow-xs'
                          : 'bg-white/12 border-white/25 text-white'
                        : isLight
                        ? 'bg-zinc-100/80 border-zinc-200 text-zinc-700'
                        : 'bg-zinc-900/60 border-white/5 text-zinc-400'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full ring-1 ring-black/20"
                      style={{ backgroundColor: t.primaryColor }}
                    />
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommission();
                }}
                className={`w-full py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-center transition-all active:scale-[0.98] ${
                  isLight
                    ? 'bg-amber-500/20 text-amber-900 border border-amber-500/40 hover:bg-amber-500/30'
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
