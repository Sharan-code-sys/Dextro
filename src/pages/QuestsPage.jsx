import { Link } from 'react-router-dom';
import { CalendarClock, CheckCircle2, Flame, Shield, Sparkles, Target } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { QUEST_DEFINITIONS } from '../data/quests';
import { playSoundEffect } from '../utils/soundEffects';
import GameButton from '../components/common/GameButton';
import StreakTrackerCard from '../components/common/StreakTrackerCard';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

function QuestsPage() {
  const { user } = useAuth();
  const {
    progressMetrics,
    claimedQuestIds,
    claimQuest,
    streak,
    freeStreakFreezes,
    currentDayKey,
    currentWeekKey,
    dayOffset,
    simulateNextDay,
    settings,
  } = useGame();

  const dailyQuests = QUEST_DEFINITIONS.filter((q) => q.period === 'daily');
  const weeklyAndBonus = QUEST_DEFINITIONS.filter((q) => q.period !== 'daily');
  const readyToClaimCount = QUEST_DEFINITIONS.filter((q) => {
    const cur = progressMetrics[q.metricKey] || 0;
    return cur >= q.target && !claimedQuestIds.includes(q.id);
  }).length;
  const completedMissionCount = QUEST_DEFINITIONS.filter(
    (q) => claimedQuestIds.includes(q.id) || (progressMetrics[q.metricKey] || 0) >= q.target
  ).length;
  const missionPct = Math.round((completedMissionCount / Math.max(1, QUEST_DEFINITIONS.length)) * 100);

  const handleClaimQuest = (quest) => {
    if (!quest || claimedQuestIds.includes(quest.id)) return;
    const cur = progressMetrics[quest.metricKey] || 0;
    if (cur < quest.target) return;
    playSoundEffect('coin', Boolean(settings?.soundEnabled), {
      eventKey: `quest-claim-${quest.id}-${currentDayKey}-${currentWeekKey}`,
    });
    claimQuest(quest);
  };

  const getDestinationPath = (metricKey) => {
    if (metricKey === 'sessionPractice') return '/practice';
    if (metricKey === 'companionInteractions') return '/ai-tutor';
    return '/journey';
  };

  const renderQuestCard = (quest) => {
    const current = Math.min(quest.target, progressMetrics[quest.metricKey] || 0);
    const pct = Math.round((current / quest.target) * 100);
    const isComplete = current >= quest.target;
    const isClaimed = claimedQuestIds.includes(quest.id);

    return (
      <article
        key={quest.id}
        className={`dx-surface-card dx-card-lift flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 p-5 shadow-sm ${
          isClaimed
            ? 'border-teal-300 bg-gradient-to-r from-teal-50/80 to-emerald-50/50'
            : isComplete
              ? 'border-amber-400 bg-gradient-to-r from-amber-50/90 via-yellow-50/80 to-white shadow-lg ring-2 ring-yellow-200/70'
              : 'border-indigo-100 bg-white'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-heading text-[11px] font-extrabold text-indigo-800">
              {quest.category}
            </span>
            <span className="dx-tabular text-xs font-extrabold text-teal-700">
              {current} / {quest.target} ({pct}%)
            </span>
            {isComplete && !isClaimed && (
              <span className="inline-flex items-center gap-1 rounded-full bg-yellow-300 px-2.5 py-0.5 font-heading text-[10px] font-extrabold text-amber-950">
                <Sparkles className="h-3 w-3" />
                Ready to Claim!
              </span>
            )}
          </div>
          <h3 className="mt-1.5 font-heading text-base font-extrabold text-indigo-950">
            {quest.title}
          </h3>
          <p className="text-xs text-slate-600">{quest.description}</p>

          <div className="mt-3 h-3 w-full max-w-md overflow-hidden rounded-full bg-indigo-100/80 p-0.5 shadow-inner">
            <div
              style={{ width: `${pct === 0 ? 0 : Math.max(4, pct)}%` }}
              className={`h-full rounded-full transition-all ${
                isClaimed
                  ? 'bg-gradient-to-r from-teal-500 to-emerald-500'
                  : isComplete
                    ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500'
                    : 'bg-gradient-to-r from-indigo-600 via-purple-500 to-teal-400'
              }`}
            />
          </div>

          <div className="dx-tabular mt-2.5 flex items-center gap-2 text-xs font-bold">
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-indigo-800">
              +{quest.xpReward} XP
            </span>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-800">
              +{quest.coinReward} DEX Coins
            </span>
          </div>
        </div>

        <div>
          {isClaimed ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-4 py-2 font-heading text-xs font-extrabold text-white shadow-xs">
              <CheckCircle2 className="h-4 w-4" />
              Claimed
            </span>
          ) : isComplete ? (
            <GameButton
              variant="primary"
              size="md"
              onClick={() => handleClaimQuest(quest)}
            >
              <Sparkles className="h-4 w-4" />
              CLAIM REWARD
            </GameButton>
          ) : (
            <Link
              to={getDestinationPath(quest.metricKey)}
              className="dx-3d-btn inline-flex min-h-[40px] items-center rounded-full border-2 border-indigo-200 border-b-indigo-300 bg-white px-4 font-heading text-xs font-extrabold text-indigo-900 shadow-xs hover:bg-indigo-50"
            >
              Go Complete →
            </Link>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header + Streak Freeze Banner */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="dx-surface-card dx-band-banner p-6 shadow-md lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 font-heading text-xs font-bold text-white shadow-xs">
              <Target className="h-3.5 w-3.5 text-yellow-300" />
              Missions &amp; Goals ({completedMissionCount}/{QUEST_DEFINITIONS.length} Complete)
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
              <CalendarClock className="h-3.5 w-3.5 text-indigo-600" />
              Day {currentDayKey} (Offset +{dayOffset}) · Week {currentWeekKey}
            </span>
          </div>
          <h1 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
            Daily &amp; Weekly Quests
          </h1>
          <p className="mt-1 text-sm text-slate-700">
            Daily quests reset automatically at midnight and Weekly missions reset every Monday. Complete tasks, then press Claim!
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-3">
            <div className="min-w-[180px] flex-1">
              <div className="mb-1 flex justify-between text-[11px] font-extrabold text-indigo-900">
                <span>Quest Board Progress</span>
                <span className="dx-tabular">{missionPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/80 p-0.5 shadow-inner">
                <div
                  style={{ width: `${missionPct === 0 ? 0 : Math.max(5, missionPct)}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-teal-500 to-amber-400"
                />
              </div>
            </div>
            {readyToClaimCount > 0 && (
              <span className="dx-tabular rounded-full bg-yellow-300 px-3 py-1 font-heading text-xs font-extrabold text-amber-950 shadow-xs">
                {readyToClaimCount} Ready to Claim!
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={simulateNextDay}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-4 py-1.5 font-heading text-xs font-bold text-indigo-800 shadow-2xs hover:bg-indigo-50"
            >
              <CalendarClock className="h-3.5 w-3.5" />
              Dev QA: Simulate Next Day Reset
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border-2 border-orange-300 bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50 p-5 shadow-md lg:col-span-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="dx-flame-pulse h-6 w-6 text-orange-500" />
              <span className="dx-tabular font-heading text-xl font-extrabold text-amber-950">
                {streak}-Day Streak
              </span>
            </div>
            <Shield className="h-5 w-5 text-indigo-600" />
          </div>
          <p className="mt-1 text-xs font-semibold text-amber-900">
            <strong>{freeStreakFreezes}</strong> Streak Freeze Shield{freeStreakFreezes === 1 ? '' : 's'} active—auto-protects 1 missed day so your streak stays unbroken!
          </p>
          <Link
            to="/store"
            className="mt-3 inline-flex min-h-[40px] items-center justify-center rounded-full border border-amber-400 bg-white px-4 font-heading text-xs font-extrabold text-amber-950 hover:bg-amber-100"
          >
            Get Extra Freeze Shields in Store →
          </Link>
        </div>
      </div>

      <StreakTrackerCard />

      <FoundationSectionBuddy band={user?.band} castIndex={2} variant="lavender" />

      {/* Daily Missions */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-xl font-extrabold text-indigo-950">
            Daily Missions
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Resets at 12:00 AM daily
          </span>
        </div>
        <div className="space-y-3">{dailyQuests.map(renderQuestCard)}</div>
      </section>

      {/* Weekly & Bonus Missions */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-xl font-extrabold text-indigo-950">
            Weekly &amp; Bonus Challenges
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Weekly quest resets every Monday
          </span>
        </div>
        <div className="space-y-3">{weeklyAndBonus.map(renderQuestCard)}</div>
      </section>
    </div>
  );
}

export default QuestsPage;
