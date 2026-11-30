import { motion } from 'framer-motion';
import { Flame, Sparkles, Star } from 'lucide-react';
import DexMascot from '../common/DexMascot';
import CoinBadge from '../common/CoinBadge';

function HeroIllustration({ onStartAdventure }) {
  return (
    <div className="relative mx-auto w-full max-w-[540px] py-4 sm:px-2">
      {/* Pastel Multi-Layered Adventure Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-[36px] bg-gradient-to-br from-indigo-100 via-teal-50 to-amber-100 opacity-90 shadow-2xl shadow-indigo-500/15"
      />
      <div
        aria-hidden="true"
        className="absolute -right-3 top-10 h-24 w-24 rounded-full bg-gradient-to-br from-pink-300/45 to-rose-300/35 blur-xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-2 bottom-10 h-28 w-28 rounded-full bg-gradient-to-br from-cyan-300/40 to-teal-300/35 blur-xl"
      />

      {/* Floating Streak & Level Pill */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-20 ml-auto mr-2 mb-2 inline-flex items-center gap-2 rounded-full border-2 border-orange-300 bg-gradient-to-r from-yellow-100 to-orange-100 px-3.5 py-1.5 text-xs font-extrabold text-amber-950 shadow-lg sm:absolute sm:right-2 sm:top-0 sm:mb-0"
      >
        <Flame className="dx-flame-pulse h-4 w-4 text-orange-500" />
        <span>7-Day Streak</span>
        <span className="rounded-full bg-orange-500 px-2 py-0.5 text-[10px] text-white">
          +150 XP
        </span>
      </motion.div>

      {/* Main Interactive-Looking Adventure Board Card */}
      <div className="relative z-10 rounded-[30px] border-2 border-white/90 bg-white/95 p-5 shadow-2xl shadow-indigo-900/10 backdrop-blur-md sm:p-6">
        {/* Top Simulated App Header */}
        <div className="mb-4 flex items-center justify-between gap-2 rounded-2xl bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-800 px-4 py-3 text-white shadow-md">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-teal-400/25 text-teal-200">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="font-heading text-xs font-bold leading-tight">
                Adventure Path · Class 5–12
              </p>
              <p className="text-[10px] text-indigo-200">
                Interactive Lesson + Quiz Arena
              </p>
            </div>
          </div>
          <span className="rounded-full bg-yellow-300 px-2.5 py-0.5 font-heading text-[11px] font-extrabold text-amber-950">
            LEVEL 4
          </span>
        </div>

        {/* Center Scene: Mascot Dex + Unlockable Map & Quiz Preview */}
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[150px_1fr]">
          <div className="flex justify-center">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <DexMascot
                mood="cheer"
                size={122}
                speech="Unlock Island 2 & win +20 Coins!"
              />
            </motion.div>
          </div>

          <div className="space-y-3">
            {/* Interactive Path Preview */}
            <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50 p-3.5">
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-teal-900">
                <span>Fractions Quest</span>
                <span className="inline-flex items-center gap-1 text-amber-600">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-amber-500" />
                  3 / 3 Stars
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white shadow">
                  1
                </span>
                <span className="h-1.5 flex-1 rounded-full bg-teal-400" />
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-indigo-600 bg-indigo-100 text-xs font-extrabold text-indigo-800 shadow-sm">
                  2
                </span>
                <span className="h-1.5 flex-1 rounded-full bg-slate-200" />
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-500">
                  3
                </span>
              </div>
            </div>

            {/* Mini Progress Bar */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3">
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-indigo-950">
                <span>Daily XP Goal</span>
                <span className="dx-tabular text-indigo-700">180 / 250 XP</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white">
                <motion.div
                  initial={{ width: '25%' }}
                  animate={{ width: '74%' }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-purple-500 to-teal-400"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <CoinBadge coins={240} size="sm" />
              <button
                type="button"
                onClick={onStartAdventure}
                className="rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-3.5 py-1.5 font-heading text-xs font-bold text-white shadow-md shadow-rose-500/25 transition hover:scale-105"
              >
                PLAY LIVE DEMO →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroIllustration;
