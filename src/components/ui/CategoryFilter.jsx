import React from 'react';
import { motion } from 'framer-motion';
import { ARTWORK_CATEGORIES } from '../../data/artworksData';

export default function CategoryFilter({
  selectedCategory = 'all',
  onSelectCategory,
  artworkCounts = {},
  isLight = false,
}) {
  const currentCategoryObj = ARTWORK_CATEGORIES.find((c) => c.id === selectedCategory) || ARTWORK_CATEGORIES[0];

  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4">
      {/* Apple Segmented Control Glass Bar: smooth horizontal swipe below lg, centered single-row/wrap on lg+ */}
      <div
        role="group"
        aria-label="Artwork Categories"
        className={`category-filter-bar flex items-center justify-start lg:justify-center flex-nowrap lg:flex-wrap gap-1.5 p-1.5 rounded-2xl lg:rounded-full border backdrop-blur-2xl backdrop-saturate-180 overflow-x-auto horizontal-scroll-touch snap-x snap-mandatory transition-all duration-300 ease-apple ${
          isLight
            ? 'bg-white/85 border-black/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_28px_rgba(0,0,0,0.06)]'
            : 'bg-zinc-950/75 border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_12px_36px_rgba(0,0,0,0.5)]'
        }`}
      >
        {ARTWORK_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = artworkCounts[cat.id] ?? 0;

          return (
            <button
              type="button"
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`relative shrink-0 snap-start min-h-[44px] px-3.5 sm:px-4 py-2 rounded-xl md:rounded-full text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer select-none flex items-center gap-2 whitespace-nowrap ${
                isSelected
                  ? isLight
                    ? 'text-amber-950 font-semibold'
                    : 'text-amber-100 font-semibold'
                  : isLight
                  ? 'text-zinc-600 hover:text-zinc-900'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="categoryActivePill"
                  className={`absolute inset-0 rounded-xl md:rounded-full border ${
                    isLight
                      ? 'bg-gradient-to-b from-amber-300/35 to-amber-400/25 border-amber-500/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_10px_rgba(212,175,55,0.22)]'
                      : 'bg-gradient-to-b from-amber-500/28 to-amber-600/18 border-amber-400/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_18px_rgba(245,158,11,0.2)]'
                  }`}
                  transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
              <span
                className={`relative z-10 text-[10px] font-mono-tech tabular-nums px-1.5 py-0.5 rounded-full transition-colors ${
                  isSelected
                    ? isLight
                      ? 'bg-amber-100/90 text-amber-950 border border-amber-300/80 font-semibold'
                      : 'bg-amber-400/20 text-amber-200 border border-amber-400/30'
                    : isLight
                    ? 'bg-black/6 text-zinc-600'
                    : 'bg-white/10 text-zinc-300'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected category editorial description */}
      <motion.p
        key={currentCategoryObj.id}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`text-center text-xs sm:text-sm font-serif-elegant italic mt-3 max-w-xl mx-auto px-2 transition-colors ${
          isLight ? 'text-zinc-600' : 'text-zinc-400'
        }`}
      >
        "{currentCategoryObj.description}"
      </motion.p>
    </div>
  );
}
