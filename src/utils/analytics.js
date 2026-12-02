import { DEMO_LEADERBOARD_USERS } from '../data/demoUsers';
import { AI_DAILY_CREDITS, GRADE_BANDS } from '../data/levels';
import { QUEST_DEFINITIONS } from '../data/quests';
import { ALL_JOURNEY_NODES, LEARNING_WORLDS } from '../data/worlds';
import { SUBJECT_LIBRARY_MODULES } from '../data/subjectModules';
import { daysBetweenDayKeys, getLocalDayKey, getMondayWeekKey } from './dates';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MAX_DAILY_LOG_ENTRIES = 42;
const MAX_WEEKLY_HISTORY_ENTRIES = 12;

function toNonNegNumber(value, fallback = 0) {
  const num = Number(value);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

export function isValidDayKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(y, m - 1, d, 0, 0, 0, 0);
  return (
    dt.getFullYear() === y &&
    dt.getMonth() === m - 1 &&
    dt.getDate() === d
  );
}

export function isValidWeekKey(value) {
  return (
    typeof value === 'string' &&
    value.startsWith('week-') &&
    isValidDayKey(value.slice(5))
  );
}

export function parseDayKeyToDate(dayKey) {
  if (!isValidDayKey(dayKey)) return null;
  const [y, m, d] = dayKey.split('-').map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

export function formatDateToDayKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function shiftDayKey(dayKey, deltaDays = 0) {
  const dt = parseDayKeyToDate(dayKey);
  if (!dt) return dayKey;
  dt.setDate(dt.getDate() + deltaDays);
  return formatDateToDayKey(dt);
}

export function getMondayWeekKeyFromDayKey(dayKey) {
  const dt = parseDayKeyToDate(dayKey);
  if (!dt) return '';
  const dow = dt.getDay();
  const diffToMonday = dow === 0 ? -6 : 1 - dow;
  dt.setDate(dt.getDate() + diffToMonday);
  return `week-${formatDateToDayKey(dt)}`;
}

export function parseNodeDurationMinutes(durationText) {
  if (typeof durationText === 'number' && Number.isFinite(durationText) && durationText > 0) {
    return Math.round(durationText);
  }
  if (typeof durationText !== 'string') return 0;
  const match = durationText.match(/(\d+(?:\.\d+)?)/);
  if (!match) return 0;
  const parsed = Number(match[1]);
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0;
}

export function getNodeStudyMinutes(lessonId, durationOverride) {
  const explicit = Number(durationOverride);
  if (Number.isFinite(explicit) && explicit > 0) {
    return Math.round(explicit);
  }
  const node =
    ALL_JOURNEY_NODES.find((n) => n.id === lessonId) ||
    SUBJECT_LIBRARY_MODULES.find((m) => m.id === lessonId);
  const parsed = parseNodeDurationMinutes(node?.duration);
  return parsed > 0 ? parsed : 5;
}

export function sanitizeDailyActivityLog(rawLog) {
  if (!rawLog || typeof rawLog !== 'object' || Array.isArray(rawLog)) {
    return {};
  }
  const validKeys = Object.keys(rawLog)
    .filter((k) => isValidDayKey(k))
    .sort()
    .slice(-MAX_DAILY_LOG_ENTRIES);

  const out = {};
  for (const key of validKeys) {
    const entry = rawLog[key];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    out[key] = {
      xp: toNonNegNumber(entry.xp, 0),
      mins: toNonNegNumber(entry.mins, 0),
      lessons: toNonNegNumber(entry.lessons, 0),
      practice: toNonNegNumber(entry.practice, 0),
    };
  }
  return out;
}

export function sanitizeWeeklyXpHistory(rawHistory) {
  if (!rawHistory || typeof rawHistory !== 'object' || Array.isArray(rawHistory)) {
    return {};
  }
  const validKeys = Object.keys(rawHistory)
    .filter((k) => isValidWeekKey(k))
    .sort()
    .slice(-MAX_WEEKLY_HISTORY_ENTRIES);

  const out = {};
  for (const key of validKeys) {
    out[key] = toNonNegNumber(rawHistory[key], 0);
  }
  return out;
}

export function recordDailyActivityEntry(prevLog, dayKey, { xp = 0, mins = 0, lessons = 0, practice = 0 } = {}) {
  const safeLog = sanitizeDailyActivityLog(prevLog);
  if (!isValidDayKey(dayKey)) return safeLog;

  const existing = safeLog[dayKey] || { xp: 0, mins: 0, lessons: 0, practice: 0 };
  const merged = {
    ...safeLog,
    [dayKey]: {
      xp: existing.xp + toNonNegNumber(xp, 0),
      mins: existing.mins + toNonNegNumber(mins, 0),
      lessons: existing.lessons + toNonNegNumber(lessons, 0),
      practice: existing.practice + toNonNegNumber(practice, 0),
    },
  };
  return sanitizeDailyActivityLog(merged);
}

export function syncWeeklyXpHistoryEntry(prevHistory, dailyLog, weekKey) {
  const safeHistory = sanitizeWeeklyXpHistory(prevHistory);
  if (!isValidWeekKey(weekKey)) return safeHistory;

  const safeLog = sanitizeDailyActivityLog(dailyLog);
  let weekSum = 0;
  let foundInLog = false;
  for (const [dk, entry] of Object.entries(safeLog)) {
    if (getMondayWeekKeyFromDayKey(dk) === weekKey) {
      foundInLog = true;
      weekSum += toNonNegNumber(entry?.xp, 0);
    }
  }

  if (!foundInLog && Object.prototype.hasOwnProperty.call(safeHistory, weekKey)) {
    return safeHistory;
  }

  return sanitizeWeeklyXpHistory({
    ...safeHistory,
    [weekKey]: foundInLog ? weekSum : (safeHistory[weekKey] || 0),
  });
}

/**
 * Safely backfills dailyActivityLog, weeklyXpHistory, and weeklyCompletedLessonIds from
 * real saved timestamps/records without fabricating historical minutes, dates, or XP.
 */
export function backfillActivityFromSavedRecords({
  rawData,
  completedLessons = {},
  practiceHistory = [],
  currentDayKey,
  currentWeekKey,
  sessionXp = 0,
}) {
  const hasSavedDailyLog =
    Boolean(rawData?.dailyActivityLog) &&
    typeof rawData.dailyActivityLog === 'object' &&
    !Array.isArray(rawData.dailyActivityLog);

  let dailyActivityLog = {};

  if (hasSavedDailyLog) {
    dailyActivityLog = sanitizeDailyActivityLog(rawData.dailyActivityLog);
  } else {
    // Only reconstruct from genuine timestamps & saved values (never invent historical mins/XP)
    for (const item of Array.isArray(practiceHistory) ? practiceHistory : []) {
      if (!item || !isValidDayKey(item.when)) continue;
      dailyActivityLog = recordDailyActivityEntry(dailyActivityLog, item.when, {
        xp: toNonNegNumber(item.xp, 0),
        mins: toNonNegNumber(item.mins, 0),
        practice: 1,
      });
    }

    for (const [, record] of Object.entries(completedLessons || {})) {
      if (!record || !isValidDayKey(record.completedAt)) continue;
      dailyActivityLog = recordDailyActivityEntry(dailyActivityLog, record.completedAt, {
        xp: toNonNegNumber(record.xpEarned, 0),
        mins: toNonNegNumber(record.durationMins, 0),
        lessons: 1,
      });
    }

    if (
      isValidDayKey(currentDayKey) &&
      rawData?.currentDayKey === currentDayKey &&
      toNonNegNumber(sessionXp, 0) > 0
    ) {
      const existingToday = dailyActivityLog[currentDayKey] || { xp: 0, mins: 0, lessons: 0, practice: 0 };
      if (existingToday.xp < toNonNegNumber(sessionXp, 0)) {
        dailyActivityLog = sanitizeDailyActivityLog({
          ...dailyActivityLog,
          [currentDayKey]: {
            ...existingToday,
            xp: toNonNegNumber(sessionXp, 0),
          },
        });
      }
    }
  }

  let weeklyCompletedLessonIds = [];
  if (Array.isArray(rawData?.weeklyCompletedLessonIds)) {
    const seen = new Set();
    for (const id of rawData.weeklyCompletedLessonIds) {
      if (typeof id === 'string' && id.trim() && !seen.has(id)) {
        seen.add(id);
        weeklyCompletedLessonIds.push(id);
      }
    }
  } else if (isValidWeekKey(currentWeekKey)) {
    const seen = new Set();
    for (const [lessonId, record] of Object.entries(completedLessons || {})) {
      if (!record || !isValidDayKey(record.completedAt)) continue;
      if (getMondayWeekKeyFromDayKey(record.completedAt) === currentWeekKey && !seen.has(lessonId)) {
        seen.add(lessonId);
        weeklyCompletedLessonIds.push(lessonId);
      }
    }
  }

  const hasSavedWeeklyHistory =
    Boolean(rawData?.weeklyXpHistory) &&
    typeof rawData.weeklyXpHistory === 'object' &&
    !Array.isArray(rawData.weeklyXpHistory);

  let weeklyXpHistory = hasSavedWeeklyHistory
    ? sanitizeWeeklyXpHistory(rawData.weeklyXpHistory)
    : {};

  const weeksFromLog = new Set();
  for (const dk of Object.keys(dailyActivityLog)) {
    const wk = getMondayWeekKeyFromDayKey(dk);
    if (wk) weeksFromLog.add(wk);
  }
  if (isValidWeekKey(currentWeekKey)) {
    weeksFromLog.add(currentWeekKey);
  }
  for (const wk of weeksFromLog) {
    weeklyXpHistory = syncWeeklyXpHistoryEntry(weeklyXpHistory, dailyActivityLog, wk);
  }

  return {
    dailyActivityLog,
    weeklyXpHistory,
    weeklyCompletedLessonIds,
    weeklyLessons: weeklyCompletedLessonIds.length,
  };
}

/**
 * Reconciles daily and weekly state transitions for both real local midnight changes
 * and explicit QA day simulations without resetting same-day progress.
 */
export function reconcileCalendarRollover(state, targetDayOffset, options = { isSimulated: false }) {
  if (!state) return state;

  const currentOffset = Number.isFinite(Number(state.dayOffset)) ? Number(state.dayOffset) : 0;
  const nextOffset = Number.isFinite(Number(targetDayOffset)) ? Number(targetDayOffset) : currentOffset;
  const targetDayKey = getLocalDayKey(nextOffset);
  const targetWeekKey = getMondayWeekKey(nextOffset);

  const deltaDays = isValidDayKey(state.currentDayKey)
    ? daysBetweenDayKeys(state.currentDayKey, targetDayKey)
    : 0;

  // Same local day (or clock skewed backwards): keep all daily & weekly progress intact
  if (!options.isSimulated && deltaDays <= 0) {
    return state;
  }
  if (options.isSimulated && deltaDays <= 0 && targetDayKey === state.currentDayKey) {
    return state;
  }

  const dayChanged = targetDayKey !== state.currentDayKey;
  const weekChanged = targetWeekKey !== state.currentWeekKey;
  if (!dayChanged && !weekChanged) {
    return state;
  }

  let nextStreak = toNonNegNumber(state.streak, 0);
  let nextLongestStreak = Math.max(toNonNegNumber(state.longestStreak, 0), nextStreak);
  let nextBrokenStreak = toNonNegNumber(state.brokenStreak, 0);
  let nextFreezes = toNonNegNumber(state.freeStreakFreezes, 0);
  let nextFrozenHistory = Array.isArray(state.streakFrozenHistory)
    ? [...state.streakFrozenHistory]
    : [];
  let freezeProtected = false;

  if (isValidDayKey(state.lastActiveDayKey) && nextStreak > 0) {
    const gapFromLastActive = daysBetweenDayKeys(state.lastActiveDayKey, targetDayKey);
    if (gapFromLastActive > 1) {
      const missedCount = Math.min(365, gapFromLastActive - 1);
      for (let i = 1; i <= missedCount; i += 1) {
        const missedKey = shiftDayKey(state.lastActiveDayKey, i);
        if (nextFrozenHistory.includes(missedKey)) {
          continue;
        }
        if (nextFreezes > 0) {
          nextFreezes -= 1;
          nextFrozenHistory = [...nextFrozenHistory, missedKey].slice(-MAX_DAILY_LOG_ENTRIES);
          freezeProtected = true;
        } else {
          if (nextStreak >= 2) {
            nextBrokenStreak = Math.max(nextBrokenStreak, nextStreak);
          }
          nextStreak = 0;
          break;
        }
      }
    }
  }

  const questPeriodMap = new Map(QUEST_DEFINITIONS.map((q) => [q.id, q.period]));
  const prevClaimed = Array.isArray(state.claimedQuestIds) ? state.claimedQuestIds : [];
  const nextClaimed = prevClaimed.filter((qid) => {
    const period = questPeriodMap.get(qid);
    if (period === 'bonus') return true;
    if (period === 'weekly') return !weekChanged;
    if (period === 'daily') return !dayChanged;
    return false;
  });

  const safeLog = sanitizeDailyActivityLog(state.dailyActivityLog);
  let nextWeeklyHistory = sanitizeWeeklyXpHistory(state.weeklyXpHistory);
  if (isValidWeekKey(state.currentWeekKey)) {
    nextWeeklyHistory = syncWeeklyXpHistoryEntry(nextWeeklyHistory, safeLog, state.currentWeekKey);
  }
  if (isValidWeekKey(targetWeekKey)) {
    nextWeeklyHistory = syncWeeklyXpHistoryEntry(nextWeeklyHistory, safeLog, targetWeekKey);
  }

  const nowMs = Date.now();
  const prevModes = Array.isArray(state.completedPracticeModes) ? state.completedPracticeModes : [];
  const prevCooldown = state.practiceCooldownUntil ?? null;
  const cooldownExpired = Boolean(prevCooldown && nowMs >= prevCooldown);

  const nextCompletedPracticeModes =
    options.isSimulated || cooldownExpired ? [] : prevModes;
  const nextPracticeCooldownUntil =
    options.isSimulated || cooldownExpired ? null : prevCooldown;

  const missedAnyDay =
    isValidDayKey(state.lastActiveDayKey) &&
    daysBetweenDayKeys(state.lastActiveDayKey, targetDayKey) > 1;

  let simNote = `Simulated next day (${targetDayKey}). Daily quests & 5 AI credits reset!`;
  if (missedAnyDay && freezeProtected && nextStreak > 0) {
    simNote = `Next day (${targetDayKey}): Streak Freeze protected your ${nextStreak}-day streak!`;
  } else if (missedAnyDay && nextStreak === 0) {
    simNote =
      nextBrokenStreak > 1
        ? `Next day (${targetDayKey}): Your ${nextBrokenStreak}-day streak paused—use Streak Repair (30 Coins) or study to restart!`
        : `Next day (${targetDayKey}): Streak paused—complete a lesson to restart!`;
  }

  return {
    ...state,
    dayOffset: nextOffset,
    currentDayKey: targetDayKey,
    currentWeekKey: targetWeekKey,
    coinsEarnedToday: 0,
    sessionXp: 0,
    sessionLessons: 0,
    sessionPractice: 0,
    dailyHighAccuracyCount: 0,
    weeklyLessons: weekChanged ? 0 : toNonNegNumber(state.weeklyLessons, 0),
    weeklyCompletedLessonIds: weekChanged
      ? []
      : Array.isArray(state.weeklyCompletedLessonIds)
        ? state.weeklyCompletedLessonIds
        : [],
    completedPracticeModes: nextCompletedPracticeModes,
    practiceCooldownUntil: nextPracticeCooldownUntil,
    aiCreditsRemaining: AI_DAILY_CREDITS,
    aiCreditsResetAt: null,
    claimedQuestIds: nextClaimed,
    streak: nextStreak,
    longestStreak: nextLongestStreak,
    brokenStreak: nextBrokenStreak,
    streakFrozenHistory: nextFrozenHistory,
    freeStreakFreezes: nextFreezes,
    dailyActivityLog: safeLog,
    weeklyXpHistory: nextWeeklyHistory,
    ...(options.isSimulated
      ? {
          companion: {
            ...state.companion,
            mood: missedAnyDay ? 'sleepy' : 'happy',
            lastReaction: missedAnyDay
              ? 'New day! Let’s keep your flame glowing today!'
              : 'Fresh quests await today!',
          },
          toast: { id: `sim-${targetDayKey}`, message: simNote },
        }
      : {}),
  };
}

export function getWeeklyProgressData(dailyActivityLog = {}, currentDayKey = getLocalDayKey(0)) {
  const safeDayKey = isValidDayKey(currentDayKey) ? currentDayKey : getLocalDayKey(0);
  const weekKey = getMondayWeekKeyFromDayKey(safeDayKey);
  const mondayKey = weekKey ? weekKey.slice(5) : safeDayKey;
  const safeLog = sanitizeDailyActivityLog(dailyActivityLog);

  const days = DAY_LABELS.map((label, idx) => {
    const dk = shiftDayKey(mondayKey, idx);
    const entry = safeLog[dk] || { xp: 0, mins: 0, lessons: 0, practice: 0 };
    return {
      day: label,
      dayKey: dk,
      xp: toNonNegNumber(entry.xp, 0),
      mins: toNonNegNumber(entry.mins, 0),
      lessons: toNonNegNumber(entry.lessons, 0),
      practice: toNonNegNumber(entry.practice, 0),
    };
  });

  const weeklyXp = days.reduce((sum, d) => sum + d.xp, 0);
  const weeklyMins = days.reduce((sum, d) => sum + d.mins, 0);
  const activeDays = days.filter((d) => d.xp > 0 || d.mins > 0 || d.lessons > 0 || d.practice > 0).length;

  return {
    weekKey,
    days,
    weeklyXp,
    weeklyMins,
    activeDays,
    hasData: weeklyXp > 0 || weeklyMins > 0,
  };
}

export function getMonthlyTrendData(
  dailyActivityLog = {},
  weeklyXpHistory = {},
  currentDayKey = getLocalDayKey(0)
) {
  const safeDayKey = isValidDayKey(currentDayKey) ? currentDayKey : getLocalDayKey(0);
  const currentWeekKey = getMondayWeekKeyFromDayKey(safeDayKey);
  const currentMonday = currentWeekKey ? currentWeekKey.slice(5) : safeDayKey;
  const safeLog = sanitizeDailyActivityLog(dailyActivityLog);
  const safeHistory = sanitizeWeeklyXpHistory(weeklyXpHistory);

  const offsets = [-21, -14, -7, 0];
  const labels = ['3 Wks Ago', '2 Wks Ago', 'Last Wk', 'This Wk'];

  const points = offsets.map((dayDelta, idx) => {
    const monKey = shiftDayKey(currentMonday, dayDelta);
    const wkKey = `week-${monKey}`;
    let logSum = 0;
    let foundInLog = false;
    for (const [dk, entry] of Object.entries(safeLog)) {
      if (getMondayWeekKeyFromDayKey(dk) === wkKey) {
        foundInLog = true;
        logSum += toNonNegNumber(entry.xp, 0);
      }
    }
    const xp = foundInLog ? logSum : toNonNegNumber(safeHistory[wkKey], 0);
    return {
      label: labels[idx],
      weekKey: wkKey,
      xp,
    };
  });

  return {
    points,
    hasData: points.some((p) => p.xp > 0),
  };
}

function classifyNodeSubject(node) {
  if (node?.type === 'checkpoint' || node?.type === 'miniboss' || node?.type === 'boss') {
    return 'Checkpoints & Bosses';
  }
  const subj = String(node?.subjectGroup || node?.subject || '').toLowerCase();
  if (subj.includes('math')) return 'Mathematics';
  if (subj.includes('physics')) return 'Physics';
  if (subj.includes('chem')) return 'Chemistry';
  if (subj.includes('english') || subj.includes('grammar') || subj.includes('rhetoric')) {
    return 'English';
  }
  if (
    subj.includes('social') ||
    subj.includes('history') ||
    subj.includes('geography') ||
    subj.includes('civic')
  ) {
    return 'Social Science';
  }
  if (subj.includes('computer') || subj.includes('python') || subj.includes('sql') || subj.includes('coding')) {
    return 'Computer Science';
  }
  if (
    subj.includes('commerce') ||
    subj.includes('accountancy') ||
    subj.includes('economic') ||
    subj.includes('business')
  ) {
    return 'Commerce & Economics';
  }
  if (subj.includes('humanit') || subj.includes('polity')) {
    return 'Humanities';
  }
  if (subj.includes('science') || subj.includes('bio') || subj.includes('evs')) return 'Science';
  return 'Core Mastery';
}

const SUBJECT_GRADIENTS = {
  Mathematics: 'from-indigo-500 to-purple-600',
  Science: 'from-teal-500 to-cyan-500',
  Physics: 'from-blue-600 to-cyan-500',
  Chemistry: 'from-emerald-500 to-teal-600',
  English: 'from-pink-500 to-rose-500',
  'Social Science': 'from-amber-500 to-orange-500',
  'Computer Science': 'from-cyan-500 to-indigo-600',
  'Commerce & Economics': 'from-violet-600 to-fuchsia-600',
  Humanities: 'from-rose-600 to-amber-500',
  'Checkpoints & Bosses': 'from-amber-400 to-orange-500',
  'Core Mastery': 'from-rose-500 to-pink-500',
};

export function getBandSubjectProgress(completedLessons = {}, band = 'foundation') {
  const safeBand = GRADE_BANDS[band] ? band : 'foundation';
  const bandWorlds = LEARNING_WORLDS.filter((w) => w.band === safeBand);
  const sourceWorlds = bandWorlds.length > 0 ? bandWorlds : LEARNING_WORLDS;
  const bandModules = SUBJECT_LIBRARY_MODULES.filter((m) => m.worldBand === safeBand);
  const nodes = [...sourceWorlds.flatMap((w) => w.nodes), ...bandModules];

  const buckets = new Map();
  for (const node of nodes) {
    const label = classifyNodeSubject(node);
    if (!buckets.has(label)) {
      buckets.set(label, { name: label, total: 0, completed: 0, accSum: 0 });
    }
    const b = buckets.get(label);
    b.total += 1;
    const record = completedLessons?.[node.id];
    if (record) {
      b.completed += 1;
      b.accSum += toNonNegNumber(record.accuracy, 0);
    }
  }

  const subjects = Array.from(buckets.values()).map((b) => ({
    name: b.name,
    completed: b.completed,
    total: b.total,
    pct: b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0,
    avgAccuracy: b.completed > 0 ? Math.round(b.accSum / b.completed) : null,
    gradient: SUBJECT_GRADIENTS[b.name] || 'from-indigo-500 to-teal-500',
  }));

  return {
    subjects,
    hasData: subjects.some((s) => s.completed > 0),
  };
}

export function getAccuracyStats(completedLessons = {}) {
  const records = Object.values(completedLessons || {}).filter(
    (r) => r && Number.isFinite(Number(r.accuracy))
  );
  if (records.length === 0) {
    return {
      avgAccuracy: null,
      bestAccuracy: null,
      completedCount: Object.keys(completedLessons || {}).length,
      hasData: false,
    };
  }
  const scores = records.map((r) => Math.max(0, Math.min(100, Math.round(Number(r.accuracy)))));
  const sum = scores.reduce((acc, s) => acc + s, 0);
  return {
    avgAccuracy: Math.round(sum / scores.length),
    bestAccuracy: Math.max(...scores),
    completedCount: records.length,
    hasData: true,
  };
}

export function getTotalStudyMinutes(dailyActivityLog = {}) {
  const safeLog = sanitizeDailyActivityLog(dailyActivityLog);
  let totalMins = 0;
  for (const entry of Object.values(safeLog)) {
    totalMins += toNonNegNumber(entry.mins, 0);
  }
  return {
    totalMins,
    hasTrackedMinutes: totalMins > 0,
  };
}

export function buildBandLeaderboard({
  band = 'foundation',
  user = null,
  xp = 0,
  weeklyXp = 0,
  streak = 0,
  equipped = {},
  tab = 'weekly',
} = {}) {
  const safeBand = GRADE_BANDS[band] ? band : 'foundation';
  const bandMeta = GRADE_BANDS[safeBand] || GRADE_BANDS.foundation;
  const bandUsers = DEMO_LEADERBOARD_USERS.filter((u) => u.band === safeBand);

  const selfEntry = {
    id: 'self-user',
    band: safeBand,
    handle: `${user?.username || 'Learner'} (You)`,
    rawHandle: user?.username || 'Learner',
    grade: user?.gradeLabel ? user.gradeLabel.split('·')[0].trim() : bandMeta.classesRange,
    weeklyXp: toNonNegNumber(weeklyXp, 0),
    globalXp: toNonNegNumber(xp, 0),
    streak: toNonNegNumber(streak, 0),
    isFriend: true,
    isSelf: true,
    avatar: user?.avatarInitials || 'DX',
    skin: equipped?.skin || 'from-indigo-600 to-purple-600',
    frame: equipped?.frame || '',
  };

  const peers = tab === 'friends' ? bandUsers.filter((u) => u.isFriend) : bandUsers;

  const standings = [...peers, selfEntry].sort((a, b) => {
    const primaryDiff =
      tab === 'global' ? b.globalXp - a.globalXp : b.weeklyXp - a.weeklyXp;
    if (primaryDiff !== 0) return primaryDiff;
    if (a.isSelf !== b.isSelf) return a.isSelf ? -1 : 1;
    return a.handle.localeCompare(b.handle);
  });

  const selfRank = standings.findIndex((entry) => entry.isSelf) + 1;

  return {
    standings,
    selfEntry,
    selfRank,
    peers,
  };
}
