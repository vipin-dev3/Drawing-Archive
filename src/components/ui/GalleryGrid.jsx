import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Download, Check } from 'lucide-react';
import { downloadArtwork } from '../../utils/downloadHelper';

// Single Artwork Card with dynamic Spotlight Follow Effect
function ArtworkCard({
  artwork,
  idx,
  theme = 'atelier',
  isDarkroomMode,
  onInspectArtwork,
}) {
  const cardRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);

  const isDarkroom = theme === 'darkroom' || isDarkroomMode;
  const isLight = theme === 'light';

  // Dynamic Spotlight Follow Effect: moves ambient illumination towards cursor
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--spot-x', `${x}px`);
    cardRef.current.style.setProperty('--spot-y', `${y}px`);
    cardRef.current.style.setProperty('--spot-opacity', '1');
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.setProperty('--spot-opacity', '0');
    }
  };

  const handleDownload = async (e) => {
    e.stopPropagation();
    setIsDownloading(true);
    const targetUrl = artwork.highResImage || artwork.image;
    await downloadArtwork(targetUrl, artwork.title, artwork.originalFilename);
    setIsDownloading(false);
    setIsDownloaded(true);
    setTimeout(() => setIsDownloaded(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: Math.min(idx * 0.025, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative rounded-[20px] overflow-hidden transition-[transform,border-color,box-shadow,background-color] duration-500 ease-apple hover:-translate-y-1.5 flex flex-col cursor-pointer border ${
        isDarkroom
          ? 'bg-black border-red-950/50 hover:border-red-500/55 shadow-[0_8px_28px_rgba(0,0,0,0.6)] hover:shadow-[0_18px_40px_rgba(220,38,38,0.18)]'
          : theme === 'midnight'
          ? 'bg-slate-950/90 border-sky-950/60 hover:border-sky-400/55 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_44px_rgba(56,189,248,0.16)]'
          : theme === 'sepia'
          ? 'bg-stone-950/90 border-amber-950/60 hover:border-amber-500/55 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_44px_rgba(217,119,6,0.16)]'
          : isLight
          ? 'bg-white border-black/7 hover:border-amber-500/50 shadow-[0_2px_12px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.1),0_6px_18px_rgba(212,175,55,0.14)]'
          : 'bg-zinc-950/85 border-white/10 hover:border-amber-400/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_32px_rgba(0,0,0,0.55)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_22px_48px_rgba(0,0,0,0.75)]'
      }`}
      onClick={() => onInspectArtwork(artwork)}
    >
      {/* Artwork Canvas Frame with Passe-Partout Matting & Spotlight Follow */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`spotlight-artwork-container relative aspect-[3/4] p-3 overflow-hidden flex items-center justify-center transition-colors duration-500 ${
          isDarkroom
            ? 'bg-[#050506]'
            : theme === 'midnight'
            ? 'bg-[#040812]'
            : theme === 'sepia'
            ? 'bg-[#0f0c09]'
            : isLight
            ? 'bg-[#ededf0]'
            : 'bg-[#0c0d10]'
        }`}
      >
        <div
          className={`relative w-full h-full p-2.5 rounded-lg shadow-sm overflow-hidden flex items-center justify-center transition-colors duration-500 ${
            isDarkroom
              ? 'bg-[#f0ede6]'
              : theme === 'midnight'
              ? 'bg-[#e8edf5]'
              : theme === 'sepia'
              ? 'bg-[#ede5d8]'
              : isLight
              ? 'bg-[#ffffff] shadow-[inset_0_0_14px_rgba(0,0,0,0.035),0_1px_3px_rgba(0,0,0,0.06)]'
              : 'bg-[#f4f2ea]'
          }`}
        >
          <img
            src={artwork.image}
            alt={artwork.title}
            loading="lazy"
            className="artwork-image-el w-full h-full object-contain select-none transition-transform duration-600 ease-apple group-hover:scale-[1.035]"
            draggable={false}
          />
          {/* Subtle paper grain */}
          <div className="pointer-events-none absolute inset-0 paper-grain opacity-25 mix-blend-multiply" />
        </div>

        {/* Category & Theme Badge */}
        <div className="absolute top-4.5 left-4.5 z-20 flex items-center gap-1.5">
          <span
            className={`text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full border backdrop-blur-xl backdrop-saturate-180 transition-colors ${
              isDarkroom
                ? 'bg-black/80 text-red-300 border-red-500/35'
                : theme === 'midnight'
                ? 'bg-slate-950/80 text-sky-300 border-sky-400/35'
                : theme === 'sepia'
                ? 'bg-stone-950/80 text-amber-300 border-amber-500/35'
                : isLight
                ? 'bg-white/88 text-zinc-800 border-black/8 shadow-[0_2px_8px_rgba(0,0,0,0.06)]'
                : 'bg-zinc-950/75 text-zinc-200 border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
            }`}
          >
            {artwork.categoryName}
          </span>
          {isDarkroom && (
            <span className="text-[9px] font-mono-tech uppercase tracking-widest px-1.5 py-0.5 rounded-full bg-red-950/85 text-red-300 border border-red-500/40 backdrop-blur-md">
              B&W
            </span>
          )}
          {theme === 'midnight' && (
            <span className="text-[9px] font-mono-tech uppercase tracking-widest px-1.5 py-0.5 rounded-full bg-sky-950/85 text-sky-300 border border-sky-400/40 backdrop-blur-md">
              SAPPHIRE
            </span>
          )}
          {theme === 'sepia' && (
            <span className="text-[9px] font-mono-tech uppercase tracking-widest px-1.5 py-0.5 rounded-full bg-amber-950/85 text-amber-300 border border-amber-500/40 backdrop-blur-md">
              SEPIA
            </span>
          )}
          {isLight && (
            <span className="text-[9px] font-mono-tech uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-50/95 text-amber-900 border border-amber-200/90 backdrop-blur-md">
              DAYLIGHT
            </span>
          )}
        </div>

        {/* Restrained Apple-style Hover Overlay with Frosted Action Pills */}
        <div className="absolute inset-0 bg-black/28 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-350 ease-apple flex items-center justify-center gap-2 p-4 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onInspectArtwork(artwork);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-zinc-900/82 backdrop-blur-xl backdrop-saturate-180 text-zinc-100 border border-white/20 text-xs font-medium hover:bg-zinc-800/95 transition-all duration-300 ease-apple translate-y-1.5 group-hover:translate-y-0 active:scale-[0.96] shadow-[0_8px_24px_rgba(0,0,0,0.45)] cursor-pointer"
            title="Inspect with 3.0x Texture Loupe"
          >
            <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Studio Zoom</span>
          </button>

          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-black text-xs font-bold hover:brightness-105 transition-all duration-300 ease-apple translate-y-1.5 group-hover:translate-y-0 active:scale-[0.96] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_24px_rgba(0,0,0,0.45)] cursor-pointer disabled:opacity-50"
            title="Download Master Resolution scan file"
          >
            {isDownloaded ? (
              <>
                <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                <span>Saved!</span>
              </>
            ) : isDownloading ? (
              <>
                <span className="w-3 h-3 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                <span>Download</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Card Details & Download Bar */}
      <div
        className={`p-4.5 flex-1 flex flex-col justify-between space-y-3 transition-colors duration-500 ${
          isDarkroom
            ? 'bg-[#070709]'
            : isLight
            ? 'bg-[#ffffff]'
            : 'bg-[#0a0a0e]'
        }`}
      >
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-zinc-500">
            <span>{artwork.year}</span>
            <span>{artwork.dimensions}</span>
          </div>
          <h3
            className={`font-display text-base font-bold transition-colors duration-300 truncate mt-1 ${
              isDarkroom
                ? 'text-zinc-100 group-hover:text-red-400'
                : isLight
                ? 'text-[#1d1d1f] group-hover:text-amber-800'
                : 'text-zinc-100 group-hover:text-amber-300'
            }`}
          >
            {artwork.title}
          </h3>
          <p
            className={`text-xs font-mono-tech truncate mt-0.5 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          >
            {artwork.medium}
          </p>
        </div>

        {/* Card Footer with Quick Download Trigger */}
        <div
          className={`pt-3 border-t flex items-center justify-between ${
            isLight ? 'border-black/6' : 'border-white/6'
          }`}
        >
          <span
            className={`text-[11px] font-mono-tech flex items-center gap-1.5 ${
              isDarkroom
                ? 'text-red-400/90'
                : isLight
                ? 'text-amber-800 font-medium'
                : 'text-emerald-400/90'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isDarkroom
                  ? 'bg-red-500 animate-pulse'
                  : isLight
                  ? 'bg-amber-600'
                  : 'bg-emerald-400'
              }`}
            />
            {isDarkroom ? 'Silver Gelatin B&W' : 'Master Quality Scan'}
          </span>

          <button
            onClick={handleDownload}
            className={`p-1.5 rounded-lg transition-all duration-200 active:scale-90 cursor-pointer ${
              isLight
                ? 'text-zinc-500 hover:text-amber-800 hover:bg-black/5'
                : isDarkroom
                ? 'text-zinc-400 hover:text-red-400 hover:bg-red-950/40'
                : 'text-zinc-400 hover:text-amber-300 hover:bg-white/8'
            }`}
            title="Direct Download Original File"
          >
            {isDownloaded ? (
              <Check className="w-4 h-4 text-emerald-500" />
            ) : (
              <Download className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function GalleryGrid({
  artworks = [],
  theme = 'atelier',
  isDarkroomMode = false,
  onInspectArtwork,
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Grid of Artworks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
        {artworks.map((artwork, idx) => (
          <ArtworkCard
            key={artwork.id}
            artwork={artwork}
            idx={idx}
            theme={theme}
            isDarkroomMode={isDarkroomMode}
            onInspectArtwork={onInspectArtwork}
          />
        ))}
      </div>
    </div>
  );
}
