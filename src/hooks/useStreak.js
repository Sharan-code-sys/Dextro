import { useGame } from '../context/useGame';
import { getLocalDayKey } from '../utils/dates';

export function useStreak() {
  const { streak, streakHistory, streakProtectedToday, lastActiveDayKey, dayOffset } =
    useGame();
  const todayKey = getLocalDayKey(dayOffset);
  const completedToday = lastActiveDayKey === todayKey;
  const nextMilestone = streak < 3 ? 3 : streak < 7 ? 7 : 30;

  return {
    streak,
    streakHistory,
    streakProtected: Boolean(streakProtectedToday),
    streakProtectedToday: Boolean(streakProtectedToday),
    completedToday,
    streakAtRisk: !completedToday && streak > 0,
    nextMilestone,
  };
}
