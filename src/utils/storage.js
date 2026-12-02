/*
 * LocalStorage Demo Persistence Layer (Versioned + Defensively Validated + User-Scoped)
 * NOTE: Client-side persistence and demo account storage are DEMO-ONLY (non-secure).
 * Real authentication, password hashing, and economy validation will run on a backend server.
 */

import {
  backfillActivityFromSavedRecords,
  getMondayWeekKeyFromDayKey,
  isValidDayKey,
  isValidWeekKey,
  reconcileCalendarRollover,
} from './analytics';

export const STORAGE_VERSION = 3;
export const GAME_STORAGE_KEY = 'dextro_state_v3'; // Legacy single-bucket key (migration source only)
export const GAME_STORAGE_PREFIX = 'dextro_state_v3_';
export const GUEST_GAME_STORAGE_KEY = 'dextro_guest_state_v3';
export const LEGACY_MIGRATION_KEY = 'dextro_legacy_migration_v3';
export const AUTH_STORAGE_KEY = 'dextro_demo_auth_v3';
export const ACCOUNTS_STORAGE_KEY = 'dextro_demo_accounts_v3';
export const LEGACY_KEYS = ['dextro_gamified_v1', 'dextro_ecosystem_v2'];

export function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function finiteNumber(value, fallback, min = 0) {
  const num = Number(value);
  return Number.isFinite(num) && num >= min ? num : fallback;
}

function safeString(value, fallback) {
  return typeof value === 'string' ? value : fallback;
}

function safeBool(value, fallback) {
  return typeof value === 'boolean' ? value : fallback;
}

function safeArray(value, fallback) {
  return Array.isArray(value) ? value : fallback;
}

function dedupePrimitiveArray(arr) {
  return Array.from(new Set(arr));
}

