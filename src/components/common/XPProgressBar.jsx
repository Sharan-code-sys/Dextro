import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

function XPProgressBar({
  level,
  xpInLevel,
  xpRequired = 250,
  totalXp,
  compact = false,
}) {
  const safeRequired = Math.max(1, Number(xpRequired) || 1);
  const safeInto = Math.max(0, Number(xpInLevel) || 0);
  const rawPct = Math.round((safeInto / safeRequired) * 100);
  const pct = safeInto === 0 ? 0 : Math.min(100, Math.max(4, rawPct));

  return (
    <div className={compact ? 'min-w-[170px]' : 'w-full'}>
      <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 font-heading text-indigo-950">
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
            <Sparkles className="h-3 w-3 text-yellow-300" />
            LVL {level}
          </span>
          {!compact && totalXp !== undefined && (
            <span className="text-slate-600">
              (<AnimatedCounter value={totalXp} suffix=" XP" />)
            </span>
          )}
        </span>
        <span className="dx-tabular text-[11px] font-bold text-teal-700">
          {xpInLevel} / {xpRequired} XP
        </span>
      </div>

      <div
        className="h-3 w-full overflow-hidden rounded-full bg-indigo-100/90 p-0.5 shadow-inner"
        role="progressbar"
        aria-valuenow={xpInLevel}
        aria-valuemin={0}
        aria-valuemax={xpRequired}
        aria-label={`Level ${level} XP progress`}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-purple-500 to-teal-400"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default XPProgressBar;
