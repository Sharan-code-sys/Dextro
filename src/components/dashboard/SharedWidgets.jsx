import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Crown,
  Flame,
  Gift,
  Lock,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useGame } from '../../context/useGame';
import { LEADERBOARD_COHORT } from '../../data/platformData';
import GameButton from '../common/GameButton';
import AnimatedCounter from '../common/AnimatedCounter';

export function DailyMissionsCard({ onOpenLesson, onOpenQuiz, onOpenAskDex }) {
  const { missions, claimMission } = useGame();

  const triggerActionForMission = (missionId) => {
    if (missionId === 'm1') onOpenLesson();
    else if (missionId === 'm2') onOpenQuiz();
    else onOpenAskDex();
  };

  return (
    <section className="rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg shadow-indigo-900/5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-lg font-extrabold text-indigo-950">
            Daily Missions
          </h3>
          <p className="text-xs text-slate-500">
            Clear tasks to claim XP &amp; DEXTRO Coins
          </p>
        </div>
        <span className="rounded-full bg-yellow-100 px-3 py-1 font-heading text-xs font-bold text-amber-950">
          {missions.filter((m) => m.claimed).length}/{missions.length} Claimed
        </span>
      </div>

      <div className="space-y-3">
        {missions.map((mission) => {
          const isReady = mission.progress >= mission.target;
          return (
            <div
              key={mission.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                mission.claimed
                  ? 'border-teal-200 bg-teal-50/70'
                  : isReady
                    ? 'border-amber-300 bg-amber-50/70'
                    : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="min-w-0 flex-1">
                <p className="font-heading text-sm font-bold text-indigo-950">
                  {mission.title}
                </p>
                <p className="text-xs text-slate-600">{mission.subtitle}</p>
                <div className="dx-tabular mt-1.5 flex items-center gap-2 text-[11px] font-bold">
                  <span className="text-indigo-700">+{mission.xp} XP</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-amber-700">+{mission.coins} Coins</span>
                </div>
              </div>

              {mission.claimed ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-3 py-1.5 font-heading text-xs font-bold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Claimed
                </span>
              ) : isReady ? (
                <GameButton
                  variant="gold"
                  size="sm"
                  onClick={() => claimMission(mission.id)}
                >
                  CLAIM REWARD
                </GameButton>
              ) : (
                <GameButton
                  variant="outline"
                  size="sm"
                  onClick={() => triggerActionForMission(mission.id)}
                >
                  GO NOW →
                </GameButton>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function WeeklyProgressCard({ weeklyProgress, isMature = false }) {
  const maxXp = Math.max(...weeklyProgress.map((d) => d.xp), 100);
  const totalMins = weeklyProgress.reduce((sum, d) => sum + d.mins, 0);

  return (
    <section className="rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg shadow-indigo-900/5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-lg font-extrabold text-indigo-950">
            {isMature ? 'Weekly Study Telemetry' : 'Weekly Progress'}
          </h3>
          <p className="text-xs text-slate-500">
            Total study time this week:{' '}
            <strong className="dx-tabular text-teal-700">{totalMins} mins</strong>
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
          <TrendingUp className="h-3.5 w-3.5" />
          +18% vs last wk
        </span>
      </div>

      <div className="grid h-36 grid-cols-7 items-end gap-2 pt-4">
        {weeklyProgress.map((item, idx) => {
          const heightPct = Math.max(18, Math.round((item.xp / maxXp) * 100));
          return (
            <div key={item.day} className="flex h-full flex-col items-center justify-end gap-1.5">
              <span className="dx-tabular text-[10px] font-bold text-slate-500">
                {item.mins}m
              </span>
              <div className="flex w-full flex-1 items-end rounded-xl bg-slate-100 p-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPct}%` }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  className={`w-full rounded-lg ${
                    isMature
                      ? 'bg-gradient-to-t from-indigo-700 to-teal-500'
                      : 'bg-gradient-to-t from-indigo-600 via-purple-500 to-cyan-400'
                  }`}
                />
              </div>
              <span className="font-heading text-[11px] font-bold text-indigo-950">
                {item.day}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function AchievementsAndRewardShortcut({ onOpenRewards }) {
  const { badges, coins, claimedRewards } = useGame();

  const badgeTone = {
    yellow: 'border-amber-300 bg-yellow-50 text-amber-950',
    teal: 'border-teal-300 bg-teal-50 text-teal-900',
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-900',
    coral: 'border-rose-200 bg-rose-50 text-rose-900',
  };

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg shadow-indigo-900/5">
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-extrabold text-indigo-950">
            Recent Achievements
          </h3>
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">
            Mystery-Free Goals
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {badges.map((badge) => (
            <motion.div
              key={badge.id}
              whileHover={{ scale: 1.02 }}
              className={`flex items-start gap-3 rounded-2xl border p-3 ${
                badge.unlocked
                  ? badgeTone[badge.color]
                  : 'border-dashed border-slate-300 bg-slate-50/70 text-slate-600'
              }`}
            >
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  badge.unlocked
                    ? 'bg-white shadow-sm'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {badge.unlocked ? (
                  <Award className="h-5 w-5 text-amber-500" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
              </span>
              <div className="min-w-0">
                <p className="font-heading text-xs font-extrabold">{badge.title}</p>
                <p className="text-[11px] opacity-85">{badge.desc}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wide opacity-75">
                  {badge.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl border-2 border-amber-300 bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 p-5 shadow-lg shadow-amber-500/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-md">
              <Gift className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-heading text-base font-extrabold text-amber-950">
                Reward Centre Shortcut
              </h3>
              <p className="text-xs text-amber-900/80">
                Balance:{' '}
                <strong className="dx-tabular">
                  <AnimatedCounter value={coins} suffix=" Coins" />
                </strong>{' '}
                · {claimedRewards.length} Demo Rewards Claimed
              </p>
            </div>
          </div>
          <GameButton variant="gold" size="sm" onClick={onOpenRewards}>
            <Sparkles className="h-3.5 w-3.5" />
            CLAIM REWARD
          </GameButton>
        </div>
      </section>
    </div>
  );
}

export function LeaderboardPreviewCard() {
  const { xp, streak } = useGame();

  const sorted = LEADERBOARD_COHORT.map((row) =>
    row.isSelf ? { ...row, xp: Math.max(row.xp, xp + 1000), streak } : row
  ).sort((a, b) => b.xp - a.xp);

  return (
    <section className="rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg shadow-indigo-900/5">
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Crown className="h-5 w-5 text-amber-500" />
          <h3 className="font-heading text-lg font-extrabold text-indigo-950">
            Leaderboard Preview
          </h3>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
          Friendly Cohort
        </span>
      </div>

      <div className="space-y-2">
        {sorted.map((entry, idx) => (
          <div
            key={entry.id}
            className={`flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-sm ${
              entry.isSelf
                ? 'border-2 border-indigo-400 bg-indigo-50/90 font-bold text-indigo-950'
                : 'border border-slate-100 bg-slate-50/70 text-slate-700'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`dx-tabular inline-flex h-7 w-7 items-center justify-center rounded-full font-heading text-xs font-extrabold ${
                  idx === 0
                    ? 'bg-yellow-300 text-amber-950'
                    : idx === 1
                      ? 'bg-teal-100 text-teal-900'
                      : 'bg-white text-indigo-900'
                }`}
              >
                #{idx + 1}
              </span>
              <div>
                <p className="text-xs font-bold sm:text-sm">{entry.name}</p>
                <p className="text-[11px] text-slate-500">{entry.classLabel}</p>
              </div>
            </div>

            <div className="dx-tabular flex items-center gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-1 text-orange-600">
                <Flame className="h-3.5 w-3.5" />
                {entry.streak}d
              </span>
              <span className="text-indigo-700">
                <AnimatedCounter value={entry.xp} suffix=" XP" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
