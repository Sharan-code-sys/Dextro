export const DEMO_ACCOUNTS = [
  {
    id: 'demo-foundation',
    username: 'StarFoxAarav',
    displayName: 'Aarav',
    email: 'aarav.demo@dextro.edu',
    gradeLabel: 'Class 5 · Foundation',
    worldFocus: 'discovery-island',
    avatarInitials: 'SA',
    title: 'Island Adventurer',
  },
  {
    id: 'demo-explorer',
    username: 'CometDiya',
    displayName: 'Diya',
    email: 'diya.demo@dextro.edu',
    gradeLabel: 'Class 9 · Explorer',
    worldFocus: 'science-galaxy',
    avatarInitials: 'CD',
    title: 'Science Trailblazer',
  },
  {
    id: 'demo-achiever',
    username: 'QuantumKabir',
    displayName: 'Kabir',
    email: 'kabir.demo@dextro.edu',
    gradeLabel: 'Class 11 · Achiever',
    worldFocus: 'mastery-universe',
    avatarInitials: 'QK',
    title: 'Calculus Strategist',
  },
];

export const LEAGUES = [
  { name: 'Bronze Spark', minXp: 0, badgeColor: 'from-amber-600 to-orange-500' },
  { name: 'Silver Comet', minXp: 250, badgeColor: 'from-slate-400 to-slate-600' },
  { name: 'Sapphire Orbit', minXp: 650, badgeColor: 'from-indigo-500 to-cyan-500' },
  { name: 'Emerald Crown', minXp: 1300, badgeColor: 'from-teal-500 to-emerald-600' },
  { name: 'Diamond Legend', minXp: 2500, badgeColor: 'from-purple-600 to-pink-500' },
];

export const DEMO_LEADERBOARD_USERS = [
  // Foundation band (1-7)
  { id: 'lb-f1', band: 'foundation', handle: 'PixelVivaan', grade: 'Class 6', weeklyXp: 260, globalXp: 580, streak: 6, isFriend: true, avatar: 'PV', skin: 'from-teal-500 to-cyan-500' },
  { id: 'lb-f2', band: 'foundation', handle: 'SkylineMeera', grade: 'Class 5', weeklyXp: 185, globalXp: 420, streak: 5, isFriend: true, avatar: 'SM', skin: 'from-rose-500 to-pink-500' },
  { id: 'lb-f3', band: 'foundation', handle: 'SunnyRohan', grade: 'Class 4', weeklyXp: 130, globalXp: 290, streak: 3, isFriend: false, avatar: 'SR', skin: 'from-amber-400 to-orange-500' },
  // Explorer band (8-10)
  { id: 'lb-e1', band: 'explorer', handle: 'NovaRiya', grade: 'Class 9', weeklyXp: 410, globalXp: 920, streak: 9, isFriend: true, avatar: 'NR', skin: 'from-purple-500 to-pink-500' },
  { id: 'lb-e2', band: 'explorer', handle: 'MathWizardDev', grade: 'Class 8', weeklyXp: 320, globalXp: 760, streak: 7, isFriend: true, avatar: 'MD', skin: 'from-indigo-500 to-cyan-500' },
  { id: 'lb-e3', band: 'explorer', handle: 'SparkTanvi', grade: 'Class 10', weeklyXp: 240, globalXp: 610, streak: 4, isFriend: false, avatar: 'ST', skin: 'from-teal-500 to-emerald-500' },
  // Achiever band (11-12)
  { id: 'lb-a1', band: 'achiever', handle: 'OrbitAnanya', grade: 'Class 11', weeklyXp: 520, globalXp: 1340, streak: 11, isFriend: true, avatar: 'OA', skin: 'from-indigo-600 to-violet-600' },
  { id: 'lb-a2', band: 'achiever', handle: 'PrismIshaan', grade: 'Class 12', weeklyXp: 440, globalXp: 1180, streak: 8, isFriend: true, avatar: 'PI', skin: 'from-cyan-500 to-blue-600' },
  { id: 'lb-a3', band: 'achiever', handle: 'VectorNeha', grade: 'Class 11', weeklyXp: 310, globalXp: 890, streak: 6, isFriend: false, avatar: 'VN', skin: 'from-purple-600 to-rose-500' },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-streak-system',
    type: 'streak',
    title: 'Streak System: 2-Day Flame Waiting!',
    message: 'Complete 1 lesson or practice session today to reach Day 3 and unlock +10% XP Boost! · 1 Freeze Shield ready.',
    time: 'Today',
    read: false,
  },
  {
    id: 'notif-challenge-inv-1',
    type: 'challenge',
    inviteId: 'inv-1',
    from: 'NovaRiya',
    title: 'Challenge Invite from NovaRiya',
    message: 'Weekend Science Sprint (80 XP) — Accept or decline this challenge request!',
    time: 'Today',
    read: false,
  },
  {
    id: 'notif-challenge-inv-2',
    type: 'challenge',
    inviteId: 'inv-2',
    from: 'PixelVivaan',
    title: 'Challenge Invite from PixelVivaan',
    message: '3-Lesson Accuracy Duel — Accept or decline this challenge request!',
    time: 'Today',
    read: false,
  },
];
