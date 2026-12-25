import React, { useState } from 'react';
import { CheckCircle, ArrowUp } from 'lucide-react';
import TempleLogo from './TempleLogo';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ theme = 'atelier' }) {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const isLight = theme === 'light';

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`relative ${
        isLight
          ? 'bg-[#f1f2f6] border-t border-zinc-200/80 text-zinc-600'
          : 'bg-[#050507] border-t border-white/8 text-zinc-400'
      } pt-14 sm:pt-16 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-12 transition-colors duration-500`}
    >
      <div className="max-w-7xl mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b ${isLight ? 'border-zinc-200/80' : 'border-white/8'}`}>
          {/* Brand & Manifesto (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-lg ${
                  isLight
                    ? 'bg-gradient-to-br from-amber-100 to-amber-50 border border-amber-400/40 shadow-sm'
                    : 'bg-gradient-to-br from-amber-950/40 via-zinc-900/90 to-black border border-amber-500/30 shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                } flex items-center justify-center p-1`}
              >
                <TempleLogo className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]" id="footer-temple-logo" />
              </div>
              <span className={`font-display tracking-[0.2em] text-base font-bold ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
                AVATAR
              </span>
            </div>
            <p className={`text-sm ${isLight ? 'text-zinc-600' : 'text-zinc-400'} font-serif-elegant leading-relaxed max-w-sm`}>
              A private digital pavilion dedicated to the timeless tactile alchemy of graphite, willow charcoal, and fine art paper. Exhibited internationally and archived in permanent private collections.
            </p>
            <div className={`text-[11px] font-mono-tech ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
              AVATAR Atelier • Fine Art Archive
            </div>
          </div>

          {/* Quick Navigation (3 cols) */}
          <div className="md:col-span-3 space-y-2">
            <h4 className={`text-xs font-mono-tech uppercase tracking-wider ${isLight ? 'text-zinc-800 font-semibold' : 'text-zinc-200'}`}>
              Exhibition Archive
            </h4>
            <ul className="space-y-1 text-xs">
              <li>
                <a
                  href="#gallery-section"
                  className={`min-h-[44px] inline-flex items-center transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}
                >
                  Exhibition Gallery & Downloads
                </a>
              </li>
              <li>
                <a
                  href="#commission-section"
                  className={`min-h-[44px] inline-flex items-center transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}
                >
                  Commission Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Collector's Gazette (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className={`text-xs font-mono-tech uppercase tracking-wider ${isLight ? 'text-zinc-800 font-semibold' : 'text-zinc-200'}`}>
              The Collector's Gazette
            </h4>
            <p className={`text-xs ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
              Receive private invitations to new original sketchbook releases and private salon viewings.
            </p>

            {subscribed ? (
              <div className={`flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-medium ${isLight ? 'text-emerald-700' : 'text-emerald-300'}`}>
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>You have been added to the private registry.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col xs:flex-row sm:flex-row gap-2">
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="collector@domain.com"
                  className={`flex-1 min-h-[48px] px-3.5 py-2.5 rounded-xl transition-all duration-200 text-base sm:text-xs focus:outline-none ${
                    isLight
                      ? 'bg-white border border-black/15 text-zinc-900 placeholder-zinc-400 focus:border-amber-500/80 focus:ring-4 focus:ring-amber-500/12 shadow-xs'
                      : 'bg-zinc-900/90 border border-white/12 text-zinc-100 placeholder-zinc-500 focus:border-amber-500/80 focus:ring-4 focus:ring-amber-500/12'
                  }`}
                />
                <button
                  type="submit"
                  className={`min-h-[48px] min-w-[76px] px-4 py-2.5 rounded-xl active:scale-[0.97] ${
                    isLight
                      ? 'bg-gradient-to-b from-amber-400 to-amber-500 text-zinc-950 hover:brightness-105 shadow-xs'
                      : 'bg-amber-500/20 text-amber-200 border border-amber-500/40 hover:bg-amber-500/30'
                  } text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all`}
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Credits & Back to Top */}
        <div className={`pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-tech tabular-nums ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
          <div className="text-center sm:text-left">
            © {CURRENT_YEAR} AVATAR. Fine Art & High-Resolution Drawing Archive.
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className={`min-h-[44px] px-3 flex items-center gap-1.5 rounded-full transition-all active:scale-95 cursor-pointer ${
              isLight ? 'text-zinc-700 hover:text-amber-700 hover:bg-black/5' : 'text-zinc-300 hover:text-amber-300 hover:bg-white/6'
            }`}
          >
            <span>Return to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