export function sanitizePersistedState(rawData, defaultState) {
  if (!isPlainObject(rawData)) {
    return defaultState;
  }

  const sanitizedDayKey =
    typeof rawData.currentDayKey === 'string' && isValidDayKey(rawData.currentDayKey)
      ? rawData.currentDayKey
      : defaultState.currentDayKey;

  const derivedWeekKey = getMondayWeekKeyFromDayKey(sanitizedDayKey) || defaultState.currentWeekKey;
  const sanitizedWeekKey =
    typeof rawData.currentWeekKey === 'string' && isValidWeekKey(rawData.currentWeekKey)
      ? rawData.currentWeekKey
      : derivedWeekKey;

  const sanitizedCompletedLessons = isPlainObject(rawData.completedLessons)
    ? rawData.completedLessons
    : defaultState.completedLessons;

  const sanitizedPracticeHistory = safeArray(
    rawData.practiceHistory,
    defaultState.practiceHistory
  );

  const sanitizedSessionXp = finiteNumber(rawData.sessionXp, defaultState.sessionXp, 0);

  const fallbackDailyHighAccuracy = Object.values(sanitizedCompletedLessons).filter(
    (rec) =>
      isPlainObject(rec) &&
      rec.completedAt === sanitizedDayKey &&
      Number.isFinite(Number(rec.accuracy)) &&
      Number(rec.accuracy) >= 90
  ).length;

  const sanitizedDailyHighAccuracy =
    rawData.dailyHighAccuracyCount !== undefined
      ? finiteNumber(rawData.dailyHighAccuracyCount, 0, 0)
      : fallbackDailyHighAccuracy;

  const telemetry = backfillActivityFromSavedRecords({
    rawData,
    completedLessons: sanitizedCompletedLessons,
    practiceHistory: sanitizedPracticeHistory,
    currentDayKey: sanitizedDayKey,
    currentWeekKey: sanitizedWeekKey,
    sessionXp: sanitizedSessionXp,
  });

  return {
    ...defaultState,
    dayOffset: finiteNumber(rawData.dayOffset, defaultState.dayOffset, 0),
    currentDayKey: sanitizedDayKey,
    currentWeekKey: sanitizedWeekKey,
    lastActiveDayKey: safeString(rawData.lastActiveDayKey, defaultState.lastActiveDayKey),
    xp: finiteNumber(rawData.xp, defaultState.xp, 0),
    coins: finiteNumber(rawData.coins, defaultState.coins, 0),
    coinsEarnedToday: finiteNumber(rawData.coinsEarnedToday, defaultState.coinsEarnedToday, 0),
    streak: finiteNumber(rawData.streak, defaultState.streak, 0),
    longestStreak: finiteNumber(
      rawData.longestStreak,
      Math.max(defaultState.longestStreak || 0, finiteNumber(rawData.streak, defaultState.streak, 0)),
      0
    ),
    brokenStreak: finiteNumber(rawData.brokenStreak, defaultState.brokenStreak || 0, 0),
    streakHistory: dedupePrimitiveArray(safeArray(rawData.streakHistory, defaultState.streakHistory)),
    streakFrozenHistory: dedupePrimitiveArray(
      safeArray(rawData.streakFrozenHistory, defaultState.streakFrozenHistory)
    ),
    claimedStreakMilestones: dedupePrimitiveArray(
      safeArray(
        rawData.claimedStreakMilestones,
        defaultState.claimedStreakMilestones
      ).filter((n) => Number.isFinite(Number(n)))
    ),
    freeStreakFreezes: finiteNumber(rawData.freeStreakFreezes, defaultState.freeStreakFreezes, 0),
    streakProtectedToday: safeBool(rawData.streakProtectedToday, defaultState.streakProtectedToday),
    dailyGoalXp: finiteNumber(rawData.dailyGoalXp, defaultState.dailyGoalXp, 25),
    sessionXp: sanitizedSessionXp,
    sessionLessons: finiteNumber(rawData.sessionLessons, defaultState.sessionLessons, 0),
    sessionPractice: finiteNumber(rawData.sessionPractice, defaultState.sessionPractice, 0),
    dailyHighAccuracyCount: sanitizedDailyHighAccuracy,
    weeklyLessons: telemetry.weeklyLessons,
    weeklyCompletedLessonIds: telemetry.weeklyCompletedLessonIds,
    dailyActivityLog: telemetry.dailyActivityLog,
    weeklyXpHistory: telemetry.weeklyXpHistory,
    completedLessons: sanitizedCompletedLessons,
    pausedLessons: isPlainObject(rawData.pausedLessons)
      ? rawData.pausedLessons
      : defaultState.pausedLessons,
    practiceHistory: sanitizedPracticeHistory,
    totalPracticeSessions: finiteNumber(
      rawData.totalPracticeSessions,
      Array.isArray(rawData.practiceHistory) ? rawData.practiceHistory.length : defaultState.totalPracticeSessions,
      0
    ),
    claimedHighFiveMilestones: dedupePrimitiveArray(
      safeArray(
        rawData.claimedHighFiveMilestones,
        defaultState.claimedHighFiveMilestones
      ).filter((n) => Number.isFinite(Number(n)))
    ),
    completedPracticeModes: dedupePrimitiveArray(
      safeArray(
        rawData.completedPracticeModes,
        defaultState.completedPracticeModes
      ).filter((id) => typeof id === 'string')
    ),
    practiceCooldownUntil:
      rawData.practiceCooldownUntil === null
        ? null
        : Number.isFinite(Number(rawData.practiceCooldownUntil)) &&
          Number(rawData.practiceCooldownUntil) > 0
          ? Number(rawData.practiceCooldownUntil)
          : defaultState.practiceCooldownUntil,
    highAccuracyCount: finiteNumber(rawData.highAccuracyCount, defaultState.highAccuracyCount, 0),
    perfectScores: finiteNumber(rawData.perfectScores, defaultState.perfectScores, 0),
    scienceLessonsDone: finiteNumber(rawData.scienceLessonsDone, defaultState.scienceLessonsDone, 0),
    chaptersCompleted: finiteNumber(rawData.chaptersCompleted, defaultState.chaptersCompleted, 0),
    claimedQuestIds: dedupePrimitiveArray(
      safeArray(rawData.claimedQuestIds, defaultState.claimedQuestIds).filter(
        (id) => typeof id === 'string'
      )
    ),
    unlockedAchievementIds: dedupePrimitiveArray(
      safeArray(rawData.unlockedAchievementIds, defaultState.unlockedAchievementIds).filter(
        (id) => typeof id === 'string'
      )
    ),
    ownedItemIds: dedupePrimitiveArray(
      safeArray(rawData.ownedItemIds, defaultState.ownedItemIds).filter(
        (id) => typeof id === 'string'
      )
    ),
    equipped: isPlainObject(rawData.equipped)
      ? { ...defaultState.equipped, ...rawData.equipped }
      : defaultState.equipped,
    companion: isPlainObject(rawData.companion)
      ? {
        ...defaultState.companion,
        ...rawData.companion,
        interactions: finiteNumber(
          rawData.companion.interactions,
          defaultState.companion.interactions,
          0
        ),
      }
      : defaultState.companion,
    aiCreditsRemaining: Math.min(
      5,
      finiteNumber(
        rawData.aiCreditsRemaining,
        defaultState.aiCreditsRemaining,
        0
      )
    ),
    aiCreditsResetAt:
      rawData.aiCreditsResetAt === null
        ? null
        : Number.isFinite(Number(rawData.aiCreditsResetAt)) &&
          Number(rawData.aiCreditsResetAt) > 0
          ? Number(rawData.aiCreditsResetAt)
          : defaultState.aiCreditsResetAt,
    tutorMessages: safeArray(rawData.tutorMessages, defaultState.tutorMessages),
    reportedAiIds: dedupePrimitiveArray(safeArray(rawData.reportedAiIds, defaultState.reportedAiIds)),
    notifications: safeArray(rawData.notifications, defaultState.notifications).filter(
      (n) =>
        isPlainObject(n) &&
        n.id &&
        (n.id === 'notif-streak-system' || n.type === 'challenge')
    ),
    challengeInvites: safeArray(rawData.challengeInvites, defaultState.challengeInvites).filter(
      (c) => isPlainObject(c) && c.id
    ),
    cheeredFriendIds: dedupePrimitiveArray(
      safeArray(rawData.cheeredFriendIds, defaultState.cheeredFriendIds)
    ),
    settings: isPlainObject(rawData.settings)
      ? rawData.settings.defaultsV2Applied
        ? { ...defaultState.settings, ...rawData.settings, defaultsV2Applied: true }
        : {
            ...defaultState.settings,
            themeMode: rawData.settings.themeMode || defaultState.settings.themeMode,
            unlockAllDemoWorlds: safeBool(
              rawData.settings.unlockAllDemoWorlds,
              defaultState.settings.unlockAllDemoWorlds
            ),
            defaultsV2Applied: true,
          }
      : defaultState.settings,
    parentControls: isPlainObject(rawData.parentControls)
      ? {
        ...defaultState.parentControls,
        ...rawData.parentControls,
        storeSpendingLimit: finiteNumber(
          rawData.parentControls.storeSpendingLimit,
          defaultState.parentControls.storeSpendingLimit,
          25
        ),
      }
      : defaultState.parentControls,
  };
}

