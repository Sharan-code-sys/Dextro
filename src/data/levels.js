/*
 * Tunable Gamification Constants — Single Source of Truth
 * NOTE: In production (Node/Express + MongoDB planned), all XP, DEX Coin,
 * cap, and reward validations MUST be verified server-side.
 */

export const REWARD_TABLE = {
  COMPLETE_LESSON: { xp: 20, coins: 2 },
  CORRECT_ANSWER: { xp: 2, coins: 0 },
  INCORRECT_PARTICIPATION: { xp: 1, coins: 0 },
  PERFECT_SCORE_BONUS: { xp: 10, coins: 3 },
  COMPLETE_QUIZ: { xp: 10, coins: 2 },
  COMPLETE_CHECKPOINT: { xp: 50, coins: 10 },
  COMPLETE_DAILY_QUEST: { xp: 30, coins: 5 },
  COMPLETE_WEEKLY_QUEST: { xp: 100, coins: 15 },
  IMPROVE_PREVIOUS_SCORE: { xp: 20, coins: 0 },
  WORLD_COMPLETION: { xp: 150, coins: 20 },
  LEARNING_MILESTONE: { xp: 0, coins: 20 },
};

export const DAILY_COIN_CAP = 50;
export const AI_DAILY_CREDITS = 5;
export const AI_RESET_DURATION_MS = 24 * 60 * 60 * 1000;

export function getStreakBoostInfo(streak = 0) {
  const s = Number(streak) || 0;
  if (s >= 30) return { multiplier: 1.5, bonusPct: 50, tierLabel: 'Legend Flame (+50% XP)' };
  if (s >= 14) return { multiplier: 1.25, bonusPct: 25, tierLabel: 'Blazing Focus (+25% XP)' };
  if (s >= 7) return { multiplier: 1.2, bonusPct: 20, tierLabel: 'Weekly Warrior (+20% XP)' };
  if (s >= 3) return { multiplier: 1.1, bonusPct: 10, tierLabel: 'Spark Flame (+10% XP)' };
  return { multiplier: 1, bonusPct: 0, tierLabel: 'Starter Flame (Reach 3d for +10% XP)' };
}

export const LEVEL_CONFIG = [
  { level: 1, title: 'Beginner', minXp: 0, stageName: 'Hatchling', badgeColor: 'from-slate-400 to-slate-500' },
  { level: 2, title: 'Explorer', minXp: 200, stageName: 'Explorer', badgeColor: 'from-teal-500 to-cyan-500' },
  { level: 3, title: 'Challenger', minXp: 600, stageName: 'Challenger', badgeColor: 'from-indigo-500 to-blue-600' },
  { level: 4, title: 'Adventurer', minXp: 1300, stageName: 'Adventurer', badgeColor: 'from-purple-500 to-pink-500' },
  { level: 5, title: 'Master', minXp: 2500, stageName: 'Master', badgeColor: 'from-amber-400 to-orange-500' },
  { level: 6, title: 'Legend', minXp: 4500, stageName: 'Legend', badgeColor: 'from-yellow-400 via-rose-500 to-indigo-600' },
];

export const STAR_THRESHOLDS = {
  ONE_STAR: 50,
  TWO_STARS: 75,
  THREE_STARS: 90,
};

export const STREAK_MILESTONES = [
  {
    days: 3,
    title: '3-Day Spark Flame',
    xpReward: 15,
    coinReward: 10,
    shieldReward: 0,
  },
  {
    days: 7,
    title: '7-Day Weekly Warrior',
    xpReward: 30,
    coinReward: 20,
    shieldReward: 1,
  },
  {
    days: 14,
    title: '14-Day Fortnight Focus',
    xpReward: 50,
    coinReward: 35,
    shieldReward: 1,
  },
  {
    days: 21,
    title: '21-Day Habit Hero',
    xpReward: 75,
    coinReward: 45,
    shieldReward: 1,
  },
  {
    days: 30,
    title: '30-Day Cosmic Legend',
    xpReward: 120,
    coinReward: 50,
    shieldReward: 2,
  },
];

export const GRADE_BANDS = {
  foundation: {
    id: 'foundation',
    label: 'Foundation',
    classesRange: 'Classes 1–7',
    defaultClass: 5,
    tone: 'Playful, visual, encouraging',
    features: ['Audio Read-Aloud', 'Picture Questions', 'Match & Order Games'],
  },
  explorer: {
    id: 'explorer',
    label: 'Explorer',
    classesRange: 'Classes 8–10',
    defaultClass: 9,
    tone: 'Energetic, analytical, competitive',
    features: ['Chapter Paths', 'Assertion–Reason & Numericals', 'Timed Sprints'],
  },
  achiever: {
    id: 'achiever',
    label: 'Achiever',
    classesRange: 'Classes 11–12',
    defaultClass: 11,
    tone: 'Focused, mature, exam-ready',
    features: ['Formula Revision', 'Mock Drills', 'Dark Focus Emphasis'],
  },
};

export function getBandFromClass(classNum) {
  const num = Number(classNum) || 5;
  if (num <= 7) return 'foundation';
  if (num <= 10) return 'explorer';
  return 'achiever';
}
