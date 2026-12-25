import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  CheckCircle,
  ShieldCheck,
  X
} from 'lucide-react';
import { COMMISSION_TIERS } from '../../data/artworksData';

const getInquiryText = (artwork) =>
  artwork
    ? `I am inquiring regarding the artwork "${artwork.title}" (${artwork.year}, ${artwork.dimensions}). Please provide information regarding exhibition prints or custom commissioned versions.`
    : '';

export default function CommissionSection({
  prefilledArtwork = null,
  onClearPrefilledArtwork,
  theme = 'atelier',
}) {
  const isLight = theme === 'light';
  const [selectedTier, setSelectedTier] = useState('portrait');
  const [selectedSize, setSelectedSize] = useState('medium');
  const [framedOption, setFramedOption] = useState(true);

  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    location: '',
    details: getInquiryText(prefilledArtwork),
  }));
  const [prevPrefilled, setPrevPrefilled] = useState(prefilledArtwork);

  if (prefilledArtwork !== prevPrefilled) {
    setPrevPrefilled(prefilledArtwork);
    if (prefilledArtwork) {
      setFormData((prev) => ({
        ...prev,
        details: getInquiryText(prefilledArtwork),
      }));
    }
  }

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderReference, setOrderReference] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      const ref = 'AVATAR-' + Math.floor(100000 + Math.random() * 900000);
      setOrderReference(ref);

      // Trigger gold luxury confetti explosion
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#c5a059', '#e5c07b', '#f59e0b', '#fef08a'],
      });
    }, 1000);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClearPrefilledArtwork?.();
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      details: '',
    });
  };

  return (
    <section
      id="commission-section"
      className="relative py-20 sm:py-28 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Background radial glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[min(700px,100vw)] h-[min(700px,100vw)] bg-amber-500/5 rounded-full blur-[160px]" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <span
          className={`text-xs font-mono-tech tracking-[0.25em] uppercase ${
            isLight ? 'text-amber-800 font-bold' : 'text-amber-400'
          }`}
        >
          Private Commissions & Inquiries
        </span>
        <h2
          className={`font-display text-[clamp(1.75rem,4.2vw,3rem)] leading-[1.12] font-bold tracking-tight mt-3 ${
            isLight ? 'text-[#1d1d1f]' : 'text-zinc-100'
          }`}
        >
          Commission a Custom Drawing
        </h2>
        <p
          className={`text-[clamp(0.95rem,1.4vw,1.0625rem)] font-serif-elegant mt-3 ${
            isLight ? 'text-zinc-600' : 'text-zinc-400'
          }`}
        >
          Request a bespoke hand-drawn portrait, wildlife study, or anime illustration tailored to your personal collection.
        </p>
        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-4" />
      </div>

      {/* Commission Tiers Cards */}
      {!prefilledArtwork && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 sm:mb-14">
          {COMMISSION_TIERS.map((tier) => {
            const isSelected = selectedTier === tier.id;
            return (
              <button
                type="button"
                key={tier.id}
                onClick={() => setSelectedTier(tier.id)}
                className={`relative min-h-[120px] p-5 sm:p-6 rounded-[20px] text-left cursor-pointer transition-all duration-300 ease-apple active:scale-[0.985] border flex flex-col justify-between ${
                  isSelected
                    ? isLight
                      ? 'bg-amber-50/90 border-amber-500/75 shadow-[0_8px_28px_rgba(212,175,55,0.18)]'
                      : 'bg-amber-500/12 border-amber-400/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(245,158,11,0.16)]'
                    : isLight
                    ? 'bg-white border-black/8 hover:border-black/18 hover:-translate-y-0.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]'
                    : 'bg-zinc-950/75 border-white/8 hover:border-white/20 hover:-translate-y-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-2.5 right-4 text-[10px] uppercase font-mono-tech font-bold px-2 py-0.5 rounded-full bg-amber-500 text-black">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3
                    className={`font-display text-lg font-bold ${
                      isLight ? 'text-zinc-900' : 'text-zinc-100'
                    }`}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={`text-xs mt-2 leading-relaxed ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t w-full flex items-center justify-between ${
                    isLight ? 'border-zinc-200' : 'border-white/8'
                  }`}
                >
                  <span
                    className={`text-[10px] uppercase font-mono-tech tabular-nums font-medium ${
                      isLight ? 'text-amber-800' : 'text-amber-400/90'
                    }`}
                  >
                    {tier.leadTime}
                  </span>
                  <span
                    className={`text-xs font-mono-tech ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    Bespoke Original
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Form Card */}
      <div
        className={`max-w-4xl mx-auto rounded-[28px] overflow-hidden border transition-all duration-500 ease-apple ${
          isLight
            ? 'bg-white border-black/8 shadow-[0_18px_50px_rgba(0,0,0,0.06)]'
            : 'bg-zinc-950/88 border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_24px_64px_rgba(0,0,0,0.75)]'
        }`}
      >
        {/* If prefilled artwork banner */}
        {prefilledArtwork && (
          <div
            className={`p-4 sm:p-6 border-b flex items-center justify-between gap-4 ${
              isLight
                ? 'bg-gradient-to-r from-amber-50 via-white to-amber-50/40 border-amber-200'
                : 'bg-gradient-to-r from-amber-950/35 via-zinc-900/60 to-zinc-950 border-amber-500/25'
            }`}
          >
            <div className="flex items-center gap-4">
              <img
                src={prefilledArtwork.image}
                alt={prefilledArtwork.title}
                className="w-14 h-14 object-cover rounded-xl border border-amber-500/40 shadow-sm"
              />
              <div>
                <span
                  className={`text-[10px] uppercase font-mono-tech tracking-wider block ${
                    isLight ? 'text-amber-800 font-semibold' : 'text-amber-400'
                  }`}
                >
                  Artwork Inquiry
                </span>
                <h4 className={`font-display text-base font-bold ${isLight ? 'text-[#1d1d1f]' : 'text-zinc-100'}`}>
                  {prefilledArtwork.title} ({prefilledArtwork.year})
                </h4>
                <p className={`text-xs font-mono-tech ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  {prefilledArtwork.medium} • {prefilledArtwork.dimensions}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClearPrefilledArtwork}
              aria-label="Clear selected artwork inquiry"
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full transition-all active:scale-90 cursor-pointer shrink-0 ${
                isLight
                  ? 'hover:bg-black/6 text-zinc-600 hover:text-black'
                  : 'hover:bg-white/10 text-zinc-300 hover:text-white'
              }`}
              title="Switch to custom commission"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="p-5 sm:p-10">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="commission-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6 sm:space-y-8"
              >
                {/* Configuration Options */}
                {!prefilledArtwork && (
                  <div className="space-y-6">
                    {/* Dimension Selection */}
                    <div>
                      <label
                        className={`text-xs font-mono-tech uppercase tracking-wider block mb-3 ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        1. Select Preferred Drawing Scale
                      </label>
                      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { id: 'small', label: 'Studio Study', size: '30 × 40 cm' },
                          { id: 'medium', label: 'Gallery Standard', size: '50 × 70 cm' },
                          { id: 'large', label: 'Master Salon', size: '75 × 105 cm' },
                          { id: 'monumental', label: 'Monumental', size: '100 × 140 cm' },
                        ].map((s) => (
                          <button
                            type="button"
                            key={s.id}
                            onClick={() => setSelectedSize(s.id)}
                            className={`min-h-[56px] p-3 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer ${
                              selectedSize === s.id
                                ? isLight
                                  ? 'bg-amber-100/80 border-amber-500 text-amber-950 font-semibold'
                                  : 'bg-amber-500/15 border-amber-500/60 text-white'
                                : isLight
                                ? 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:border-zinc-300'
                                : 'bg-zinc-900/60 border-white/8 text-zinc-300 hover:border-white/20'
                            }`}
                          >
                            <span
                              className={`text-xs font-bold block ${
                                isLight ? 'text-zinc-900' : 'text-zinc-100'
                              }`}
                            >
                              {s.label}
                            </span>
                            <span
                              className={`text-[11px] font-mono-tech tabular-nums ${
                                isLight ? 'text-amber-800' : 'text-amber-400/90'
                              }`}
                            >
                              {s.size}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Framing Option */}
                    <label
                      className={`min-h-[56px] flex items-center justify-between gap-4 p-4 rounded-xl border cursor-pointer ${
                        isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900/40 border-white/8'
                      }`}
                    >
                      <div>
                        <span
                          className={`text-xs font-semibold block ${
                            isLight ? 'text-zinc-900' : 'text-zinc-100'
                          }`}
                        >
                          Include Custom Framing & Archival Matting
                        </span>
                        <span className={`text-[11px] ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                          Handcrafted black oak frame with 100% cotton rag matting and protective UV glass.
                        </span>
                      </div>
                      <span className="relative inline-flex items-center min-h-[44px] min-w-[44px] justify-end shrink-0">
                        <input
                          type="checkbox"
                          checked={framedOption}
                          onChange={(e) => setFramedOption(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div
                          className={`w-11 h-6 rounded-full peer peer-focus-visible:ring-2 peer-focus-visible:ring-amber-500 after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:shadow-sm after:transition-all after:duration-300 peer-checked:after:translate-x-5 peer-checked:bg-amber-500 transition-colors duration-300 ${
                            isLight ? 'bg-zinc-300' : 'bg-zinc-700'
                          }`}
                        />
                      </span>
                    </label>
                  </div>
                )}

                {/* Client Contact Inputs */}
                <div
                  className={`space-y-4 pt-4 border-t ${
                    isLight ? 'border-zinc-200' : 'border-white/10'
                  }`}
                >
                  <label
                    className={`text-xs font-mono-tech uppercase tracking-wider block ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    {prefilledArtwork ? 'Your Contact Information' : '2. Your Details & Vision'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="commission-name" className={`text-xs block mb-1.5 ${isLight ? 'text-zinc-700' : 'text-zinc-300'}`}>
                        Your Name *
                      </label>
                      <input
                        id="commission-name"
                        type="text"
                        autoComplete="name"
                        enterKeyHint="next"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Liam Foster"
                        className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-base sm:text-sm transition-colors focus:outline-none ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-amber-600'
                            : 'bg-zinc-900 border-zinc-700 text-zinc-100 placeholder-zinc-500 focus:border-amber-500/80'
                        }`}
                      />
                    </div>
                    <div>
                      <label htmlFor="commission-email" className={`text-xs block mb-1.5 ${isLight ? 'text-zinc-700' : 'text-zinc-300'}`}>
                        Email Address *
                      </label>
                      <input
                        id="commission-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        enterKeyHint="next"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="liam@example.com"
                        className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-base sm:text-sm transition-colors focus:outline-none ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-amber-600'
                            : 'bg-zinc-900 border-zinc-700 text-zinc-100 placeholder-zinc-500 focus:border-amber-500/80'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="commission-details" className={`text-xs block mb-1.5 ${isLight ? 'text-zinc-700' : 'text-zinc-300'}`}>
                      Subject, Reference Photos, or Special Vision
                    </label>
                    <textarea
                      id="commission-details"
                      rows={4}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder="Describe the subject, reference photo, anime/character preference, or specific aesthetic mood you'd like created..."
                      className={`w-full px-4 py-3 rounded-xl border text-base sm:text-sm resize-y transition-colors focus:outline-none ${
                        isLight
                          ? 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-amber-600'
                          : 'bg-zinc-900 border-zinc-700 text-zinc-100 placeholder-zinc-500 focus:border-amber-500/80'
                      }`}
                    />
                  </div>
                </div>

                {/* Summary & Submit */}
                <div
                  className={`p-5 sm:p-6 rounded-2xl border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-6 ${
                    isLight ? 'bg-amber-50/70 border-amber-200' : 'bg-zinc-900/60 border-white/8'
                  }`}
                >
                  <div>
                    <span
                      className={`text-[10px] uppercase font-mono-tech tracking-wider block ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      Commission Scope
                    </span>
                    <div
                      className={`font-display text-lg font-bold ${
                        isLight ? 'text-amber-950' : 'text-amber-300'
                      }`}
                    >
                      Original Custom Draftsmanship
                    </div>
                    <span
                      className={`text-[11px] flex items-center gap-1 mt-0.5 ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      Includes Certificate of Authenticity & White-Glove Packaging
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_28px_rgba(245,158,11,0.3)] transition-all duration-200 active:scale-[0.97] cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Sending Request...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-black" />
                        <span>Send Commission Request</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              /* Success Screen */
              <motion.div
                key="commission-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="py-12 px-6 text-center space-y-6"
              >
                <div
                  className={`w-16 h-16 rounded-full border flex items-center justify-center mx-auto ${
                    isLight
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-600'
                      : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  }`}
                >
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div className="max-w-md mx-auto">
                  <h3 className={`font-display text-2xl sm:text-3xl font-bold ${isLight ? 'text-[#1d1d1f]' : 'text-zinc-100'}`}>
                    Request Received
                  </h3>
                  <p className={`text-sm mt-2 ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                    Thank you, <span className={`font-semibold ${isLight ? 'text-zinc-900' : 'text-zinc-200'}`}>{formData.name}</span>. Your custom drawing inquiry has been submitted. AVATAR will reach out to you within 24 to 48 hours.
                  </p>
                </div>

                <div
                  className={`max-w-sm mx-auto p-4 rounded-2xl border text-left font-mono-tech text-xs space-y-2 ${
                    isLight ? 'bg-zinc-50 border-black/8' : 'bg-zinc-900 border-white/10'
                  }`}
                >
                  <div className={`flex justify-between ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    <span>Reference ID:</span>
                    <span className={`font-bold ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>{orderReference}</span>
                  </div>
                  <div className={`flex justify-between ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    <span>Contact Email:</span>
                    <span className={`truncate ${isLight ? 'text-zinc-900' : 'text-zinc-200'}`}>{formData.email}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className={`min-h-[44px] px-6 py-2.5 rounded-full border text-xs transition-all active:scale-95 cursor-pointer ${
                    isLight
                      ? 'border-black/12 text-zinc-600 hover:text-black hover:bg-black/4'
                      : 'border-white/12 text-zinc-400 hover:text-white hover:bg-white/6'
                  }`}
                >
                  Submit Another Request
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
