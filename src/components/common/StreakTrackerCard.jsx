import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Flame,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { useGame } from '../../context/useGame';
import { STREAK_MILESTONES, getStreakBoostInfo } from '../../data/levels';
import { getLocalDayKey, getSimulatedDate } from '../../utils/dates';

const DAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function StreakTrackerCard({ compact = false }) {
  const {
    streak = 0,
    longestStreak = 2,
    brokenStreak = 0,
    coins = 0,
    streakHistory = [],
    streakFrozenHistory = [],
    claimedStreakMilestones = [],
    freeStreakFreezes = 0,
    lastActiveDayKey = '',
    currentDayKey = '',
    dayOffset = 0,
    repairStreak,
  } = useGame();

  const [windowDays, setWindowDays] = useState(compact ? 7 : 14);

  const securedToday = Boolean(currentDayKey && lastActiveDayKey === currentDayKey);
  const bestStreak = Math.max(longestStreak || 0, streak || 0);
  const boost = getStreakBoostInfo(streak);
  const canRepair = streak === 0 && brokenStreak >= 2;
  const nextMilestone =
    STREAK_MILESTONES.find((m) => streak < m.days) ||
    STREAK_MILESTONES[STREAK_MILESTONES.length - 1];
  const milestonePct = Math.min(
    100,
    Math.max(0, Math.round((streak / Math.max(1, nextMilestone.days)) * 100))
  );

  const deltas = Array.from({ length: windowDays }, (_, idx) => -(windowDays - 1) + idx);
  const trackedDays = deltas.map((delta) => {
    const offset = dayOffset + delta;
    const key = getLocalDayKey(offset);
    const dateObj = getSimulatedDate(offset);
    const letter = DAY_LETTERS[dateObj.getDay()];
    const isToday = delta === 0;
    const isLit = streakHistory.includes(key) || (isToday && securedToday);
    const isFrozen = !isLit && streakFrozenHistory.includes(key);

    return {
      key,
      letter,
      isToday,
      isLit,
      isFrozen,
      dateLabel: key.slice(5),
    };
  });

  return (
    <section
      aria-label="Daily Streak Tracker"
      className="dx-surface-card rounded-3xl border-2 border-orange-200 bg-gradient-to-br from-orange-50/90 via-amber-50/80 to-yellow-50/70 p-5 shadow-md sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <motion.span
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md ${
              streak === 0
                ? 'bg-gradient-to-br from-slate-500 to-slate-600'
                : 'bg-gradient-to-br from-orange-500 to-amber-500'
            }`}
          >
            <Flame className="h-6 w-6" />
          </motion.span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="dx-tabular font-heading text-xl font-extrabold text-amber-950 sm:text-2xl">
                {streak}-Day Learning Streak
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-heading text-[11px] font-extrabold text-amber-800 shadow-xs">
                <Trophy className="h-3 w-3 text-amber-500" />
                Best: {bestStreak}d
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-white px-2.5 py-0.5 font-heading text-[11px] font-extrabold text-orange-700 shadow-xs">
                <Zap className="h-3 w-3 text-amber-500" />
                {boost.tierLabel}
              </span>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-amber-900">
              {securedToday ? (
                <span className="inline-flex items-center gap-1 text-teal-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Today&apos;s flame is secured! Active multiplier: {boost.multiplier}x XP.
                </span>
              ) : canRepair ? (
                <span className="inline-flex items-center gap-1 text-rose-700">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Your {brokenStreak}-day streak paused! Repair it below or study today to restart.
                </span>
              ) : (
                'Complete 1 Lesson or Practice round today to ignite today’s flame!'
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-amber-200 bg-white p-0.5 text-[11px] font-bold">
            {[7, 14].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setWindowDays(d)}
                className={`rounded-full px-2.5 py-1 font-heading transition ${
                  windowDays === d
                    ? 'bg-orange-500 text-white'
                    : 'text-amber-900 hover:bg-amber-50'
                }`}
              >
                {d}d
              </button>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3 py-1.5 font-heading text-xs font-extrabold text-sky-900 shadow-xs">
            <Shield className="h-4 w-4 text-sky-600" />
            {freeStreakFreezes} Shield{freeStreakFreezes === 1 ? '' : 's'}
          </span>
          <Link
            to="/store"
            className="inline-flex min-h-[34px] items-center rounded-full border border-amber-300 bg-white px-3 py-1 font-heading text-xs font-extrabold text-amber-950 transition hover:bg-amber-100"
          >
            + Shield
          </Link>
        </div>
      </div>

      {/* Streak Repair Banner when paused */}
      {canRepair && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-rose-200 bg-rose-50 px-4 py-3 text-xs">
          <div className="font-bold text-rose-950">
            <strong>Streak Rescue Available:</strong> Restore your lost {brokenStreak}-day flame immediately for 30 DEX Coins!
          </div>
          <button
            type="button"
            disabled={coins < 30}
            onClick={repairStreak}
            className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-1.5 font-heading text-xs font-extrabold text-white shadow-xs hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Repair {brokenStreak}d Streak (30 Coins)
          </button>
        </div>
      )}

      {/* 7-Day or 14-Day Rolling Flame Calendar */}
      <div className="mt-4 grid grid-cols-7 gap-2">
        {trackedDays.map((day) => (
          <motion.div
            key={day.key}
            whileHover={{ y: -2, scale: 1.05 }}
            title={`${day.dateLabel}: ${day.isLit ? 'Active Flame' : day.isFrozen ? 'Freeze Protected' : 'Pending'}`}
            className={`flex flex-col items-center rounded-2xl border p-2 text-center transition ${
              day.isLit
                ? 'border-orange-300 bg-white shadow-sm ring-1 ring-amber-200/70'
                : day.isFrozen
                  ? 'border-sky-300 bg-sky-50 shadow-2xs'
                  : day.isToday
                    ? 'border-dashed border-orange-400 bg-white/85'
                    : 'border-amber-200/70 bg-white/55 opacity-80'
            }`}
          >
            <span className="font-heading text-[10px] font-extrabold text-slate-600">
              {day.isToday ? 'Today' : windowDays === 14 ? day.dateLabel : day.letter}
            </span>
            <span
              className={`mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full ${
                day.isLit
                  ? 'bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-sm'
                  : day.isFrozen
                    ? 'bg-sky-500 text-white shadow-xs'
                    : day.isToday
                      ? 'border-2 border-dashed border-orange-400 text-orange-500'
                      : 'bg-slate-100 text-slate-400'
              }`}
            >
              {day.isFrozen ? (
                <Shield className="h-4 w-4" />
              ) : (
                <Flame className={`h-4 w-4 ${day.isLit ? 'dx-flame-pulse' : ''}`} />
              )}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Next Streak Milestone Reward Progress + Roadmap */}
      <div className="mt-4 rounded-2xl border border-amber-200/80 bg-white/95 p-3.5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 font-heading text-indigo-950">
            <Sparkles className="h-3.5 w-3.5 text-orange-500" />
            Next Milestone: {nextMilestone.title} ({streak}/{nextMilestone.days}d)
          </span>
          <span className="font-heading text-teal-700">
            Reward: +{nextMilestone.xpReward} XP · +{nextMilestone.coinReward} Coins
            {nextMilestone.shieldReward > 0
              ? ` · +${nextMilestone.shieldReward} Shield`
              : ''}
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-amber-100 p-0.5">
          <div
            style={{ width: `${milestonePct}%` }}
            className="h-full rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-teal-500 transition-all"
          />
        </div>

        {!compact && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {STREAK_MILESTONES.map((ms) => {
              const reached = streak >= ms.days || claimedStreakMilestones.includes(ms.days);
              return (
                <span
                  key={ms.days}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-heading text-[10px] font-extrabold ${
                    reached
                      ? 'border-teal-300 bg-teal-50 text-teal-800 shadow-2xs'
                      : 'border-amber-200 bg-amber-50/70 text-amber-800'
                  }`}
                >
                  <Award className="h-3 w-3" />
                  {ms.days}d ({ms.xpReward} XP{ms.shieldReward > 0 ? ` + ${ms.shieldReward} Shield` : ''})
                </span>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default StreakTrackerCard;
