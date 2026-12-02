import { NavLink } from 'react-router-dom';
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Crown,
  Dumbbell,
  Home,
  Map,
  Settings,
  Shield,
  ShoppingBag,
  Sparkles,
  Target,
  User,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { useGame } from '../../context/useGame';
import BrandLogo from '../common/BrandLogo';

const NAV_GROUPS = [
  {
    heading: 'Main',
    items: [
      { to: '/dashboard', label: 'Home', icon: Home },
      { to: '/journey', label: 'Journey', icon: Map },
      { to: '/practice', label: 'Practice', icon: Dumbbell },
      { to: '/quests', label: 'Quests', icon: Target },
      { to: '/store', label: 'Rewards Store', icon: ShoppingBag },
    ],
  },
  {
    heading: 'Progress',
    items: [
      { to: '/leaderboard', label: 'Leaderboard', icon: Crown },
      { to: '/profile', label: 'Profile', icon: User },
    ],
  },
  {
    heading: 'Social & AI Tutor',
    items: [
      { to: '/friends', label: 'Friends', icon: Users },
      { to: '/ai-tutor', label: 'DEXTRO AI', icon: Sparkles },
    ],
  },
  {
    heading: 'Account',
    items: [
      { to: '/notifications', label: 'Notifications', icon: Bell, hasBadge: true },
      { to: '/parent', label: 'Parent', icon: Shield },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

function Sidebar({ collapsed, onToggleCollapse }) {
  const { user } = useAuth();
  const {
    level = 1,
    levelTitle = 'Beginner',
    levelMeta = { xpIntoLevel: 0, xpSpan: 200 },
    unreadNotificationsCount = 0,
    equipped = {},
    settings = {},
    parentControls = {},
  } = useGame();
  const showLeaderboard =
    settings?.leaderboardVisible !== false && parentControls?.leaderboardEnabled !== false;
  const showFriends =
    settings?.friendsEnabled !== false && parentControls?.friendsEnabled !== false;
  const levelPct = Math.min(
    100,
    Math.max(
      0,
      Math.round(((levelMeta?.xpIntoLevel ?? 0) / Math.max(1, levelMeta?.xpSpan ?? 200)) * 100)
    )
  );

  return (
    <aside
      className={`sticky top-0 hidden h-screen shrink-0 flex-col bg-gradient-to-b from-[#1e2970] via-[#1b2463] to-[#14194a] text-white shadow-2xl transition-all duration-200 lg:flex ${collapsed ? 'w-[84px]' : 'w-[254px]'
        }`}
    >
      {/* Top Brand & Collapse */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-4">
        <NavLink
          to="/dashboard"
          aria-label="DEXTRO Dashboard"
          className="flex min-w-0 items-center overflow-hidden"
        >
          {collapsed ? (
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-300 to-amber-400 font-heading text-sm font-black text-amber-950 shadow">
              DX
            </span>
          ) : (
            <BrandLogo variant="dark" showTagline />
          )}
        </NavLink>
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition hover:scale-105 hover:bg-white/20"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Grouped Navigation */}
      <nav aria-label="Main Navigation" className="flex-1 space-y-4 overflow-y-auto px-3 py-4">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) => {
            if (item.to === '/leaderboard' && !showLeaderboard) return false;
            if (item.to === '/friends' && !showFriends) return false;
            return true;
          });
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.heading} role="group" aria-label={group.heading} className="space-y-1">
              {!collapsed && (
                <p className="px-3 pb-1 font-heading text-[10px] font-bold uppercase tracking-wider text-indigo-200/75">
                  {group.heading}
                </p>
              )}
              {visibleItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `group relative flex min-h-[42px] items-center gap-3 rounded-2xl px-3 py-2 font-heading text-xs font-bold transition-all ${isActive
                        ? 'bg-gradient-to-r from-white to-amber-50 text-[#1e2970] shadow-lg ring-2 ring-yellow-300/65'
                        : 'text-indigo-100 hover:translate-x-0.5 hover:bg-white/12 hover:text-white'
                      } ${collapsed ? 'justify-center px-2' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl transition ${isActive
                              ? 'bg-yellow-300 text-amber-950 shadow-2xs'
                              : 'bg-white/10 text-indigo-100 group-hover:bg-white/20'
                            }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        {!collapsed && <span className="truncate">{item.label}</span>}
                        {!collapsed && isActive && !item.hasBadge && (
                          <span className="ml-auto h-2 w-2 rounded-full bg-teal-500 shadow-2xs" />
                        )}
                        {item.hasBadge && unreadNotificationsCount > 0 && (
                          <span
                            className={`${collapsed ? 'absolute right-1 top-1' : 'ml-auto'
                              } inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-extrabold text-white shadow`}
                          >
                            {unreadNotificationsCount}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Bottom Mini Profile + Level Progress HUD */}
      <div className="border-t border-white/10 p-3">
        <NavLink
          to="/profile"
          className={`flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/10 p-2.5 transition hover:bg-white/15 ${collapsed ? 'items-center' : ''
            }`}
        >
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            <span
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${equipped?.skin || 'from-amber-400 to-orange-500'
                } font-heading text-xs font-extrabold text-white shadow ${equipped?.frame || ''}`}
            >
              {user?.avatarInitials || 'DX'}
            </span>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate font-heading text-sm font-extrabold text-white">
                  {user?.displayName || 'Explorer'}
                </p>
                <p className="truncate text-[11px] font-semibold text-yellow-300">
                  Lvl {level} · {levelTitle}
                </p>
              </div>
            )}
          </div>
          {!collapsed && (
            <div className="space-y-1">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-indigo-950/80">
                <div
                  style={{ width: `${levelPct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-yellow-300 to-teal-400"
                />
              </div>
            </div>
          )}
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
