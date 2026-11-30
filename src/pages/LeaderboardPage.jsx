import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Dumbbell,
  Flame,
  Lock,
  Medal,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { DEMO_LEADERBOARD_USERS, LEAGUES } from '../data/demoUsers';
import { GRADE_BANDS } from '../data/levels';
import AnimatedCounter from '../components/common/AnimatedCounter';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

const MEDAL_CAROUSEL = [
  {
    id: 'medal-silver',
    title: 'Silver Spark',
    tier: 'Consistency Tier',
    ringClass: 'from-slate-200 via-slate-300 to-slate-400 text-slate-900',
    desc: 'Maintain 3+ days streak or unlock 3 Journey nodes.',
  },
  {
    id: 'medal-gold',
    title: 'Gold Champion',
    tier: 'Mastery Honors',
    ringClass: 'from-yellow-300 via-amber-400 to-orange-500 text-amber-950',
    desc: 'Hit 90%+ accuracy in lessons and earn 3 stars!',
  },
  {
    id: 'medal-pink',
    title: 'Rose Explorer',
    tier: 'Curiosity Award',
    ringClass: 'from-pink-400 via-rose-400 to-fuchsia-500 text-white',
    desc: 'Practice mini-games & ask Dex for concept mastery.',
  },
];

function LeaderboardPage() {
  const { user } = useAuth();
  const {
    xp,
    coins = 0,
    sessionXp,
    streak,
    equipped,
    settings,
    parentControls,
  } = useGame();
  const [tab, setTab] = useState('weekly'); // 'weekly' | 'global' | 'friends'
  const [medalOffset, setMedalOffset] = useState(0);

  const band = user?.band || 'foundation';
  const bandMeta = GRADE_BANDS[band] || GRADE_BANDS.foundation;

  if (!settings.leaderboardVisible || !parentControls.leaderboardEnabled) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border-2 border-indigo-200 bg-white p-8 text-center shadow-lg">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
          <Lock className="h-7 w-7" />
        </span>
        <h1 className="mt-4 font-heading text-2xl font-extrabold text-indigo-950">
          Leaderboard Hidden by Privacy Settings
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {!parentControls.leaderboardEnabled
            ? 'Your Parent Dashboard controls have paused Leaderboard visibility for focus.'
            : 'You turned off Leaderboard visibility in Settings. Re-enable it anytime to compare friendly cohort XP!'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/settings"
            className="rounded-full bg-indigo-600 px-5 py-2.5 font-heading text-xs font-extrabold text-white"
          >
            Open Settings
          </Link>
          <Link
            to="/parent"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2.5 font-heading text-xs font-extrabold text-indigo-900"
          >
            Parent Dashboard
          </Link>
        </div>
      </div>
    );
  }

  let currentLeague = LEAGUES[0];
  for (const lg of LEAGUES) {
    if (xp >= lg.minXp) currentLeague = lg;
  }

  const bandUsers = DEMO_LEADERBOARD_USERS.filter((u) => u.band === band);

  const selfEntry = {
    id: 'self-user',
    band,
    handle: `${user.username} (You)`,
    grade: user.gradeLabel.split('·')[0].trim(),
    weeklyXp: sessionXp + 180,
    globalXp: xp + 320,
    streak,
    isFriend: true,
    isSelf: true,
    avatar: user.avatarInitials,
    skin: equipped.skin || 'from-indigo-600 to-purple-600',
    frame: equipped.frame || '',
  };

  const baseList =
    tab === 'friends' ? bandUsers.filter((u) => u.isFriend) : bandUsers;

  const combined = [...baseList, selfEntry].sort((a, b) =>
    tab === 'global' ? b.globalXp - a.globalXp : b.weeklyXp - a.weeklyXp
  );

  const topThree = combined.slice(0, 3);
  const podiumOrder = [topThree[1], topThree[0], topThree[2]].filter(Boolean);

  const orderedMedals = [0, 1, 2].map(
    (offset) => MEDAL_CAROUSEL[(medalOffset + offset) % MEDAL_CAROUSEL.length]
  );

  const cohortPeers = [
    ...bandUsers,
    {
      id: 'you',
      handle: user?.username || 'You',
      grade: user?.gradeLabel || bandMeta.classesRange,
      weeklyXp: Math.max(sessionXp, 120),
      globalXp: xp,
      streak,
      avatar: user?.avatarInitials || 'DX',
      isYou: true,
    },
  ].sort((a, b) => b.globalXp - a.globalXp);

  return (
    <div className="space-y-6">
      <div className="dx-surface-card dx-band-banner p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-3 py-1 font-heading text-xs font-extrabold text-amber-950">
              <Crown className="h-3.5 w-3.5 text-amber-600" />
              Same-Age Cohort · {bandMeta.label} ({bandMeta.classesRange})
            </span>
            <h1 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
              DEXTRO Leaderboard
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Fair grade-band comparison only—students compete within their own age group using privacy-safe nicknames.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r ${currentLeague.badgeColor} px-4 py-2.5 text-white shadow-md`}
          >
            <Trophy className="h-5 w-5 text-yellow-200" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                Current League
              </p>
              <p className="font-heading text-sm font-extrabold">{currentLeague.name}</p>
            </div>
          </div>
        </div>

        {/* League Progression Strip */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {LEAGUES.map((lg) => {
            const active = lg.name === currentLeague.name;
            return (
              <div
                key={lg.name}
                className={`rounded-2xl border px-3 py-2 text-center text-xs font-bold ${
                  active
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-950 shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                <p className="font-heading">{lg.name}</p>
                <p className="dx-tabular text-[10px]">{lg.minXp}+ XP</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: 'weekly', label: 'Weekly Rankings' },
            { id: 'global', label: 'Global Rankings' },
            { id: 'friends', label: 'Friends Rankings' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 font-heading text-xs font-bold transition ${
                tab === t.id
                  ? 'bg-indigo-600 text-white shadow'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <FoundationSectionBuddy band={band} castIndex={6} variant="honey" compact />

      {/* Top 3 Victory Podium */}
      <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3">
        {podiumOrder.map((entry) => {
          const rankIndex = combined.findIndex((u) => u.id === entry.id) + 1;
          const isFirst = rankIndex === 1;
          const isSecond = rankIndex === 2;
          const displayXp = tab === 'global' ? entry.globalXp : entry.weeklyXp;

          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              className={`dx-surface-card relative flex flex-col items-center rounded-3xl border-2 p-5 text-center shadow-lg ${
                isFirst
                  ? 'border-amber-400 bg-gradient-to-b from-yellow-100/90 via-white to-amber-50 shadow-xl ring-2 ring-yellow-300/60 sm:order-2 sm:py-9'
                  : isSecond
                    ? 'border-teal-300 bg-gradient-to-b from-teal-50/70 to-white sm:order-1 sm:py-6'
                    : 'border-indigo-200 bg-gradient-to-b from-indigo-50/60 to-white sm:order-3 sm:py-5'
              }`}
            >
              {isFirst && (
                <motion.span
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-1 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 font-heading text-[10px] font-extrabold uppercase text-amber-950 shadow-xs"
                >
                  <Crown className="h-3 w-3" />
                  League Leader
                </motion.span>
              )}
              <span
                className={`mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full font-heading text-xs font-extrabold shadow-xs ${
                  isFirst
                    ? 'bg-yellow-300 text-amber-950'
                    : isSecond
                      ? 'bg-teal-100 text-teal-900'
                      : 'bg-indigo-100 text-indigo-900'
                }`}
              >
                #{rankIndex}
              </span>
              <span
                className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br ${entry.skin} font-heading font-extrabold text-white shadow-md ${entry.frame || ''} ${
                  isFirst ? 'h-20 w-20 text-xl ring-4 ring-yellow-300' : 'h-16 w-16 text-lg'
                }`}
              >
                {entry.avatar}
              </span>
              <h2 className="mt-3 font-heading text-base font-extrabold text-indigo-950">
                {entry.handle}
              </h2>
              <p className="text-xs text-slate-500">{entry.grade}</p>
              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-bold text-orange-700">
                <Flame className="h-3 w-3 text-orange-500" />
                {entry.streak}d Streak
              </span>
              <p className="dx-tabular mt-2 font-heading text-lg font-extrabold text-indigo-700">
                <AnimatedCounter value={displayXp} suffix=" XP" />
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Medal & Honor Carousel + Recommended Activities & Cohort Snippet (Leaderboard Hub) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-heading text-xl font-extrabold text-indigo-950">
                Medal &amp; Honor Carousel
              </h2>
              <p className="text-xs text-slate-500">
                Cycle through milestone medals unlocked as you grow from Hatchling to Legend.
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                aria-label="Previous medal"
                onClick={() => setMedalOffset((m) => (m + 2) % 3)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next medal"
                onClick={() => setMedalOffset((m) => (m + 1) % 3)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-4 py-2 sm:grid-cols-3">
            {orderedMedals.map((medal, idx) => {
              const isCenter = idx === 1;
              return (
                <motion.button
                  key={medal.id}
                  type="button"
                  layout
                  whileHover={{ scale: isCenter ? 1.07 : 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setMedalOffset((m) => (m + (idx === 0 ? 2 : idx === 2 ? 1 : 0)) % 3)}
                  className={`flex flex-col items-center rounded-3xl border-2 p-4 text-center transition ${
                    isCenter
                      ? 'border-amber-300 bg-gradient-to-b from-amber-50 to-white shadow-xl ring-2 ring-yellow-200/70 sm:-translate-y-2 sm:scale-105'
                      : 'border-slate-200 bg-slate-50/75 opacity-90 hover:border-indigo-200'
                  }`}
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${medal.ringClass} shadow-lg ring-4 ring-white`}
                  >
                    <Trophy className="h-7 w-7" />
                  </div>
                  <span className="mt-2.5 text-[10px] font-extrabold uppercase tracking-wider text-indigo-700">
                    {medal.tier}
                  </span>
                  <h3 className="font-heading text-sm font-extrabold text-indigo-950">
                    {medal.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-snug text-slate-600">
                    {medal.desc}
                  </p>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-center gap-1.5">
            {MEDAL_CAROUSEL.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                aria-label={`Focus ${m.title}`}
                onClick={() => setMedalOffset((idx + 2) % 3)}
                className={`h-2 rounded-full transition-all ${
                  orderedMedals[1]?.id === m.id
                    ? 'w-6 bg-amber-400'
                    : 'w-2 bg-indigo-200 hover:bg-indigo-300'
                }`}
              />
            ))}
          </div>
        </section>

        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-xl font-extrabold text-indigo-950">
              Recommended Activities
            </h2>
            <Compass className="h-5 w-5 text-teal-600" />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              to="/practice"
              className="group flex flex-col justify-between rounded-2xl border border-teal-200 bg-teal-50/70 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <Dumbbell className="h-6 w-6 text-teal-600" />
                <h3 className="mt-2 font-heading text-sm font-extrabold text-indigo-950">
                  Practice Arena Mini-Games
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Memory match, word puzzles &amp; optional timed sprints.
                </p>
              </div>
              <span className="mt-3 font-heading text-xs font-bold text-teal-700 group-hover:underline">
                Play Practice →
              </span>
            </Link>

            <Link
              to="/store"
              className="group flex flex-col justify-between rounded-2xl border border-amber-200 bg-amber-50/70 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <Sparkles className="h-6 w-6 text-amber-600" />
                <h3 className="mt-2 font-heading text-sm font-extrabold text-indigo-950">
                  Customize Dex &amp; Profile
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Spend your {coins} DEX Coins on hats, goggles &amp; jetpacks.
                </p>
              </div>
              <span className="mt-3 font-heading text-xs font-bold text-amber-800 group-hover:underline">
                Visit Rewards Store →
              </span>
            </Link>
          </div>

          {/* Cohort Standings Snippet */}
          <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-heading text-xs font-extrabold uppercase text-indigo-800">
                {bandMeta.label} Band Cohort Leaderboard
              </p>
              <a
                href="#full-standings"
                className="text-xs font-bold text-indigo-700 hover:underline"
              >
                Full Rankings ↓
              </a>
            </div>
            <div className="space-y-1.5">
              {cohortPeers.slice(0, 3).map((peer, idx) => (
                <div
                  key={peer.id}
                  className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-xs font-bold ${
                    peer.isYou ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-950'
                  }`}
                >
                  <span>
                    #{idx + 1} {peer.handle} {peer.isYou ? '(You)' : ''}
                  </span>
                  <span className="dx-tabular">{peer.globalXp} XP</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Full Rankings Table */}
      <div id="full-standings" className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg">
        <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
          <span className="font-heading font-bold uppercase tracking-wider">
            {tab} Standings ({bandMeta.label} Cohort)
          </span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />
            Demo Cohort · No Real Personal Info
          </span>
        </div>
        <div className="space-y-2.5">
          {combined.map((entry, idx) => {
            const displayXp = tab === 'global' ? entry.globalXp : entry.weeklyXp;
            return (
              <div
                key={entry.id}
                className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 ${
                  entry.isSelf
                    ? 'border-2 border-indigo-500 bg-indigo-50 font-bold text-indigo-950'
                    : 'border border-slate-100 bg-slate-50/70 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="dx-tabular inline-flex h-8 w-8 items-center justify-center rounded-full bg-white font-heading text-xs font-extrabold text-indigo-900 shadow-xs">
                    {idx < 3 ? <Medal className="h-4 w-4 text-amber-500" /> : `#${idx + 1}`}
                  </span>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${entry.skin} font-heading text-xs font-extrabold text-white ${entry.frame || ''}`}
                  >
                    {entry.avatar}
                  </span>
                  <div>
                    <p className="font-heading text-sm font-extrabold text-indigo-950">
                      {entry.handle}
                    </p>
                    <p className="text-xs text-slate-500">{entry.grade}</p>
                  </div>
                </div>

                <div className="dx-tabular flex items-center gap-4 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 text-orange-600">
                    <Flame className="h-4 w-4" />
                    {entry.streak}d
                  </span>
                  <span className="font-heading text-sm font-extrabold text-indigo-700">
                    {new Intl.NumberFormat('en-IN').format(displayXp)} XP
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default LeaderboardPage;