export function getUserGameStorageKey(userId) {
  if (typeof userId !== 'string' || !userId.trim()) {
    return null;
  }
  return `${GAME_STORAGE_PREFIX}${userId.trim()}`;
}

export function getVerifiedLegacyOwnerId() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const rawAuth = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!rawAuth) return null;
    const parsed = JSON.parse(rawAuth);
    if (!isPlainObject(parsed) || !isPlainObject(parsed.user)) return null;
    const uid = typeof parsed.user.id === 'string' ? parsed.user.id.trim() : '';
    if (!uid) return null;
    // Ownership is verified if session was actively authenticated OR points to a specific non-default user
    if (parsed.isAuthenticated === true || uid !== 'demo-foundation') {
      return uid;
    }
    return null;
  } catch {
    return null;
  }
}

export function getLegacyMigrationRecord() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(LEGACY_MIGRATION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return isPlainObject(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Captures ownership of legacy `dextro_state_v3` before AuthProvider writes new session data.
 */
export function prepareLegacyMigrationSnapshot() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { status: 'none' };
    }
    const existingMarker = getLegacyMigrationRecord();
    if (existingMarker) {
      return existingMarker;
    }

    const legacyRaw = window.localStorage.getItem(GAME_STORAGE_KEY);
    if (!legacyRaw) {
      return { status: 'none' };
    }

    let legacyParsed = null;
    try {
      legacyParsed = JSON.parse(legacyRaw);
    } catch {
      const record = {
        status: 'unverified_preserved',
        ownerUserId: null,
        reason: 'Legacy progress JSON is unreadable; original data preserved without assigning to any account.',
      };
      window.localStorage.setItem(LEGACY_MIGRATION_KEY, JSON.stringify(record));
      return record;
    }

    if (!isPlainObject(legacyParsed) || legacyParsed.version !== STORAGE_VERSION || !isPlainObject(legacyParsed.data)) {
      const record = {
        status: 'unverified_preserved',
        ownerUserId: null,
        reason: 'Legacy progress format/version mismatch; original data preserved cleanly.',
      };
      window.localStorage.setItem(LEGACY_MIGRATION_KEY, JSON.stringify(record));
      return record;
    }

    const verifiedOwnerId = getVerifiedLegacyOwnerId();
    if (!verifiedOwnerId) {
      const record = {
        status: 'unverified_preserved',
        ownerUserId: null,
        reason: 'Legacy progress ownership could not be verified; original dextro_state_v3 data was preserved safely rather than assigned to another account.',
      };
      window.localStorage.setItem(LEGACY_MIGRATION_KEY, JSON.stringify(record));
      return record;
    }

    const record = {
      status: 'pending_owner',
      ownerUserId: verifiedOwnerId,
    };
    window.localStorage.setItem(LEGACY_MIGRATION_KEY, JSON.stringify(record));
    return record;
  } catch {
    return {
      status: 'unverified_preserved',
      ownerUserId: null,
      reason: 'Legacy migration check failed; original dextro_state_v3 data was left untouched.',
    };
  }
}

