import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Crown,
  Dumbbell,
  Flame,
  Home,
  Map,
  MoreHorizontal,
  Settings,
  Shield,
  ShoppingBag,
  Sparkles,
  Target,
  User,
  Users,
  X,
} from 'lucide-react';
import { useGame } from '../../context/useGame';
import BrandLogo from '../common/BrandLogo';
import CoinBadge from '../common/CoinBadge';

const BOTTOM_TABS = [
  { to: '/dashboard', label: 'Home', icon: Home },
  { to: '/journey', label: 'Journey', icon: Map },
  { to: '/practice', label: 'Practice', icon: Dumbbell },
  { to: '/quests', label: 'Quests', icon: Target },
];

const MORE_LINKS = [
  { to: '/store', label: 'Rewards Store', icon: ShoppingBag },
  { to: '/leaderboard', label: 'Leaderboard', icon: Crown },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/friends', label: 'Friends', icon: Users },
  { to: '/ai-tutor', label: 'DEXTRO AI', icon: Sparkles },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/parent', label: 'Parent View', icon: Shield },
  { to: '/settings', label: 'Settings', icon: Settings },
];

function MobileNav() {
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const {
    coins = 0,
    streak = 0,
    unreadNotificationsCount = 0,
    settings = {},
    parentControls = {},
  } = useGame();

  const isPlixieSpaceRoute =
    location.pathname.startsWith('/journey') ||
    location.pathname.startsWith('/lesson') ||
    location.pathname.startsWith('/practice');

  const showLeaderboard =
    settings?.leaderboardVisible !== false && parentControls?.leaderboardEnabled !== false;
  const showFriends =
    settings?.friendsEnabled !== false && parentControls?.friendsEnabled !== false;

  const visibleMoreLinks = MORE_LINKS.filter((item) => {
    if (item.to === '/leaderboard' && !showLeaderboard) return false;
    if (item.to === '/friends' && !showFriends) return false;
    return true;
  });

  useEffect(() => {
    if (!moreOpen || typeof window === 'undefined') return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moreOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 flex items-center justify-between gap-2 px-3 py-2.5 backdrop-blur-md lg:hidden ${isPlixieSpaceRoute
            ? 'border-b border-white/15 bg-indigo-950/75 text-white'
            : 'dx-topbar border-b border-indigo-100 bg-white/95 text-indigo-950'
          }`}
      >
        <NavLink to="/dashboard" aria-label="DEXTRO Dashboard" className="min-w-0 shrink">
          <BrandLogo variant={isPlixieSpaceRoute ? 'dark' : 'light'} />
        </NavLink>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-2 py-1 font-heading text-xs font-extrabold text-orange-700">
            <Flame className="dx-flame-pulse h-3.5 w-3.5 text-orange-500" />
            {streak}d
          </span>
          <NavLink to="/store" aria-label="Open Rewards Store">
            <CoinBadge coins={coins} size="sm" />
          </NavLink>
          <NavLink
            to="/notifications"
            aria-label={`Notifications${unreadNotificationsCount > 0 ? `, ${unreadNotificationsCount} unread` : ''}`}
            className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border ${isPlixieSpaceRoute
                ? 'border-white/20 bg-white/10 text-white'
                : 'border-indigo-100 bg-indigo-50 text-indigo-800'
              }`}
          >
            <Bell className="h-4 w-4" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute right-0 top-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                {unreadNotificationsCount}
              </span>
            )}
          </NavLink>
        </div>
      </header>

      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="dx-surface-card fixed inset-x-0 bottom-16 z-40 max-h-[70vh] overflow-y-auto rounded-t-3xl border-t-2 border-indigo-200 bg-white p-4 shadow-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="More DEXTRO Pages"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-heading text-sm font-extrabold text-indigo-950">
                Explore All Worlds &amp; Tools
              </p>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {visibleMoreLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center gap-2 rounded-2xl px-3 py-2 font-heading text-xs font-bold ${isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-50 text-indigo-950 hover:bg-indigo-50'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom 5-Item Nav (44px+ touch targets) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="dx-mobile-bottomnav fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-indigo-100 bg-white/95 px-1 py-1.5 backdrop-blur-lg lg:hidden"
      >
        {BOTTOM_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              onClick={() => setMoreOpen(false)}
              className={({ isActive }) =>
                `flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl font-heading text-[11px] font-bold transition ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreOpen((prev) => !prev)}
          aria-expanded={moreOpen}
          className={`flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl font-heading text-[11px] font-bold ${moreOpen ? 'bg-indigo-600 text-white' : 'text-slate-500'
            }`}
        >
          <MoreHorizontal className="h-5 w-5" />
          <span>More</span>
        </button>
      </nav>
    </>
  );
}

export default MobileNav;
