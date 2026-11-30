export function getSimulatedDate(dayOffset = 0) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  now.setDate(now.getDate() + dayOffset);
  return now;
}

export function getLocalDayKey(dayOffset = 0) {
  const d = getSimulatedDate(dayOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getMondayWeekKey(dayOffset = 0) {
  const d = getSimulatedDate(dayOffset);
  const dayOfWeek = d.getDay(); // 0 = Sun, 1 = Mon ...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  d.setDate(d.getDate() + diffToMonday);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `week-${y}-${m}-${day}`;
}

export function daysBetweenDayKeys(keyA, keyB) {
  if (!keyA || !keyB) return 999;
  const a = new Date(`${keyA}T00:00:00`);
  const b = new Date(`${keyB}T00:00:00`);
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}
