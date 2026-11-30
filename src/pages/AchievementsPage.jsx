import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Lock, Trophy } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { ACHIEVEMENTS_CATALOG } from '../data/achievements';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

function AchievementsPage() {
  const { user } = useAuth();
  const { unlockedAchievementIds, progressMetrics } = useGame();
  const [filter, setFilter] = useState('all'); // 'all' | 'unlocked' | 'locked'

  const filtered = ACHIEVEMENTS_CATALOG.filter((ach) => {
    const unlocked = unlockedAchievementIds.includes(ach.id);
    if (filter === 'unlocked') return unlocked;
    if (filter === 'locked') return !unlocked;
    return true;
  });

  const unlockedCount = unlockedAchievementIds.length;

  return (
    <div className="space-y-6">
      <div className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-3 py-1 font-heading text-xs font-extrabold text-amber-950">
              <Trophy className="h-3.5 w-3.5 text-amber-600" />
              Trophy &amp; Badge Cabinet ({ACHIEVEMENTS_CATALOG.length} Collectibles)
            </span>
            <h1 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
              Achievements ({unlockedCount} / {ACHIEVEMENTS_CATALOG.length})
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Badges unlock automatically with confetti alerts when you hit milestones across lessons, streaks, Science modules, and XP!
            </p>
          </div>

          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All Badges' },
              { id: 'unlocked', label: 'Unlocked' },
              { id: 'locked', label: 'Locked' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-2 font-heading text-xs font-bold transition ${
                  filter === tab.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <FoundationSectionBuddy
        band={user?.band}
        castIndex={4}
        variant="apricot"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ach) => {
          const isUnlocked = unlockedAchievementIds.includes(ach.id);
          const current = Math.min(ach.target, progressMetrics[ach.metricKey] || 0);
          const pct = Math.round((current / ach.target) * 100);

          return (
            <motion.article
              key={ach.id}
              whileHover={{ y: -3 }}
              className={`dx-surface-card flex flex-col justify-between rounded-3xl border-2 p-5 shadow-md ${
                isUnlocked
                  ? 'border-amber-300 bg-gradient-to-br from-amber-50/80 via-white to-teal-50/40'
                  : 'border-dashed border-slate-300 bg-white/80'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${
                      isUnlocked
                        ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isUnlocked ? <Award className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                  </span>

                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-heading text-[10px] font-bold text-indigo-700">
                    {ach.category}
                  </span>
                </div>

                <h2 className="mt-3 font-heading text-lg font-extrabold text-indigo-950">
                  {ach.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {ach.description}
                </p>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                  <span className="dx-tabular text-slate-600">
                    Progress: {current} / {ach.target}
                  </span>
                  <span className="dx-tabular text-indigo-700">
                    +{ach.xpReward} XP · +{ach.coinReward} Coins
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-full rounded-full ${
                      isUnlocked
                        ? 'bg-gradient-to-r from-amber-400 to-teal-500'
                        : 'bg-indigo-400'
                    }`}
                  />
                </div>
                {isUnlocked && (
                  <p className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-teal-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Unlocked &amp; Rewarded!
                  </p>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

export default AchievementsPage;
