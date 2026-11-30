import { Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/useAuth';
import { GameProvider } from './context/GameContext';
import { useGame } from './context/useGame';
import { lazyWithRetry } from './utils/lazyWithRetry';
import { setFocusAmbience } from './utils/soundEffects';
import AppLayout from './layouts/AppLayout';
import PublicLayout from './layouts/PublicLayout';
import ErrorBoundary from './components/common/ErrorBoundary';
import ProtectedRoute from './components/common/ProtectedRoute';
import AchievementUnlockModal from './components/common/AchievementUnlockModal';
import LevelUpModal from './components/common/LevelUpModal';
import RouteLoader from './components/common/RouteLoader';
import AskDexDrawer from './components/interactive/AskDexDrawer';
import LandingPage from './pages/LandingPage';

const PricingPage = lazyWithRetry(() => import('./pages/PricingPage'), 'pricing');
const LoginPage = lazyWithRetry(() => import('./pages/LoginPage'), 'login');
const SignupPage = lazyWithRetry(() => import('./pages/SignupPage'), 'signup');
const DashboardPage = lazyWithRetry(() => import('./pages/DashboardPage'), 'dashboard');
const JourneyPage = lazyWithRetry(() => import('./pages/JourneyPage'), 'journey');
const LessonPage = lazyWithRetry(() => import('./pages/LessonPage'), 'lesson');
const PracticePage = lazyWithRetry(() => import('./pages/PracticePage'), 'practice');
const QuestsPage = lazyWithRetry(() => import('./pages/QuestsPage'), 'quests');
const StorePage = lazyWithRetry(() => import('./pages/StorePage'), 'store');
const LeaderboardPage = lazyWithRetry(() => import('./pages/LeaderboardPage'), 'leaderboard');
const ProfilePage = lazyWithRetry(() => import('./pages/ProfilePage'), 'profile');
const FriendsPage = lazyWithRetry(() => import('./pages/FriendsPage'), 'friends');
const NotificationsPage = lazyWithRetry(() => import('./pages/NotificationsPage'), 'notifications');
const SettingsPage = lazyWithRetry(() => import('./pages/SettingsPage'), 'settings');
const AiTutorPage = lazyWithRetry(() => import('./pages/AiTutorPage'), 'ai-tutor');
const ParentDashboardPage = lazyWithRetry(() => import('./pages/ParentDashboardPage'), 'parent');
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage'), 'not-found');

function DextroRouterShell() {
  const { user } = useAuth();
  const {
    levelUpEvent,
    dismissLevelUp,
    achievementPopup,
    dismissAchievementPopup,
    toast,
    settings,
  } = useGame();
  const [askDexOpen, setAskDexOpen] = useState(false);
  const [transitionRoute, setTransitionRoute] = useState(null);
  const location = useLocation();

  const band = user?.band || 'foundation';
  const themeMode = settings?.themeMode || 'light';
  const reducedMotionFlag = settings?.reducedMotion ? 'true' : 'false';
  const largerTextFlag = settings?.largerText ? 'true' : 'false';
  const dyslexiaFlag = settings?.dyslexiaFont ? 'true' : 'false';
  const highContrast = Boolean(settings?.highContrast);
  const musicEnabled = Boolean(settings?.musicEnabled);

  useEffect(() => {
    const startId = window.setTimeout(() => {
      setTransitionRoute(location.pathname);
    }, 0);
    const endId = window.setTimeout(() => {
      setTransitionRoute(null);
    }, 1250);
    return () => {
      window.clearTimeout(startId);
      window.clearTimeout(endId);
    };
  }, [location.pathname]);

  useEffect(() => {
    setFocusAmbience(musicEnabled);
    if (!musicEnabled) return undefined;
    const unlockAmbience = () => setFocusAmbience(true);
    window.addEventListener('pointerdown', unlockAmbience, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAmbience);
    };
  }, [musicEnabled]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-band', band);
    root.setAttribute('data-theme', themeMode);
    root.setAttribute('data-reduced-motion', reducedMotionFlag);
    root.setAttribute('data-larger-text', largerTextFlag);
    root.setAttribute('data-dyslexia', dyslexiaFlag);
  }, [band, themeMode, reducedMotionFlag, largerTextFlag, dyslexiaFlag]);

  return (
    <MotionConfig reducedMotion={settings?.reducedMotion ? 'always' : 'never'}>
      <div
        data-band={band}
        data-theme={themeMode}
        data-reduced-motion={reducedMotionFlag}
        data-larger-text={largerTextFlag}
        data-dyslexia={dyslexiaFlag}
        className={`min-h-screen ${highContrast ? 'dx-high-contrast' : ''}`}
      >
        <ErrorBoundary>
          <Suspense
            fallback={
              <RouteLoader
                routePath={location.pathname}
                band={band}
                soundEnabled={Boolean(settings?.soundEnabled)}
              />
            }
          >
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout onOpenAskDex={() => setAskDexOpen(true)} />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/journey" element={<JourneyPage />} />
                <Route path="/lesson/:lessonId" element={<LessonPage />} />
                <Route path="/practice" element={<PracticePage />} />
                <Route path="/quests" element={<QuestsPage />} />
                <Route path="/store" element={<StorePage />} />
                <Route path="/leaderboard" element={<LeaderboardPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/friends" element={<FriendsPage />} />
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/ai-tutor" element={<AiTutorPage />} />
                <Route path="/parent" element={<ParentDashboardPage />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>

      <LevelUpModal event={levelUpEvent} onClose={dismissLevelUp} />

      <AchievementUnlockModal
        achievement={achievementPopup}
        onClose={dismissAchievementPopup}
      />

      {askDexOpen && <AskDexDrawer onClose={() => setAskDexOpen(false)} />}

      <AnimatePresence>
        {transitionRoute && (
          <RouteLoader
            key={transitionRoute}
            overlay
            routePath={transitionRoute}
            band={band}
            soundEnabled={Boolean(settings?.soundEnabled)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 right-4 z-50 flex max-w-sm items-center gap-2.5 rounded-2xl border-2 border-indigo-200 bg-white px-4 py-3 font-heading text-xs font-bold text-indigo-950 shadow-2xl lg:bottom-5 lg:right-5"
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-teal-500 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <GameProvider>
          <DextroRouterShell />
        </GameProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
