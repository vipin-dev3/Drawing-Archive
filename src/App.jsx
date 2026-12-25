import React, { useState, useMemo, useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ARTWORKS_DATA, ARTWORK_CATEGORIES } from './data/artworksData';
import { THEMES, getTheme, DEFAULT_THEME_ID } from './data/themesData';
import Navbar from './components/ui/Navbar';
import CategoryFilter from './components/ui/CategoryFilter';
import GalleryGrid from './components/ui/GalleryGrid';
import ArtworkDetailModal from './components/ui/ArtworkDetailModal';
import CommissionSection from './components/ui/CommissionSection';
import Footer from './components/ui/Footer';
import MobileTabBar from './components/ui/MobileTabBar';
import { Search, X } from 'lucide-react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectingArtwork, setInspectingArtwork] = useState(null);
  const [prefilledArtwork, setPrefilledArtwork] = useState(null);
  const searchInputRef = useRef(null);

  // Theme state: 'atelier', 'light', 'darkroom', 'midnight', 'sepia'
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('avatar_gallery_theme') || DEFAULT_THEME_ID;
    } catch {
      return DEFAULT_THEME_ID;
    }
  });

  const activeThemeConfig = useMemo(() => getTheme(theme), [theme]);
  const isDarkroomMode = theme === 'darkroom';

  const handleSelectTheme = (newTheme) => {
    setTheme(newTheme);
    try {
      localStorage.setItem('avatar_gallery_theme', newTheme);
    } catch {
      // Ignore localStorage write error
    }
  };

  const handleCycleTheme = () => {
    const themeIds = THEMES.map((t) => t.id);
    const currentIndex = themeIds.indexOf(theme);
    const nextTheme = themeIds[(currentIndex + 1) % themeIds.length];
    handleSelectTheme(nextTheme);
  };

  // Synchronize <html>, <body>, and mobile status bar theme-color to active theme
  useEffect(() => {
    const surface = activeThemeConfig.surfaceHex || '#070709';
    if (activeThemeConfig.isLight) {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
    document.documentElement.style.backgroundColor = surface;
    document.body.style.backgroundColor = surface;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', surface);
    }
  }, [activeThemeConfig]);

  // Compute artwork count per category
  const artworkCounts = useMemo(() => {
    const counts = { all: ARTWORKS_DATA.length };
    ARTWORK_CATEGORIES.forEach((cat) => {
      if (cat.id !== 'all') {
        counts[cat.id] = ARTWORKS_DATA.filter((art) => art.category === cat.id).length;
      }
    });
    return counts;
  }, []);

  // Filter artworks dynamically by category and search query
  const filteredArtworks = useMemo(() => {
    return ARTWORKS_DATA.filter((art) => {
      const matchesCategory = selectedCategory === 'all' || art.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        art.title.toLowerCase().includes(query) ||
        art.medium.toLowerCase().includes(query) ||
        art.tags?.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Keyboard shortcut listener:
  // [D] toggles Darkroom mode
  // [T] cycles through all 5 exhibition themes
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        handleSelectTheme(theme === 'darkroom' ? 'atelier' : 'darkroom');
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        const themeIds = THEMES.map((t) => t.id);
        const currentIndex = themeIds.indexOf(theme);
        const nextTheme = themeIds[(currentIndex + 1) % themeIds.length];
        handleSelectTheme(nextTheme);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [theme]);

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
  };

  // Inquire about artwork from modal
  const handleInquireFromModal = (artwork) => {
    setPrefilledArtwork(artwork);
    setInspectingArtwork(null);
    const commissionEl = document.getElementById('commission-section');
    if (commissionEl) {
      commissionEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCommissionDirect = () => {
    setPrefilledArtwork(null);
    const commissionEl = document.getElementById('commission-section');
    if (commissionEl) {
      commissionEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFocusSearch = () => {
    const input = searchInputRef.current;
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => input.focus({ preventScroll: true }), 250);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-[100dvh] overflow-x-clip transition-[background-color,color] duration-500 ease-apple flex flex-col theme-${theme} ${
          activeThemeConfig.bgClass
        } ${
          isDarkroomMode ? 'darkroom-active' : ''
        } selection:bg-amber-500/20 selection:text-amber-200`}
      >
        {/* Subtle ambient gallery spotlight aura */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-x-0 top-0 h-[420px] z-0 transition-opacity duration-700 ${
            activeThemeConfig.isLight
              ? 'bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(212,175,55,0.08),transparent)]'
              : theme === 'darkroom'
              ? 'bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(239,68,68,0.09),transparent)]'
              : theme === 'midnight'
              ? 'bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(56,189,248,0.09),transparent)]'
              : 'bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(212,175,55,0.1),transparent)]'
          }`}
        />

        {/* Top Navbar */}
        <Navbar
          currentTheme={theme}
          onSelectTheme={handleSelectTheme}
          onOpenCommission={handleOpenCommissionDirect}
        />

        {/* Main Content Area */}
        <main className="relative z-10 flex-1 pt-[calc(4.5rem+env(safe-area-inset-top))] sm:pt-[calc(5.75rem+env(safe-area-inset-top))]">
          {/* Darkroom Safelight Status Banner when Active */}
          <AnimatePresence>
            {isDarkroomMode && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="bg-red-950/45 border-y border-red-500/30 py-1.5 px-4 backdrop-blur-xl backdrop-saturate-150 sticky top-[calc(4rem+env(safe-area-inset-top))] sm:top-[calc(5rem+env(safe-area-inset-top))] z-30"
              >
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-[11px] sm:text-xs font-mono-tech text-red-300">
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
                    <span className="tracking-wider sm:tracking-widest uppercase font-semibold truncate">
                      DARKROOM SAFELIGHT ACTIVE: HIGH-CONTRAST B&W MODE
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectTheme('atelier')}
                    className="min-h-[44px] px-2 shrink-0 underline hover:text-white cursor-pointer transition-colors"
                  >
                    Exit Darkroom [D]
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Exhibition Hero & Header */}
          <section id="gallery-section" className="relative pt-5 sm:pt-8 pb-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-7xl mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-5"
            >
              <h1
                className={`font-display text-[clamp(1.85rem,5.2vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em] transition-colors duration-500 ${
                  activeThemeConfig.isLight ? 'text-[#1d1d1f]' : 'text-zinc-100'
                }`}
              >
                {activeThemeConfig.tagline}
              </h1>

              <p
                className={`text-[clamp(0.95rem,1.5vw,1.125rem)] max-w-2xl mx-auto font-serif-elegant italic leading-relaxed transition-colors duration-500 ${
                  activeThemeConfig.isLight ? 'text-zinc-600' : 'text-zinc-400'
                }`}
              >
                Explore 26 original works in fine graphite, willow charcoal, Japanese manga ink, and devotional color.
                Move your cursor over any drawing to cast an ambient spotlight beam, or click to inspect and download in master resolution.
              </p>

              {/* Apple Spotlight-style Search Bar (16px font on mobile prevents iOS focus zoom) */}
              <div className="max-w-md mx-auto pt-1">
                <div className="relative group">
                  <Search
                    className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                      activeThemeConfig.isLight
                        ? 'text-zinc-500 group-focus-within:text-amber-700'
                        : 'text-zinc-400 group-focus-within:text-amber-400'
                    }`}
                  />
                  <input
                    id="archive-search"
                    ref={searchInputRef}
                    type="search"
                    inputMode="search"
                    enterKeyHint="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search title, tag, or medium..."
                    className={`w-full min-h-[48px] pl-11 ${
                      searchQuery ? 'pr-22' : 'pr-4'
                    } py-3 rounded-full text-base sm:text-[13px] transition-all duration-300 ease-apple border focus:outline-none backdrop-blur-xl [&::-webkit-search-cancel-button]:hidden ${
                      theme === 'light'
                        ? 'bg-white/92 border-zinc-300/90 text-zinc-900 placeholder-zinc-500 focus:bg-white focus:border-amber-500/80 focus:ring-4 focus:ring-amber-500/12 shadow-[0_2px_14px_rgba(0,0,0,0.04)]'
                        : theme === 'darkroom'
                        ? 'bg-zinc-950/85 border-red-900/40 focus:border-red-500/70 focus:ring-4 focus:ring-red-500/15 text-zinc-100 placeholder-zinc-400 shadow-inner'
                        : theme === 'midnight'
                        ? 'bg-slate-950/85 border-sky-900/40 focus:border-sky-400/70 focus:ring-4 focus:ring-sky-400/15 text-zinc-100 placeholder-zinc-400 shadow-inner'
                        : theme === 'sepia'
                        ? 'bg-stone-950/85 border-amber-900/40 focus:border-amber-500/70 focus:ring-4 focus:ring-amber-500/15 text-zinc-100 placeholder-zinc-400 shadow-inner'
                        : 'bg-zinc-900/80 border-white/12 focus:bg-zinc-900/95 focus:border-amber-500/60 focus:ring-4 focus:ring-amber-500/15 text-zinc-100 placeholder-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear"
                      className={`absolute right-2 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[44px] inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-all active:scale-95 cursor-pointer ${
                        theme === 'light'
                          ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-900'
                          : 'bg-white/12 text-zinc-200 hover:bg-white/18 hover:text-white'
                      }`}
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Dynamic Category Filter Bar */}
              <div className="pt-2">
                <CategoryFilter
                  selectedCategory={selectedCategory}
                  onSelectCategory={handleSelectCategory}
                  artworkCounts={artworkCounts}
                  isLight={activeThemeConfig.isLight}
                />
              </div>
            </motion.div>

            {/* Clean 2D Museum Gallery Grid with Dynamic Theme & Spotlight Cursor Follow */}
            <div className="mt-3 sm:mt-4">
              {filteredArtworks.length > 0 ? (
                <GalleryGrid
                  artworks={filteredArtworks}
                  theme={theme}
                  isDarkroomMode={isDarkroomMode}
                  onInspectArtwork={(art) => setInspectingArtwork(art)}
                />
              ) : (
                <div className={`py-20 px-4 text-center font-mono-tech text-sm ${activeThemeConfig.isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                  No drawings found matching "{searchQuery}". Try selecting another category or clearing your search.
                </div>
              )}
            </div>
          </section>

          {/* Custom Commission & Inquiries Section */}
          <CommissionSection
            theme={theme}
            prefilledArtwork={prefilledArtwork}
            onClearPrefilledArtwork={() => setPrefilledArtwork(null)}
          />
        </main>

        {/* Thumb-first Mobile Bottom Tab Bar (< md) */}
        {!inspectingArtwork && (
          <MobileTabBar
            currentTheme={theme}
            onCycleTheme={handleCycleTheme}
            onFocusSearch={handleFocusSearch}
            onJumpToCommission={handleOpenCommissionDirect}
          />
        )}

        {/* High-Res Studio Zoom Detail Modal / Mobile Bottom Sheet */}
        <AnimatePresence>
          {inspectingArtwork && (
            <ArtworkDetailModal
              key={inspectingArtwork.id}
              artwork={inspectingArtwork}
              theme={theme}
              isDarkroomMode={isDarkroomMode}
              onClose={() => setInspectingArtwork(null)}
              onInquireArtwork={handleInquireFromModal}
            />
          )}
        </AnimatePresence>

        {/* Footer */}
        <Footer theme={theme} />
      </div>
    </MotionConfig>
  );
}