/**
 * Strictly one-time, owner-specific migration from legacy global `dextro_state_v3`.
 * Never assigns unverified legacy progress to another account and never deletes legacy data.
 */
export function runOneTimeLegacyMigrationForUser(userId, defaultState) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { status: 'none' };
    }
    const marker = prepareLegacyMigrationSnapshot();
    if (!marker || marker.status !== 'pending_owner') {
      return marker || { status: 'none' };
    }

    if (!userId || marker.ownerUserId !== userId) {
      return marker;
    }

    const legacyRaw = window.localStorage.getItem(GAME_STORAGE_KEY);
    if (!legacyRaw) {
      const record = { status: 'none' };
      window.localStorage.setItem(LEGACY_MIGRATION_KEY, JSON.stringify(record));
      return record;
    }

    const legacyParsed = JSON.parse(legacyRaw);
    const targetKey = getUserGameStorageKey(userId);
    const alreadyHasScoped = Boolean(window.localStorage.getItem(targetKey));
    if (!alreadyHasScoped && isPlainObject(legacyParsed?.data)) {
      const sanitized = sanitizePersistedState(legacyParsed.data, defaultState);
      window.localStorage.setItem(
        targetKey,
        JSON.stringify({ version: STORAGE_VERSION, data: sanitized })
      );
    }

    const completedRecord = {
      status: 'migrated',
      ownerUserId: userId,
    };
    window.localStorage.setItem(LEGACY_MIGRATION_KEY, JSON.stringify(completedRecord));
    return completedRecord;
  } catch {
    return {
      status: 'unverified_preserved',
      ownerUserId: null,
      reason: 'Legacy migration encountered a storage error; legacy data was left intact.',
    };
  }
}

