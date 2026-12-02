import { useCallback, useEffect, useReducer, useRef } from 'react';
import { GameContext } from './useGame';
import { useAuth } from './useAuth';
import { ACHIEVEMENTS_CATALOG } from '../data/achievements';
import { INITIAL_NOTIFICATIONS } from '../data/demoUsers';
import {
  AI_DAILY_CREDITS,
  AI_RESET_DURATION_MS,
  REWARD_TABLE,
  STREAK_MILESTONES,
  getStreakBoostInfo,
} from '../data/levels';
import { QUEST_DEFINITIONS } from '../data/quests';
import { STORE_ITEMS } from '../data/rewards';
import { getPracticeHighFiveMilestone } from '../data/animals';
import { LEARNING_WORLDS } from '../data/worlds';
import { DEX_RESPONSES, WORLD_PROFILES } from '../data/platformData';
import { applyDailyCoinCap, getLevelInfo } from '../utils/xp';
import {
  daysBetweenDayKeys,
  getLocalDayKey,
  getMondayWeekKey,
} from '../utils/dates';
import { computeLessonOutcome } from '../utils/scoring';
import {
  buildBandLeaderboard,
  getAccuracyStats,
  getBandSubjectProgress,
  getMonthlyTrendData,
  getNodeStudyMinutes,
  getTotalStudyMinutes,
  getWeeklyProgressData,
  reconcileCalendarRollover,
  recordDailyActivityEntry,
  shiftDayKey,
  syncWeeklyXpHistoryEntry,
} from '../utils/analytics';
import {
  clearUserPersistedState,
  loadUserPersistedState,
  saveUserPersistedState,
} from '../utils/storage';

const CONSUMABLE_STORE_ITEM_IDS = new Set(
  STORE_ITEMS.filter(
    (entry) =>
      entry.consumable ||
      entry.effectType === 'streak_freeze' ||
      entry.equipType === 'freeze'
  ).map((entry) => entry.id)
);

function isConsumableStoreItem(item) {
  return Boolean(
    item &&
    (item.consumable ||
      item.effectType === 'streak_freeze' ||
      item.equipType === 'freeze' ||
      CONSUMABLE_STORE_ITEM_IDS.has(item.id))
  );
}

function sanitizeLegacyConsumables(gameState) {
  if (!gameState || typeof gameState !== 'object') return gameState;
  const rawOwned = Array.isArray(gameState.ownedItemIds) ? gameState.ownedItemIds : [];
  const nextOwned = rawOwned.filter((id) => !CONSUMABLE_STORE_ITEM_IDS.has(id));
  const rawEquipped =
    gameState.equipped && typeof gameState.equipped === 'object' ? gameState.equipped : {};
  const hasLegacyFreeze = Object.prototype.hasOwnProperty.call(rawEquipped, 'freeze');

  if (nextOwned.length === rawOwned.length && !hasLegacyFreeze) {
    return gameState;
  }

  const nextEquipped = { ...rawEquipped };
  if (hasLegacyFreeze) {
    delete nextEquipped.freeze;
  }

  return {
    ...gameState,
    ownedItemIds: nextOwned,
    equipped: nextEquipped,
  };
}

function buildDefaultState() {
  const todayKey = getLocalDayKey(0);
  const weekKey = getMondayWeekKey(0);
  return {
    dayOffset: 0,
    currentDayKey: todayKey,
    currentWeekKey: weekKey,
    lastActiveDayKey: '',
    xp: 120,
    coins: 45,
    coinsEarnedToday: 0,
    streak: 2,
    longestStreak: 2,
    brokenStreak: 0,
    streakHistory: [getLocalDayKey(-2), getLocalDayKey(-1)],
    streakFrozenHistory: [],
    claimedStreakMilestones: [],
    freeStreakFreezes: 1,
    streakProtectedToday: false,
    dailyGoalXp: 100,
    sessionXp: 0,
    sessionLessons: 0,
    sessionPractice: 0,
    dailyHighAccuracyCount: 0,
    weeklyLessons: 0,
    weeklyCompletedLessonIds: [],
    dailyActivityLog: {},
    weeklyXpHistory: {},
    completedLessons: {},
    pausedLessons: {},
    practiceHistory: [],
    totalPracticeSessions: 0,
    claimedHighFiveMilestones: [],
    completedPracticeModes: [],
    practiceCooldownUntil: null,
    highAccuracyCount: 0,
    perfectScores: 0,
    scienceLessonsDone: 0,
    chaptersCompleted: 0,
    claimedQuestIds: [],
    unlockedAchievementIds: [],
    ownedItemIds: [],
    equipped: {
      hat: null,
      costume: null,
      goggles: null,
      backpack: null,
      skin: 'from-indigo-600 to-purple-600',
      frame: '',
      theme: 'default',
      upgrade: null,
      collectible: null,
    },
    companion: {
      mood: 'happy',
      interactions: 0,
      lastReaction: 'Let’s start Lesson 1 on Discovery Island!',
    },
    aiCreditsRemaining: AI_DAILY_CREDITS,
    aiCreditsResetAt: null,
    tutorMessages: [],
    reportedAiIds: [],
    notifications: INITIAL_NOTIFICATIONS,
    challengeInvites: [
      { id: 'inv-1', from: 'NovaRiya', title: 'Weekend Science Sprint (80 XP)', status: 'pending', avatar: 'NR' },
      { id: 'inv-2', from: 'PixelVivaan', title: '3-Lesson Accuracy Duel', status: 'pending', avatar: 'PV' },
    ],
    cheeredFriendIds: [],
    settings: {
      soundEnabled: true,
      musicEnabled: true,
      themeMode: 'light',
      highContrast: false,
      reducedMotion: false,
      largerText: false,
      dyslexiaFont: false,
      remindersEnabled: true,
      leaderboardVisible: true,
      friendsEnabled: true,
      unlockAllDemoWorlds: false,
      defaultsV2Applied: true,
    },
    parentControls: {
      pin: '1234',
      leaderboardEnabled: true,
      friendsEnabled: true,
      aiEnabled: true,
      storeSpendingLimit: 500,
    },
    levelUpEvent: null,
    achievementPopup: null,
    toast: null,
  };
}

