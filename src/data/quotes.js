export const MOTIVATIONAL_QUOTES = {
  foundation: {
    motivation: [
      'Small steps every day build giant superpowers!',
      'Every great inventor started by asking "Why?" just like you!',
    ],
    persistence: [
      'Every mistake is a lesson helping your brain grow stronger!',
      'Trying one more time is the secret magic of champions!',
    ],
    curiosity: [
      'Curiosity is your compass—keep discovering new wonders!',
      'Questions open doors to whole new islands of knowledge!',
    ],
    confidence: [
      'Believe in yourself—you already know more than yesterday!',
      'Shine bright! Your effort makes Dex super proud!',
    ],
    discipline: [
      'Ten focused minutes today beats ten hours of rushing tomorrow!',
      'Daily habits turn tricky puzzles into easy games!',
    ],
    creativity: [
      'Imagine, sketch, and play with ideas—every answer has a story!',
      'Creative minds see patterns others miss!',
    ],
    scientificThinking: [
      'Test your guess, observe closely, and celebrate what you discover!',
      'Science starts with noticing the world right around you!',
    ],
  },
  explorer: {
    motivation: [
      'Consistency beats intensity—stack another smart win today!',
      'Mastery is built one solved concept at a time.',
    ],
    persistence: [
      'Every mistake reveals the exact gap you are about to master.',
      'Struggling on a hard problem means your brain is wiring new paths!',
    ],
    curiosity: [
      'Don’t just memorize formulas—ask why they hold true!',
      'Curiosity turns textbook chapters into real-world tools.',
    ],
    confidence: [
      'Preparation creates calm confidence before every exam.',
      'You’ve tackled tough ideas before—this next one is yours too!',
    ],
    discipline: [
      'Keep your streak alive today—future you will thank you!',
      'Steady daily focus makes Board prep feel effortless.',
    ],
    creativity: [
      'Approaching a problem two different ways deepens true mastery.',
      'Connect Physics, Maths, and daily life to remember twice as fast!',
    ],
    scientificThinking: [
      'Check units, isolate variables, and verify whether the answer makes sense!',
      'Evidence and reasoning always beat blind guessing.',
    ],
  },
  achiever: {
    motivation: [
      'Precision and calm daily practice separate top performers.',
      'Focus on understanding fundamentals; ranks and scores follow naturally.',
    ],
    persistence: [
      'Every missed question today is one mistake prevented in your final exam.',
      'Reviewing an error carefully is worth three easy practice wins.',
    ],
    curiosity: [
      'Deep intuition for derivations unlocks unfamiliar exam problems.',
      'Understand the boundary conditions—every theorem tells a story.',
    ],
    confidence: [
      'Trust the hours of structured revision behind you.',
      'Steady accuracy under calm focus is your greatest edge.',
    ],
    discipline: [
      'Protect your study rhythm—consistency compounds every week.',
      'Track weak chapters early and revise intentionally.',
    ],
    creativity: [
      'Visualizing geometry and graphs solves complex integrals faster.',
      'Mental models turn lengthy derivations into intuitive steps.',
    ],
    scientificThinking: [
      'Dimensional analysis and limiting cases catch errors before you submit.',
      'Question assumptions, verify symmetry, and derive cleanly.',
    ],
  },
};

export function pickQuote({ band = 'foundation', category = 'motivation', seed = 0 }) {
  const bandBank = MOTIVATIONAL_QUOTES[band] || MOTIVATIONAL_QUOTES.foundation;
  const list = bandBank[category] || bandBank.motivation;
  return list[Math.abs(seed) % list.length];
}