export function loadUserPersistedState(userId, defaultState) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { state: defaultState, migration: { status: 'none' } };
    }

    const key = getUserGameStorageKey(userId);
    // When logged out (null), do NOT load any demo account's persisted progress
    if (!key) {
      return {
        state: defaultState,
        migration: getLegacyMigrationRecord() || { status: 'none' },
      };
    }

    const migration = runOneTimeLegacyMigrationForUser(userId, defaultState);
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return { state: defaultState, migration };
    }
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed) || parsed.version !== STORAGE_VERSION) {
      window.localStorage.removeItem(key);
      return { state: defaultState, migration };
    }
    const sanitized = sanitizePersistedState(parsed.data, defaultState);
    const rolled = reconcileCalendarRollover(sanitized, sanitized.dayOffset, {
      isSimulated: false,
    });
    return {
      state: rolled,
      migration,
    };
  } catch {
    try {
      const key = getUserGameStorageKey(userId);
      if (key) window.localStorage.removeItem(key);
    } catch {
      // Ignore storage cleanup error
    }
    return { state: defaultState, migration: { status: 'none' } };
  }
}

export function saveUserPersistedState(userId, data) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const key = getUserGameStorageKey(userId);
    // Never persist demo game progress while logged out
    if (!key) return;
    window.localStorage.setItem(
      key,
      JSON.stringify({ version: STORAGE_VERSION, data })
    );
  } catch {
    // Ignore storage quota issues
  }
}

export function clearUserPersistedState(userId) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const key = getUserGameStorageKey(userId);
    if (!key) return;
    window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

export function loadDemoAccounts(seedAccounts = []) {
  const safeSeeds = Array.isArray(seedAccounts) ? seedAccounts : [];
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return safeSeeds;
    }
    const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    let storedList = [];
    if (raw) {
      const parsed = JSON.parse(raw);
      const rawArr = isPlainObject(parsed) && Array.isArray(parsed.accounts)
        ? parsed.accounts
        : Array.isArray(parsed)
          ? parsed
          : [];
      storedList = rawArr.filter(
        (acc) =>
          isPlainObject(acc) &&
          typeof acc.id === 'string' &&
          acc.id.trim() &&
          typeof acc.username === 'string' &&
          acc.username.trim()
      );
    }

    // Ensure all 3 built-in demo accounts are preserved cleanly
    const byId = new Map();
    for (const seed of safeSeeds) {
      if (seed?.id) byId.set(seed.id, seed);
    }
    for (const acc of storedList) {
      const prev = byId.get(acc.id);
      byId.set(acc.id, prev ? { ...prev, ...acc, demoPassword: acc.demoPassword || prev.demoPassword } : acc);
    }

    return Array.from(byId.values());
  } catch {
    return safeSeeds;
  }
}

export function saveDemoAccounts(accounts = []) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(
      ACCOUNTS_STORAGE_KEY,
      JSON.stringify({ version: 1, accounts })
    );
  } catch {
    // Ignore storage errors
  }
}

export function loadPersistedState(defaultState) {
  return loadUserPersistedState('__guest__', defaultState).state;
}

export function savePersistedState(data) {
  saveUserPersistedState('__guest__', data);
}

export function clearPersistedState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(GUEST_GAME_STORAGE_KEY);
    for (const key of LEGACY_KEYS) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore
  }
}

export function clearAllDextroStorage() {
  clearPersistedState();
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    window.localStorage.removeItem(ACCOUNTS_STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_MIGRATION_KEY);
    window.localStorage.removeItem(GAME_STORAGE_KEY);

    const keysToRemove = [];
    if (typeof window.localStorage.length === 'number' && typeof window.localStorage.key === 'function') {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const k = window.localStorage.key(i);
        if (k && k.startsWith(GAME_STORAGE_PREFIX)) {
          keysToRemove.push(k);
        }
      }
    } else if (isPlainObject(window.localStorage._data)) {
      for (const k of Object.keys(window.localStorage._data)) {
        if (k.startsWith(GAME_STORAGE_PREFIX)) {
          keysToRemove.push(k);
        }
      }
    }
    for (const k of keysToRemove) {
      window.localStorage.removeItem(k);
    }
  } catch {
    // Ignore
  }
}