function computeProgressMetrics(state) {
  const completedLessons = state?.completedLessons || {};
  const completedKeys = Object.keys(completedLessons);
  const completedValues = Object.values(completedLessons);
  const totalStars = completedValues.reduce(
    (sum, item) => sum + (item?.stars || 0),
    0
  );
  const lessonPerfectScores = completedValues.filter(
    (item) => Number(item?.accuracy) === 100
  ).length;

  // Earned worlds unlocked ignores QA settings.unlockAllDemoWorlds so QA toggles never award real achievements
  const clearedWorldBosses = LEARNING_WORLDS.filter((w) => {
    const lastNode = w.nodes[w.nodes.length - 1];
    return Boolean(lastNode && completedLessons[lastNode.id]);
  }).length;
  const worldsUnlocked = Math.min(LEARNING_WORLDS.length, 1 + clearedWorldBosses);

  const weeklyCompletedIds = Array.isArray(state?.weeklyCompletedLessonIds)
    ? state.weeklyCompletedLessonIds
    : [];
  const weeklyData = getWeeklyProgressData(
    state?.dailyActivityLog,
    state?.currentDayKey
  );
  const hasTodayActivity =
    (state?.sessionLessons || 0) > 0 ||
    (state?.sessionPractice || 0) > 0 ||
    Boolean(state?.currentDayKey && state?.lastActiveDayKey === state?.currentDayKey);

  return {
    xp: state?.xp || 0,
    weeklyXp: weeklyData.weeklyXp,
    streak: state?.streak || 0,
    streakCheck: hasTodayActivity ? 1 : 0,
    sessionXp: state?.sessionXp || 0,
    sessionLessons: state?.sessionLessons || 0,
    weeklyLessons: weeklyCompletedIds.length,
    completedLessonsTotal: completedKeys.length,
    dailyHighAccuracyCount: state?.dailyHighAccuracyCount || 0,
    highAccuracyCount: state?.highAccuracyCount || 0,
    perfectScores: lessonPerfectScores,
    practiceCompleted: Array.isArray(state?.practiceHistory) ? state.practiceHistory.length : 0,
    sessionPractice: state?.sessionPractice || 0,
    scienceLessonsDone: state?.scienceLessonsDone || 0,
    chaptersCompleted: state?.chaptersCompleted || 0,
    worldsUnlocked,
    totalStars,
    companionInteractions: state?.companion?.interactions || 0,
  };
}

function syncNotifications(state) {
  const existing = Array.isArray(state?.notifications) ? state.notifications : [];
  const prevStreakNotif = existing.find((n) => n.id === 'notif-streak-system');

  const streak = state?.streak || 0;
  const best = Math.max(state?.longestStreak || 0, streak);
  const broken = state?.brokenStreak || 0;
  const freezes = state?.freeStreakFreezes || 0;
  const securedToday = Boolean(state?.currentDayKey && state?.lastActiveDayKey === state?.currentDayKey);
  const boost = getStreakBoostInfo(streak);

  let streakTitle = `Streak System: ${streak}-Day Flame Waiting!`;
  let streakMsg = `Study 1 lesson or practice today to grow your streak · Best: ${best}d · ${freezes} Freeze Shield${freezes === 1 ? '' : 's'}.`;

  if (streak === 0 && broken > 1) {
    streakTitle = `Streak System Alert: Repair Your ${broken}-Day Flame!`;
    streakMsg = `Your ${broken}-day streak paused—repair it on Profile or Quests (30 Coins) to restore ${broken} days!`;
  } else if (securedToday) {
    streakTitle = `Streak System: ${streak}-Day Flame Active! (${boost.tierLabel})`;
    streakMsg = `Today's flame is secured · Best: ${best}d · ${freezes} Freeze Shield${freezes === 1 ? '' : 's'} ready.`;
  }

  const remindersActive = state?.settings?.remindersEnabled !== false;
  const sameDayAsPrev =
    prevStreakNotif &&
    ((prevStreakNotif.dayKey && prevStreakNotif.dayKey === state?.currentDayKey) ||
      (!prevStreakNotif.dayKey &&
        prevStreakNotif.title === streakTitle &&
        prevStreakNotif.message === streakMsg));
  const newlyBrokenAlert =
    streak === 0 && broken > 1 && !String(prevStreakNotif?.title || '').includes('Alert');

  const singleStreakNotification = remindersActive
    ? {
      id: 'notif-streak-system',
      type: 'streak',
      dayKey: state?.currentDayKey || '',
      title: streakTitle,
      message: streakMsg,
      time: securedToday ? 'Active Today' : 'Today',
      read: sameDayAsPrev && !newlyBrokenAlert ? Boolean(prevStreakNotif.read) : false,
    }
    : null;

  const invites = Array.isArray(state?.challengeInvites) ? state.challengeInvites : [];
  const challengeNotifications = invites
    .filter((inv) => inv.status === 'pending')
    .map((inv) => {
      const id = `notif-challenge-${inv.id}`;
      const prev = existing.find((n) => n.id === id);
      return {
        id,
        type: 'challenge',
        inviteId: inv.id,
        from: inv.from,
        title: `Challenge Invite from ${inv.from}`,
        message: `${inv.title} — Accept or decline this challenge request!`,
        time: prev?.time || 'Today',
        read: prev ? Boolean(prev.read) : false,
      };
    });

  return singleStreakNotification
    ? [singleStreakNotification, ...challengeNotifications]
    : challengeNotifications;
}

