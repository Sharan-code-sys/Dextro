import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CalendarClock,
  Check,
  Eye,
  LogOut,
  Moon,
  Music,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sun,
  Type,
  Users,
  Volume2,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { GRADE_BANDS } from '../data/levels';
import GameButton from '../components/common/GameButton';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

const AVATAR_PRESETS = [
  { id: 'indigo', label: 'Electric Indigo', cls: 'from-indigo-600 to-purple-600' },
  { id: 'teal', label: 'Aqua Teal', cls: 'from-teal-500 to-cyan-500' },
  { id: 'gold', label: 'Sunshine Gold', cls: 'from-amber-400 to-orange-500' },
  { id: 'coral', label: 'Coral Pink', cls: 'from-rose-500 to-pink-500' },
];

function SettingsPageContent({ user, updateProfileInfo, logout }) {
  const {
    settings,
    updateSettings,
    dailyGoalXp,
    equipped,
    currentDayKey,
    dayOffset,
    simulateNextDay,
    resetDemo,
  } = useGame();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [classNum, setClassNum] = useState(user?.classNum || 5);
  const [savedFlag, setSavedFlag] = useState(false);
  const [defaultsRestoredFlag, setDefaultsRestoredFlag] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const savedTimerRef = useRef(null);
  const restoredTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current !== null) {
        window.clearTimeout(savedTimerRef.current);
        savedTimerRef.current = null;
      }
      if (restoredTimerRef.current !== null) {
        window.clearTimeout(restoredTimerRef.current);
        restoredTimerRef.current = null;
      }
    };
  }, []);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfileInfo({
      displayName: displayName.trim() || user?.displayName || 'Explorer',
      classNum: Number(classNum),
    });
    setSavedFlag(true);
    if (savedTimerRef.current !== null) {
      window.clearTimeout(savedTimerRef.current);
    }
    savedTimerRef.current = window.setTimeout(() => {
      savedTimerRef.current = null;
      setSavedFlag(false);
    }, 2200);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const currentBandMeta = GRADE_BANDS[user?.band || 'foundation'] || GRADE_BANDS.foundation;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="dx-surface-card dx-band-banner p-6 shadow-md">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 font-heading text-xs font-bold text-white shadow-2xs">
          <Settings className="h-3.5 w-3.5 text-yellow-300" />
          Account, Theme, Privacy &amp; Accessibility
        </span>
        <h1 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
          DEXTRO Settings
        </h1>
      </div>

      <FoundationSectionBuddy
        band={user?.band || 'foundation'}
        castIndex={2}
        variant="mint"
        compact
      />

      {/* Account & Class Selection */}
      <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg">
        <h2 className="font-heading text-lg font-extrabold text-indigo-950">
          Account Information &amp; Grade Band
        </h2>

        <form onSubmit={handleSaveProfile} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="set-name"
              className="mb-1 block font-heading text-xs font-bold text-indigo-950"
            >
              Display Name
            </label>
            <input
              id="set-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="min-h-[44px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 px-4 text-sm text-indigo-950 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="set-class"
              className="mb-1 block font-heading text-xs font-bold text-indigo-950"
            >
              Class (1–12) · Active Band: {currentBandMeta.label}
            </label>
            <select
              id="set-class"
              value={classNum}
              onChange={(e) => setClassNum(Number(e.target.value))}
              className="min-h-[44px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 px-4 text-sm font-bold text-indigo-950 focus:border-indigo-500 focus:outline-none"
            >
              {Array.from({ length: 12 }, (_, idx) => idx + 1).map((c) => {
                const bandName = c <= 7 ? 'Foundation' : c <= 10 ? 'Explorer' : 'Achiever';
                return (
                  <option key={c} value={c}>
                    Class {c} · {bandName}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="set-goal"
              className="mb-1 block font-heading text-xs font-bold text-indigo-950"
            >
              Daily XP Goal: <span className="dx-tabular text-teal-700">{dailyGoalXp} XP</span>
            </label>
            <input
              id="set-goal"
              type="range"
              min={50}
              max={300}
              step={25}
              value={dailyGoalXp}
              aria-valuetext={`${dailyGoalXp} XP daily goal`}
              onChange={(e) => updateSettings({ dailyGoalXp: Number(e.target.value) })}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <GameButton type="submit" variant="primary" size="md">
              {savedFlag ? (
                <>
                  <Check className="h-4 w-4" />
                  Profile Saved!
                </>
              ) : (
                'Save Account Changes'
              )}
            </GameButton>
            {savedFlag && (
              <span role="status" className="font-heading text-xs font-bold text-teal-700">
                Account profile updated for {displayName.trim() || user?.displayName || 'Explorer'}.
              </span>
            )}
            <span className="text-xs text-slate-500">
              Demo Email: <strong>{user?.email || ''}</strong>
            </span>
          </div>
        </form>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="mb-2.5 font-heading text-xs font-bold text-indigo-950">
            Active Avatar Gradient: {equipped.skin}
          </p>
          <div className="flex flex-wrap gap-3">
            {AVATAR_PRESETS.map((preset) => (
              <span
                key={preset.id}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700"
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-gradient-to-br ${preset.cls}`}
                />
                {preset.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Sound, Privacy, Theme & Accessibility */}
      <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-lg font-extrabold text-indigo-950">
            Preferences, Privacy &amp; Accessibility
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {defaultsRestoredFlag && (
              <span role="status" className="font-heading text-xs font-bold text-teal-700">
                Default preferences restored!
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                updateSettings({
                  largerText: false,
                  dyslexiaFont: false,
                  reducedMotion: false,
                  highContrast: false,
                  soundEnabled: true,
                  musicEnabled: true,
                  remindersEnabled: true,
                  leaderboardVisible: true,
                  friendsEnabled: true,
                  themeMode: 'light',
                });
                setDefaultsRestoredFlag(true);
                if (restoredTimerRef.current !== null) {
                  window.clearTimeout(restoredTimerRef.current);
                }
                restoredTimerRef.current = window.setTimeout(() => {
                  restoredTimerRef.current = null;
                  setDefaultsRestoredFlag(false);
                }, 2200);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 font-heading text-xs font-bold text-indigo-800 hover:bg-indigo-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restore Defaults
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {[
            {
              key: 'largerText',
              label: 'Larger Text Size',
              desc: 'Increases base typography scale for comfortable reading across all screens.',
              icon: Type,
              value: Boolean(settings.largerText),
            },
            {
              key: 'dyslexiaFont',
              label: 'Dyslexia-Friendly Font (Lexend)',
              desc: 'Switches interface typography to Lexend with generous letter spacing.',
              icon: Type,
              value: Boolean(settings.dyslexiaFont),
            },
            {
              key: 'reducedMotion',
              label: 'Reduced Motion Accessibility',
              desc: 'Minimizes bouncing, falling coins, and celebratory animations.',
              icon: Eye,
              value: Boolean(settings.reducedMotion),
            },
            {
              key: 'highContrast',
              label: 'Enhanced Contrast Mode',
              desc: 'Slightly boosts contrast for clear visual separation.',
              icon: Eye,
              value: Boolean(settings.highContrast),
            },
            {
              key: 'soundEnabled',
              label: 'Sound Effects (Quiz & Coin Chimes)',
              desc: 'Plays gentle Web Audio chimes on right answers and rewards.',
              icon: Volume2,
              value: Boolean(settings.soundEnabled),
            },
            {
              key: 'musicEnabled',
              label: 'Background Focus Ambience (Silent in v1)',
              desc: 'Saved preference toggle — prototype audio stays muted during navigation.',
              icon: Music,
              value: Boolean(settings.musicEnabled),
            },
            {
              key: 'remindersEnabled',
              label: 'Daily Streak & Quest Reminders',
              desc: 'Keep notification alerts active in Notifications Centre.',
              icon: Bell,
              value: Boolean(settings.remindersEnabled),
            },
            {
              key: 'leaderboardVisible',
              label: 'Privacy: Show Leaderboard',
              desc: 'Turn off anytime if you prefer learning without peer rankings.',
              icon: Users,
              value: Boolean(settings.leaderboardVisible),
            },
            {
              key: 'friendsEnabled',
              label: 'Privacy: Show Friends & Challenges',
              desc: 'Control whether Study Friends and challenge invites appear.',
              icon: Users,
              value: Boolean(settings.friendsEnabled),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.key}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 text-indigo-600" />
                  <div>
                    <p className="font-heading text-sm font-bold text-indigo-950">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={item.value}
                  aria-label={item.label}
                  onClick={() => {
                    const nextVal = !item.value;
                    updateSettings({ [item.key]: nextVal });
                  }}
                  className={`min-h-[36px] min-w-[74px] rounded-full px-3 font-heading text-xs font-extrabold transition ${item.value
                      ? 'bg-teal-600 text-white shadow'
                      : 'bg-slate-200 text-slate-600'
                    }`}
                >
                  {item.value ? 'ON' : 'OFF'}
                </button>
              </div>
            );
          })}

          {/* Light / Dark Theme */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-start gap-3">
              {settings.themeMode === 'dark' ? (
                <Moon className="mt-0.5 h-5 w-5 text-indigo-600" />
              ) : (
                <Sun className="mt-0.5 h-5 w-5 text-amber-500" />
              )}
              <div>
                <p className="font-heading text-sm font-bold text-indigo-950">
                  Color Theme Mode
                </p>
                <p className="text-xs text-slate-500">
                  Switch between playful Light mode and focused Dark mode (especially recommended for Achiever).
                </p>
              </div>
            </div>

            <div className="inline-flex rounded-full border border-indigo-200 bg-white p-1" role="group" aria-label="Color theme mode">
              <button
                type="button"
                aria-pressed={settings.themeMode === 'light'}
                onClick={() => updateSettings({ themeMode: 'light' })}
                className={`rounded-full px-3.5 py-1 font-heading text-xs font-bold ${settings.themeMode === 'light'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600'
                  }`}
              >
                Light
              </button>
              <button
                type="button"
                aria-pressed={settings.themeMode === 'dark'}
                onClick={() => updateSettings({ themeMode: 'dark' })}
                className={`rounded-full px-3.5 py-1 font-heading text-xs font-bold ${settings.themeMode === 'dark'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600'
                  }`}
              >
                Dark
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* QA Simulation, Privacy & Logout */}
      <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg">
        <div className="flex items-start gap-3 rounded-2xl border border-teal-200 bg-teal-50 p-4 text-xs leading-relaxed text-teal-950">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
          <div>
            <strong className="font-heading">Privacy &amp; Prototype Safety:</strong>{' '}
            All progress, coins, quests, and settings live locally in <code>localStorage</code> with zero external data transmission. Current simulated day key: <strong>{currentDayKey}</strong> (Offset: +{dayOffset} days).
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <GameButton variant="teal" size="md" onClick={simulateNextDay}>
            <CalendarClock className="h-4 w-4" />
            Simulate Next Day (Dev QA)
          </GameButton>
          {!confirmReset ? (
            <GameButton variant="outline" size="md" onClick={() => setConfirmReset(true)}>
              <RotateCcw className="h-4 w-4" />
              Reset Demo Progress
            </GameButton>
          ) : (
            <div
              role="region"
              aria-label="Confirm demo progress reset"
              className="flex flex-wrap items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2"
            >
              <span className="font-heading text-xs font-bold text-rose-900">
                Reset XP, coins &amp; lessons for this account?
              </span>
              <GameButton
                variant="coral"
                size="sm"
                onClick={() => {
                  resetDemo();
                  setConfirmReset(false);
                }}
              >
                Confirm Reset
              </GameButton>
              <GameButton variant="outline" size="sm" onClick={() => setConfirmReset(false)}>
                Cancel
              </GameButton>
            </div>
          )}
          <GameButton variant="coral" size="md" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Logout to Sign-In Page
          </GameButton>
        </div>
      </section>
    </div>
  );
}

function SettingsPage() {
  const { user, updateProfileInfo, logout } = useAuth();
  return (
    <SettingsPageContent
      key={user?.id || 'guest'}
      user={user}
      updateProfileInfo={updateProfileInfo}
      logout={logout}
    />
  );
}

export default SettingsPage;
