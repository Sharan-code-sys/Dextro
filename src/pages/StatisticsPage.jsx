import { BarChart3, CheckCircle2, Flame, Target, Trophy } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { GRADE_BANDS } from '../data/levels';
import {
  MonthlyTrendLineChart,
  SubjectSkillBars,
  WeeklyXpBarChart,
} from '../components/charts/ProgressCharts';

const CONSISTENCY_DAYS = [
  { day: 'M1', level: 2 },
  { day: 'T1', level: 3 },
  { day: 'W1', level: 1 },
  { day: 'T2', level: 2 },
  { day: 'F1', level: 3 },
  { day: 'S1', level: 3 },
  { day: 'S2', level: 2 },
  { day: 'M2', level: 3 },
  { day: 'T3', level: 3 },
  { day: 'W2', level: 2 },
  { day: 'T4', level: 3 },
  { day: 'F2', level: 2 },
  { day: 'S3', level: 3 },
  { day: 'Today', level: 3 },
];

function StatisticsPage() {
  const { user } = useAuth();
  const {
    xp,
    streak,
    completedLessons,
    practiceHistory,
    progressMetrics,
    activeProfile,
  } = useGame();

  const bandMeta = GRADE_BANDS[user?.band || 'foundation'] || GRADE_BANDS.foundation;
  const lessonVals = Object.values(completedLessons);
  const avgAccuracy =
    lessonVals.length > 0
      ? Math.round(
          lessonVals.reduce((sum, item) => sum + (item.accuracy || 90), 0) /
            lessonVals.length
        )
      : 92;

  const monthlyTrend = [
    { label: 'Week 1', xp: 240 },
    { label: 'Week 2', xp: 410 },
    { label: 'Week 3', xp: 560 },
    { label: 'Current', xp: xp + 320 },
  ];

  const subjectBars = activeProfile.subjects.map((s) => ({
    name: s.name,
    pct: s.progress,
    gradient: s.gradient,
  }));

  return (
    <div className="space-y-6">
      <div className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-md">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 font-heading text-xs font-bold text-indigo-800">
          <BarChart3 className="h-3.5 w-3.5" />
          Child-Friendly Learning Analytics ({bandMeta.label} Band)
        </span>
        <h1 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
          Your Learning Statistics
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Friendly Recharts snapshots of daily study rhythm, XP momentum, accuracy trends, and subject mastery.
        </p>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-5 shadow-md">
          <Trophy className="h-6 w-6 text-indigo-600" />
          <p className="dx-tabular mt-2 font-heading text-2xl font-extrabold text-indigo-950">
            {xp} XP
          </p>
          <p className="text-xs text-slate-500">Total XP Collected</p>
        </div>

        <div className="dx-surface-card rounded-3xl border border-teal-100 bg-white p-5 shadow-md">
          <CheckCircle2 className="h-6 w-6 text-teal-600" />
          <p className="dx-tabular mt-2 font-heading text-2xl font-extrabold text-indigo-950">
            {progressMetrics.completedLessonsTotal} / 54
          </p>
          <p className="text-xs text-slate-500">Journey Nodes Cleared</p>
        </div>

        <div className="dx-surface-card rounded-3xl border border-purple-100 bg-white p-5 shadow-md">
          <Target className="h-6 w-6 text-purple-600" />
          <p className="dx-tabular mt-2 font-heading text-2xl font-extrabold text-indigo-950">
            {avgAccuracy}%
          </p>
          <p className="text-xs text-slate-500">Average Lesson Accuracy</p>
        </div>

        <div className="dx-surface-card rounded-3xl border border-orange-100 bg-white p-5 shadow-md">
          <Flame className="h-6 w-6 text-orange-500" />
          <p className="dx-tabular mt-2 font-heading text-2xl font-extrabold text-indigo-950">
            {streak} Days
          </p>
          <p className="text-xs text-slate-500">Current Study Consistency</p>
        </div>
      </div>

      {/* Recharts Analytics Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <h2 className="font-heading text-lg font-extrabold text-indigo-950">
            Weekly XP Activity
          </h2>
          <p className="mb-3 text-xs text-slate-500">Daily XP across the past 7 days</p>
          <WeeklyXpBarChart data={activeProfile.weeklyProgress} />
        </section>

        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <h2 className="font-heading text-lg font-extrabold text-indigo-950">
            Monthly Learning Trend
          </h2>
          <p className="mb-3 text-xs text-slate-500">Steady week-over-week growth</p>
          <MonthlyTrendLineChart points={monthlyTrend} />
        </section>
      </div>

      {/* Subject Mastery & 14-Day Consistency */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <h2 className="mb-4 font-heading text-lg font-extrabold text-indigo-950">
            Subject-Wise Progress
          </h2>
          <SubjectSkillBars subjects={subjectBars} />
        </section>

        <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <h2 className="font-heading text-lg font-extrabold text-indigo-950">
            14-Day Learning Consistency
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Brighter teal tiles highlight active study sessions.
          </p>
          <div className="mt-4 grid grid-cols-7 gap-2">
            {CONSISTENCY_DAYS.map((d) => (
              <div
                key={d.day}
                className={`flex h-12 flex-col items-center justify-center rounded-xl text-[10px] font-bold ${
                  d.level === 3
                    ? 'bg-teal-600 text-white'
                    : d.level === 2
                      ? 'bg-teal-200 text-teal-950'
                      : 'bg-slate-100 text-slate-600'
                }`}
              >
                <span>{d.day}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 text-xs text-indigo-950">
            <strong className="font-heading">Personal Best Highlights:</strong>{' '}
            {progressMetrics.totalStars} Stars Earned · {practiceHistory.length} Practice
            Sessions · {progressMetrics.perfectScores} Perfect Scores
          </div>
        </section>
      </div>
    </div>
  );
}

export default StatisticsPage;
