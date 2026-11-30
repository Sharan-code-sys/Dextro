import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Flame,
  Lock,
  Play,
  Sparkles,
  Target,
  Unlock,
} from 'lucide-react';
import { useGame } from '../../context/useGame';
import { WEEKLY_CHALLENGES } from '../../data/platformData';
import DexMascot from '../common/DexMascot';
import GameButton from '../common/GameButton';
import SubjectCharacterArt from '../common/SubjectCharacterArt';
import XPProgressBar from '../common/XPProgressBar';
import {
  AchievementsAndRewardShortcut,
  DailyMissionsCard,
  LeaderboardPreviewCard,
  WeeklyProgressCard,
} from './SharedWidgets';

function ExplorerDashboard({
  onOpenLesson,
  onOpenQuiz,
  onOpenAskDex,
  onOpenRewards,
}) {
  const {
    activeProfile,
    level,
    xp,
    xpInCurrentLevel,
    xpRequiredPerLevel,
    unlockedCounts,
    completeLessonStep,
  } = useGame();

  const unlockedLimit = unlockedCounts.explorer || 2;
  const nextSubj = activeProfile.subjects[1];

  return (
    <div className="space-y-6">
      {/* Energetic Explorer Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border-2 border-teal-300 bg-gradient-to-r from-indigo-700 via-indigo-600 to-teal-600 p-6 text-white shadow-xl sm:p-7"
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-teal-300 px-3 py-1 font-heading text-xs font-extrabold text-teal-950">
                Explorer World · Classes 8–10
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                {activeProfile.avatarLabel} · Rank: {activeProfile.rankTitle}
              </span>
            </div>
            <h1 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Welcome back, {activeProfile.studentName}!
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-indigo-100">
              {activeProfile.dexGreeting}
            </p>

            <div className="mt-4 max-w-md rounded-2xl bg-white p-3.5 text-indigo-950 shadow-md">
              <XPProgressBar
                level={level}
                xpInLevel={xpInCurrentLevel}
                xpRequired={xpRequiredPerLevel}
                totalXp={xp}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <GameButton variant="gold" size="md" onClick={onOpenLesson}>
                <Compass className="h-4 w-4" />
                CONTINUE LEARNING
              </GameButton>
              <GameButton variant="teal" size="md" onClick={onOpenQuiz}>
                <Target className="h-4 w-4" />
                PLAY QUIZ
              </GameButton>
              <GameButton
                variant="outline"
                size="md"
                onClick={onOpenAskDex}
                className="bg-white/95"
              >
                <Sparkles className="h-4 w-4 text-teal-600" />
                ASK DEX
              </GameButton>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4">
            <DexMascot
              mood="wave"
              size={116}
              speech="Beat today’s Physics sprint for +80 XP!"
            />
          </div>
        </div>
      </motion.section>

      {/* Weekly Challenges + Progression Path */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-lg font-extrabold text-indigo-950">
                Subject Progression Path
              </h2>
              <p className="text-xs text-slate-500">
                Class 9 Science · Force, Motion &amp; Gravitation
              </p>
            </div>
            <GameButton
              variant="primary"
              size="sm"
              onClick={() => completeLessonStep('explorer', 80, 28)}
            >
              <Unlock className="h-3.5 w-3.5" />
              UNLOCK NEXT LEVEL
            </GameButton>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activeProfile.adventurePath.map((node, idx) => {
              const isUnlocked = idx < unlockedLimit;
              const isDone = node.status === 'completed' || idx < unlockedLimit - 1;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => (isUnlocked ? onOpenLesson() : completeLessonStep('explorer', 80, 28))}
                  className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                    isDone
                      ? 'border-teal-200 bg-teal-50/70'
                      : isUnlocked
                        ? 'border-indigo-400 bg-indigo-50/70 shadow-sm'
                        : 'border-dashed border-slate-300 bg-slate-50 text-slate-500'
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase text-teal-700">
                      {node.chapter}
                    </span>
                    <p className="font-heading text-sm font-bold text-indigo-950">
                      {node.title}
                    </p>
                    <p className="dx-tabular text-[11px] font-semibold text-indigo-700">
                      +{node.xp} XP · +{node.coins} Coins
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                    {isDone ? (
                      <CheckCircle2 className="h-5 w-5 text-teal-600" />
                    ) : isUnlocked ? (
                      <Play className="h-4 w-4 text-indigo-600" />
                    ) : (
                      <Lock className="h-4 w-4 text-slate-400" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Weekly Challenges + Recommended Lesson */}
        <section className="flex flex-col justify-between rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-heading text-lg font-extrabold text-indigo-950">
                Weekly Challenges
              </h2>
              <Flame className="h-5 w-5 text-orange-500" />
            </div>
            <div className="space-y-3">
              {WEEKLY_CHALLENGES.map((wc) => {
                const pct = Math.round((wc.current / wc.total) * 100);
                return (
                  <div
                    key={wc.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-indigo-950">
                      <span>{wc.title}</span>
                      <span className="dx-tabular text-teal-700">
                        {wc.current}/{wc.total}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-teal-500 to-indigo-600"
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] font-semibold text-amber-700">
                      Reward: {wc.rewardText}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5">
            <p className="text-[11px] font-bold uppercase text-indigo-700">
              Recommended Next Lesson
            </p>
            <p className="font-heading text-sm font-bold text-indigo-950">
              {nextSubj.nextLessonTitle}
            </p>
            <div className="mt-2.5 flex gap-2">
              <GameButton variant="primary" size="sm" onClick={onOpenLesson}>
                OPEN LESSON
              </GameButton>
              <GameButton variant="teal" size="sm" onClick={onOpenQuiz}>
                PLAY QUIZ
              </GameButton>
            </div>
          </div>
        </section>
      </div>

      {/* Subject Cards */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="font-heading text-xl font-extrabold text-indigo-950">
            Subjects &amp; Personal Goals
          </h2>
          <GameButton variant="outline" size="sm" onClick={onOpenLesson}>
            EXPLORE SUBJECTS
          </GameButton>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {activeProfile.subjects.map((subj) => (
            <motion.div
              key={subj.id}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between rounded-2xl border border-indigo-100 bg-white p-5 shadow-md"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <SubjectCharacterArt artKey={subj.artKey} size={48} />
                  <span className="dx-tabular rounded-full bg-teal-50 px-2.5 py-1 font-heading text-xs font-bold text-teal-800">
                    {subj.progress}% Mastery
                  </span>
                </div>
                <h3 className="font-heading text-base font-extrabold text-indigo-950">
                  {subj.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Next: {subj.nextLessonTitle}
                </p>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{ width: `${subj.progress}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${subj.gradient}`}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenQuiz}
                className="mt-4 min-h-[38px] w-full rounded-xl bg-teal-50 font-heading text-xs font-bold text-teal-800 transition hover:bg-teal-600 hover:text-white"
              >
                PLAY CHAPTER QUIZ →
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <DailyMissionsCard
            onOpenLesson={onOpenLesson}
            onOpenQuiz={onOpenQuiz}
            onOpenAskDex={onOpenAskDex}
          />
          <WeeklyProgressCard weeklyProgress={activeProfile.weeklyProgress} />
        </div>
        <div className="space-y-6 lg:col-span-6">
          <LeaderboardPreviewCard />
          <AchievementsAndRewardShortcut onOpenRewards={onOpenRewards} />
        </div>
      </div>
    </div>
  );
}

export default ExplorerDashboard;
