import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  Compass,
  Dumbbell,
  Flame,
  Lock,
  Medal,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Target,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { ACHIEVEMENTS_CATALOG } from '../data/achievements';
import { QUEST_DEFINITIONS } from '../data/quests';
import { STORE_ITEMS } from '../data/rewards';
import { ALL_PLAYABLE_NODES } from '../data/lessons';
import { getLocalDayKey } from '../utils/dates';
import CoinBadge from '../components/common/CoinBadge';
import StreakTrackerCard from '../components/common/StreakTrackerCard';
import XPProgressBar from '../components/common/XPProgressBar';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';
import {
  MonthlyTrendLineChart,
  SubjectSkillBars,
  WeeklyXpBarChart,
} from '../components/charts/ProgressCharts';

function getAchievementIcon(id) {
  switch (id) {
    case 'ach-first-steps':
      return Rocket;
    case 'ach-7-day-streak':
    case 'ach-30-day-streak':
      return Flame;
    case 'ach-perfect-score':
      return Star;
    case 'ach-quiz-champion':
      return Medal;
    case 'ach-science-explorer':
      return Sparkles;
    case 'ach-chapter-master':
      return Shield;
    case 'ach-world-explorer':
      return Compass;
    case 'ach-knowledge-master':
      return Trophy;
    case 'ach-xp-collector':
      return Zap;
    default:
      return Dumbbell;
  }
}

