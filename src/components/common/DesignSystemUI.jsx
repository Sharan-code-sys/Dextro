import { motion } from 'framer-motion';
import { Award, Flame, Shield, Sparkles, X } from 'lucide-react';

export function Card({ children, className = '', dark = false }) {
  return (
    <div
      className={`rounded-[24px] p-5 sm:p-6 ${
        dark ? 'dx-glass-dark text-white' : 'dx-surface-card border border-indigo-100 bg-white shadow-lg shadow-indigo-900/5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function ProgressBar({ value = 0, max = 100, gradient = 'from-indigo-600 via-purple-500 to-teal-400', label }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / Math.max(1, max)) * 100)));
  return (
    <div
      className="h-3 w-full overflow-hidden rounded-full bg-indigo-100/90 p-0.5 shadow-inner"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label || 'Progress'}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
      />
    </div>
  );
}

export function XPBadge({ xp, size = 'md' }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05, y: -1 }}
      className={`dx-tabular inline-flex items-center gap-1.5 rounded-full border-2 border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 font-heading font-extrabold text-indigo-800 shadow-xs ${
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-sm'
      }`}
    >
      <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
      {new Intl.NumberFormat('en-IN').format(xp)} XP
    </motion.span>
  );
}

export function StreakFlame({ streak, compact = false }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05, y: -1 }}
      title={`${streak}-day learning streak! Keep practicing daily to unlock milestone rewards.`}
      className="inline-flex items-center gap-1.5 rounded-full border-2 border-orange-300 bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 px-3 py-1 font-heading text-xs font-extrabold text-orange-700 shadow-xs"
    >
      <Flame className="dx-flame-pulse h-4 w-4 text-orange-500" />
      <span className="dx-tabular">
        {streak}
        {compact ? 'd Flame' : '-Day Streak'}
      </span>
    </motion.span>
  );
}

export function LevelBadge({ level, title }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-3 py-1 font-heading text-xs font-extrabold text-white shadow-sm">
      <Shield className="h-3.5 w-3.5 text-yellow-300" />
      Lvl {level} · {title}
    </span>
  );
}

export function AchievementBadge({ title, unlocked = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-heading text-xs font-bold ${
        unlocked
          ? 'border border-amber-300 bg-yellow-100 text-amber-950'
          : 'border border-slate-200 bg-slate-100 text-slate-500'
      }`}
    >
      <Award className="h-3.5 w-3.5" />
      {title}
    </span>
  );
}

export function StatTile({ label, value, icon: IconComponent, tone = 'bg-indigo-50 text-indigo-700' }) {
  return (
    <div className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-4 shadow-md">
      {IconComponent && (
        <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${tone}`}>
          <IconComponent className="h-5 w-5" />
        </span>
      )}
      <p className="dx-tabular mt-2.5 font-heading text-xl font-extrabold text-indigo-950">
        {value}
      </p>
      <p className="text-xs font-semibold text-slate-500">{label}</p>
    </div>
  );
}

export function ChartCard({ title, subtitle, children }) {
  return (
    <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg sm:p-6">
      <h2 className="font-heading text-lg font-extrabold text-indigo-950">{title}</h2>
      {subtitle && <p className="mt-0.5 text-xs font-medium text-slate-500">{subtitle}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function Tabs({ options, value, onChange }) {
  return (
    <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 p-1">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={`min-h-[36px] rounded-full px-4 py-1 font-heading text-xs font-bold transition ${
            value === opt.id
              ? 'bg-indigo-600 text-white shadow'
              : 'text-indigo-900 hover:bg-white'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-slate-50/80 p-4">
      <div>
        <p className="font-heading text-sm font-bold text-indigo-950">{label}</p>
        {description && <p className="text-xs text-slate-500">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`min-h-[36px] min-w-[72px] rounded-full px-3 font-heading text-xs font-extrabold transition ${
          checked ? 'bg-teal-600 text-white shadow' : 'bg-slate-200 text-slate-600'
        }`}
      >
        {checked ? 'ON' : 'OFF'}
      </button>
    </div>
  );
}

export function Tooltip({ text, children }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-xl bg-indigo-950 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg group-hover:block group-focus-within:block"
      >
        {text}
      </span>
    </span>
  );
}

export function ModalBase({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/65 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ scale: 0.93, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-indigo-200 bg-white p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-indigo-50"
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </motion.div>
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-indigo-200 bg-white/80 p-8 text-center">
      <Sparkles className="mx-auto h-8 w-8 text-indigo-500" />
      <h3 className="mt-2 font-heading text-base font-extrabold text-indigo-950">
        {title}
      </h3>
      <p className="mt-1 text-xs text-slate-600">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
