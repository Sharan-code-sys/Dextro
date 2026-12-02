import { Suspense, useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import Sidebar from '../components/navigation/Sidebar';
import MobileNav from '../components/navigation/MobileNav';
import CoinBadge from '../components/common/CoinBadge';
import ErrorBoundary from '../components/common/ErrorBoundary';
import RouteLoader from '../components/common/RouteLoader';
import { StreakFlame, XPBadge } from '../components/common/DesignSystemUI';

const PAGE_TITLES = {
  '/dashboard': 'Home Dashboard',
  '/journey': 'Learning Journey Map',
  '/practice': 'Practice Arena',
  '/quests': 'Quests & Missions',
  '/store': 'Rewards Store',
  '/leaderboard': 'League Leaderboard',
  '/profile': 'My Learner Profile & Stats',
  '/friends': 'Study Friends',
  '/notifications': 'Notifications',
  '/settings': 'Settings & Preferences',
  '/ai-tutor': 'DEXTRO AI Tutor',
  '/parent': 'Parent Dashboard (Demo)',
};

function getRouteTheme(pathname) {
  if (pathname.startsWith('/journey')) {
    return {
      bgClass: 'dx-bg-journey',
      isSpace: true,
      orbA: 'bg-purple-500/25',
      orbB: 'bg-cyan-400/20',
    };
  }
  if (pathname.startsWith('/lesson')) {
    return {
      bgClass: 'dx-bg-lesson',
      isSpace: true,
      orbA: 'bg-blue-500/25',
      orbB: 'bg-teal-400/20',
    };
  }
  if (pathname.startsWith('/practice')) {
    return {
      bgClass: 'dx-bg-practice',
      isSpace: true,
      orbA: 'bg-fuchsia-500/25',
      orbB: 'bg-amber-400/20',
    };
  }
  if (pathname.startsWith('/quests')) {
    return {
      bgClass: 'dx-bg-quests',
      isSpace: false,
      orbA: 'bg-sky-300/35',
      orbB: 'bg-orange-300/30',
    };
  }
  if (pathname.startsWith('/store')) {
    return {
      bgClass: 'dx-bg-store',
      isSpace: false,
      orbA: 'bg-amber-300/40',
      orbB: 'bg-pink-300/30',
    };
  }
  if (pathname.startsWith('/leaderboard')) {
    return {
      bgClass: 'dx-bg-leaderboard',
      isSpace: false,
      orbA: 'bg-violet-300/35',
      orbB: 'bg-teal-300/30',
    };
  }
  if (pathname.startsWith('/profile')) {
    return {
      bgClass: 'dx-bg-analytics',
      isSpace: false,
      orbA: 'bg-cyan-300/30',
      orbB: 'bg-indigo-300/30',
    };
  }
  if (pathname.startsWith('/friends')) {
    return {
      bgClass: 'dx-bg-friends',
      isSpace: false,
      orbA: 'bg-rose-300/35',
      orbB: 'bg-sky-300/30',
    };
  }
  if (pathname.startsWith('/ai-tutor')) {
    return {
      bgClass: 'dx-bg-tutor',
      isSpace: false,
      orbA: 'bg-teal-300/35',
      orbB: 'bg-purple-300/30',
    };
  }
  if (pathname.startsWith('/dashboard')) {
    return {
      bgClass: 'dx-bg-dashboard',
      isSpace: false,
      orbA: 'bg-indigo-300/30',
      orbB: 'bg-teal-300/30',
    };
  }
  return {
    bgClass: 'dx-bg-utility',
    isSpace: false,
    orbA: 'bg-indigo-200/35',
    orbB: 'bg-emerald-200/30',
  };
}

function AppLayout({ onOpenAskDex }) {
  const [collapsed, setCollapsed] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const shellRef = useRef(null);
  const avatarMenuRef = useRef(null);
  const avatarBtnRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { xp = 0, coins = 0, streak = 0, unreadNotificationsCount = 0, equipped = {} } = useGame();

  useEffect(() => {
    if (!avatarMenuOpen) return undefined;

    const handleOutside = (event) => {
      const container = avatarMenuRef.current;
      if (!container) return;
      if (typeof container.contains === 'function' && container.contains(event.target)) {
        return;
      }
      setAvatarMenuOpen(false);
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setAvatarMenuOpen(false);
        if (typeof avatarBtnRef.current?.focus === 'function') {
          avatarBtnRef.current.focus();
        }
      }
    };

    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('click', handleOutside);
      document.addEventListener('keydown', handleEscape);
    }
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
        document.removeEventListener('mousedown', handleOutside);
        document.removeEventListener('click', handleOutside);
        document.removeEventListener('keydown', handleEscape);
      }
      if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
        window.removeEventListener('keydown', handleEscape);
      }
    };
  }, [avatarMenuOpen]);

  const routeTheme = getRouteTheme(location.pathname);
  const isPlixieSpaceRoute = routeTheme.isSpace;

  const handlePointerMove = (e) => {
    const el = shellRef.current;
    if (!el) return;
    el.style.setProperty('--dx-mx', `${e.clientX}px`);
    el.style.setProperty('--dx-my', `${e.clientY}px`);
  };

  const pageTitle = location.pathname.startsWith('/lesson/')
    ? 'Interactive Lesson'
    : PAGE_TITLES[location.pathname] || 'DEXTRO Adventure';

  return (
    <div
      ref={shellRef}
      onPointerMove={handlePointerMove}
      className={`dx-app-shell dx-interactive-stage relative flex min-h-screen flex-col overflow-x-clip lg:flex-row ${routeTheme.bgClass}`}
    >
      {/* Floating Route-Matched Ambient Orbs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className={`dx-star-drift absolute -right-24 top-12 h-80 w-80 rounded-full blur-3xl ${routeTheme.orbA}`}
        />
        <div
          className={`dx-star-drift absolute bottom-8 left-1/3 h-72 w-72 rounded-full blur-3xl ${routeTheme.orbB}`}
        />
      </div>

      <a href="#app-main" className="dx-skip-link">
        Skip to main content
      </a>

      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
      />

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <MobileNav />

        {/* Desktop Top Bar (Cyber Kids clean white bar or Plixie glass bar) */}
        <header
          className={`sticky top-0 z-30 hidden items-center justify-between gap-4 px-6 py-3 backdrop-blur-lg lg:flex ${isPlixieSpaceRoute
            ? 'border-b border-white/15 bg-indigo-950/60 text-white'
            : 'dx-topbar border-b border-indigo-100 bg-white/95 text-indigo-950'
            }`}
        >
          <div className="flex items-center gap-3">
            <p
              className={`font-heading text-lg font-extrabold ${isPlixieSpaceRoute ? 'text-white' : 'text-indigo-950'
                }`}
            >
              {pageTitle}
            </p>
            <span
              className={`rounded-full px-3 py-1 font-heading text-[11px] font-extrabold ${isPlixieSpaceRoute
                  ? 'border border-yellow-300/40 bg-white/15 text-yellow-200'
                  : user?.band === 'foundation'
                    ? 'border border-amber-300 bg-amber-100 text-amber-950'
                    : user?.band === 'explorer'
                      ? 'border border-teal-200 bg-teal-50 text-teal-800'
                      : 'border border-indigo-200 bg-indigo-50 text-indigo-800'
                }`}
            >
              {user?.gradeLabel || 'Class 5 · Foundation'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <NavLink to="/store">
              <CoinBadge coins={coins} size="sm" />
            </NavLink>
            <XPBadge xp={xp} size="sm" />
            <StreakFlame streak={streak} compact />

            <NavLink
              to="/notifications"
              aria-label="Open Notifications"
              className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition hover:scale-105 ${isPlixieSpaceRoute
                ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                : 'border-indigo-100 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                }`}
            >
              <Bell className="h-4 w-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow">
                  {unreadNotificationsCount}
                </span>
              )}
            </NavLink>

            {typeof onOpenAskDex === 'function' && (
              <button
                type="button"
                onClick={onOpenAskDex}
                aria-label="Open Quick Ask Dex Drawer"
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1.5 font-heading text-xs font-extrabold transition ${isPlixieSpaceRoute
                    ? 'border-cyan-300/40 bg-white/15 text-cyan-100 hover:bg-white/25'
                    : 'border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100'
                  }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ask Dex
              </button>
            )}

            <NavLink
              to="/ai-tutor"
              className="dx-3d-btn dx-btn-sheen relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border-b-2 border-teal-800 bg-gradient-to-r from-teal-500 via-cyan-500 to-indigo-500 px-3.5 py-1.5 font-heading text-xs font-extrabold text-white shadow-md hover:brightness-105"
            >
              <Sparkles className="h-3.5 w-3.5 text-yellow-200" />
              DEXTRO AI
            </NavLink>

            {/* Avatar Dropdown */}
            <div ref={avatarMenuRef} className="relative">
              <button
                ref={avatarBtnRef}
                type="button"
                onClick={() => setAvatarMenuOpen((p) => !p)}
                aria-expanded={avatarMenuOpen}
                aria-haspopup="menu"
                aria-label="Account menu"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${equipped?.skin || 'from-indigo-600 to-purple-600'
                  } font-heading text-xs font-extrabold text-white shadow ${equipped?.frame || ''}`}
              >
                {user?.avatarInitials || 'DX'}
              </button>

              {avatarMenuOpen && (
                <div
                  role="menu"
                  aria-label="Account actions"
                  className="absolute right-0 mt-2 w-48 rounded-2xl border border-indigo-100 bg-white p-2 text-indigo-950 shadow-xl"
                >
                  <NavLink
                    to="/profile"
                    role="menuitem"
                    onClick={() => setAvatarMenuOpen(false)}
                    className="block rounded-xl px-3 py-2 font-heading text-xs font-bold hover:bg-indigo-50"
                  >
                    My Profile
                  </NavLink>
                  <NavLink
                    to="/settings"
                    role="menuitem"
                    onClick={() => setAvatarMenuOpen(false)}
                    className="block rounded-xl px-3 py-2 font-heading text-xs font-bold hover:bg-indigo-50"
                  >
                    Settings
                  </NavLink>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAvatarMenuOpen(false);
                      logout();
                      navigate('/login');
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 font-heading text-xs font-bold text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main
          id="app-main"
          className="mx-auto w-full max-w-7xl flex-1 px-4 pb-24 pt-6 sm:px-6 lg:pb-10"
        >
          <ErrorBoundary>
            <Suspense fallback={<RouteLoader label="Loading page..." />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
