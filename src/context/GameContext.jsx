import { useCallback, useEffect, useReducer } from 'react';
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
import { getPracticeHighFiveMilestone } from '../data/animals';
import { LEARNING_WORLDS } from '../data/worlds';
import { DEX_RESPONSES, WORLD_PROFILES } from '../data/platformData';
import { applyDailyCoinCap, getLevelInfo } from '../utils/xp';
import {
  daysBetweenDayKeys,
  getLocalDayKey,
  getMondayWeekKey,
} from '../utils/dates';
import { calculateLessonReward } from '../utils/scoring';
import {
  clearUserPersistedState,
  loadUserPersistedState,
  saveUserPersistedState,
} from '../utils/storage';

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
  const totalStars = Object.values(completedLessons).reduce(
    (sum, item) => sum + (item?.stars || 0),
    0
  );

  let worldsUnlocked = 1;
  for (let i = 0; i < LEARNING_WORLDS.length - 1; i += 1) {
    const w = LEARNING_WORLDS[i];
    const lastNode = w.nodes[w.nodes.length - 1];
    if (completedLessons[lastNode.id] || state?.settings?.unlockAllDemoWorlds) {
      worldsUnlocked = Math.max(worldsUnlocked, i + 2);
    } else {
      break;
    }
  }
  if (state?.settings?.unlockAllDemoWorlds) {
    worldsUnlocked = LEARNING_WORLDS.length;
  }

  return {
    xp: state?.xp || 0,
    streak: state?.streak || 0,
    streakCheck: state?.lastActiveDayKey === state?.currentDayKey ? 1 : 0,
    sessionXp: state?.sessionXp || 0,
    sessionLessons: state?.sessionLessons || 0,
    completedLessonsTotal: completedKeys.length,
    highAccuracyCount: state?.highAccuracyCount || 0,
    perfectScores: state?.perfectScores || 0,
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
  const unchangedStreak =
    prevStreakNotif &&
    prevStreakNotif.title === streakTitle &&
    prevStreakNotif.message === streakMsg;

  const singleStreakNotification = remindersActive
    ? {
        id: 'notif-streak-system',
        type: 'streak',
        title: streakTitle,
        message: streakMsg,
        time: securedToday ? 'Active Today' : 'Today',
        read: unchangedStreak ? Boolean(prevStreakNotif.read) : false,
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

function evaluateAchievementsAndLevel(state, xpDelta, coinDelta, toastMsg, markActivity = false) {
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
    if (!state.lastActiveDayKey || gap === 1) {
      nextStreak = state.streak + 1;
    } else if (gap === 2 && nextFreezes > 0) {
      nextFreezes -= 1;
      nextStreak = state.streak + 1;
      const skippedDayKey = getLocalDayKey((state.dayOffset || 0) - 1);
      if (!nextStreakFrozenHistory.includes(skippedDayKey)) {
        nextStreakFrozenHistory = [...nextStreakFrozenHistory, skippedDayKey].slice(-30);
      }
      streakToastNote = ' (Streak Freeze protected your streak!)';
    } else if (gap > 1) {
      nextStreak = 1;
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

  let draft = {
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
  const newlyUnlocked = [];

  for (const ach of ACHIEVEMENTS_CATALOG) {
    if (
      !draft.unlockedAchievementIds.includes(ach.id) &&
      (metrics[ach.metricKey] || 0) >= ach.target
    ) {
      newlyUnlocked.push(ach);
      nextXp += ach.xpReward;
      const bonusCap = applyDailyCoinCap(ach.coinReward, nextCoinsToday);
      nextCoins += bonusCap.granted;
      nextCoinsToday += bonusCap.granted;
    }
  }

  const nextLevel = getLevelInfo(nextXp);
  const leveledUp = nextLevel.level > prevLevel.level;

  const capNote = coinCalc.capped ? ' (Daily coin cap reached)' : '';
  const combinedToast = toastMsg ? `${toastMsg}${streakToastNote}${capNote}` : null;

  const finalized = {
    ...draft,
    xp: nextXp,
    coins: nextCoins,
    coinsEarnedToday: nextCoinsToday,
    unlockedAchievementIds: [
      ...draft.unlockedAchievementIds,
      ...newlyUnlocked.map((a) => a.id),
    ],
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
      const { lessonId, nodeType, subject, correctCount, accuracy, isWorldFinal } = action.payload;
      const previousRecord = state.completedLessons[lessonId];
      const reward = calculateLessonReward({
        nodeType,
        accuracy,
        previousRecord,
        isWorldFinalUnlock: isWorldFinal,
      });

      const answerXp = correctCount * REWARD_TABLE.CORRECT_ANSWER.xp;
      const boost = getStreakBoostInfo(state.streak);
      const baseLessonXp = reward.xp + answerXp;
      const totalXpGain = Math.round(baseLessonXp * boost.multiplier);
      const totalCoinGain = reward.coins;
      const boostLabel = boost.bonusPct > 0 ? ` (incl. +${boost.bonusPct}% Streak Boost!)` : '';

      const updatedCompleted = {
        ...state.completedLessons,
        [lessonId]: {
          stars: reward.bestStars,
          accuracy: reward.bestAccuracy,
          completedAt: state.currentDayKey,
        },
      };

      const nextPaused = { ...state.pausedLessons };
      delete nextPaused[lessonId];

      const isSci = String(subject).toLowerCase().includes('science') || String(subject).toLowerCase().includes('physics') || String(subject).toLowerCase().includes('chem');
      const isChap = nodeType === 'checkpoint' || nodeType === 'miniboss' || nodeType === 'boss';

      const nextDraft = {
        ...state,
        completedLessons: updatedCompleted,
        pausedLessons: nextPaused,
        sessionLessons: reward.isFirstAttempt ? state.sessionLessons + 1 : state.sessionLessons,
        highAccuracyCount: accuracy >= 90 ? state.highAccuracyCount + 1 : state.highAccuracyCount,
        perfectScores: accuracy === 100 ? state.perfectScores + 1 : state.perfectScores,
        scienceLessonsDone: reward.isFirstAttempt && isSci ? state.scienceLessonsDone + 1 : state.scienceLessonsDone,
        chaptersCompleted: reward.isFirstAttempt && isChap ? state.chaptersCompleted + 1 : state.chaptersCompleted,
        companion: {
          ...state.companion,
          mood: 'celebrating',
          lastReaction: `Awesome! ${reward.newStars}/3 stars earned (${accuracy}% accuracy)!`,
        },
      };

      const msg = reward.isFirstAttempt
        ? `Lesson complete! +${totalXpGain} XP & +${totalCoinGain} DEX Coins${boostLabel}`
        : reward.improved
          ? `Score improved! +${totalXpGain} XP${boostLabel}`
          : `Replayed lesson (+${totalXpGain} XP${boostLabel}). Improve stars for bonus rewards!`;

      return evaluateAchievementsAndLevel(nextDraft, totalXpGain, totalCoinGain, msg, true);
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
      const { mode, modeId, title, scoreText, accuracy, correctCount, completedAtMs } =
        action.payload;
      const PRACTICE_ORDER = ['quiz', 'memory', 'word', 'logic', 'timed'];
      const cooldownExpired =
        state.practiceCooldownUntil && completedAtMs && completedAtMs >= state.practiceCooldownUntil;
      const currentModes = cooldownExpired
        ? []
        : Array.isArray(state.completedPracticeModes)
          ? state.completedPracticeModes
          : [];

      const boost = getStreakBoostInfo(state.streak);
      const basePracticeXp = REWARD_TABLE.COMPLETE_QUIZ.xp + correctCount * REWARD_TABLE.CORRECT_ANSWER.xp;
      const xpGain = Math.round(basePracticeXp * boost.multiplier);
      const coinGain = REWARD_TABLE.COMPLETE_QUIZ.coins;
      const boostNote = boost.bonusPct > 0 ? ` (+${boost.bonusPct}% Streak Boost!)` : '';

      const entry = {
        id: `pr-${state.practiceHistory.length + 1}-${state.xp}`,
        mode,
        title,
        scoreText,
        xp: xpGain,
        coins: coinGain,
        when: state.currentDayKey,
      };

      const nextModes =
        modeId && PRACTICE_ORDER.includes(modeId) && !currentModes.includes(modeId)
          ? [...currentModes, modeId]
          : currentModes;
      const allModesDone = nextModes.length >= PRACTICE_ORDER.length;
      const nextCooldownUntil =
        allModesDone && completedAtMs
          ? completedAtMs + 24 * 60 * 60 * 1000
          : cooldownExpired
            ? null
            : state.practiceCooldownUntil;

      const nextDraft = {
        ...state,
        practiceHistory: [entry, ...state.practiceHistory].slice(0, 40),
        totalPracticeSessions:
          Math.max(state.totalPracticeSessions || 0, state.practiceHistory.length) + 1,
        completedPracticeModes: nextModes,
        practiceCooldownUntil: nextCooldownUntil,
        sessionPractice: state.sessionPractice + 1,
        highAccuracyCount: accuracy >= 90 ? state.highAccuracyCount + 1 : state.highAccuracyCount,
        perfectScores: accuracy === 100 ? state.perfectScores + 1 : state.perfectScores,
        companion: {
          ...state.companion,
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
        true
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
      const { quest } = action.payload;
      if (state.claimedQuestIds.includes(quest.id)) return state;

      const xpGain =
        quest.period === 'weekly'
          ? REWARD_TABLE.COMPLETE_WEEKLY_QUEST.xp
          : REWARD_TABLE.COMPLETE_DAILY_QUEST.xp;
      const coinGain =
        quest.period === 'weekly'
          ? REWARD_TABLE.COMPLETE_WEEKLY_QUEST.coins
          : REWARD_TABLE.COMPLETE_DAILY_QUEST.coins;

      return evaluateAchievementsAndLevel(
        {
          ...state,
          claimedQuestIds: [...state.claimedQuestIds, quest.id],
        },
        xpGain,
        coinGain,
        `Quest claimed! +${xpGain} XP & +${coinGain} DEX Coins`,
        false
      );
    }

    case 'PURCHASE_STORE_ITEM': {
      const { item } = action.payload;
      const levelInfo = getLevelInfo(state.xp);
      if (state.ownedItemIds.includes(item.id)) {
        return {
          ...state,
          toast: { id: `dup-${item.id}`, message: `You already own ${item.name}!` },
        };
      }
      if (item.minLevel && levelInfo.level < item.minLevel) {
        return {
          ...state,
          toast: {
            id: `lvl-${item.id}`,
            message: `Reach Level ${item.minLevel} to unlock ${item.name}!`,
          },
        };
      }
      if (item.price > state.parentControls.storeSpendingLimit) {
        return {
          ...state,
          toast: {
            id: `limit-${item.id}`,
            message: `Blocked by Parent Spending Limit (${state.parentControls.storeSpendingLimit} Coins).`,
          },
        };
      }
      if (state.coins < item.price) {
        return {
          ...state,
          toast: {
            id: `short-${item.id}-${state.coins}`,
            message: `Need ${item.price - state.coins} more DEX Coins for ${item.name}.`,
          },
        };
      }

      const nextEquipped = { ...state.equipped };
      if (item.equipType && item.equipValue) {
        nextEquipped[item.equipType] = item.equipValue;
      }

      const updatedPurchaseState = {
        ...state,
        coins: state.coins - item.price,
        ownedItemIds: [...state.ownedItemIds, item.id],
        equipped: nextEquipped,
        freeStreakFreezes:
          item.equipType === 'freeze' ? state.freeStreakFreezes + 1 : state.freeStreakFreezes,
        companion: {
          ...state.companion,
          mood: 'proud',
          lastReaction: `Ooh! I love wearing ${item.name}!`,
        },
        toast: { id: `bought-${item.id}`, message: `Purchased & equipped ${item.name}!` },
      };

      return {
        ...updatedPurchaseState,
        notifications: syncNotifications(updatedPurchaseState),
      };
    }

    case 'EQUIP_STORE_ITEM': {
      const { item } = action.payload;
      if (!state.ownedItemIds.includes(item.id)) return state;
      const currentVal = state.equipped[item.equipType];
      const toggled = currentVal === item.equipValue ? null : item.equipValue;
      return {
        ...state,
        equipped: {
          ...state.equipped,
          [item.equipType]:
            toggled || (item.equipType === 'skin' ? 'from-indigo-600 to-purple-600' : null),
        },
        toast: {
          id: `eq-${item.id}-${Boolean(toggled)}`,
          message: toggled ? `Equipped ${item.name}!` : `Unequipped ${item.name}.`,
        },
      };
    }

    case 'SIMULATE_NEXT_DAY': {
      const nextOffset = state.dayOffset + 1;
      const nextDayKey = getLocalDayKey(nextOffset);
      const nextWeekKey = getMondayWeekKey(nextOffset);
      const weekChanged = nextWeekKey !== state.currentWeekKey;

      // Keep daily quests fresh, reset weekly quests on Monday, auto-apply freeze if previous day missed
      const missedYesterday =
        state.lastActiveDayKey && daysBetweenDayKeys(state.lastActiveDayKey, nextDayKey) > 1;
      let nextStreak = state.streak;
      let nextBrokenStreak = state.brokenStreak || 0;
      let nextFreezes = state.freeStreakFreezes;
      let nextFrozenHistory = Array.isArray(state.streakFrozenHistory)
        ? state.streakFrozenHistory
        : [];
      let note = `Simulated next day (${nextDayKey}). Daily quests & 5 AI credits reset!`;

      if (missedYesterday) {
        if (nextFreezes > 0) {
          nextFreezes -= 1;
          const yesterdayKey = getLocalDayKey(state.dayOffset);
          if (!nextFrozenHistory.includes(yesterdayKey)) {
            nextFrozenHistory = [...nextFrozenHistory, yesterdayKey].slice(-30);
          }
          note = `Next day (${nextDayKey}): Streak Freeze protected your ${nextStreak}-day streak!`;
        } else {
          nextBrokenStreak = state.streak >= 2 ? state.streak : 0;
          nextStreak = 0;
          note =
            nextBrokenStreak > 1
              ? `Next day (${nextDayKey}): Your ${nextBrokenStreak}-day streak paused—use Streak Repair (30 Coins) or study to restart!`
              : `Next day (${nextDayKey}): Streak paused—complete a lesson to restart!`;
        }
      }

      const keptClaimed = weekChanged
        ? []
        : state.claimedQuestIds.filter((id) => id.includes('weekly') || id.includes('bonus'));

      const simulatedState = {
        ...state,
        dayOffset: nextOffset,
        currentDayKey: nextDayKey,
        currentWeekKey: nextWeekKey,
        coinsEarnedToday: 0,
        sessionXp: 0,
        sessionLessons: 0,
        sessionPractice: 0,
        completedPracticeModes: [],
        practiceCooldownUntil: null,
        aiCreditsRemaining: AI_DAILY_CREDITS,
        aiCreditsResetAt: null,
        claimedQuestIds: keptClaimed,
        streak: nextStreak,
        longestStreak: Math.max(state.longestStreak || 0, nextStreak),
        brokenStreak: nextBrokenStreak,
        streakFrozenHistory: nextFrozenHistory,
        freeStreakFreezes: nextFreezes,
        companion: {
          ...state.companion,
          mood: missedYesterday ? 'sleepy' : 'happy',
          lastReaction: missedYesterday
            ? 'New day! Let’s keep your flame glowing today!'
            : 'Fresh quests await today!',
        },
        toast: { id: `sim-${nextDayKey}`, message: note },
      };

      return {
        ...simulatedState,
        notifications: syncNotifications(simulatedState),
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
      const { text, band, askedAtMs = 0 } = action.payload;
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
      const lower = text.toLowerCase();
      let reply = envReplies.default;
      if (lower.includes('fraction') || lower.includes('pizza') || lower.includes('simpler')) {
        reply = envReplies.fraction || envReplies.default;
      } else if (lower.includes('motion') || lower.includes('example') || lower.includes('force')) {
        reply = envReplies.motion || envReplies.default;
      } else if (lower.includes('gauss') || lower.includes('step')) {
        reply = envReplies.gauss || envReplies.default;
      } else if (lower.includes('similar') || lower.includes('quiz')) {
        reply = envReplies.quiz || envReplies.default;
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
          { id: `u-${idBase}`, sender: 'student', text },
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
      return {
        ...state,
        reportedAiIds: [...state.reportedAiIds, msgId],
        toast: { id: `rep-${msgId}`, message: 'Answer flagged for review (demo safety log).' },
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
      return {
        ...loaded,
        ownerScopeId: nextScopeId,
        legacyMigration: migration,
        notifications: syncNotifications(loaded),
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
    return {
      ...loaded,
      ownerScopeId: initialScope,
      legacyMigration: migration,
      notifications: syncNotifications(loaded),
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
    if (!state.toast) return undefined;
    const t = window.setTimeout(() => dispatch({ type: 'DISMISS_TOAST' }), 3600);
    return () => window.clearTimeout(t);
  }, [state.toast]);

  const levelInfo = getLevelInfo(state.xp);
  const progressMetrics = computeProgressMetrics(state);
  const unreadNotificationsCount = (
    Array.isArray(state.notifications) ? state.notifications : []
  ).filter((n) => !n.read).length;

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
  const askDex = useCallback(
    (text, band) =>
      dispatch({ type: 'ASK_DEX_AI', payload: { text, band, askedAtMs: Date.now() } }),
    []
  );
  const refreshExpiredAiCredits = useCallback(
    () => dispatch({ type: 'REFRESH_AI_CREDITS', payload: { nowMs: Date.now() } }),
    []
  );
  const reportAiAnswer = useCallback(
    (msgId) => dispatch({ type: 'REPORT_AI_ANSWER', payload: { msgId } }),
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
    () =>
      dispatch({
        type: 'RECORD_PRACTICE',
        payload: {
          mode: 'Landing Mini-Challenge',
          title: 'Quick Spark',
          scoreText: '1/1',
          accuracy: 100,
          correctCount: 5,
        },
      }),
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
        totalPracticeSessions: Math.max(
          state.totalPracticeSessions || 0,
          Array.isArray(state.practiceHistory) ? state.practiceHistory.length : 0
        ),
        unreadNotificationsCount,
        activeUserId: state.ownerScopeId,
        legacyMigration: state.legacyMigration,
        activeProfile: WORLD_PROFILES.foundation,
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
