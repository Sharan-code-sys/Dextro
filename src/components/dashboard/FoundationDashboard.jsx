import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Lock,
  Play,
  Rocket,
  Sparkles,
  Star,
  Unlock,
} from 'lucide-react';
import { useGame } from '../../context/useGame';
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

function FoundationDashboard({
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

  const unlockedLimit = unlockedCounts.foundation || 2;
  const recommendedSubject = activeProfile.subjects[0];

  return (
    <div className="space-y-6">
      {/* Magical Welcome Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[32px] border-2 border-amber-300 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-6 text-white shadow-2xl shadow-purple-500/20 sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-yellow-300 px-3.5 py-1 font-heading text-xs font-extrabold text-amber-950">
                Foundation World · Classes 1–7
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">
                {activeProfile.avatarLabel} · Rank: {activeProfile.rankTitle}
              </span>
            </div>

            <h1 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-4xl">
              Welcome back, {activeProfile.studentName}!
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-indigo-100 sm:text-base">
              {activeProfile.dexGreeting}
            </p>

            <div className="mt-5 max-w-md rounded-2xl bg-white/95 p-3.5 text-indigo-950 shadow-lg">
              <XPProgressBar
                level={level}
                xpInLevel={xpInCurrentLevel}
                xpRequired={xpRequiredPerLevel}
                totalXp={xp}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <GameButton variant="gold" size="lg" onClick={onOpenLesson}>
                <Rocket className="h-5 w-5" />
                START ADVENTURE
              </GameButton>
              <GameButton variant="teal" size="lg" onClick={onOpenQuiz}>
                <Play className="h-5 w-5" />
                PLAY QUIZ
              </GameButton>
              <GameButton
                variant="outline"
                size="lg"
                onClick={onOpenAskDex}
                className="bg-white/95"
              >
                <Sparkles className="h-5 w-5 text-indigo-600" />
                ASK DEX
              </GameButton>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <DexMascot
                mood="cheer"
                size={132}
                speech="Tap Island 2 or Play Quiz for shiny stars!"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Continue Learning & Recommended Next Lesson */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="rounded-[28px] border-2 border-teal-200 bg-gradient-to-br from-teal-50 via-white to-cyan-50 p-6 shadow-lg lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                Interactive Adventure Map
              </span>
              <h2 className="font-heading text-xl font-extrabold text-indigo-950">
                Maths Quest Islands
              </h2>
            </div>
            <GameButton
              variant="teal"
              size="sm"
              onClick={() => completeLessonStep('foundation', 60, 20)}
            >
              <Unlock className="h-3.5 w-3.5" />
              UNLOCK NEXT LEVEL
            </GameButton>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activeProfile.adventurePath.map((node, index) => {
              const isUnlocked = index < unlockedLimit;
              const isCompleted = node.status === 'completed' || index < unlockedLimit - 1;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => (isUnlocked ? onOpenLesson() : completeLessonStep('foundation', 60, 20))}
                  className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left transition ${
                    isCompleted
                      ? 'border-teal-300 bg-white shadow-sm'
                      : isUnlocked
                        ? 'border-indigo-400 bg-indigo-50/90 shadow-md'
                        : 'border-dashed border-slate-300 bg-white/60 text-slate-500 hover:border-amber-300'
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-extrabold uppercase text-indigo-600">
                      {node.chapter}
                    </span>
                    <p className="font-heading text-sm font-extrabold text-indigo-950">
                      {node.title}
                    </p>
                    <div className="mt-1 flex items-center gap-1">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`h-3.5 w-3.5 ${
                            s <= (isCompleted ? 3 : isUnlocked ? 2 : 0)
                              ? 'fill-yellow-400 text-amber-500'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      isCompleted
                        ? 'bg-teal-600 text-white'
                        : isUnlocked
                          ? 'bg-yellow-400 text-amber-950'
                          : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : isUnlocked ? (
                      <Play className="h-4 w-4" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Continue Learning + Recommended Next */}
        <section className="flex flex-col justify-between rounded-[28px] border-2 border-indigo-200 bg-white p-6 shadow-lg lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 font-heading text-xs font-bold text-indigo-800">
              <Compass className="h-3.5 w-3.5" />
              Continue Learning · Recommended Next
            </span>
            <div className="mt-4 flex items-center gap-4">
              <SubjectCharacterArt artKey={recommendedSubject.artKey} size={64} />
              <div>
                <h2 className="font-heading text-xl font-extrabold text-indigo-950">
                  {recommendedSubject.nextLessonTitle}
                </h2>
                <p className="text-xs font-semibold text-teal-700">
                  {recommendedSubject.name} · +{recommendedSubject.xpReward} XP &amp; +
                  {recommendedSubject.coinReward} Coins
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Continue where Aarav paused and complete the Pizza Slice micro-check
              to unlock Decimal Waterfall!
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <GameButton variant="primary" size="md" onClick={onOpenLesson}>
              CONTINUE LEARNING
            </GameButton>
            <GameButton variant="coral" size="md" onClick={onOpenQuiz}>
              PLAY QUIZ
            </GameButton>
          </div>
        </section>
      </div>

      {/* Colourful Subject Character Cards */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-xl font-extrabold text-indigo-950">
            Explore Your Subjects
          </h2>
          <GameButton variant="outline" size="sm" onClick={onOpenLesson}>
            EXPLORE SUBJECTS
          </GameButton>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {activeProfile.subjects.map((subj) => (
            <motion.div
              key={subj.id}
              whileHover={{ y: -4, scale: 1.01 }}
              className="flex flex-col justify-between rounded-[26px] border-2 border-indigo-100 bg-white p-5 shadow-md"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <SubjectCharacterArt artKey={subj.artKey} size={54} />
                  <span className="dx-tabular rounded-full bg-indigo-50 px-3 py-1 font-heading text-xs font-extrabold text-indigo-800">
                    {subj.progress}%
                  </span>
                </div>
                <h3 className="font-heading text-lg font-extrabold text-indigo-950">
                  {subj.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {subj.lessonsDone}/{subj.totalLessons} adventures finished
                </p>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{ width: `${subj.progress}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${subj.gradient}`}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenLesson}
                className="mt-4 min-h-[42px] w-full rounded-full bg-indigo-50 font-heading text-xs font-extrabold text-indigo-800 transition hover:bg-indigo-600 hover:text-white"
              >
                PLAY NEXT QUEST →
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom Bento: Daily Missions, Weekly Progress, Achievements, Leaderboard, Rewards */}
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
          <AchievementsAndRewardShortcut onOpenRewards={onOpenRewards} />
          <LeaderboardPreviewCard />
        </div>
      </div>
    </div>
  );
}

export default FoundationDashboard;