function ProfilePage() {
  const { user } = useAuth();
  const {
    xp,
    coins,
    streak,
    level,
    levelTitle,
    stageName,
    levelMeta,
    completedLessons,
    totalPracticeSessions = 0,
    streakHistory = [],
    streakFrozenHistory = [],
    lastActiveDayKey = '',
    currentDayKey = '',
    dayOffset = 0,
    progressMetrics,
    unlockedAchievementIds,
    claimedQuestIds,
    ownedItemIds,
    equipped,
    equipStoreItem,
    weeklyProgress = [],
    totalStudyMinutes = 0,
    monthlyTrend = [],
    subjectProgress = { subjects: [], hasData: false },
    accuracyStats = { avgAccuracy: null, bestAccuracy: null, hasData: false },
  } = useGame();

  const consistency14Days = [-13, -12, -11, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0].map(
    (delta) => {
      const key = getLocalDayKey(dayOffset + delta);
      const isToday = delta === 0;
      const isLit = streakHistory.includes(key) || (isToday && lastActiveDayKey === currentDayKey);
      const isFrozen = !isLit && streakFrozenHistory.includes(key);
      return {
        key,
        label: isToday ? 'Today' : key.slice(5),
        status: isLit ? 'active' : isFrozen ? 'frozen' : 'pending',
      };
    }
  );

  const [badgeFilter, setBadgeFilter] = useState('all'); // 'all' | 'unlocked' | 'locked'
  const [selectedBadgeId, setSelectedBadgeId] = useState(null);

  const dailyQuests = QUEST_DEFINITIONS.filter((q) => q.period === 'daily');
  const unlockedBadges = ACHIEVEMENTS_CATALOG.filter((a) =>
    unlockedAchievementIds.includes(a.id)
  );
  const filteredAchievements = ACHIEVEMENTS_CATALOG.filter((ach) => {
    const unlocked = unlockedAchievementIds.includes(ach.id);
    if (badgeFilter === 'unlocked') return unlocked;
    if (badgeFilter === 'locked') return !unlocked;
    return true;
  });
  const selectedBadge =
    ACHIEVEMENTS_CATALOG.find((a) => a.id === selectedBadgeId) || null;

  const completedEntries = Object.entries(completedLessons);
  const recentEntries = [...completedEntries]
    .sort(([, a], [, b]) =>
      String(b?.completedAt || '').localeCompare(String(a?.completedAt || ''))
    )
    .slice(0, 5);
  const avgAccuracyDisplay = accuracyStats.hasData ? `${accuracyStats.avgAccuracy}%` : '—';
  const bestAccuracyDisplay = accuracyStats.hasData ? `${accuracyStats.bestAccuracy}%` : '—';

  const unlockedCustomizations = STORE_ITEMS.filter(
    (item) =>
      !item.consumable &&
      ownedItemIds.includes(item.id) &&
      ['frame', 'skin', 'theme', 'collectible'].includes(item.equipType)
  );
  const equippedThemeItem = equipped.theme
    ? STORE_ITEMS.find((i) => i.equipType === 'theme' && i.equipValue === equipped.theme)
    : null;
  const equippedCollectibleItem = equipped.collectible
    ? STORE_ITEMS.find((i) => i.equipType === 'collectible' && i.equipValue === equipped.collectible)
    : null;

  return (
    <div className="space-y-6">
      <section
        className={`rounded-[32px] border-2 p-6 text-white shadow-xl sm:p-8 ${equipped.theme === 'aurora'
          ? 'border-cyan-300 bg-gradient-to-r from-cyan-600 via-indigo-700 to-fuchsia-600 ring-2 ring-cyan-200/60'
          : 'border-indigo-200 bg-gradient-to-r from-[#23328c] via-purple-600 to-teal-600'
          }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-5">
            <span
              className={`inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${equipped.skin || 'from-amber-400 to-orange-500'
                } font-heading text-2xl font-extrabold text-white shadow-xl ${equipped.frame || 'ring-4 ring-white/50'
                }`}
            >
              {user.avatarInitials}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-yellow-300 px-3 py-0.5 font-heading text-xs font-extrabold text-amber-950">
                  {stageName} · Level {level} ({levelTitle})
                </span>
                <span className="rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold">
                  {user.gradeLabel}
                </span>
                {equipped.theme && (
                  <span className="rounded-full bg-teal-400/25 px-3 py-0.5 text-xs font-bold text-teal-100">
                    Theme: {equippedThemeItem?.name || equipped.theme}
                  </span>
                )}
                {equipped.collectible && (
                  <span className="rounded-full bg-amber-300/25 px-3 py-0.5 text-xs font-bold text-yellow-200">
                    Collectible: {equippedCollectibleItem?.name || equipped.collectible}
                  </span>
                )}
              </div>
              <h1 className="mt-1.5 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                {user.displayName} (@{user.username})
              </h1>
              <div className="mt-3 max-w-md rounded-2xl bg-white/95 p-3 text-indigo-950">
                <XPProgressBar
                  level={level}
                  xpInLevel={levelMeta.xpIntoLevel}
                  xpRequired={levelMeta.xpSpan}
                  totalXp={xp}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2.5 sm:items-end">
            <CoinBadge coins={coins} size="md" />
            <div className="flex gap-2">
              <Link
                to="/settings"
                className="rounded-full bg-white/20 px-4 py-1.5 font-heading text-xs font-bold text-white hover:bg-white/30"
              >
                Edit Profile
              </Link>
              <Link
                to="/store"
                className="rounded-full bg-yellow-300 px-4 py-1.5 font-heading text-xs font-extrabold text-amber-950 hover:bg-yellow-200"
              >
                Unlock Frames
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Metric Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {[
          { label: 'Learning Streak', value: `${streak} Days`, icon: Flame, tone: 'text-orange-600 bg-orange-50' },
          { label: 'Nodes Cleared', value: progressMetrics.completedLessonsTotal, icon: CheckCircle2, tone: 'text-teal-700 bg-teal-50' },
          { label: 'Total Study Time', value: `${totalStudyMinutes} mins`, icon: Clock, tone: 'text-indigo-700 bg-indigo-50' },
          { label: 'Avg Accuracy', value: avgAccuracyDisplay, icon: Target, tone: 'text-purple-700 bg-purple-50' },
          { label: 'Personal Best', value: bestAccuracyDisplay, icon: Star, tone: 'text-amber-700 bg-yellow-50' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-4 shadow-md"
            >
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${stat.tone}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <p className="dx-tabular mt-3 font-heading text-xl font-extrabold text-indigo-950">
                {stat.value}
              </p>
              <p className="text-xs font-medium text-slate-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Upgraded Daily Streak Calendar & Milestones */}
      <StreakTrackerCard />

      {/* Profile-Exclusive Hub: Daily Quests + Weekly XP Progress + Unlocked Badges */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-indigo-600" />
              <h2 className="font-heading text-lg font-extrabold text-indigo-950">
                Daily Quests
              </h2>
            </div>
            <Link to="/quests" className="text-xs font-bold text-indigo-700 hover:underline">
              View All →
            </Link>
          </div>

          <div className="space-y-3">
            {dailyQuests.map((q) => {
              const current = Math.min(q.target, progressMetrics[q.metricKey] || 0);
              const pct = Math.round((current / q.target) * 100);
              const claimed = claimedQuestIds.includes(q.id);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-indigo-950">{q.title}</span>
                    <span className="dx-tabular text-teal-700">
                      {claimed ? 'Claimed' : `${current}/${q.target}`}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-5">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-heading text-lg font-extrabold text-indigo-950">
              Weekly XP Progress
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 font-heading text-[11px] font-bold text-teal-800">
              <BarChart3 className="h-3.5 w-3.5" />
              Profile Stats
            </span>
          </div>
          <WeeklyXpBarChart data={weeklyProgress} />
        </section>

        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-extrabold text-indigo-950">
              Unlocked Badges
            </h2>
            <a href="#achievements-cabinet" className="text-xs font-bold text-indigo-700 hover:underline">
              All ({ACHIEVEMENTS_CATALOG.length}) →
            </a>
          </div>
          <div className="space-y-2.5">
            {unlockedBadges.length > 0 ? (
              unlockedBadges.map((ach) => (
                <div
                  key={ach.id}
                  className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-3"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-300 text-amber-950">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-extrabold text-indigo-950">
                      {ach.title}
                    </p>
                    <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Unlocked
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="rounded-2xl bg-slate-50 p-4 text-xs text-slate-600">
                Complete your first lesson to unlock your First Steps badge!
              </p>
            )}
          </div>
        </section>
      </div>

      {/* All Statistics & Consistency Hub (Profile-Only Analytics) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-4">
          <h2 className="mb-2 font-heading text-lg font-extrabold text-indigo-950">
            Monthly XP Growth
          </h2>
          <MonthlyTrendLineChart points={monthlyTrend} />
        </section>

        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-4">
          <h2 className="mb-4 font-heading text-lg font-extrabold text-indigo-950">
            Subject Skill Progression
          </h2>
          <SubjectSkillBars
            subjects={subjectProgress.subjects}
            hasData={subjectProgress.hasData}
          />
        </section>

        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-heading text-lg font-extrabold text-indigo-950">
              14-Day Learning Consistency
            </h2>
            <Trophy className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-xs text-slate-500">
            Teal tiles show active study days; sky tiles mark Streak Freeze shields.
          </p>

          <div className="mt-3 grid grid-cols-7 gap-2">
            {consistency14Days.map((d) => (
              <div
                key={d.key}
                className={`flex h-11 flex-col items-center justify-center rounded-xl text-[10px] font-bold ${d.status === 'active'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : d.status === 'frozen'
                    ? 'bg-sky-200 text-sky-900'
                    : 'bg-slate-100 text-slate-500'
                  }`}
              >
                <span>{d.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5 text-xs text-indigo-950">
            <strong className="font-heading">Personal Best Statistics:</strong>{' '}
            <span className="dx-tabular">
              {xp} Total XP · {progressMetrics.totalStars} Stars ·{' '}
              {totalPracticeSessions} Practice Sessions ·{' '}
              {progressMetrics.perfectScores} Perfect Scores
            </span>
          </div>
        </section>
      </div>

      {/* Compact Icon Achievements & Inline Detail Cabinet (Profile-Only Section) */}
      <section
        id="achievements-cabinet"
        className="dx-surface-card space-y-4 rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-3 py-1 font-heading text-xs font-extrabold text-amber-950">
              <Trophy className="h-3.5 w-3.5 text-amber-600" />
              Trophy &amp; Badge Cabinet ({ACHIEVEMENTS_CATALOG.length} Collectibles)
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950">
              Achievements ({unlockedBadges.length} / {ACHIEVEMENTS_CATALOG.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Hover over any little icon to see its badge name, or click an icon to view full progress and rewards right here!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Badges' },
              { id: 'unlocked', label: 'Unlocked' },
              { id: 'locked', label: 'Locked' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setBadgeFilter(tab.id);
                  setSelectedBadgeId(null);
                }}
                className={`rounded-full px-4 py-1.5 font-heading text-xs font-bold transition ${badgeFilter === tab.id
                  ? 'bg-indigo-600 text-white shadow'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <FoundationSectionBuddy
          band={user?.band}
          castIndex={4}
          variant="apricot"
          compact
        />

        {/* Compact Icon-Only Grid with Hover Title Tooltip */}
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-indigo-100 bg-slate-50/75 p-4">
          {filteredAchievements.length === 0 ? (
            <p className="text-xs font-semibold text-slate-500">
              No badges in this filter yet — keep completing lessons &amp; quests!
            </p>
          ) : (
            filteredAchievements.map((ach) => {
              const isUnlocked = unlockedAchievementIds.includes(ach.id);
              const isSelected = selectedBadgeId === ach.id;
              const BadgeIcon = getAchievementIcon(ach.id);

              return (
                <div key={ach.id} className="group relative inline-flex">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() =>
                      setSelectedBadgeId((prev) => (prev === ach.id ? null : ach.id))
                    }
                    aria-label={ach.title}
                    aria-pressed={isSelected}
                    className={`relative inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 transition ${isUnlocked
                      ? 'border-amber-300 bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500 text-white shadow-md'
                      : 'border-slate-300 bg-white text-slate-400 hover:border-indigo-300 hover:text-indigo-500'
                      } ${isSelected
                        ? 'ring-4 ring-indigo-500/45 ring-offset-2'
                        : ''
                      }`}
                  >
                    <BadgeIcon className="h-6 w-6" />

                    {/* Tiny corner status dot/lock */}
                    <span
                      aria-hidden="true"
                      className={`absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-white shadow-xs ${isUnlocked ? 'bg-teal-500' : 'bg-slate-400'
                        }`}
                    >
                      {isUnlocked ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Lock className="h-2.5 w-2.5" />
                      )}
                    </span>
                  </motion.button>

                  {/* Hover / Focus Name-Only Tooltip */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-9 left-1/2 z-20 hidden -translate-x-1/2 whitespace-nowrap rounded-xl bg-indigo-950 px-2.5 py-1 font-heading text-[11px] font-bold text-white shadow-lg group-hover:block group-focus-within:block"
                  >
                    {ach.title}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Inline Expanded Whole-Achievement Detail Panel inside Same Section */}
        <AnimatePresence mode="wait">
          {selectedBadge ? (
            (() => {
              const isUnlocked = unlockedAchievementIds.includes(selectedBadge.id);
              const current = Math.min(
                selectedBadge.target,
                progressMetrics[selectedBadge.metricKey] || 0
              );
              const pct = Math.round((current / selectedBadge.target) * 100);
              const SelectedIcon = getAchievementIcon(selectedBadge.id);

              return (
                <motion.article
                  key={selectedBadge.id}
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className={`rounded-3xl border-2 p-5 shadow-md ${isUnlocked
                    ? 'border-amber-300 bg-gradient-to-br from-amber-50/90 via-white to-teal-50/50'
                    : 'border-indigo-200 bg-indigo-50/40'
                    }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-md ${isUnlocked
                          ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white'
                          : 'bg-slate-200 text-slate-600'
                          }`}
                      >
                        {isUnlocked ? (
                          <SelectedIcon className="h-7 w-7" />
                        ) : (
                          <Lock className="h-6 w-6" />
                        )}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-heading text-[10px] font-extrabold uppercase text-indigo-800">
                            {selectedBadge.category}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-heading text-[10px] font-extrabold ${isUnlocked
                              ? 'bg-teal-100 text-teal-800'
                              : 'bg-slate-200 text-slate-700'
                              }`}
                          >
                            {isUnlocked ? 'Unlocked & Rewarded ✓' : 'Locked'}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-heading text-xl font-extrabold text-indigo-950">
                          {selectedBadge.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-slate-600">
                          {selectedBadge.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedBadgeId(null)}
                      aria-label="Close achievement details"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 rounded-2xl border border-indigo-100 bg-white/90 p-3.5">
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <span className="dx-tabular text-slate-700">
                        Progress: {current} / {selectedBadge.target} ({pct}%)
                      </span>
                      <span className="dx-tabular text-indigo-700">
                        Reward: +{selectedBadge.xpReward} XP · +{selectedBadge.coinReward} DEX Coins
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        style={{ width: `${pct}%` }}
                        className={`h-full rounded-full transition-all ${isUnlocked
                          ? 'bg-gradient-to-r from-amber-400 to-teal-500'
                          : 'bg-indigo-500'
                          }`}
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })()
          ) : (
            <p className="text-center text-xs font-semibold text-slate-500">
              Click any achievement icon above to open its complete description, progress bar, and rewards here!
            </p>
          )}
        </AnimatePresence>
      </section>

      {/* Unlocked Customizations + Recent Learning Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <h2 className="mb-3 font-heading text-lg font-extrabold text-indigo-950">
            Unlocked Frames, Themes &amp; Collectibles
          </h2>
          {unlockedCustomizations.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs text-slate-600">
              <Sparkles className="mx-auto mb-2 h-6 w-6 text-indigo-500" />
              <p>No custom frames, themes, or collectibles unlocked yet.</p>
              <Link
                to="/store"
                className="mt-2 inline-block font-heading font-bold text-indigo-700 hover:underline"
              >
                Visit Rewards Store →
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {unlockedCustomizations.map((item) => {
                const active = equipped[item.equipType] === item.equipValue;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 p-3 text-xs"
                  >
                    <div>
                      <span className="font-heading font-bold text-indigo-950">
                        {item.name}
                      </span>
                      <span className="ml-2 rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold uppercase text-indigo-700">
                        {item.equipType}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => equipStoreItem(item)}
                      className={`rounded-full px-3 py-1 font-heading font-bold ${active
                        ? 'bg-teal-600 text-white'
                        : 'bg-indigo-50 text-indigo-800'
                        }`}
                    >
                      {active ? 'Equipped' : 'Equip'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <h2 className="mb-3 font-heading text-lg font-extrabold text-indigo-950">
            Recent Learning Activity
          </h2>
          <div className="space-y-2.5">
            {recentEntries.length > 0 ? (
              recentEntries.map(([nodeId, meta]) => {
                const node = ALL_PLAYABLE_NODES.find((n) => n.id === nodeId);
                return (
                  <div
                    key={nodeId}
                    className="flex items-center justify-between rounded-2xl bg-slate-50 px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-heading font-bold text-indigo-950">
                        {node?.title || nodeId}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {node?.worldName} · {meta.completedAt}
                      </p>
                    </div>
                    <span className="dx-tabular font-heading font-extrabold text-teal-700">
                      {meta.stars}/3 ★
                    </span>
                  </div>
                );
              })
            ) : (
              <p className="rounded-2xl bg-slate-50 p-4 text-xs text-slate-600">
                Complete lessons on the Journey Map to build your activity log!
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProfilePage;
