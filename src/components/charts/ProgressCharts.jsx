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

export function WeeklyXpBarChart({ data = [] }) {
  const safeData = data.length
    ? data
    : [
        { day: 'Mon', xp: 40 },
        { day: 'Tue', xp: 65 },
        { day: 'Wed', xp: 50 },
        { day: 'Thu', xp: 90 },
        { day: 'Fri', xp: 110 },
        { day: 'Sat', xp: 80 },
        { day: 'Sun', xp: 75 },
      ];

  const activeDays = safeData.filter((d) => (d.xp || 0) > 0).length;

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

export function MonthlyTrendLineChart({ points = [] }) {
  const safePoints = points.length
    ? points
    : [
        { label: 'Wk 1', xp: 180 },
        { label: 'Wk 2', xp: 240 },
        { label: 'Wk 3', xp: 310 },
        { label: 'Wk 4', xp: 390 },
      ];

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
              formatter={(value) => [`${value} XP`, 'Cumulative']}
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
          {growthDiff >= 0 ? `+${growthDiff} XP higher` : `${growthDiff} XP vs start`}
        </strong>{' '}
        across this month!
      </p>
    </div>
  );
}

export function SubjectSkillBars({ subjects = [] }) {
  return (
    <div className="space-y-3.5">
      {subjects.map((subj) => (
        <div key={subj.name}>
          <div className="mb-1 flex items-center justify-between text-xs font-bold">
            <span className="font-heading text-indigo-950">{subj.name}</span>
            <span className="dx-tabular text-teal-700">{subj.pct}%</span>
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
    </div>
  );
}
