import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { motion } from 'framer-motion';
import { BarChart3, Sparkles, TrendingUp } from 'lucide-react';

export function WeeklyXpBarChart({
  data = [],
  emptyMessage = 'Complete a lesson or practice challenge to start tracking weekly XP!',
}) {
  const safeData = Array.isArray(data) ? data : [];
  const hasData = safeData.some((d) => (d?.xp || 0) > 0 || (d?.mins || 0) > 0);
  const activeDays = safeData.filter(
    (d) => (d?.xp || 0) > 0 || (d?.mins || 0) > 0 || (d?.lessons || 0) > 0 || (d?.practice || 0) > 0
  ).length;

  if (!hasData) {
    return (
      <div className="flex h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 px-5 text-center">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-xs">
          <BarChart3 className="h-5 w-5" />
        </span>
        <p className="mt-2.5 font-heading text-sm font-extrabold text-indigo-950">
          No Weekly Activity Yet
        </p>
        <p className="mt-1 max-w-xs text-xs text-slate-600">{emptyMessage}</p>
        <p className="mt-2 text-[11px] font-bold text-teal-700">
          0 of 7 active days this week
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="h-52 min-h-[208px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={safeData} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
            <defs>
              <linearGradient id="dxWeeklyBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14B8A6" />
                <stop offset="100%" stopColor="#4338CA" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fill: '#312E81', fontSize: 12, fontWeight: 700 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748B', fontSize: 11, fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: 'rgba(99, 102, 241, 0.08)' }}
              contentStyle={{
                borderRadius: '16px',
                border: '1px solid #C7D2FE',
                boxShadow: '0 10px 25px rgba(30,41,112,0.12)',
                fontSize: '12px',
                fontWeight: 700,
              }}
              formatter={(value) => [`${value} XP`, 'Earned']}
            />
            <Bar
              dataKey="xp"
              fill="url(#dxWeeklyBarGrad)"
              radius={[8, 8, 4, 4]}
              maxBarSize={34}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs font-semibold text-slate-600">
        You learned on <strong className="text-indigo-950">{activeDays} of 7 days</strong> this week!
      </p>
    </div>
  );
}

export function MonthlyTrendLineChart({
  points = [],
  emptyMessage = 'Your week-by-week XP curve will appear as you complete lessons and quizzes.',
}) {
  const safePoints = Array.isArray(points) ? points : [];
  const hasData = safePoints.some((p) => (p?.xp || 0) > 0);

  if (!hasData) {
    return (
      <div className="flex h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-teal-200 bg-teal-50/40 px-5 text-center">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-teal-600 shadow-xs">
          <TrendingUp className="h-5 w-5" />
        </span>
        <p className="mt-2.5 font-heading text-sm font-extrabold text-indigo-950">
          No Monthly XP Trend Yet
        </p>
        <p className="mt-1 max-w-xs text-xs text-slate-600">{emptyMessage}</p>
      </div>
    );
  }

  const latest = safePoints[safePoints.length - 1]?.xp || 0;
  const first = safePoints[0]?.xp || 0;
  const growthDiff = latest - first;

  return (
    <div className="space-y-2">
      <div className="h-52 min-h-[208px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={safePoints} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="dxAreaTrendGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: '#312E81', fontSize: 12, fontWeight: 700 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748B', fontSize: 11, fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '16px',
                border: '1px solid #99F6E4',
                boxShadow: '0 10px 25px rgba(13,148,136,0.14)',
                fontSize: '12px',
                fontWeight: 700,
              }}
              formatter={(value) => [`${value} XP`, 'Weekly XP']}
            />
            <Area
              type="monotone"
              dataKey="xp"
              stroke="#0D9488"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#dxAreaTrendGrad)"
              dot={{ r: 4.5, fill: '#4F46E5', strokeWidth: 2, stroke: '#FFFFFF' }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs font-semibold text-slate-600">
        Your weekly XP rhythm is{' '}
        <strong className="text-teal-700">
          {growthDiff >= 0 ? `+${growthDiff} XP vs 4 weeks ago` : `${growthDiff} XP vs 4 weeks ago`}
        </strong>
        !
      </p>
    </div>
  );
}

export function SubjectSkillBars({
  subjects = [],
  hasData = true,
  emptyMessage = 'Complete your first Journey node to start building subject mastery!',
}) {
  if (!Array.isArray(subjects) || subjects.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-4 text-center text-xs font-semibold text-slate-600">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      {subjects.map((subj) => (
        <div key={subj.name}>
          <div className="mb-1 flex items-center justify-between text-xs font-bold">
            <span className="font-heading text-indigo-950">{subj.name}</span>
            <span className="dx-tabular text-teal-700">
              {subj.pct}%
              {typeof subj.completed === 'number' && typeof subj.total === 'number'
                ? ` (${subj.completed}/${subj.total})`
                : ''}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${subj.pct}%` }}
              transition={{ duration: 0.65 }}
              className={`h-full rounded-full bg-gradient-to-r ${subj.gradient || 'from-indigo-600 to-teal-500'}`}
            />
          </div>
        </div>
      ))}
      {!hasData && (
        <p className="flex items-center gap-1.5 rounded-xl bg-indigo-50/70 px-3 py-2 text-[11px] font-semibold text-indigo-800">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
          {emptyMessage}
        </p>
      )}
    </div>
  );
}
