import { REWARD_TABLE, STAR_THRESHOLDS, getStreakBoostInfo } from '../data/levels';

export function computeStarsFromAccuracy(accuracyPct) {
  if (accuracyPct >= STAR_THRESHOLDS.THREE_STARS) return 3;
  if (accuracyPct >= STAR_THRESHOLDS.TWO_STARS) return 2;
  if (accuracyPct >= STAR_THRESHOLDS.ONE_STAR) return 1;
  return 0;
}

export function calculateLessonReward({
  nodeType = 'lesson',
  accuracy,
  previousRecord,
  isWorldFinalUnlock = false,
}) {
  const newStars = Math.max(1, computeStarsFromAccuracy(accuracy));
  const isFirstAttempt = !previousRecord;
  const prevStars = previousRecord?.stars || 0;
  const prevAccuracy = previousRecord?.accuracy || 0;
  const improvedStars = !isFirstAttempt && newStars > prevStars;
  const improvedScore = !isFirstAttempt && accuracy > prevAccuracy;

  let xp = 0;
  let coins = 0;

  if (isFirstAttempt) {
    if (nodeType === 'checkpoint' || nodeType === 'miniboss' || nodeType === 'boss') {
      xp += REWARD_TABLE.COMPLETE_CHECKPOINT.xp;
      coins += REWARD_TABLE.COMPLETE_CHECKPOINT.coins;
    } else {
      xp += REWARD_TABLE.COMPLETE_LESSON.xp;
      coins += REWARD_TABLE.COMPLETE_LESSON.coins;
    }

    if (accuracy === 100) {
      xp += REWARD_TABLE.PERFECT_SCORE_BONUS.xp;
      coins += REWARD_TABLE.PERFECT_SCORE_BONUS.coins;
    }

    if (isWorldFinalUnlock) {
      xp += REWARD_TABLE.WORLD_COMPLETION.xp;
      coins += REWARD_TABLE.WORLD_COMPLETION.coins;
    }
  } else if (improvedStars || improvedScore) {
    xp += REWARD_TABLE.IMPROVE_PREVIOUS_SCORE.xp;
    if (improvedStars) {
      coins += 2;
    }
  }

  return {
    newStars,
    bestStars: Math.max(prevStars, newStars),
    bestAccuracy: Math.max(prevAccuracy, accuracy),
    xp,
    coins,
    isFirstAttempt,
    improved: improvedStars || improvedScore,
  };
}

/**
 * Single authoritative lesson reward calculator shared by LessonPage display and GameContext reducer.
 */
export function computeLessonOutcome({
  nodeType = 'lesson',
  accuracy = 0,
  previousRecord = null,
  correctCount = 0,
  streak = 0,
  isWorldFinal = false,
}) {
  const safeAccuracy = Math.max(0, Math.min(100, Number(accuracy) || 0));
  const safeCorrect = Math.max(0, Number(correctCount) || 0);
  const reward = calculateLessonReward({
    nodeType,
    accuracy: safeAccuracy,
    previousRecord,
    isWorldFinalUnlock: Boolean(isWorldFinal),
  });

  const answerXp = safeCorrect * REWARD_TABLE.CORRECT_ANSWER.xp;
  const baseXp = reward.xp + answerXp;
  const boost = getStreakBoostInfo(streak);
  const totalXp = Math.round(baseXp * boost.multiplier);

  return {
    ...reward,
    answerXp,
    baseXp,
    totalXp,
    totalCoins: reward.coins,
    boostMultiplier: boost.multiplier,
    boostBonusPct: boost.bonusPct,
    boostTierLabel: boost.tierLabel,
  };
}