function evaluateAchievementsAndLevel(
  state,
  xpDelta,
  coinDelta,
  toastMsg,
  markActivity = false,
  activityMeta = { mins: 0, lessons: 0, practice: 0 }
) {
  const prevXp = state.xp;
  const prevLevel = getLevelInfo(state.xp);

  // Daily coin cap check
  const coinCalc = applyDailyCoinCap(coinDelta, state.coinsEarnedToday);
  let nextXp = state.xp + xpDelta;
  let nextCoins = state.coins + coinCalc.granted;
  let nextCoinsToday = state.coinsEarnedToday + coinCalc.granted;

  // Streak evaluation on learning activity
  let nextStreak = state.streak;
  let nextLongestStreak = Math.max(state.longestStreak || 0, state.streak || 0);
  let nextBrokenStreak = state.brokenStreak || 0;
  let nextLastActive = state.lastActiveDayKey;
  let nextStreakHistory = state.streakHistory;
  let nextStreakFrozenHistory = Array.isArray(state.streakFrozenHistory)
    ? state.streakFrozenHistory
    : [];
  let nextClaimedStreakMilestones = Array.isArray(state.claimedStreakMilestones)
    ? state.claimedStreakMilestones
    : [];
  let nextFreezes = state.freeStreakFreezes;
  let streakToastNote = '';

  if (markActivity && state.lastActiveDayKey !== state.currentDayKey) {
    const gap = daysBetweenDayKeys(state.lastActiveDayKey, state.currentDayKey);
    if (!state.lastActiveDayKey || gap <= 0 || gap === 1) {
      nextStreak = state.streak + 1;
    } else if (gap > 1) {
      let streakProtectedAcrossGap = state.streak > 0;
      let consumedAnyShieldNow = false;
      const missedCount = Math.min(365, gap - 1);
      for (let i = 1; i <= missedCount; i += 1) {
        const missedKey = shiftDayKey(state.lastActiveDayKey, i);
        if (!missedKey) {
          streakProtectedAcrossGap = false;
          break;
        }
        if (nextStreakFrozenHistory.includes(missedKey)) {
          continue;
        }
        if (nextFreezes > 0) {
          nextFreezes -= 1;
          nextStreakFrozenHistory = [...nextStreakFrozenHistory, missedKey].slice(-30);
          consumedAnyShieldNow = true;
        } else {
          streakProtectedAcrossGap = false;
          break;
        }
      }
      if (streakProtectedAcrossGap) {
        nextStreak = state.streak + 1;
        if (consumedAnyShieldNow) {
          streakToastNote = ' (Streak Freeze protected your streak!)';
        }
      } else {
        nextStreak = 1;
      }
    }
    nextBrokenStreak = 0;
    nextLongestStreak = Math.max(nextLongestStreak, nextStreak);
    nextLastActive = state.currentDayKey;
    if (!nextStreakHistory.includes(state.currentDayKey)) {
      nextStreakHistory = [...nextStreakHistory, state.currentDayKey].slice(-30);
    }

    for (const ms of STREAK_MILESTONES) {
      if (nextStreak >= ms.days && !nextClaimedStreakMilestones.includes(ms.days)) {
        nextClaimedStreakMilestones = [...nextClaimedStreakMilestones, ms.days];
        nextXp += ms.xpReward;
        const msCoins = applyDailyCoinCap(ms.coinReward, nextCoinsToday);
        nextCoins += msCoins.granted;
        nextCoinsToday += msCoins.granted;
        nextFreezes += ms.shieldReward;
        streakToastNote += ` · ${ms.title} (+${ms.xpReward} XP!)`;
      }
    }
  }

  const draft = {
    ...state,
    xp: nextXp,
    coins: nextCoins,
    coinsEarnedToday: nextCoinsToday,
    sessionXp: state.sessionXp + xpDelta,
    streak: nextStreak,
    longestStreak: nextLongestStreak,
    brokenStreak: nextBrokenStreak,
    lastActiveDayKey: nextLastActive,
    streakHistory: nextStreakHistory,
    streakFrozenHistory: nextStreakFrozenHistory,
    claimedStreakMilestones: nextClaimedStreakMilestones,
    freeStreakFreezes: nextFreezes,
  };

  const metrics = computeProgressMetrics(draft);
  const alreadyUnlocked = new Set(
    Array.isArray(draft.unlockedAchievementIds) ? draft.unlockedAchievementIds : []
  );
  const newlyUnlocked = [];

  for (const ach of ACHIEVEMENTS_CATALOG) {
    if (
      !alreadyUnlocked.has(ach.id) &&
      (metrics[ach.metricKey] || 0) >= ach.target
    ) {
      alreadyUnlocked.add(ach.id);
      newlyUnlocked.push(ach);
      nextXp += ach.xpReward;
      const bonusCap = applyDailyCoinCap(ach.coinReward, nextCoinsToday);
      nextCoins += bonusCap.granted;
      nextCoinsToday += bonusCap.granted;
    }
  }

  const totalXpAdded = Math.max(0, nextXp - prevXp);
  const logDayKey = draft.currentDayKey || nextLastActive;
  const nextDailyActivityLog = recordDailyActivityEntry(draft.dailyActivityLog, logDayKey, {
    xp: totalXpAdded,
    mins: activityMeta?.mins || 0,
    lessons: activityMeta?.lessons || 0,
    practice: activityMeta?.practice || 0,
  });
  const nextWeeklyXpHistory = syncWeeklyXpHistoryEntry(
    draft.weeklyXpHistory,
    nextDailyActivityLog,
    draft.currentWeekKey
  );

  const nextLevel = getLevelInfo(nextXp);
  const leveledUp = nextLevel.level > prevLevel.level;

  const capNote = coinCalc.capped ? ' (Daily coin cap reached)' : '';
  const combinedToast = toastMsg ? `${toastMsg}${streakToastNote}${capNote}` : null;

  const finalized = {
    ...draft,
    xp: nextXp,
    coins: nextCoins,
    coinsEarnedToday: nextCoinsToday,
    dailyActivityLog: nextDailyActivityLog,
    weeklyXpHistory: nextWeeklyXpHistory,
    unlockedAchievementIds: Array.from(alreadyUnlocked),
    achievementPopup: newlyUnlocked[0] || draft.achievementPopup,
    levelUpEvent: leveledUp
      ? {
        newLevel: nextLevel.level,
        levelTitle: nextLevel.title,
        stageName: nextLevel.stageName,
      }
      : draft.levelUpEvent,
    toast: combinedToast
      ? { id: `${nextXp}-${nextCoins}-${combinedToast.length}`, message: combinedToast }
      : draft.toast,
  };

  return {
    ...finalized,
    notifications: syncNotifications(finalized),
  };
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'COMPLETE_LESSON_NODE': {
      const baseState = reconcileCalendarRollover(state, state.dayOffset, {
        isSimulated: false,
      });
      const { lessonId, nodeType, subject, correctCount, accuracy, isWorldFinal, durationMins } =
        action.payload;
      const previousRecord = baseState.completedLessons[lessonId];
      const reward = computeLessonOutcome({
        nodeType,
        accuracy,
        previousRecord,
        correctCount,
        streak: baseState.streak,
        isWorldFinal,
      });

      const totalXpGain = reward.totalXp;
      const totalCoinGain = reward.totalCoins;
      const cappedPreview = applyDailyCoinCap(totalCoinGain, baseState.coinsEarnedToday);
      const boostLabel =
        reward.boostBonusPct > 0 ? ` (incl. +${reward.boostBonusPct}% Streak Boost!)` : '';

      const updatedCompleted = {
        ...baseState.completedLessons,
        [lessonId]: {
          stars: reward.bestStars,
          accuracy: reward.bestAccuracy,
          completedAt: previousRecord?.completedAt || baseState.currentDayKey,
          xpEarned: (previousRecord?.xpEarned || 0) + totalXpGain,
          durationMins: getNodeStudyMinutes(lessonId, durationMins),
        },
      };

      const nextPaused = { ...baseState.pausedLessons };
      delete nextPaused[lessonId];

      const subjectText = String(subject).toLowerCase();
      const isSci =
        subjectText.includes('science') ||
        subjectText.includes('physics') ||
        subjectText.includes('chem') ||
        subjectText.includes('biology') ||
        subjectText.includes('bio') ||
        subjectText.includes('evs') ||
        subjectText.includes('ecology') ||
        subjectText.includes('botany');
      const isChap = nodeType === 'checkpoint' || nodeType === 'miniboss' || nodeType === 'boss';

      const prevWeeklyIds = Array.isArray(baseState.weeklyCompletedLessonIds)
        ? baseState.weeklyCompletedLessonIds
        : [];
      const nextWeeklyIds =
        !previousRecord && !prevWeeklyIds.includes(lessonId)
          ? [...prevWeeklyIds, lessonId]
          : prevWeeklyIds;

      const isHighAcc = Number(accuracy) >= 90;
      const lessonMins = getNodeStudyMinutes(lessonId, durationMins);

      const nextDraft = {
        ...baseState,
        completedLessons: updatedCompleted,
        pausedLessons: nextPaused,
        sessionLessons: reward.isFirstAttempt
          ? baseState.sessionLessons + 1
          : baseState.sessionLessons,
        weeklyCompletedLessonIds: nextWeeklyIds,
        weeklyLessons: nextWeeklyIds.length,
        dailyHighAccuracyCount: isHighAcc
          ? (baseState.dailyHighAccuracyCount || 0) + 1
          : baseState.dailyHighAccuracyCount || 0,
        highAccuracyCount: isHighAcc
          ? baseState.highAccuracyCount + 1
          : baseState.highAccuracyCount,
        perfectScores:
          reward.isFirstAttempt && Number(accuracy) === 100
            ? baseState.perfectScores + 1
            : baseState.perfectScores,
        scienceLessonsDone:
          reward.isFirstAttempt && isSci
            ? baseState.scienceLessonsDone + 1
            : baseState.scienceLessonsDone,
        chaptersCompleted:
          reward.isFirstAttempt && isChap
            ? baseState.chaptersCompleted + 1
            : baseState.chaptersCompleted,
        companion: {
          ...baseState.companion,
          mood: 'celebrating',
          lastReaction: `Awesome! ${reward.newStars}/3 stars earned (${accuracy}% accuracy)!`,
        },
      };

      const msg = reward.isFirstAttempt
        ? `Lesson complete! +${totalXpGain} XP & +${cappedPreview.granted} DEX Coins${boostLabel}`
        : reward.improved
          ? `Score improved! +${totalXpGain} XP${boostLabel}`
          : `Replayed lesson (+${totalXpGain} XP${boostLabel}). Improve stars for bonus rewards!`;

      return evaluateAchievementsAndLevel(nextDraft, totalXpGain, totalCoinGain, msg, true, {
        mins: lessonMins,
        lessons: reward.isFirstAttempt ? 1 : 0,
        practice: 0,
      });
    }

    case 'SAVE_PAUSED_LESSON': {
      const { lessonId, progress } = action.payload;
      return {
        ...state,
        pausedLessons: {
          ...state.pausedLessons,
          [lessonId]: progress,
        },
      };
    }

    case 'RECORD_PRACTICE': {
      const baseState = reconcileCalendarRollover(state, state.dayOffset, {
        isSimulated: false,
      });
      const { mode, modeId, title, scoreText, accuracy, correctCount, completedAtMs, durationMins } =
        action.payload;
      const PRACTICE_ORDER = ['quiz', 'memory', 'word', 'logic', 'timed'];
      const cooldownExpired =
        baseState.practiceCooldownUntil &&
        completedAtMs &&
        completedAtMs >= baseState.practiceCooldownUntil;
      const currentModes = cooldownExpired
        ? []
        : Array.isArray(baseState.completedPracticeModes)
          ? baseState.completedPracticeModes
          : [];

      const isCircuitMode = Boolean(modeId && PRACTICE_ORDER.includes(modeId));
      if (isCircuitMode && currentModes.includes(modeId)) {
        return {
          ...baseState,
          toast: {
            id: `pr-dup-${modeId}-${baseState.currentDayKey}`,
            message: `${mode} already completed in this 5-stage circuit! Play remaining stages for new rewards.`,
          },
        };
      }

      const boost = getStreakBoostInfo(baseState.streak);
      const basePracticeXp =
        REWARD_TABLE.COMPLETE_QUIZ.xp +
        (Math.max(0, Number(correctCount) || 0) * REWARD_TABLE.CORRECT_ANSWER.xp);
      const xpGain = Math.round(basePracticeXp * boost.multiplier);
      const coinGain = REWARD_TABLE.COMPLETE_QUIZ.coins;
      const boostNote = boost.bonusPct > 0 ? ` (+${boost.bonusPct}% Streak Boost!)` : '';
      const practiceMins =
        Number.isFinite(Number(durationMins)) && Number(durationMins) > 0
          ? Math.round(Number(durationMins))
          : 3;

      const entry = {
        id: `pr-${baseState.practiceHistory.length + 1}-${baseState.xp}`,
        mode,
        title,
        scoreText,
        xp: xpGain,
        coins: coinGain,
        mins: practiceMins,
        when: baseState.currentDayKey,
      };

      const nextModes =
        isCircuitMode && !currentModes.includes(modeId)
          ? [...currentModes, modeId]
          : currentModes;
      const allModesDone = nextModes.length >= PRACTICE_ORDER.length;
      const nextCooldownUntil =
        allModesDone && completedAtMs
          ? completedAtMs + 24 * 60 * 60 * 1000
          : cooldownExpired
            ? null
            : baseState.practiceCooldownUntil;

      const isHighAcc = Number(accuracy) >= 90;

      const nextDraft = {
        ...baseState,
        practiceHistory: [entry, ...baseState.practiceHistory].slice(0, 40),
        totalPracticeSessions:
          Math.max(baseState.totalPracticeSessions || 0, baseState.practiceHistory.length) + 1,
        completedPracticeModes: nextModes,
        practiceCooldownUntil: nextCooldownUntil,
        sessionPractice: baseState.sessionPractice + 1,
        dailyHighAccuracyCount: isHighAcc
          ? (baseState.dailyHighAccuracyCount || 0) + 1
          : baseState.dailyHighAccuracyCount || 0,
        highAccuracyCount: isHighAcc
          ? baseState.highAccuracyCount + 1
          : baseState.highAccuracyCount,
        companion: {
          ...baseState.companion,
          mood: 'excited',
          lastReaction: allModesDone
            ? 'All 5 Practice Arena challenges complete! Rest 24 hours before the next circuit!'
            : `Great practice round in ${mode}!`,
        },
      };

      const rewardMsg = allModesDone
        ? `All 5 Practice challenges done! Next circuit unlocks in 24h (+${xpGain} XP & +${coinGain} Coins)${boostNote}`
        : `${mode} complete! +${xpGain} XP & +${coinGain} DEX Coins${boostNote}`;

      return evaluateAchievementsAndLevel(
        nextDraft,
        xpGain,
        coinGain,
        rewardMsg,
        true,
        { mins: practiceMins, lessons: 0, practice: 1 }
      );
    }

    case 'UNLOCK_EXPIRED_PRACTICE': {
      return {
        ...state,
        completedPracticeModes: [],
        practiceCooldownUntil: null,
        toast: {
          id: `pr-unlock-${state.currentDayKey}`,
          message: '24-hour Practice cooldown finished! All 5 mini-games are unlocked again!',
        },
      };
    }

    case 'CLAIM_PRACTICE_HIGH_FIVE': {
      const sessionsCount = Math.max(
        state.totalPracticeSessions || 0,
        Array.isArray(state.practiceHistory) ? state.practiceHistory.length : 0
      );
      const claimed = Array.isArray(state.claimedHighFiveMilestones)
        ? state.claimedHighFiveMilestones
        : [];
      const nextMilestoneNum = claimed.length + 1;
      const requestedNum = Number(action.payload?.milestoneNumber) || nextMilestoneNum;
      const requiredSessions = nextMilestoneNum * 4;

      if (
        requestedNum !== nextMilestoneNum ||
        sessionsCount < requiredSessions ||
        claimed.includes(nextMilestoneNum)
      ) {
        return {
          ...state,
          toast: {
            id: `hf-lock-${nextMilestoneNum}-${sessionsCount}`,
            message: `Complete ${Math.max(0, requiredSessions - sessionsCount)} more practice sessions (${sessionsCount}/${requiredSessions}) to unlock High-Five #${nextMilestoneNum}!`,
          },
        };
      }

      const milestone = getPracticeHighFiveMilestone(nextMilestoneNum);

      return evaluateAchievementsAndLevel(
        {
          ...state,
          claimedHighFiveMilestones: [...claimed, nextMilestoneNum],
          companion: {
            ...state.companion,
            mood: 'celebrating',
            interactions: state.companion.interactions + 1,
            lastReaction: milestone.cheer,
          },
        },
        milestone.xpReward,
        milestone.coinReward,
        `High-Five #${nextMilestoneNum} Unlocked: ${milestone.stickerTag}! (+${milestone.xpReward} XP, +${milestone.coinReward} Coins)`,
        false
      );
    }

    case 'CLAIM_QUEST': {
      const baseState = reconcileCalendarRollover(state, state.dayOffset, {
        isSimulated: false,
      });
      const requestedId = action.payload?.quest?.id;
      const questDef = QUEST_DEFINITIONS.find((q) => q.id === requestedId);
      if (!questDef) return baseState;
      if (baseState.claimedQuestIds.includes(questDef.id)) return baseState;

      const metrics = computeProgressMetrics(baseState);
      const currentProgress = metrics[questDef.metricKey] || 0;
      if (currentProgress < questDef.target) {
        return {
          ...baseState,
          toast: {
            id: `q-lock-${questDef.id}-${currentProgress}`,
            message: `Complete "${questDef.title}" (${currentProgress}/${questDef.target}) before claiming.`,
          },
        };
      }

      const xpGain =
        questDef.xpReward ??
        (questDef.period === 'weekly'
          ? REWARD_TABLE.COMPLETE_WEEKLY_QUEST.xp
          : REWARD_TABLE.COMPLETE_DAILY_QUEST.xp);
      const coinGain =
        questDef.coinReward ??
        (questDef.period === 'weekly'
          ? REWARD_TABLE.COMPLETE_WEEKLY_QUEST.coins
          : REWARD_TABLE.COMPLETE_DAILY_QUEST.coins);

      return evaluateAchievementsAndLevel(
        {
          ...baseState,
          claimedQuestIds: [...baseState.claimedQuestIds, questDef.id],
        },
        xpGain,
        coinGain,
        `Quest claimed! +${xpGain} XP & +${coinGain} DEX Coins`,
        false
      );
    }

    case 'PURCHASE_STORE_ITEM': {
      const { item } = action.payload || {};
      const storeItem = STORE_ITEMS.find((entry) => entry.id === item?.id) || item;
      if (!storeItem) return state;

      const isConsumable = isConsumableStoreItem(storeItem);
      const isStreakFreezeConsumable = Boolean(
        storeItem.effectType === 'streak_freeze' ||
        storeItem.id === 'item-streak-freeze' ||
        storeItem.equipType === 'freeze'
      );
      const levelInfo = getLevelInfo(state.xp);

      if (!isConsumable && state.ownedItemIds.includes(storeItem.id)) {
        return {
          ...state,
          toast: { id: `dup-${storeItem.id}`, message: `You already own ${storeItem.name}!` },
        };
      }
      if (storeItem.minLevel && levelInfo.level < storeItem.minLevel) {
        return {
          ...state,
          toast: {
            id: `lvl-${storeItem.id}`,
            message: `Reach Level ${storeItem.minLevel} to unlock ${storeItem.name}!`,
          },
        };
      }
      if (storeItem.price > state.parentControls.storeSpendingLimit) {
        return {
          ...state,
          toast: {
            id: `limit-${storeItem.id}`,
            message: `Blocked by Parent Spending Limit (${state.parentControls.storeSpendingLimit} Coins).`,
          },
        };
      }
      if (state.coins < storeItem.price) {
        return {
          ...state,
          toast: {
            id: `short-${storeItem.id}-${state.coins}`,
            message: `Need ${storeItem.price - state.coins} more DEX Coins for ${storeItem.name}.`,
          },
        };
      }

      const nextOwnedItemIds = isConsumable
        ? state.ownedItemIds.filter((id) => id !== storeItem.id)
        : [...state.ownedItemIds, storeItem.id];

      const nextEquipped = { ...state.equipped };
      if (Object.prototype.hasOwnProperty.call(nextEquipped, 'freeze')) {
        delete nextEquipped.freeze;
      }
      if (!isConsumable && storeItem.equipType && storeItem.equipValue) {
        nextEquipped[storeItem.equipType] = storeItem.equipValue;
      }

      const currentFreezes = Math.max(0, Number(state.freeStreakFreezes || 0));
      const nextFreezes = isStreakFreezeConsumable ? currentFreezes + 1 : currentFreezes;
      const remainingCoins = state.coins - storeItem.price;

      const updatedPurchaseState = {
        ...state,
        coins: remainingCoins,
        ownedItemIds: nextOwnedItemIds,
        equipped: nextEquipped,
        freeStreakFreezes: nextFreezes,
        companion: {
          ...state.companion,
          mood: 'proud',
          lastReaction: isStreakFreezeConsumable
            ? `Shield stocked! You now have ${nextFreezes} Streak Freeze Shield${nextFreezes === 1 ? '' : 's'} ready.`
            : `Ooh! I love wearing ${storeItem.name}!`,
        },
        toast: isConsumable
          ? {
            id: `bought-${storeItem.id}-${remainingCoins}-${nextFreezes}`,
            message: isStreakFreezeConsumable
              ? `Purchased ${storeItem.name}! (${nextFreezes} Shield${nextFreezes === 1 ? '' : 's'} active)`
              : `Purchased ${storeItem.name}!`,
          }
          : {
            id: `bought-${storeItem.id}`,
            message: `Purchased & equipped ${storeItem.name}!`,
          },
      };

      return {
        ...updatedPurchaseState,
        notifications: syncNotifications(updatedPurchaseState),
      };
    }

    case 'EQUIP_STORE_ITEM': {
      const { item } = action.payload || {};
      const storeItem = STORE_ITEMS.find((entry) => entry.id === item?.id) || item;
      if (!storeItem || isConsumableStoreItem(storeItem) || !storeItem.equipType) {
        return state;
      }
      if (!state.ownedItemIds.includes(storeItem.id)) return state;
      const currentVal = state.equipped[storeItem.equipType];
      const toggled = currentVal === storeItem.equipValue ? null : storeItem.equipValue;
      return {
        ...state,
        equipped: {
          ...state.equipped,
          [storeItem.equipType]:
            toggled || (storeItem.equipType === 'skin' ? 'from-indigo-600 to-purple-600' : null),
        },
        toast: {
          id: `eq-${storeItem.id}-${Boolean(toggled)}`,
          message: toggled ? `Equipped ${storeItem.name}!` : `Unequipped ${storeItem.name}.`,
        },
      };
    }

    case 'SIMULATE_NEXT_DAY': {
      const nextOffset = (state.dayOffset || 0) + 1;
      const rolled = reconcileCalendarRollover(state, nextOffset, {
        isSimulated: true,
      });
      return {
        ...rolled,
        notifications: syncNotifications(rolled),
      };
    }

    case 'RECONCILE_CALENDAR_ROLLOVER': {
      const rolled = reconcileCalendarRollover(state, state.dayOffset, {
        isSimulated: false,
      });
      if (rolled === state) return state;
      return {
        ...rolled,
        notifications: syncNotifications(rolled),
      };
    }

    case 'LANDING_PREVIEW_BOOST': {
      // Ephemeral preview-only boost when logged out; never mutates authenticated users' real stats
      if (state.ownerScopeId) {
        return {
          ...state,
          toast: {
            id: `preview-auth-${Date.now()}`,
            message: 'Interactive preview only — complete Journey or Practice sessions to earn real XP!',
          },
        };
      }
      return {
        ...state,
        xp: state.xp + 65,
        coins: state.coins + 25,
      };
    }

    case 'REPAIR_STREAK': {
      const repairCost = 30;
      const broken = state.brokenStreak || 0;
      if (broken < 2 || state.streak > 0 || state.coins < repairCost) {
        return {
          ...state,
          toast: {
            id: `repair-err-${state.coins}`,
            message:
              state.coins < repairCost
                ? `Need ${repairCost - state.coins} more DEX Coins to repair your ${broken}-day streak!`
                : 'No paused streak available to repair right now.',
          },
        };
      }
      const nextHistory = state.streakHistory.includes(state.currentDayKey)
        ? state.streakHistory
        : [...state.streakHistory, state.currentDayKey].slice(-30);
      const repairedState = {
        ...state,
        coins: state.coins - repairCost,
        streak: broken,
        longestStreak: Math.max(state.longestStreak || 0, broken),
        brokenStreak: 0,
        lastActiveDayKey: state.currentDayKey,
        streakHistory: nextHistory,
        toast: {
          id: `repair-ok-${broken}`,
          message: `Streak Repaired! Your ${broken}-day flame is burning bright again!`,
        },
      };
      return {
        ...repairedState,
        notifications: syncNotifications(repairedState),
      };
    }

    case 'ASK_DEX_AI': {
      if (!state.parentControls?.aiEnabled) {
        return {
          ...state,
          toast: {
            id: `ai-paused-${state.currentDayKey}`,
            message: 'AI Tutor is paused by Parent Controls — open Parent Dashboard to re-enable.',
          },
        };
      }
      const { text, band, askedAtMs = 0 } = action.payload;
      const cleanPrompt = String(text || '').trim();
      if (!cleanPrompt) return state;

      const resetExpired = Boolean(
        state.aiCreditsResetAt && askedAtMs > 0 && askedAtMs >= state.aiCreditsResetAt
      );
      const availableCredits = resetExpired
        ? AI_DAILY_CREDITS
        : Math.min(AI_DAILY_CREDITS, state.aiCreditsRemaining ?? AI_DAILY_CREDITS);

      if (availableCredits <= 0) {
        return {
          ...state,
          toast: {
            id: `ai-cap-${state.currentDayKey}`,
            message: 'Daily 5/5 AI credit limit reached — resets automatically after 24 hours!',
          },
        };
      }

      const envReplies = DEX_RESPONSES[band] || DEX_RESPONSES.foundation;
      const lower = cleanPrompt.toLowerCase();
      let reply = envReplies.default;
      if (lower.includes('fraction') || lower.includes('pizza') || lower.includes('simpler')) {
        reply = envReplies.fraction || envReplies.maths || envReplies.default;
      } else if (lower.includes('motion') || lower.includes('force') || lower.includes('inertia')) {
        reply = envReplies.motion || envReplies.science || envReplies.default;
      } else if (lower.includes('gauss') || lower.includes('flux') || lower.includes('electric')) {
        reply = envReplies.gauss || envReplies.science || envReplies.default;
      } else if (lower.includes('similar') || lower.includes('quiz')) {
        reply = envReplies.quiz || envReplies.default;
      } else if (
        lower.includes('python') ||
        lower.includes('sql') ||
        lower.includes('stack') ||
        lower.includes('algorithm') ||
        lower.includes('binary') ||
        lower.includes('code') ||
        lower.includes('loop') ||
        lower.includes('debug')
      ) {
        reply = envReplies.cs || envReplies.default;
      } else if (
        lower.includes('english') ||
        lower.includes('grammar') ||
        lower.includes('noun') ||
        lower.includes('verb') ||
        lower.includes('tense') ||
        lower.includes('passive') ||
        lower.includes('rhetoric') ||
        lower.includes('precis')
      ) {
        reply = envReplies.english || envReplies.default;
      } else if (
        lower.includes('equator') ||
        lower.includes('history') ||
        lower.includes('constitution') ||
        lower.includes('monsoon') ||
        lower.includes('account') ||
        lower.includes('gdp') ||
        lower.includes('elasticity') ||
        lower.includes('commerce') ||
        lower.includes('humanities') ||
        lower.includes('social')
      ) {
        reply = envReplies.social || envReplies.default;
      } else if (
        lower.includes('plant') ||
        lower.includes('seed') ||
        lower.includes('photosynthesis') ||
        lower.includes('cell') ||
        lower.includes('acid') ||
        lower.includes('enthalpy') ||
        lower.includes('dna') ||
        lower.includes('mitosis') ||
        lower.includes('ohm') ||
        lower.includes('light') ||
        lower.includes('gravity') ||
        lower.includes('science') ||
        lower.includes('chemistry') ||
        lower.includes('biology') ||
        lower.includes('physics')
      ) {
        reply = envReplies.science || envReplies.default;
      } else if (
        lower.includes('equation') ||
        lower.includes('discriminant') ||
        lower.includes('angle') ||
        lower.includes('area') ||
        lower.includes('perimeter') ||
        lower.includes('calculus') ||
        lower.includes('derivative') ||
        lower.includes('limit') ||
        lower.includes('integral') ||
        lower.includes('function') ||
        lower.includes('domain') ||
        lower.includes('trig') ||
        lower.includes('math')
      ) {
        reply = envReplies.maths || envReplies.default;
      } else if (lower.includes('example') || lower.includes('step')) {
        reply = envReplies.maths || envReplies.science || envReplies.default;
      }

      const nextCredits = availableCredits - 1;
      const nextResetAt =
        !resetExpired && state.aiCreditsResetAt
          ? state.aiCreditsResetAt
          : askedAtMs > 0
            ? askedAtMs + AI_RESET_DURATION_MS
            : state.aiCreditsResetAt;
      const idBase = state.tutorMessages.length + 1;

      return {
        ...state,
        aiCreditsRemaining: nextCredits,
        aiCreditsResetAt: nextResetAt,
        companion: {
          ...state.companion,
          mood: 'thinking',
          interactions: state.companion.interactions + 1,
        },
        tutorMessages: [
          ...state.tutorMessages,
          { id: `u-${idBase}`, sender: 'student', text: cleanPrompt },
          { id: `d-${idBase}`, sender: 'dex', text: reply },
        ],
      };
    }

    case 'REFRESH_AI_CREDITS': {
      const nowMs = action.payload?.nowMs || 0;
      if (!state.aiCreditsResetAt || (nowMs > 0 && nowMs < state.aiCreditsResetAt)) {
        return state;
      }
      return {
        ...state,
        aiCreditsRemaining: AI_DAILY_CREDITS,
        aiCreditsResetAt: null,
        toast: {
          id: `ai-reset-${nowMs}`,
          message: '24-hour reset complete! 5 daily DEXTRO AI credits unlocked!',
        },
      };
    }

    case 'REPORT_AI_ANSWER': {
      const { msgId } = action.payload;
      if (state.reportedAiIds.includes(msgId)) return state;
      return {
        ...state,
        reportedAiIds: [...state.reportedAiIds, msgId],
        toast: { id: `rep-${msgId}`, message: 'Answer flagged for parent review.' },
      };
    }

    case 'RESOLVE_REPORTED_AI': {
      const { msgId } = action.payload;
      return {
        ...state,
        reportedAiIds: state.reportedAiIds.filter((id) => id !== msgId),
        toast: { id: `res-${msgId}`, message: 'Flagged AI answer marked reviewed.' },
      };
    }

    case 'INTERACT_COMPANION': {
      const { mood, reaction } = action.payload;
      return {
        ...state,
        companion: {
          mood,
          interactions: state.companion.interactions + 1,
          lastReaction: reaction,
        },
      };
    }

    case 'RESPOND_CHALLENGE': {
      const { inviteId, decision } = action.payload;
      const nextState = {
        ...state,
        challengeInvites: state.challengeInvites.map((inv) =>
          inv.id === inviteId ? { ...inv, status: decision } : inv
        ),
        toast: {
          id: `inv-${inviteId}-${decision}`,
          message:
            decision === 'accepted'
              ? 'Challenge accepted! Earn XP on Journey or Practice!'
              : 'Challenge invitation declined.',
        },
      };
      return {
        ...nextState,
        notifications: syncNotifications(nextState),
      };
    }

    case 'CHEER_FRIEND': {
      const { friendId, handle } = action.payload;
      return {
        ...state,
        cheeredFriendIds: state.cheeredFriendIds.includes(friendId)
          ? state.cheeredFriendIds
          : [...state.cheeredFriendIds, friendId],
        toast: { id: `cheer-${friendId}`, message: `High-fived ${handle}!` },
      };
    }

    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.id === action.payload ? { ...n, read: true } : n
        ),
      };

    case 'CLEAR_NOTIFICATIONS':
      return {
        ...state,
        notifications: state.notifications.map((n) => ({ ...n, read: true })),
      };

    case 'UPDATE_SETTINGS': {
      const updatedState = {
        ...state,
        dailyGoalXp: action.payload.dailyGoalXp ?? state.dailyGoalXp,
        settings: {
          ...state.settings,
          ...action.payload,
          defaultsV2Applied: true,
        },
      };
      return {
        ...updatedState,
        notifications: syncNotifications(updatedState),
      };
    }

    case 'UPDATE_PARENT_CONTROLS':
      return {
        ...state,
        parentControls: { ...state.parentControls, ...action.payload },
        toast: { id: `parent-ctl-${Date.now()}`, message: 'Parent controls updated!' },
      };

    case 'DISMISS_LEVEL_UP':
      return { ...state, levelUpEvent: null };

    case 'DISMISS_ACHIEVEMENT':
      return { ...state, achievementPopup: null };

    case 'DISMISS_TOAST':
      return { ...state, toast: null };

    case 'SWITCH_USER_STATE': {
      const nextScopeId = action.payload?.scopeId ?? null;
      const { state: loaded, migration } = loadUserPersistedState(
        nextScopeId,
        buildDefaultState()
      );
      const cleanLoaded = sanitizeLegacyConsumables(loaded);
      return {
        ...cleanLoaded,
        ownerScopeId: nextScopeId,
        legacyMigration: migration,
        notifications: syncNotifications(cleanLoaded),
        levelUpEvent: null,
        achievementPopup: null,
        toast: null,
      };
    }

    case 'RESET_DEMO': {
      if (state.ownerScopeId) {
        clearUserPersistedState(state.ownerScopeId);
      }
      return {
        ...buildDefaultState(),
        ownerScopeId: state.ownerScopeId ?? null,
        legacyMigration: state.legacyMigration || { status: 'none' },
        toast: { id: 'reset-clean', message: 'Current user demo progress reset cleanly!' },
      };
    }

    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const { isAuthenticated, user } = useAuth();
  // Distinct logged-out state (null): unauthenticated visitors never load or save any demo account's progress
  const activeUserId = isAuthenticated && user?.id ? user.id : null;

  const [state, dispatch] = useReducer(gameReducer, activeUserId, (initialScope) => {
    const { state: loaded, migration } = loadUserPersistedState(
      initialScope,
      buildDefaultState()
    );
    const cleanLoaded = sanitizeLegacyConsumables(loaded);
    return {
      ...cleanLoaded,
      ownerScopeId: initialScope,
      legacyMigration: migration,
      notifications: syncNotifications(cleanLoaded),
    };
  });

  useEffect(() => {
    if (state.legacyMigration?.status === 'unverified_preserved') {
      console.warn(
        '[DEXTRO Migration Notice]',
        state.legacyMigration.reason ||
        'Legacy dextro_state_v3 ownership could not be verified and was preserved untouched.'
      );
    }
  }, [state.legacyMigration]);

  useEffect(() => {
    if (state.ownerScopeId !== activeUserId) {
      dispatch({ type: 'SWITCH_USER_STATE', payload: { scopeId: activeUserId } });
    }
  }, [activeUserId, state.ownerScopeId]);

  useEffect(() => {
    if (!activeUserId || state.ownerScopeId !== activeUserId) return;
    const {
      levelUpEvent,
      achievementPopup,
      toast,
      ownerScopeId,
      legacyMigration,
      ...persistable
    } = state;
    void levelUpEvent;
    void achievementPopup;
    void toast;
    void ownerScopeId;
    void legacyMigration;
    saveUserPersistedState(activeUserId, persistable);
  }, [state, activeUserId]);

  useEffect(() => {
    if (!activeUserId) return undefined;
    const checkRollover = () => {
      const expectedDay = getLocalDayKey(state.dayOffset || 0);
      const expectedWeek = getMondayWeekKey(state.dayOffset || 0);
      if (expectedDay !== state.currentDayKey || expectedWeek !== state.currentWeekKey) {
        dispatch({ type: 'RECONCILE_CALENDAR_ROLLOVER' });
      }
    };
    checkRollover();
    const intervalId =
      typeof window !== 'undefined' && typeof window.setInterval === 'function'
        ? window.setInterval(checkRollover, 60000)
        : null;
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('focus', checkRollover);
    }
    return () => {
      if (intervalId !== null && typeof window.clearInterval === 'function') {
        window.clearInterval(intervalId);
      }
      if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
        window.removeEventListener('focus', checkRollover);
      }
    };
  }, [activeUserId, state.dayOffset, state.currentDayKey, state.currentWeekKey]);

  useEffect(() => {
    if (!state.toast) return undefined;
    const t = window.setTimeout(() => dispatch({ type: 'DISMISS_TOAST' }), 3600);
    return () => window.clearTimeout(t);
  }, [state.toast]);

  const userBand = user?.band || 'foundation';
  const levelInfo = getLevelInfo(state.xp);
  const progressMetrics = computeProgressMetrics(state);
  const weeklyData = getWeeklyProgressData(state.dailyActivityLog, state.currentDayKey);
  const monthlyData = getMonthlyTrendData(
    state.dailyActivityLog,
    state.weeklyXpHistory,
    state.currentDayKey
  );
  const subjectProgress = getBandSubjectProgress(state.completedLessons, userBand);
  const accuracyStats = getAccuracyStats(state.completedLessons);
  const studyMinutesStats = getTotalStudyMinutes(state.dailyActivityLog);
  const unreadNotificationsCount = (
    Array.isArray(state.notifications) ? state.notifications : []
  ).filter((n) => !n.read).length;

  const getLeaderboardData = useCallback(
    (tab = 'weekly') =>
      buildBandLeaderboard({
        band: userBand,
        user,
        xp: state.xp,
        weeklyXp: weeklyData.weeklyXp,
        streak: state.streak,
        equipped: state.equipped,
        tab,
      }),
    [userBand, user, state.xp, weeklyData.weeklyXp, state.streak, state.equipped]
  );

  const completeLessonNode = useCallback(
    (payload) => dispatch({ type: 'COMPLETE_LESSON_NODE', payload }),
    []
  );
  const savePausedLesson = useCallback(
    (lessonId, progress) => dispatch({ type: 'SAVE_PAUSED_LESSON', payload: { lessonId, progress } }),
    []
  );
  const recordPracticeActivity = useCallback(
    (payload) =>
      dispatch({
        type: 'RECORD_PRACTICE',
        payload: {
          ...payload,
          completedAtMs: payload?.completedAtMs ?? Date.now(),
        },
      }),
    []
  );
  const unlockExpiredPractice = useCallback(
    () => dispatch({ type: 'UNLOCK_EXPIRED_PRACTICE' }),
    []
  );
  const claimPracticeHighFive = useCallback(
    (milestoneNumber) =>
      dispatch({ type: 'CLAIM_PRACTICE_HIGH_FIVE', payload: { milestoneNumber } }),
    []
  );
  const claimQuest = useCallback((quest) => dispatch({ type: 'CLAIM_QUEST', payload: { quest } }), []);
  const purchaseStoreItem = useCallback(
    (item) => dispatch({ type: 'PURCHASE_STORE_ITEM', payload: { item } }),
    []
  );
  const equipStoreItem = useCallback(
    (item) => dispatch({ type: 'EQUIP_STORE_ITEM', payload: { item } }),
    []
  );
  const simulateNextDay = useCallback(() => dispatch({ type: 'SIMULATE_NEXT_DAY' }), []);
  const repairStreak = useCallback(() => dispatch({ type: 'REPAIR_STREAK' }), []);
  const aiGuardRef = useRef({
    aiEnabled: true,
    creditsRemaining: AI_DAILY_CREDITS,
    creditsResetAt: null,
  });

  useEffect(() => {
    aiGuardRef.current = {
      aiEnabled: Boolean(state.parentControls?.aiEnabled),
      creditsRemaining: state.aiCreditsRemaining ?? AI_DAILY_CREDITS,
      creditsResetAt: state.aiCreditsResetAt ?? null,
    };
  }, [state.parentControls?.aiEnabled, state.aiCreditsRemaining, state.aiCreditsResetAt]);

  const askDex = useCallback((text, band) => {
    const clean = String(text || '').trim();
    if (!clean) {
      return { ok: false, error: 'Please type a question first (0 credits deducted).' };
    }
    const { aiEnabled, creditsRemaining, creditsResetAt } = aiGuardRef.current;
    if (!aiEnabled) {
      return { ok: false, error: 'AI Tutor is paused by Parent Controls.' };
    }
    const nowMs = Date.now();
    const expired = Boolean(creditsResetAt && nowMs >= creditsResetAt);
    const available = expired ? AI_DAILY_CREDITS : creditsRemaining;
    if (available <= 0) {
      return { ok: false, error: 'Daily 5/5 AI credit limit reached — resets after 24 hours.' };
    }
    dispatch({ type: 'ASK_DEX_AI', payload: { text: clean, band, askedAtMs: nowMs } });
    return { ok: true };
  }, []);
  const refreshExpiredAiCredits = useCallback(
    () => dispatch({ type: 'REFRESH_AI_CREDITS', payload: { nowMs: Date.now() } }),
    []
  );
  const reportAiAnswer = useCallback(
    (msgId) => dispatch({ type: 'REPORT_AI_ANSWER', payload: { msgId } }),
    []
  );
  const resolveReportedAi = useCallback(
    (msgId) => dispatch({ type: 'RESOLVE_REPORTED_AI', payload: { msgId } }),
    []
  );
  const interactCompanion = useCallback(
    (mood, reaction) => dispatch({ type: 'INTERACT_COMPANION', payload: { mood, reaction } }),
    []
  );
  const respondChallenge = useCallback(
    (inviteId, decision) => dispatch({ type: 'RESPOND_CHALLENGE', payload: { inviteId, decision } }),
    []
  );
  const cheerFriend = useCallback(
    (friendId, handle) => dispatch({ type: 'CHEER_FRIEND', payload: { friendId, handle } }),
    []
  );
  const markNotificationRead = useCallback(
    (id) => dispatch({ type: 'MARK_NOTIFICATION_READ', payload: id }),
    []
  );
  const markAllNotificationsRead = useCallback(() => dispatch({ type: 'CLEAR_NOTIFICATIONS' }), []);
  const updateSettings = useCallback((patch) => dispatch({ type: 'UPDATE_SETTINGS', payload: patch }), []);
  const updateParentControls = useCallback(
    (patch) => dispatch({ type: 'UPDATE_PARENT_CONTROLS', payload: patch }),
    []
  );
  const triggerLandingDemoBoost = useCallback(
    () => dispatch({ type: 'LANDING_PREVIEW_BOOST' }),
    []
  );
  const resetDemo = useCallback(() => dispatch({ type: 'RESET_DEMO' }), []);

  return (
    <GameContext.Provider
      value={{
        ...state,
        level: levelInfo.level,
        levelTitle: levelInfo.title,
        stageName: levelInfo.stageName,
        levelMeta: levelInfo,
        xpInCurrentLevel: levelInfo.xpIntoLevel,
        xpRequiredPerLevel: levelInfo.xpSpan,
        progressMetrics,
        weeklyXp: weeklyData.weeklyXp,
        weeklyProgress: weeklyData.days,
        weeklyActiveDays: weeklyData.activeDays,
        weeklyHasData: weeklyData.hasData,
        weeklyStudyMinutes: weeklyData.weeklyMins,
        totalStudyMinutes: studyMinutesStats.totalMins,
        hasTrackedStudyMinutes: studyMinutesStats.hasTrackedMinutes,
        monthlyTrend: monthlyData.points,
        monthlyTrendHasData: monthlyData.hasData,
        subjectProgress,
        accuracyStats,
        getLeaderboardData,
        totalPracticeSessions: Math.max(
          state.totalPracticeSessions || 0,
          Array.isArray(state.practiceHistory) ? state.practiceHistory.length : 0
        ),
        unreadNotificationsCount,
        activeUserId: state.ownerScopeId,
        legacyMigration: state.legacyMigration,
        activeProfile: WORLD_PROFILES[user?.band || 'foundation'] || WORLD_PROFILES.foundation,
        completeLessonNode,
        savePausedLesson,
        recordPracticeActivity,
        unlockExpiredPractice,
        claimPracticeHighFive,
        claimQuest,
        purchaseStoreItem,
        equipStoreItem,
        simulateNextDay,
        repairStreak,
        askDex,
        refreshExpiredAiCredits,
        reportAiAnswer,
        resolveReportedAi,
        interactCompanion,
        respondChallenge,
        cheerFriend,
        markNotificationRead,
        markAllNotificationsRead,
        updateSettings,
        updateParentControls,
        triggerLandingDemoBoost,
        resetDemo,
        dismissLevelUp: () => dispatch({ type: 'DISMISS_LEVEL_UP' }),
        dismissAchievementPopup: () => dispatch({ type: 'DISMISS_ACHIEVEMENT' }),
      }}
    >
      {children}
    </GameContext.Provider>
  );
}
