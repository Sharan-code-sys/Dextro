export const NAV_LINKS = [
  { id: 'home', label: 'Home', type: 'scroll', target: 'top' },
  { id: 'environments', label: 'Learning Worlds', type: 'scroll', target: 'environments' },
  { id: 'how-it-works', label: 'How It Works', type: 'scroll', target: 'how-it-works' },
  { id: 'pricing', label: 'Pricing', type: 'scroll', target: 'pricing' },
  { id: 'about', label: 'About', type: 'modal', modalKey: 'about' },
];

export const HERO_HIGHLIGHTS = [
  { label: 'Classes 1–12', detail: '3 Age-Tailored Worlds' },
  { label: 'Dex AI Guide', detail: 'Friendly Hint Companion' },
  { label: 'v1 Prototype', detail: 'Interactive Sample Data' },
];

export const LEARNING_ENVIRONMENTS = [
  {
    id: 'foundation',
    name: 'Foundation',
    classes: 'Classes 1–7',
    ageBand: 'Ages 6–13',
    headline: 'Magical Story Worlds, Cartoon Guides & Star Maps',
    description:
      'Playful cartoon-style illustrations, interactive adventure maps, Dex cheering you on, collectible trophies, and big touch-friendly buttons.',
    subjects: ['Maths Quest', 'Science Magic', 'English Stories', 'Logic Lab'],
    vibeTraits: [
      'Adventure map with unlockable learning islands',
      'Collectible stars, badges & animated trophies',
      'Warm stories & cheerful Dex encouragement',
    ],
    sampleCard: {
      title: 'Fraction Harbor Quest',
      xp: '+60 XP',
      coins: '+20 Coins',
      rank: 'Wonder Captain',
    },
    ctaLabel: 'Explore Foundation World',
  },
  {
    id: 'explorer',
    name: 'Explorer',
    classes: 'Classes 8–10',
    ageBand: 'Ages 13–16',
    headline: 'Progression Paths, Weekly Challenges & XP Rankings',
    description:
      'Modern adventurous design built for middle & high school mastery—combining interactive quizzes, peer leaderboards, personal goals, and Board foundations.',
    subjects: ['Mathematics', 'Science (PCB)', 'Social Science', 'Coding & AI'],
    vibeTraits: [
      'Subject progression paths & weekly sprints',
      'Cohort XP leaderboard & Streak Shields',
      'Socratic Dex step-hints for problem solving',
    ],
    sampleCard: {
      title: 'Laws of Motion Sprint',
      xp: '+80 XP',
      coins: '+28 Coins',
      rank: 'Trailblazer',
    },
    ctaLabel: 'Explore Explorer World',
  },
  {
    id: 'achiever',
    name: 'Achiever',
    classes: 'Classes 11–12',
    ageBand: 'Ages 16–18',
    headline: 'Precision Dashboards, Study Missions & Mock Mastery',
    description:
      'Mature, focused interface for PCM, PCB, Commerce, and Humanities—featuring mastery charts, revision trackers, timed mocks, and subtle motivational progress.',
    subjects: ['Physics', 'Chemistry', 'Maths / Bio', 'Accountancy & Econ'],
    vibeTraits: [
      'Clean subject mastery & mock test progress charts',
      'Structured study missions & revision tracking',
      'Timed Question Palette & formula-focused Dex tips',
    ],
    sampleCard: {
      title: 'Electrostatics Timed Drill',
      xp: '+110 XP',
      coins: '+35 Coins',
      rank: 'Ranker Elite',
    },
    ctaLabel: 'Explore Achiever World',
  },
];

export const PLATFORM_FEATURES = [
  {
    id: 'lessons',
    iconKey: 'BookOpen',
    gradient: 'from-indigo-500 to-purple-600',
    title: 'Interactive Learning Paths',
    badge: 'Unlockable Chapters',
    description:
      'Adventure islands and structured modules that unlock step-by-step as students complete visual concept lessons and micro-checks.',
  },
  {
    id: 'quizzes',
    iconKey: 'Target',
    gradient: 'from-teal-500 to-cyan-500',
    title: 'Quizzes With Stars & Confetti',
    badge: 'Zero-Shame Feedback',
    description:
      'Animated stars celebrate correct answers, encouraging Dex hints guide mistakes gently, and celebratory confetti marks every finished quiz.',
  },
  {
    id: 'dex',
    iconKey: 'Sparkles',
    gradient: 'from-cyan-500 to-indigo-600',
    title: 'Meet Dex — AI Study Companion',
    badge: 'Simulated in v1',
    description:
      'Our mascot Dex adapts explanations from playful stories in Class 4 to sharp Board/JEE derivations in Class 12 using sample data.',
  },
  {
    id: 'xp',
    iconKey: 'Trophy',
    gradient: 'from-amber-400 to-orange-500',
    title: 'XP, Streaks & Level-Up Rewards',
    badge: 'Animated Progress',
    description:
      'Every lesson, quiz, and daily mission fills animated XP bars, extends your streak flame, unlocks badges, and triggers Level-Up celebrations.',
  },
  {
    id: 'coins',
    iconKey: 'Coins',
    gradient: 'from-rose-500 to-pink-500',
    title: 'DEXTRO Coins & Reward Centre',
    badge: 'Mystery-Free Rewards',
    description:
      'Transparent achievement goals let students spend earned Coins on avatar frames, streak shields, and simulated voucher previews (no real gift cards in v1).',
  },
  {
    id: 'progress',
    iconKey: 'LineChart',
    gradient: 'from-violet-600 to-indigo-600',
    title: 'Personalised Progress & Leaderboards',
    badge: 'Healthy Competition',
    description:
      'Track weekly study minutes, subject mastery charts, and friendly cohort leaderboards while never losing previously earned rewards.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Pick Your Class & Enter Your World',
    description:
      'Choose any grade from Classes 1–12 and immediately enter Foundation, Explorer, or Achiever—crafted specifically for your age.',
    highlight: '3 Learning Worlds',
  },
  {
    step: '02',
    title: 'Follow Unlockable Chapters With Dex',
    description:
      'Explore colourful lessons, unlock the next node on your learning path, and ask Dex whenever you want a friendly clue.',
    highlight: 'Interactive Path',
  },
  {
    step: '03',
    title: 'Play Quizzes & Celebrate Mastery',
    description:
      'Earn animated stars on right answers, get encouraging guidance on tricky ones, and finish with celebratory confetti.',
    highlight: 'Stars & Confetti',
  },
  {
    step: '04',
    title: 'Collect XP, Badges & DEXTRO Coins',
    description:
      'Complete daily missions, level up your rank, climb friendly leaderboards, and claim rewards in the Reward Centre.',
    highlight: 'Level Up!',
  },
];

