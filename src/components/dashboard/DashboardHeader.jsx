import { Flame, Home, MessageCircle, RotateCcw } from 'lucide-react';
import { useGame } from '../../context/useGame';
import BrandLogo from '../common/BrandLogo';
import CoinBadge from '../common/CoinBadge';
import XPProgressBar from '../common/XPProgressBar';

const WORLDS = [
  { id: 'foundation', label: 'Foundation', grades: '1–7' },
  { id: 'explorer', label: 'Explorer', grades: '8–10' },
  { id: 'achiever', label: 'Achiever', grades: '11–12' },
];

function DashboardHeader({ onOpenRewards, onOpenAskDex }) {
  const {
    world,
    switchWorld,
    goLanding,
    resetDemo,
    activeProfile,
    level,
    xp,
    xpInCurrentLevel,
    xpRequiredPerLevel,
    coins,
    streak,
  } = useGame();

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-100/90 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Logo + Home + World Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goLanding}
              className="rounded-xl text-left transition hover:opacity-90"
              aria-label="Return to DEXTRO Landing Page"
            >
              <BrandLogo />
            </button>
            <button
              type="button"
              onClick={goLanding}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-800"
            >
              <Home className="h-3.5 w-3.5" />
              Home
            </button>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50/80 p-1"
            role="group"
            aria-label="Switch Learning World"
          >
            {WORLDS.map((item) => {
              const isActive = world === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => switchWorld(item.id)}
                  className={`min-h-[34px] rounded-full px-3 py-1 font-heading text-xs font-bold transition ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm'
                      : 'text-indigo-900 hover:bg-white/80'
                  }`}
                >
                  {item.label}{' '}
                  <span className={isActive ? 'text-yellow-200' : 'text-slate-500'}>
                    ({item.grades})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: XP Bar, Coins, Streak, Ask Dex, Reset, Avatar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end">
          <div className="hidden sm:block">
            <XPProgressBar
              level={level}
              xpInLevel={xpInCurrentLevel}
              xpRequired={xpRequiredPerLevel}
              totalXp={xp}
              compact
            />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-extrabold text-orange-700">
            <Flame className="dx-flame-pulse h-4 w-4 text-orange-500" />
            <span className="dx-tabular">{streak}d</span>
          </div>

          <CoinBadge coins={coins} size="sm" onClick={onOpenRewards} />

          <button
            type="button"
            onClick={onOpenAskDex}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-gradient-to-r from-teal-600 to-cyan-500 px-3.5 py-1.5 font-heading text-xs font-bold text-white shadow-sm transition hover:scale-105"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            ASK DEX
          </button>

          <button
            type="button"
            onClick={resetDemo}
            title="Reset demo sample data"
            className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Reset</span>
          </button>

          <div className="flex items-center gap-2 rounded-full border border-indigo-100 bg-white py-1 pl-1 pr-3 shadow-sm">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 font-heading text-xs font-bold text-white">
              {activeProfile.avatarInitials}
            </span>
            <span className="hidden text-xs font-bold text-indigo-950 md:inline">
              {activeProfile.studentName.split(' ')[0]}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
