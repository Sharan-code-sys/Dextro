import { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock,
  Flag,
  Lock,
  ShieldCheck,
  Target,
  Unlock,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { AI_DAILY_CREDITS, GRADE_BANDS } from '../data/levels';
import { ALL_PLAYABLE_NODES } from '../data/lessons';
import { LEARNING_WORLDS } from '../data/worlds';
import { WeeklyXpBarChart } from '../components/charts/ProgressCharts';
import GameButton from '../components/common/GameButton';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

function ParentDashboardContent({ user }) {
  const {
    xp,
    streak,
    completedLessons,
    progressMetrics,
    parentControls,
    updateParentControls,
    reportedAiIds = [],
    tutorMessages = [],
    resolveReportedAi,
    weeklyProgress = [],
    weeklyStudyMinutes = 0,
    accuracyStats = { avgAccuracy: null, hasData: false },
  } = useGame();

  const [pinInput, setPinInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [pinSaveStatus, setPinSaveStatus] = useState('');

  const activePin = parentControls.pin || '1234';

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput.trim() === activePin) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError(
        activePin === '1234'
          ? 'Incorrect Parent PIN. Prototype demo PIN is 1234.'
          : 'Incorrect Parent PIN. Please check your updated 4-digit PIN.'
      );
    }
  };

  const handleSavePin = (e) => {
    e.preventDefault();
    const cleaned = newPinInput.trim();
    if (!/^\d{4}$/.test(cleaned)) {
      setPinSaveStatus('Please enter exactly 4 numeric digits.');
      return;
    }
    updateParentControls({ pin: cleaned });
    setNewPinInput('');
    setPinSaveStatus('Parent PIN updated!');
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md rounded-[32px] border-2 border-indigo-200 bg-white p-7 text-center shadow-xl">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
          <Lock className="h-7 w-7" />
        </span>
        <h1 className="mt-4 font-heading text-2xl font-extrabold text-indigo-950">
          Parent &amp; Guardian Gate
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter Parent PIN to inspect {user?.displayName}&apos;s weekly progress, weak topics, and safety controls.
        </p>
        <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900">
          {activePin === '1234' ? (
            <>
              Demo PIN for evaluation: <code>1234</code>
            </>
          ) : (
            'Custom 4-digit Parent PIN active'
          )}
        </p>

        <form onSubmit={handleUnlock} className="mt-5 space-y-3">
          <input
            id="parent-pin-input"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Enter 4-digit PIN (1234)"
            aria-label="Parent PIN"
            aria-invalid={Boolean(pinError)}
            aria-describedby={pinError ? 'parent-pin-error' : undefined}
            className="min-h-[46px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 px-4 text-center font-heading text-lg font-extrabold tracking-widest text-indigo-950 focus:border-indigo-500 focus:outline-none"
          />
          {pinError && (
            <p id="parent-pin-error" className="text-xs font-bold text-rose-600" role="alert">
              {pinError}
            </p>
          )}
          <GameButton type="submit" variant="primary" size="lg" className="w-full">
            <Unlock className="h-4 w-4" />
            UNLOCK PARENT DASHBOARD
          </GameButton>
        </form>
      </div>
    );
  }

  const bandMeta = GRADE_BANDS[user?.band || 'foundation'] || GRADE_BANDS.foundation;
  const lessonVals = Object.entries(completedLessons);
  const completedWorlds = LEARNING_WORLDS.filter((w) => {
    const lastNode = w.nodes[w.nodes.length - 1];
    return Boolean(lastNode && completedLessons[lastNode.id]);
  }).length;

  // Identify chapters needing revision (lowest accuracy < 85%)
  const weakAreas = lessonVals
    .filter(([, meta]) => Number(meta.accuracy) < 85)
    .map(([id, meta]) => {
      const node = ALL_PLAYABLE_NODES.find((n) => n.id === id);
      return {
        title: node?.title || id,
        subject: node?.subject || 'Core Topic',
        accuracy: meta.accuracy,
      };
    });

  return (
    <div className="space-y-6">
      <div className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 font-heading text-xs font-extrabold text-teal-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              Parent Insights &amp; Safety Controls
            </span>
            <h1 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
              Parent Dashboard — {user?.displayName} ({bandMeta.label})
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Verified Consent: {user?.parentEmail || 'parent.demo@dextro.edu'} · Weekly Digest Enabled (Demo)
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setUnlocked(false);
              setPinInput('');
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-4 font-heading text-xs font-bold text-indigo-900"
          >
            <Lock className="h-3.5 w-3.5" />
            Lock Gate
          </button>
        </div>
      </div>

      <FoundationSectionBuddy
        band={user?.band || 'foundation'}
        castIndex={1}
        variant="lavender"
        compact
      />

      {/* Overview Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-5 shadow-md">
          <Clock className="h-6 w-6 text-indigo-600" />
          <p className="dx-tabular mt-2 font-heading text-2xl font-extrabold text-indigo-950">
            {weeklyStudyMinutes} mins
          </p>
          <p className="text-xs text-slate-500">Weekly Tracked Study Time</p>
        </div>

        <div className="dx-surface-card rounded-3xl border border-teal-100 bg-white p-5 shadow-md">
          <CheckCircle2 className="h-6 w-6 text-teal-600" />
          <p className="dx-tabular mt-2 font-heading text-2xl font-extrabold text-indigo-950">
            {completedWorlds} / {LEARNING_WORLDS.length}
          </p>
          <p className="text-xs text-slate-500">
            Worlds Completed ({progressMetrics.completedLessonsTotal} nodes)
          </p>
        </div>

        <div className="dx-surface-card rounded-3xl border border-purple-100 bg-white p-5 shadow-md">
          <Target className="h-6 w-6 text-purple-600" />
          <p className="dx-tabular mt-2 font-heading text-2xl font-extrabold text-indigo-950">
            {accuracyStats.hasData ? `${accuracyStats.avgAccuracy}%` : '—'}
          </p>
          <p className="text-xs text-slate-500">
            {accuracyStats.hasData ? 'Average Quiz Accuracy' : 'Average Accuracy (No data yet)'}
          </p>
        </div>

        <div className="dx-surface-card rounded-3xl border border-amber-100 bg-white p-5 shadow-md">
          <BarChart3 className="h-6 w-6 text-amber-600" />
          <p className="dx-tabular mt-2 font-heading text-2xl font-extrabold text-indigo-950">
            {xp} XP · {streak}d
          </p>
          <p className="text-xs text-slate-500">Academic XP &amp; Streak</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Weekly Report + Weak Topics */}
        <section className="dx-surface-card space-y-5 rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <div>
            <h2 className="font-heading text-lg font-extrabold text-indigo-950">
              Weekly Learning Activity
            </h2>
            <p className="mb-3 text-xs text-slate-500">
              Consistent short sessions outperform cramming across all grades.
            </p>
            <WeeklyXpBarChart data={weeklyProgress} />
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <h3 className="flex items-center gap-1.5 font-heading text-sm font-extrabold text-amber-950">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
              Topics Needing Light Review
            </h3>
            {lessonVals.length === 0 ? (
              <p className="mt-1.5 text-xs text-amber-900">
                No completed lessons recorded yet — weekly review topics will appear once lessons begin.
              </p>
            ) : weakAreas.length > 0 ? (
              <ul className="mt-2 space-y-1.5 text-xs font-semibold text-amber-900">
                {weakAreas.map((w) => (
                  <li key={w.title}>
                    • {w.title} ({w.subject}) — {w.accuracy}% first-try accuracy
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5 text-xs text-amber-900">
                No struggling topics detected yet! Keep encouraging regular practice and AI concept checks.
              </p>
            )}
          </div>

          {reportedAiIds.length > 0 && (
            <div className="space-y-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900">
              <p className="font-heading font-extrabold text-rose-800">
                <Flag className="mr-1 inline h-4 w-4" />
                {reportedAiIds.length} Flagged AI Tutor Answer{reportedAiIds.length === 1 ? '' : 's'}
              </p>
              <div className="space-y-2">
                {reportedAiIds.map((msgId) => {
                  const found = tutorMessages.find((m) => m.id === msgId);
                  return (
                    <div
                      key={msgId}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-white p-2.5 text-indigo-950"
                    >
                      <span className="max-w-md text-xs">
                        {found?.text || `Message ID: ${msgId}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => resolveReportedAi(msgId)}
                        className="rounded-full bg-teal-600 px-3 py-1 font-heading text-[11px] font-bold text-white hover:bg-teal-700"
                      >
                        Mark Reviewed
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Parent Control Toggles */}
        <section className="dx-surface-card space-y-4 rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg lg:col-span-6">
          <h2 className="font-heading text-lg font-extrabold text-indigo-950">
            Safety &amp; Feature Controls
          </h2>
          <p className="text-xs text-slate-500">
            Changes apply immediately across the student dashboard, leaderboard, store, and AI tutor.
          </p>

          {[
            {
              key: 'leaderboardEnabled',
              title: 'Show Cohort Leaderboard',
              desc: 'Allow viewing same-band peer XP rankings.',
              val: parentControls.leaderboardEnabled,
            },
            {
              key: 'friendsEnabled',
              title: 'Enable Study Friends & Invites',
              desc: 'Allow preset streak high-fives and XP sprint invites.',
              val: parentControls.friendsEnabled,
            },
            {
              key: 'aiEnabled',
              title: 'Enable Dex AI Study Tutor',
              desc: `Allow step-by-step simulated tutoring (${AI_DAILY_CREDITS} daily credits cap).`,
              val: parentControls.aiEnabled,
            },
          ].map((ctrl) => (
            <div
              key={ctrl.key}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div>
                <p className="font-heading text-sm font-bold text-indigo-950">
                  {ctrl.title}
                </p>
                <p className="text-xs text-slate-500">{ctrl.desc}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={ctrl.val}
                aria-label={ctrl.title}
                onClick={() => updateParentControls({ [ctrl.key]: !ctrl.val })}
                className={`min-h-[36px] min-w-[74px] rounded-full px-3 font-heading text-xs font-extrabold transition ${ctrl.val
                    ? 'bg-teal-600 text-white shadow'
                    : 'bg-slate-200 text-slate-600'
                  }`}
              >
                {ctrl.val ? 'ON' : 'OFF'}
              </button>
            </div>
          ))}

          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
            <label
              htmlFor="parent-spend-cap"
              className="block font-heading text-sm font-bold text-indigo-950"
            >
              Store Item Max Price Limit:{' '}
              <span className="text-teal-700">
                {parentControls.storeSpendingLimit} DEX Coins
              </span>
            </label>
            <input
              id="parent-spend-cap"
              type="range"
              min={25}
              max={500}
              step={25}
              value={parentControls.storeSpendingLimit}
              aria-valuetext={`${parentControls.storeSpendingLimit} DEX Coins maximum item price`}
              onChange={(e) =>
                updateParentControls({ storeSpendingLimit: Number(e.target.value) })
              }
              className="mt-2 w-full accent-indigo-600"
            />
          </div>

          <form
            onSubmit={handleSavePin}
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
          >
            <label
              htmlFor="parent-pin-edit"
              className="block font-heading text-sm font-bold text-indigo-950"
            >
              Change Parent Gate PIN (4 Digits)
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Current PIN applies strictly to this learner account&apos;s Parent Gate.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <input
                id="parent-pin-edit"
                type="password"
                inputMode="numeric"
                maxLength={4}
                autoComplete="new-password"
                value={newPinInput}
                onChange={(e) => setNewPinInput(e.target.value)}
                placeholder="New 4-digit PIN"
                className="min-h-[40px] w-40 rounded-xl border-2 border-indigo-100 bg-white px-3 text-sm font-bold tracking-widest text-indigo-950 focus:border-indigo-500 focus:outline-none"
              />
              <GameButton type="submit" variant="primary" size="sm">
                Update PIN
              </GameButton>
              {pinSaveStatus && (
                <span
                  role="status"
                  className={`text-xs font-bold ${pinSaveStatus.includes('updated') ? 'text-teal-700' : 'text-rose-600'
                    }`}
                >
                  {pinSaveStatus}
                </span>
              )}
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

function ParentDashboardPage() {
  const { user } = useAuth();
  return <ParentDashboardContent key={user?.id || 'guest'} user={user} />;
}

export default ParentDashboardPage;
