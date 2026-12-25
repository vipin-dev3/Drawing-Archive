import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Palette,
  Layers,
  Clock,
  Ruler,
  CheckCircle,
  Share2,
  Eye,
  Sliders,
  Download,
  Check,
  FileCheck
} from 'lucide-react';
import { downloadArtwork } from '../../utils/downloadHelper';

export default function ArtworkDetailModal({
  artwork,
  theme = 'atelier',
  isDarkroomMode = false,
  onClose,
  onInquireArtwork,
}) {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panPos, setPanPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const isLight = theme === 'light';

  // Inspection mode: standard, contrast, warm, mono
  const [filterMode, setFilterMode] = useState(
    theme === 'darkroom' || isDarkroomMode ? 'mono' : theme === 'sepia' ? 'warm' : 'standard'
  );

  // Magnifier Loupe mode
  const [loupeActive, setLoupeActive] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 0, y: 0 });
  const [loupeRatio, setLoupeRatio] = useState({ x: 0.5, y: 0.5 });
  const [loupeImageSize, setLoupeImageSize] = useState({ width: 500, height: 500 });

  const [copiedShare, setCopiedShare] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);

  const containerRef = useRef(null);
  const imageRef = useRef(null);

  // Close on Escape key & keyboard zoom
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') setZoomLevel((z) => Math.min(3.5, z + 0.3));
      if (e.key === '-') setZoomLevel((z) => Math.max(1, z - 0.3));
      if (e.key === '0') {
        setZoomLevel(1);
        setPanPos({ x: 0, y: 0 });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const updatePointerCoordinates = (clientX, clientY) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setLoupePos({ x, y });
    setLoupeRatio({
      x: Math.max(0, Math.min(1, x / rect.width)),
      y: Math.max(0, Math.min(1, y / rect.height)),
    });
    if (imageRef.current) {
      setLoupeImageSize({
        width: imageRef.current.offsetWidth || 500,
        height: imageRef.current.offsetHeight || 500,
      });
    }
    setSpotlight({ x, y, active: true });
  };

  // Unified mouse + touch pointer drag/loupe handlers
  const handlePointerDown = (e) => {
    updatePointerCoordinates(e.clientX, e.clientY);
    if (loupeActive) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - panPos.x, y: e.clientY - panPos.y });
  };

  const handlePointerMove = (e) => {
    updatePointerCoordinates(e.clientX, e.clientY);
    if (!isDragging || loupeActive) return;
    setPanPos({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Wheel to zoom in / out
  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY * -0.0015;
    setZoomLevel((prev) => Math.min(3.5, Math.max(1, prev + delta)));
  };

  const resetZoom = () => {
    setZoomLevel(1);
    setPanPos({ x: 0, y: 0 });
  };

  const getFilterStyle = () => {
    switch (filterMode) {
      case 'contrast':
        return 'contrast-135 brightness-95 saturate-70';
      case 'warm':
        return 'sepia-30 contrast-105 brightness-95';
      case 'mono':
        return 'grayscale contrast-125 brightness-90';
      default:
        return '';
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleDownloadOriginal = async () => {
    setIsDownloading(true);
    const targetUrl = artwork.highResImage || artwork.image;
    await downloadArtwork(targetUrl, artwork.title, artwork.originalFilename);
    setIsDownloading(false);
    setIsDownloaded(true);
    setTimeout(() => setIsDownloaded(false), 3000);
  };

  if (!artwork) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-8 backdrop-blur-2xl backdrop-saturate-180 ${
        isLight ? 'bg-zinc-950/45' : 'bg-black/82'
      }`}
    >
      {/* Backdrop dismiss */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0"
      />

      {/* Responsive Bottom Sheet (mobile) -> Quick-Look Window (sm+) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 24 }}
        transition={{ type: 'spring', damping: 32, stiffness: 360, mass: 0.85 }}
        className={`relative z-10 w-full max-w-6xl max-h-[94dvh] sm:max-h-[92dvh] rounded-t-[26px] sm:rounded-[28px] overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row border transition-colors ${
          isLight
            ? 'bg-white/98 border-black/10 text-[#1d1d1f] shadow-[0_32px_90px_rgba(0,0,0,0.28)]'
            : 'bg-[#0e0f14]/96 border-white/12 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_90px_rgba(0,0,0,0.85)]'
        }`}
      >
        {/* Mobile sheet drag handle pill */}
        <div className="sm:hidden sticky top-0 z-30 flex justify-center pt-2.5 pb-1 pointer-events-none">
          <div className={`w-10 h-1 rounded-full ${isLight ? 'bg-black/15' : 'bg-white/20'}`} />
        </div>

        {/* Top Close Button (44x44px touch target) */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Studio Inspector"
          className={`absolute top-3 right-3 sm:top-4 sm:right-4 z-30 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full backdrop-blur-xl backdrop-saturate-180 transition-all duration-200 active:scale-90 cursor-pointer shadow-lg border ${
            isLight
              ? 'bg-white/92 hover:bg-zinc-100 text-zinc-700 hover:text-black border-black/10'
              : 'bg-zinc-900/85 hover:bg-zinc-800 text-zinc-200 hover:text-white border-white/15'
          }`}
          title="Close [Esc]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT: High-Res Inspection Viewport */}
        <div
          className={`relative flex-none lg:flex-1 h-[48dvh] min-h-[320px] sm:min-h-[450px] lg:h-auto lg:min-h-[620px] flex items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r select-none transition-colors ${
            isLight ? 'bg-[#f5f5f7] border-black/8' : 'bg-[#070709] border-white/10'
          }`}
        >
          {/* Viewport Control Bar (compact on 360px so Close button never overlaps) */}
          <div
            className={`absolute top-3 left-3 sm:top-4 sm:left-4 z-20 max-w-[calc(100%-4.75rem)] flex items-center gap-0.5 sm:gap-1 p-1 rounded-full backdrop-blur-2xl backdrop-saturate-180 shadow-xl border overflow-x-auto horizontal-scroll-touch ${
              isLight
                ? 'bg-white/90 border-black/10 text-zinc-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(0,0,0,0.08)]'
                : 'bg-zinc-950/82 border-white/12 text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_28px_rgba(0,0,0,0.5)]'
            }`}
          >
            {/* Zoom In */}
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(3.5, z + 0.4))}
              className={`min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center rounded-full transition-all active:scale-90 cursor-pointer ${
                isLight
                  ? 'hover:bg-black/6 text-zinc-700 hover:text-black'
                  : 'hover:bg-white/10 text-zinc-200 hover:text-white'
              }`}
              title="Zoom In [+]"
              aria-label="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            {/* Zoom Out */}
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(1, z - 0.4))}
              className={`min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center rounded-full transition-all active:scale-90 cursor-pointer ${
                isLight
                  ? 'hover:bg-black/6 text-zinc-700 hover:text-black'
                  : 'hover:bg-white/10 text-zinc-200 hover:text-white'
              }`}
              title="Zoom Out [-]"
              aria-label="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            {/* Reset Zoom */}
            <button
              type="button"
              onClick={resetZoom}
              className={`min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center rounded-full transition-all active:scale-90 cursor-pointer ${
                isLight
                  ? 'hover:bg-black/6 text-zinc-700 hover:text-black'
                  : 'hover:bg-white/10 text-zinc-200 hover:text-white'
              }`}
              title="Reset Zoom [0]"
              aria-label="Reset Zoom"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <div className={`w-[1px] h-4 mx-0.5 sm:mx-1 shrink-0 ${isLight ? 'bg-black/10' : 'bg-white/12'}`} />

            {/* Magnifier Loupe Mode Toggle */}
            <button
              type="button"
              onClick={() => setLoupeActive(!loupeActive)}
              className={`min-h-[40px] min-w-[42px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95 cursor-pointer shrink-0 ${
                loupeActive
                  ? isLight
                    ? 'bg-amber-100 text-amber-950 border border-amber-400/60'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : isLight
                  ? 'hover:bg-black/6 text-zinc-700 hover:text-black'
                  : 'hover:bg-white/10 text-zinc-200 hover:text-white'
              }`}
              title="Toggle 3.0x Texture Magnifier Loupe"
            >
              <Eye className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">3x Loupe</span>
            </button>

            {/* Filter Contrast Switcher */}
            <button
              type="button"
              onClick={() => {
                const modes = ['standard', 'contrast', 'warm', 'mono'];
                const nextIndex = (modes.indexOf(filterMode) + 1) % modes.length;
                setFilterMode(modes[nextIndex]);
              }}
              className={`min-h-[40px] min-w-[42px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95 cursor-pointer shrink-0 ${
                isLight
                  ? 'hover:bg-black/6 text-zinc-700 hover:text-black'
                  : 'hover:bg-white/10 text-zinc-200 hover:text-white'
              }`}
              title="Toggle Tone Mode (Original, Contrast, Warm, Mono)"
            >
              <Sliders className={`w-4 h-4 sm:w-3.5 sm:h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
              <span className="hidden sm:inline capitalize">{filterMode}</span>
            </button>
          </div>

          {/* Current Zoom Percent indicator */}
          <div
            className={`absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-20 px-3 py-1 rounded-full border text-[11px] font-mono-tech tabular-nums backdrop-blur-xl backdrop-saturate-180 ${
              isLight
                ? 'bg-white/88 border-black/8 text-zinc-700 shadow-xs'
                : 'bg-zinc-950/80 border-white/10 text-zinc-300'
            }`}
          >
            {Math.round(zoomLevel * 100)}% ZOOM • {loupeActive ? 'MOVE FOR 3X LOUPE' : 'DRAG TO PAN'}
          </div>

          {/* The Main High-Res Image Canvas */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onWheel={handleWheel}
            style={{
              touchAction: zoomLevel > 1 || loupeActive ? 'none' : 'pan-y',
            }}
            className={`relative w-full h-full flex items-center justify-center px-4 pt-16 pb-11 sm:px-8 sm:pt-18 sm:pb-12 ${
              loupeActive ? 'cursor-crosshair' : (zoomLevel > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default')
            }`}
          >
            <div
              style={{
                transform: `translate(${panPos.x}px, ${panPos.y}px) scale(${zoomLevel})`,
                transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative max-w-full max-h-full transition-transform origin-center shadow-[0_10px_40px_rgba(0,0,0,0.7)]"
            >
              {/* Archival Matting board frame */}
              <div className="p-2 sm:p-4 lg:p-5 bg-[#f4f2ec] rounded shadow-2xl">
                <img
                  ref={imageRef}
                  src={artwork.highResImage || artwork.image}
                  alt={artwork.title}
                  className={`artwork-image-el max-w-full max-h-[28dvh] sm:max-h-[40dvh] lg:max-h-[60vh] object-contain block select-none ${getFilterStyle()}`}
                  draggable={false}
                />
              </div>
            </div>

            {/* Dynamic Spotlight Follow Layer over Artwork */}
            {spotlight.active && !loupeActive && (
              <div
                className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
                style={{
                  background:
                    isDarkroomMode || filterMode === 'mono'
                      ? `radial-gradient(420px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255, 255, 255, 0.32) 0%, rgba(220, 38, 38, 0.12) 35%, transparent 70%)`
                      : `radial-gradient(420px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255, 245, 215, 0.28) 0%, rgba(245, 158, 11, 0.1) 35%, transparent 70%)`,
                  mixBlendMode: 'screen',
                }}
              />
            )}

            {/* 3x Optical Loupe Magnifier Bubble */}
            {loupeActive && (
              <div
                className="pointer-events-none absolute w-40 h-40 sm:w-48 sm:h-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-400/80 shadow-[0_0_30px_rgba(0,0,0,0.9)] overflow-hidden z-30 bg-black"
                style={{
                  left: `${loupePos.x}px`,
                  top: `${loupePos.y}px`,
                }}
              >
                <img
                  src={artwork.highResImage || artwork.image}
                  alt="Magnified Detail"
                  className={`absolute max-w-none ${getFilterStyle()}`}
                  style={{
                    width: `${loupeImageSize.width * 3}px`,
                    left: `-${loupeRatio.x * (loupeImageSize.width * 3 - 192)}px`,
                    top: `-${loupeRatio.y * (loupeImageSize.height * 3 - 192)}px`,
                  }}
                />
                {/* Loupe reticle crosshair */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full border border-amber-400/50" />
                </div>
                <div className="absolute bottom-2 inset-x-0 text-center text-[10px] font-mono-tech text-amber-300 font-semibold bg-black/60 py-0.5">
                  3.0X TEXTURE INSPECTION
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Curatorial Metadata & Download Panel */}
        <div
          className={`w-full lg:w-[440px] p-5 sm:p-7 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-7 flex flex-col justify-between lg:overflow-y-auto lg:max-h-[90dvh] transition-colors ${
            isLight ? 'bg-white text-zinc-900' : 'bg-[#0e0f14] text-zinc-100'
          }`}
        >
          <div className="space-y-4">
            {/* Category & Status Badges (padded right so Close button never overlaps on desktop) */}
            <div className="flex items-center gap-2 flex-wrap lg:pr-12">
              <span
                className={`text-[11px] uppercase tracking-wider font-mono-tech px-2.5 py-1 rounded-full border ${
                  isLight
                    ? 'bg-amber-100/70 text-amber-900 border-amber-300'
                    : 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                }`}
              >
                {artwork.categoryName}
              </span>
              <span
                className={`flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${
                  isLight
                    ? 'text-emerald-800 bg-emerald-50 border-emerald-300'
                    : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                }`}
              >
                <CheckCircle className="w-3 h-3" />
                <span>Free High-Res Download</span>
              </span>
            </div>

            {/* Artwork Title & Year */}
            <div>
              <h2
                className={`font-display text-[clamp(1.375rem,2.8vw,1.875rem)] leading-tight font-bold tracking-tight ${
                  isLight ? 'text-[#1d1d1f]' : 'text-zinc-100'
                }`}
              >
                {artwork.title}
              </h2>
              <p
                className={`text-sm font-mono-tech tabular-nums mt-1 ${
                  isLight ? 'text-zinc-600' : 'text-zinc-400'
                }`}
              >
                AVATAR Archive • Circa {artwork.year}
              </p>
            </div>

            {/* Metadata Grid */}
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl border text-xs ${
                isLight
                  ? 'bg-zinc-50 border-zinc-200 text-zinc-800'
                  : 'bg-zinc-950/60 border-white/8 text-zinc-200'
              }`}
            >
              <div>
                <span
                  className={`uppercase tracking-wider text-[10px] flex items-center gap-1 ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  <Ruler className="w-3 h-3" /> Dimensions
                </span>
                <p
                  className={`font-medium tabular-nums mt-0.5 ${
                    isLight ? 'text-zinc-900' : 'text-zinc-100'
                  }`}
                >
                  {artwork.dimensions}
                </p>
              </div>
              <div>
                <span
                  className={`uppercase tracking-wider text-[10px] flex items-center gap-1 ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  <Clock className="w-3 h-3" /> Atelier Time
                </span>
                <p
                  className={`font-medium tabular-nums mt-0.5 ${
                    isLight ? 'text-zinc-900' : 'text-zinc-100'
                  }`}
                >
                  {artwork.estimatedHours}
                </p>
              </div>
              <div className="sm:col-span-2">
                <span
                  className={`uppercase tracking-wider text-[10px] flex items-center gap-1 ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  <Layers className="w-3 h-3" /> Medium & Substrate
                </span>
                <p
                  className={`font-medium mt-0.5 leading-relaxed ${
                    isLight ? 'text-zinc-900' : 'text-zinc-100'
                  }`}
                >
                  {artwork.medium}
                </p>
              </div>
            </div>

            {/* Artistic Story & Context */}
            <div>
              <h3
                className={`text-xs uppercase tracking-widest font-mono-tech flex items-center gap-1.5 mb-2 ${
                  isLight ? 'text-amber-800 font-bold' : 'text-amber-300/90'
                }`}
              >
                <Palette className="w-3.5 h-3.5 text-amber-500" />
                <span>Artistic Story & Notes</span>
              </h3>
              <p
                className={`text-[15px] sm:text-sm font-serif-elegant leading-relaxed ${
                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                }`}
              >
                {artwork.story}
              </p>
            </div>

            {/* Technique Breakdown */}
            <div
              className={`p-3.5 rounded-lg border ${
                isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900/40 border-white/8'
              }`}
            >
              <span
                className={`text-[11px] uppercase tracking-wider font-semibold block mb-1 ${
                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                }`}
              >
                Drafting Technique:
              </span>
              <p
                className={`text-xs leading-normal ${
                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                }`}
              >
                {artwork.technique}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {artwork.tags?.map((tag) => (
                <span
                  key={tag}
                  className={`text-[11px] px-2.5 py-0.5 rounded-full border ${
                    isLight
                      ? 'bg-zinc-100 text-zinc-700 border-zinc-200'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800'
                  }`}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Actions: High-Res Download & Inquire */}
          <div
            className={`pt-4 mt-4 border-t space-y-2.5 ${
              isLight ? 'border-zinc-200' : 'border-white/10'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className={`flex items-center gap-1.5 text-xs font-mono-tech min-w-0 ${
                  isLight ? 'text-zinc-600' : 'text-zinc-400'
                }`}
              >
                <FileCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="truncate">File: {artwork.originalFilename || 'High-Res Master'}</span>
              </div>
              <button
                type="button"
                onClick={handleShare}
                className={`min-h-[44px] min-w-[44px] shrink-0 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                  isLight
                    ? 'border-zinc-300 text-zinc-700 hover:text-black hover:bg-zinc-100'
                    : 'border-zinc-700 text-zinc-300 hover:text-white hover:bg-white/6'
                }`}
                title="Share link"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedShare ? 'Copied!' : 'Share'}</span>
              </button>
            </div>

            {/* Primary Download Button */}
            <button
              type="button"
              onClick={handleDownloadOriginal}
              disabled={isDownloading}
              className={`w-full min-h-[48px] py-3.5 px-6 rounded-2xl font-bold uppercase tracking-wider text-xs transition-all duration-200 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 ${
                isDownloaded
                  ? 'bg-emerald-500 text-black shadow-emerald-500/20'
                  : isLight
                  ? 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_6px_22px_rgba(212,175,55,0.28)]'
                  : 'bg-gradient-to-b from-amber-400 to-amber-500 hover:brightness-105 text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_28px_rgba(245,158,11,0.3)]'
              }`}
            >
              {isDownloaded ? (
                <>
                  <Check className="w-4 h-4 text-black stroke-[3]" />
                  <span>Original Artwork Downloaded!</span>
                </>
              ) : isDownloading ? (
                <>
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Preparing Master File...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-black stroke-[2.5]" />
                  <span>Download Full Resolution Artwork</span>
                </>
              )}
            </button>

            {/* Secondary Inquire / Commission Button */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquireArtwork?.(artwork);
              }}
              className={`w-full min-h-[44px] py-2.5 px-4 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer text-center border ${
                isLight
                  ? 'text-zinc-700 hover:text-black border-black/10 hover:border-black/20 bg-zinc-100/80 hover:bg-zinc-200/70'
                  : 'text-zinc-200 hover:text-white border-white/12 hover:border-white/25 bg-white/6 hover:bg-white/10'
              }`}
            >
              Request Custom Drawing or Inquire About Piece
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
