import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Coins,
  Flame,
  Map,
  Quote,
  Rocket,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { DAILY_COIN_CAP, GRADE_BANDS, REWARD_TABLE } from '../data/levels';
import { pickQuote } from '../data/quotes';
import { LEARNING_WORLDS } from '../data/worlds';
import CoinBadge from '../components/common/CoinBadge';
import DexMascot from '../components/common/DexMascot';
import GameButton from '../components/common/GameButton';
import StreakTrackerCard from '../components/common/StreakTrackerCard';
import SubjectCharacterArt from '../components/common/SubjectCharacterArt';
import XPProgressBar from '../components/common/XPProgressBar';
import { FoundationWonderBanner } from '../components/foundation/FoundationAnimalSquad';

function DashboardPage() {
  const { user } = useAuth();
  const {
    xp = 0,
    coins = 0,
    coinsEarnedToday = 0,
    streak = 0,
    level = 1,
    levelTitle = 'Beginner',
    stageName = 'Hatchling',
    levelMeta = { xpIntoLevel: 0, xpSpan: 200 },
    dailyGoalXp = 100,
    sessionXp = 0,
    dayOffset = 0,
    completedLessons = {},
    equipped = {},
    companion = {},
    challengeInvites = [],
    respondChallenge,
  } = useGame();
  const navigate = useNavigate();

  const band = user?.band || 'foundation';
  const bandMeta = GRADE_BANDS[band] || GRADE_BANDS.foundation;
  const dailyQuote = pickQuote({ band, category: 'motivation', seed: dayOffset });

  // Prioritize worlds matching student's grade band first, then remaining uncompleted nodes
  const allNodes = LEARNING_WORLDS.flatMap((w) =>
    w.nodes.map((n) => ({
      ...n,
      worldName: w.name,
      worldBand: w.band,
      worldTheme: w.themeGradient,
    }))
  );
  const nextBandNode = allNodes.find((n) => n.worldBand === band && !completedLessons[n.id]);
  const nextNode =
    nextBandNode || allNodes.find((n) => !completedLessons[n.id]) || allNodes[0];
  const currentWorld =
    LEARNING_WORLDS.find((w) => w.id === nextNode.worldId) || LEARNING_WORLDS[0];
  const worldDoneCount = currentWorld.nodes.filter((n) => completedLessons[n.id]).length;
  const worldTotalCount = Math.max(1, currentWorld.nodes.length);
  const worldPct = Math.round((worldDoneCount / worldTotalCount) * 100);

  const nodeReward =
    nextNode.type === 'lesson'
      ? REWARD_TABLE.COMPLETE_LESSON
      : REWARD_TABLE.COMPLETE_CHECKPOINT;

  const goalPct = Math.min(100, Math.round((sessionXp / Math.max(1, dailyGoalXp)) * 100));

  const subjectLower = String(nextNode?.subject || '').toLowerCase();
  const nextArtKey = subjectLower.includes('physics')
    ? 'physics'
    : subjectLower.includes('science') ||
      subjectLower.includes('biology') ||
      subjectLower.includes('chem') ||
      subjectLower.includes('evs')
      ? 'science'
      : subjectLower.includes('english') ||
        subjectLower.includes('social') ||
        subjectLower.includes('history') ||
        subjectLower.includes('grammar') ||
        subjectLower.includes('story')
        ? 'story'
        : subjectLower.includes('computer') ||
          subjectLower.includes('logic') ||
          subjectLower.includes('coding')
          ? 'logic'
          : 'math';

  return (
    <div className="space-y-6">
      {/* Cyber Kids Hero Progress Card with Falling 3D Gold Coins */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative overflow-hidden rounded-[32px] border-2 p-6 text-white shadow-2xl sm:p-8 ${band === 'foundation'
            ? 'border-amber-300/70 bg-gradient-to-br from-[#2b399f] via-[#5b21b6] to-[#0d9488]'
            : band === 'explorer'
              ? 'border-teal-300/40 bg-gradient-to-br from-[#1e2970] via-[#3730a3] to-[#0f766e]'
              : 'border-indigo-300/35 bg-gradient-to-br from-[#172059] via-[#1e2970] to-[#134e4a]'
          }`}
      >
        {/* Falling 3D Coins Decoration */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[
            { left: '12%', delay: '0s' },
            { left: '42%', delay: '0.9s' },
            { left: '72%', delay: '1.6s' },
            { left: '88%', delay: '0.4s' },
          ].map((c, idx) => (
            <span
              key={idx}
              style={{ left: c.left, top: '12px', animationDelay: c.delay }}
              className="dx-coin-fall absolute inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-yellow-200 bg-gradient-to-br from-yellow-300 to-amber-500 text-amber-950 shadow-lg opacity-80"
            >
              <Coins className="h-4 w-4" />
            </span>
          ))}
        </div>

        <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${equipped?.skin || 'from-amber-400 to-orange-500'
                  } font-heading text-base font-extrabold text-white shadow-lg ${equipped?.frame || 'ring-2 ring-white/50'
                  }`}
              >
                {user?.avatarInitials || 'DX'}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-yellow-300 px-3 py-0.5 font-heading text-xs font-extrabold text-amber-950">
                    Level {level} · {levelTitle}
                  </span>
                  <span className="rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold">
                    {user?.gradeLabel || bandMeta.classesRange}
                  </span>
                  <span className="rounded-full bg-teal-400/25 px-3 py-0.5 text-xs font-bold text-teal-100">
                    {bandMeta.label} Band
                  </span>
                </div>
                <h1 className="mt-1 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  Welcome back, {user?.displayName || 'Learner'}!
                </h1>
              </div>
            </div>

            <p className="mt-3 max-w-2xl text-sm text-indigo-100">
              {companion?.lastReaction || 'Let’s start your next interactive adventure!'}
            </p>

            {/* XP + Daily Goal Row */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/95 p-3.5 text-indigo-950 shadow">
                <XPProgressBar
                  level={level}
                  xpInLevel={levelMeta?.xpIntoLevel ?? 0}
                  xpRequired={levelMeta?.xpSpan ?? 200}
                  totalXp={xp}
                />
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-white/95 p-3.5 text-indigo-950 shadow">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="font-heading text-indigo-950">Daily Learning Goal</span>
                  <span className="dx-tabular text-teal-700">
                    {sessionXp} / {dailyGoalXp} XP ({goalPct}%)
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Daily learning goal progress"
                  aria-valuenow={goalPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-2 h-3 w-full overflow-hidden rounded-full bg-teal-100 p-0.5"
                >
                  <div
                    style={{ width: `${goalPct}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all"
                  />
                </div>
                <p className="mt-1.5 text-[11px] font-semibold text-slate-500">
                  Today&apos;s DEX Coins: <strong className="text-amber-700">{coinsEarnedToday}/{DAILY_COIN_CAP}</strong> daily cap
                </p>
              </div>
            </div>

            {/* Action Buttons & Quick Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <GameButton
                variant="primary"
                size="lg"
                onClick={() => navigate(`/lesson/${nextNode.id}`)}
              >
                <Rocket className="h-5 w-5" />
                CONTINUE LEARNING
                <ArrowRight className="h-4 w-4" />
              </GameButton>
              <GameButton
                variant="teal"
                size="md"
                onClick={() => navigate('/journey')}
              >
                <Map className="h-4 w-4" />
                OPEN JOURNEY MAP
              </GameButton>
              <CoinBadge
                coins={coins}
                size="md"
                onClick={() => navigate('/store')}
              />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-300 bg-orange-50 px-3.5 py-2 font-heading text-xs font-extrabold text-orange-700">
                <Flame className="dx-flame-pulse h-4 w-4 text-orange-500" />
                <span className="dx-tabular">{streak}-Day Streak</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-4">
            <Link to="/ai-tutor" aria-label="Ask DEXTRO AI Tutor">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <DexMascot
                  mood={companion?.mood || 'happy'}
                  stage={level}
                  stageName={stageName}
                  size={132}
                  hat={equipped?.hat}
                  costume={equipped?.costume}
                  goggles={equipped?.goggles}
                  backpack={equipped?.backpack}
                  upgrade={equipped?.upgrade}
                  speech={`Next stop: ${nextNode.title}!`}
                />
              </motion.div>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Daily Motivational Quote + Grade-Band Experience Banner */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="dx-surface-card dx-card-lift flex items-center gap-3.5 rounded-3xl border-2 border-amber-200 bg-gradient-to-r from-amber-50/90 to-yellow-50/70 p-4 shadow-sm lg:col-span-7">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-yellow-300 text-amber-950 shadow-xs">
            <Quote className="h-5 w-5" />
          </span>
          <div>
            <p className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
              Daily Spark · {bandMeta.label} Focus
            </p>
            <p className="mt-0.5 font-heading text-sm font-bold text-indigo-950">
              &ldquo;{dailyQuote}&rdquo;
            </p>
          </div>
        </div>

        <div className="dx-surface-card dx-band-banner dx-card-lift flex flex-wrap items-center justify-between gap-3 p-4 shadow-sm lg:col-span-5">
          <div>
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-heading text-[10px] font-extrabold uppercase text-indigo-800">
              {bandMeta.label} Experience ({bandMeta.classesRange})
            </span>
            <p className="mt-1 text-xs font-semibold text-slate-700">
              {bandMeta.features.join(' · ')}
            </p>
          </div>
          <Link
            to="/ai-tutor"
            className="dx-3d-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-full border-b-2 border-indigo-800 bg-indigo-600 px-3.5 py-1.5 font-heading text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Sparkles className="h-3.5 w-3.5 text-yellow-200" />
            AI Tutor
          </Link>
        </div>
      </div>

      {/* Playful Animated Animal Wonder Parade (Grades 1-7 Foundation Only) */}
      <FoundationWonderBanner band={band} />

      {/* Current Learning World + Challenge Invitations */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="dx-surface-card dx-card-lift rounded-3xl border-2 border-teal-200 bg-white p-6 shadow-lg lg:col-span-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span
                className={`inline-block rounded-full px-3 py-1 font-heading text-xs font-bold ${currentWorld.badgeClass}`}
              >
                Current Learning World · World {currentWorld.number}
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950">
                {currentWorld.name}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {currentWorld.description}
              </p>
            </div>
            <SubjectCharacterArt artKey={nextArtKey} size={56} />
          </div>

          <div className="mt-3.5">
            <div className="mb-1 flex items-center justify-between text-[11px] font-extrabold text-teal-800">
              <span>World Mastery Progress</span>
              <span className="dx-tabular">
                {worldDoneCount} / {worldTotalCount} Nodes ({worldPct}%)
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="World mastery progress"
              aria-valuenow={worldPct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2.5 w-full overflow-hidden rounded-full bg-teal-100 p-0.5"
            >
              <div
                style={{ width: `${worldPct === 0 ? 0 : Math.max(4, worldPct)}%` }}
                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all"
              />
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
            <p className="text-xs font-bold uppercase text-indigo-700">
              Next Active Node
            </p>
            <p className="font-heading text-base font-extrabold text-indigo-950">
              {nextNode.title} ({nextNode.subject})
            </p>
            <p className="dx-tabular mt-1 text-xs font-semibold text-teal-700">
              Base Completion: +{nodeReward.xp} XP · +{nodeReward.coins} DEX Coins (+2 XP/correct)
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <GameButton
              variant="primary"
              size="md"
              onClick={() => navigate(`/lesson/${nextNode.id}`)}
            >
              START NEXT NODE
            </GameButton>
            <GameButton
              variant="outline"
              size="md"
              onClick={() => navigate('/journey')}
            >
              EXPLORE ALL 6 WORLDS
            </GameButton>
          </div>
        </section>

        {/* Challenge Invitations (Accept / Decline) */}
        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-teal-600" />
              <h2 className="font-heading text-xl font-extrabold text-indigo-950">
                Challenge Invites
              </h2>
            </div>
            <Link to="/friends" className="text-xs font-bold text-indigo-700 hover:underline">
              All Friends →
            </Link>
          </div>

          <div className="space-y-3">
            {challengeInvites.length === 0 ? (
              <div className="rounded-2xl border border-indigo-100 bg-slate-50/80 p-4 text-center text-xs text-slate-600">
                <p className="font-heading font-bold text-indigo-950">No challenge invites yet</p>
                <p className="mt-1">
                  Visit Study Friends to cheer on classmates or send a friendly quiz challenge!
                </p>
              </div>
            ) : (
              challengeInvites.map((invite) => (
                <div
                  key={invite.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-slate-50/80 p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 font-heading text-xs font-extrabold text-white">
                      {invite.avatar}
                    </span>
                    <div>
                      <p className="font-heading text-xs font-extrabold text-indigo-950">
                        {invite.from}
                      </p>
                      <p className="text-xs text-slate-600">{invite.title}</p>
                    </div>
                  </div>

                  {invite.status === 'pending' ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => respondChallenge(invite.id, 'accepted')}
                        aria-label={`Accept challenge from ${invite.from}`}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-full bg-teal-600 px-3 py-1 font-heading text-xs font-bold text-white hover:bg-teal-700"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => respondChallenge(invite.id, 'declined')}
                        aria-label={`Decline challenge from ${invite.from}`}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 font-heading text-xs font-bold text-slate-600 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <X className="h-3.5 w-3.5" />
                        Decline
                      </button>
                    </div>
                  ) : (
                    <span
                      className={`rounded-full px-3 py-1 font-heading text-xs font-extrabold ${invite.status === 'accepted'
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-slate-200 text-slate-600'
                        }`}
                    >
                      {invite.status === 'accepted' ? 'Accepted ✓' : 'Declined'}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Upgraded Streak Tracker */}
      <StreakTrackerCard compact />
    </div>
  );
}

export default DashboardPage;
