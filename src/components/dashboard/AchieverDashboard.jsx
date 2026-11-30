import { motion } from 'framer-motion';
import {
  Award,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  Lock,
  Play,
  Sparkles,
  Target,
  Unlock,
} from 'lucide-react';
import { useGame } from '../../context/useGame';
import DexMascot from '../common/DexMascot';
import GameButton from '../common/GameButton';
import XPProgressBar from '../common/XPProgressBar';
import {
  AchievementsAndRewardShortcut,
  DailyMissionsCard,
  LeaderboardPreviewCard,
  WeeklyProgressCard,
} from './SharedWidgets';

function AchieverDashboard({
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
    completedQuizzes,
  } = useGame();

  const unlockedLimit = unlockedCounts.achiever || 2;
  const focusSubject = activeProfile.subjects[0];

  return (
    <div className="space-y-6">
      {/* Sophisticated Mature Achiever Header */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-950 via-indigo-900 to-teal-900 p-6 text-white shadow-xl"
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-indigo-500/35 px-3 py-1 font-heading text-xs font-bold text-indigo-100 border border-indigo-400/30">
                Achiever World · Classes 11–12
              </span>
              <span className="rounded-md bg-teal-500/25 px-3 py-1 text-xs font-semibold text-teal-100">
                {activeProfile.avatarLabel} · {activeProfile.rankTitle}
              </span>
            </div>

            <h1 className="mt-3 font-heading text-2xl font-bold text-white sm:text-3xl">
              Focus Session: {activeProfile.studentName}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-indigo-200">
              {activeProfile.dexGreeting}
            </p>

            <div className="mt-4 max-w-md rounded-xl bg-white/95 p-3.5 text-indigo-950">
              <XPProgressBar
                level={level}
                xpInLevel={xpInCurrentLevel}
                xpRequired={xpRequiredPerLevel}
                totalXp={xp}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <GameButton variant="primary" size="md" onClick={onOpenLesson}>
                <BookOpenCheck className="h-4 w-4" />
                CONTINUE LEARNING
              </GameButton>
              <GameButton variant="teal" size="md" onClick={onOpenQuiz}>
                <Target className="h-4 w-4" />
                PLAY MOCK DRILL
              </GameButton>
              <GameButton
                variant="outline"
                size="md"
                onClick={onOpenAskDex}
                className="bg-white"
              >
                <Sparkles className="h-4 w-4 text-indigo-600" />
                ASK DEX MENTOR
              </GameButton>
            </div>
          </div>

          {/* Refined Achiever KPI Summary Strip */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-4">
            <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                Mock Accuracy
              </p>
              <p className="dx-tabular mt-1 font-heading text-2xl font-bold text-white">
                86%
              </p>
              <p className="mt-0.5 text-[11px] text-teal-200">
                {completedQuizzes + 4} drills completed
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                Revision Readiness
              </p>
              <p className="dx-tabular mt-1 font-heading text-2xl font-bold text-yellow-300">
                82%
              </p>
              <p className="mt-0.5 text-[11px] text-indigo-100">
                4 core PCM modules
              </p>
            </div>
            <div className="col-span-2 flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur">
              <DexMascot mood="focus" size={54} showBadge={false} />
              <p className="text-xs leading-snug text-indigo-100">
                <strong>Dex Focus Mode:</strong> Minimal distractions active. Ask
                for derivations or Gauss Law tips anytime.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Mastery Chart + Revision Path */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Subject Mastery Indicators Chart */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-indigo-600" />
              <h2 className="font-heading text-lg font-bold text-indigo-950">
                Subject Mastery &amp; Revision Tracking
              </h2>
            </div>
            <GameButton variant="outline" size="sm" onClick={onOpenLesson}>
              EXPLORE SUBJECTS
            </GameButton>
          </div>

          <div className="space-y-4">
            {activeProfile.subjects.map((subj) => (
              <div key={subj.id} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-heading font-bold text-indigo-950">
                    {subj.name}
                  </span>
                  <span className="dx-tabular font-heading text-xs font-bold text-teal-700">
                    {subj.progress}% Mastery · {subj.lessonsDone}/{subj.totalLessons} Units
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white border border-slate-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${subj.progress}%` }}
                    transition={{ duration: 0.7 }}
                    className={`h-full rounded-full bg-gradient-to-r ${subj.gradient}`}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                  <span>Next: {subj.nextLessonTitle}</span>
                  <button
                    type="button"
                    onClick={onOpenLesson}
                    className="font-heading font-bold text-indigo-700 hover:underline"
                  >
                    Revise →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Study Missions & Chapter Revision Path */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6">
          <div>
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-bold text-indigo-950">
                  Unit Mastery Path · {focusSubject.name}
                </h2>
                <p className="text-xs text-slate-500">
                  Unlock sequential units and mock test checkpoints
                </p>
              </div>
              <GameButton
                variant="primary"
                size="sm"
                onClick={() => completeLessonStep('achiever', 110, 35)}
              >
                <Unlock className="h-3.5 w-3.5" />
                UNLOCK NEXT LEVEL
              </GameButton>
            </div>

            <div className="space-y-2.5">
              {activeProfile.adventurePath.map((unit, idx) => {
                const isUnlocked = idx < unlockedLimit;
                const isDone = unit.status === 'completed' || idx < unlockedLimit - 1;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() =>
                      isUnlocked ? onOpenLesson() : completeLessonStep('achiever', 110, 35)
                    }
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                      isDone
                        ? 'border-teal-200 bg-teal-50/50'
                        : isUnlocked
                          ? 'border-indigo-300 bg-indigo-50/60'
                          : 'border-dashed border-slate-300 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm">
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 text-teal-600" />
                        ) : isUnlocked ? (
                          <Play className="h-4 w-4 text-indigo-700" />
                        ) : (
                          <Lock className="h-4 w-4 text-slate-400" />
                        )}
                      </span>
                      <div>
                        <p className="text-[11px] font-bold uppercase text-indigo-700">
                          {unit.chapter}
                        </p>
                        <p className="font-heading text-sm font-bold text-indigo-950">
                          {unit.title}
                        </p>
                      </div>
                    </div>
                    <span className="dx-tabular text-xs font-bold text-slate-600">
                      +{unit.xp} XP
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-950">
              <Award className="h-4 w-4 text-indigo-600" />
              <span>Recommended: Electrostatics Timed Drill #4</span>
            </div>
            <GameButton variant="teal" size="sm" onClick={onOpenQuiz}>
              LAUNCH MOCK DRILL
            </GameButton>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <WeeklyProgressCard
            weeklyProgress={activeProfile.weeklyProgress}
            isMature
          />
          <DailyMissionsCard
            onOpenLesson={onOpenLesson}
            onOpenQuiz={onOpenQuiz}
            onOpenAskDex={onOpenAskDex}
          />
        </div>
        <div className="space-y-6 lg:col-span-6">
          <LeaderboardPreviewCard />
          <AchievementsAndRewardShortcut onOpenRewards={onOpenRewards} />
        </div>
      </div>
    </div>
  );
}

export default AchieverDashboard;
