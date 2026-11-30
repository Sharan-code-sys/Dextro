import { DAILY_COIN_CAP, LEVEL_CONFIG } from '../data/levels';

export function getLevelInfo(xp = 0) {
  let current = LEVEL_CONFIG[0];
  let next = LEVEL_CONFIG[1] || null;

  for (let i = 0; i < LEVEL_CONFIG.length; i += 1) {
    if (xp >= LEVEL_CONFIG[i].minXp) {
      current = LEVEL_CONFIG[i];
      next = LEVEL_CONFIG[i + 1] || null;
    }
  }

  const nextMinXp = next ? next.minXp : current.minXp + 1000;
  const xpIntoLevel = Math.max(0, xp - current.minXp);
  const xpSpan = Math.max(1, nextMinXp - current.minXp);
  const xpToNext = next ? Math.max(0, next.minXp - xp) : 0;

  return {
    level: current.level,
    title: current.title,
    stageName: current.stageName,
    badgeColor: current.badgeColor,
    minXp: current.minXp,
    nextMinXp,
    nextTitle: next ? next.title : 'Legend Max',
    xpIntoLevel,
    xpSpan,
    xpToNext,
    progressPct: Math.min(100, Math.round((xpIntoLevel / xpSpan) * 100)),
  };
}

export function applyDailyCoinCap(requestedCoins, coinsEarnedToday) {
  const remaining = Math.max(0, DAILY_COIN_CAP - coinsEarnedToday);
  const granted = Math.min(Math.max(0, requestedCoins), remaining);
  return {
    granted,
    capped: requestedCoins > granted,
    remainingAfter: Math.max(0, remaining - granted),
  };
}