export const ILLUSTRATIVE_TESTIMONIALS = [
  {
    id: 't1',
    name: 'Aarav S. & Parent Meera',
    role: 'Class 5 · Bengaluru',
    env: 'Foundation World (1–7)',
    metric: '1,240 XP · 7-Day Streak',
    quote:
      'Illustrative sample story: Dex turns everyday Fractions into a Pizza Harbor quest. Completing 1 mission before dinner became Aarav’s favourite habit.',
  },
  {
    id: 't2',
    name: 'Diya Nair',
    role: 'Class 9 · Kochi',
    env: 'Explorer World (8–10)',
    metric: '#2 in Cohort · 88% Mastery',
    quote:
      'Illustrative sample story: Weekly sprints and Socratic hints keep me motivated for Class 10 boards without feeling overwhelming or stressful.',
  },
  {
    id: 't3',
    name: 'Kabir Verma',
    role: 'Class 12 PCM · Pune',
    env: 'Achiever World (11–12)',
    metric: '84% Physics · 5 Mocks Done',
    quote:
      'Illustrative sample story: Achiever gives me clean mastery charts, revision checklists, and timed Physics drills without childish clutter.',
  },
];

export const PRICING_TIERS = [
  {
    id: 'free',
    name: 'DEXTRO Free',
    badge: 'Try Free',
    monthlyPrice: 0,
    annualPrice: 0,
    audience: 'Explore Worlds, Daily Quests & 5-Stage Practice Arena',
    features: [
      'Discovery Island & Knowledge Forest access',
      'XP, DEX Coins & Daily Streak tracking',
      'All 5 Practice Arena stages + 24h circuit timer',
      '5 daily DEXTRO AI Tutor demo credits',
    ],
    cta: 'Start Free Demo',
    featured: false,
  },
  {
    id: 'plus',
    name: 'DEXTRO Plus',
    badge: 'Most Popular',
    monthlyPrice: 149,
    annualPrice: 112,
    annualTotal: 1344,
    audience: 'Foundation & Explorer (Classes 1–10)',
    features: [
      'All 6 Learning Worlds & Multi-Subject paths',
      'Maths, Science, English, Social Science & CS',
      'Full Rewards Store cosmetics & frames',
      'Parent Dashboard progress summaries',
    ],
    cta: 'Preview Plus Plan',
    featured: true,
  },
  {
    id: 'premium',
    name: 'DEXTRO Premium',
    badge: 'Classes 11–12',
    monthlyPrice: 299,
    annualPrice: 224,
    annualTotal: 2688,
    audience: 'Science PCM/PCB, Commerce & Humanities',
    features: [
      'Complete Class 11–12 stream subjects',
      'Concept briefings & formula revision drills',
      'Detailed Recharts learning analytics',
      '5 daily Dex Tutor prompts across all subjects',
    ],
    cta: 'Preview Premium Plan',
    featured: false,
  },
  {
    id: 'family',
    name: 'DEXTRO Family',
    badge: 'Coming Soon',
    monthlyPrice: 499,
    annualPrice: 374,
    annualTotal: 4488,
    audience: 'Multi-grade Indian households (Upcoming)',
    features: [
      'Up to 3 independent child profiles',
      'Cross-band Foundation to Achiever tracking',
      'Unified parent PIN controls preview',
      'Planned for upcoming production release',
    ],
    cta: 'Preview Family Plan',
    featured: false,
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'How do Foundation, Explorer, and Achiever feel different?',
    answer:
      'Foundation (Classes 1–7) uses playful cartoon illustrations, Adventure Islands, and oversized buttons. Explorer (Classes 8–10) highlights progression paths, weekly challenges, and XP rankings. Achiever (Classes 11–12) shifts to clean mastery charts, revision trackers, and mature study missions.',
  },
  {
    id: 'faq-2',
    question: 'Can I test the Student Dashboard right now?',
    answer:
      'Yes! Click "START LEARNING", "OPEN DASHBOARD", or any of the three Learning World cards to launch directly into the interactive Student Dashboard—where you can switch between Foundation, Explorer, and Achiever in one click, play lessons & quizzes, claim missions, and ask Dex.',
  },
  {
    id: 'faq-3',
    question: 'Do students ever lose earned XP, Coins, or Badges on wrong answers?',
    answer:
      'Never. Wrong answers trigger gentle, encouraging hints from Dex so students learn safely. Previously earned XP, DEXTRO Coins, and unlocked badges are never taken away.',
  },
  {
    id: 'faq-4',
    question: 'Is this connected to real payments, authentication, or AI APIs?',
    answer:
      'No. This initial version is a frontend-only prototype using mock sample data and browser localStorage. Real authentication, payments, gift card distribution, backend APIs, and live AI API integrations are intentionally excluded.',
  },
];
