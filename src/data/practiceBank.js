// Multi-subject, grade-band-tailored banks for the 5-stage Practice Arena.

export const PRACTICE_BANKS = {
  foundation: {
    quiz: [
      {
        q: 'Maths: What is 15 × 4?',
        options: ['45', '60', '55', '75'],
        ans: 1,
        explanation: '15 × 2 = 30, and doubling again gives 60.',
      },
      {
        q: 'Science: Which gas do green plants absorb during photosynthesis?',
        options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Helium'],
        ans: 1,
        explanation: 'Leaves take in CO₂ through stomata and release Oxygen.',
      },
      {
        q: 'English: Which word is an action Verb in "The quick fox leaps neatly"?',
        options: ['quick', 'fox', 'leaps', 'neatly'],
        ans: 2,
        explanation: '"Leaps" shows the action performed by the fox!',
      },
      {
        q: 'Social & CS: Which imaginary 0° line splits Earth into Northern & Southern Hemispheres?',
        options: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'Algorithm'],
        ans: 1,
        explanation: 'The 0° Equator circles midway between North and South Poles.',
      },
    ],
    memory: [
      { id: 'f1', pairId: 'half', label: '1/2' },
      { id: 'f2', pairId: 'water', label: 'H₂O' },
      { id: 'f3', pairId: 'noun', label: 'Verb' },
      { id: 'f4', pairId: 'half', label: '50%' },
      { id: 'f5', pairId: 'water', label: 'Water' },
      { id: 'f6', pairId: 'noun', label: 'Action Word' },
    ],
    memorySummary: '1/2 ↔ 50%, H₂O ↔ Water, Verb ↔ Action Word',
    word: [
      { scrambled: 'E G R E N Y', answer: 'ENERGY', hint: 'Capacity to do work in Science!' },
      { scrambled: 'Q E U A T R O', answer: 'EQUATOR', hint: '0° latitude belt around Earth.' },
      { scrambled: 'S M L O P I E', answer: 'SIMILES', hint: 'Plural of simile (like/as comparisons — starts S-I-M-I...)' },
    ],
    logic: [
      {
        prompt: '2, 6, 12, 20, 30, ___',
        options: ['36', '40', '42', '44'],
        ans: 2,
        note: 'Differences grow by +2 each step: +4, +6, +8, +10, +12!',
      },
      {
        prompt: 'If CAT = 24 and BAT = 23, what pattern is used?',
        options: ['Letter alphabet positions sum', 'Vowels count', 'Random numbers', 'Length × 8'],
        ans: 0,
        note: 'C(3) + A(1) + T(20) = 24!',
      },
      {
        prompt: '3, 9, 27, 81, ___',
        options: ['162', '243', '216', '324'],
        ans: 1,
        note: 'Multiply the previous term by 3!',
      },
    ],
    sprintLabel: '20s Mental Maths & Logic Blitz',
    sprint: [
      { q: '9 × 7 = ?', opts: ['56', '63', '72'], ans: 1 },
      { q: '100 − 37 = ?', opts: ['63', '73', '67'], ans: 0 },
      { q: '3/4 of 20 = ?', opts: ['12', '15', '16'], ans: 1 },
      { q: '12² = ?', opts: ['124', '144', '132'], ans: 1 },
    ],
  },

  explorer: {
    quiz: [
      {
        q: 'Maths: If x² − 5x + 6 = 0, what are the positive roots?',
        options: ['1 and 6', '2 and 3', '3 and 4', '−2 and −3'],
        ans: 1,
        explanation: 'Factoring gives (x − 2)(x − 3) = 0 ⇒ x = 2 or x = 3.',
      },
      {
        q: 'Physics: What force gives a 4 kg crate an acceleration of 3 m/s²?',
        options: ['0.75 N', '7 N', '12 N', '16 N'],
        ans: 2,
        explanation: 'Newton’s Second Law: F = ma = 4 × 3 = 12 N.',
      },
      {
        q: 'English: Choose the correct Passive Voice for "ISRO launched the lander":',
        options: [
          'The lander was launched by ISRO.',
          'The lander is launched by ISRO.',
          'ISRO was launching the lander.',
          'The lander launches ISRO.',
        ],
        ans: 0,
        explanation: 'Simple past "launched" becomes "was launched" cleanly.',
      },
      {
        q: 'Computer Science: In Python nums = [11, 22, 33, 44], what is nums[2]?',
        options: ['11', '22', '33', '44'],
        ans: 2,
        explanation: 'Zero-based indexing puts 33 at index 2.',
      },
    ],
    memory: [
      { id: 'e1', pairId: 'ohm', label: 'V = IR' },
      { id: 'e2', pairId: 'py', label: 'range(4)' },
      { id: 'e3', pairId: 'disc', label: 'Δ = b²−4ac' },
      { id: 'e4', pairId: 'ohm', label: 'Ohm’s Law' },
      { id: 'e5', pairId: 'py', label: '0, 1, 2, 3' },
      { id: 'e6', pairId: 'disc', label: 'Root Check' },
    ],
    memorySummary: 'V = IR ↔ Ohm’s Law, range(4) ↔ 0,1,2,3, Δ = b²−4ac ↔ Root Check',
    word: [
      { scrambled: 'N O T M O E M U', answer: 'MOMENTUM', hint: 'Product of mass and velocity (p = mv).' },
      { scrambled: 'S M O N O N O', answer: 'MONSOON', hint: 'Seasonal rain-bearing winds across India.' },
      { scrambled: 'B G E U D', answer: 'DEBUG', hint: 'Finding and fixing errors in code.' },
    ],
    logic: [
      {
        prompt: 'In an AP 5, 11, 17, 23, ..., what is the 7th term?',
        options: ['35', '41', '47', '39'],
        ans: 1,
        note: 'a + 6d = 5 + 6(6) = 41!',
      },
      {
        prompt: 'Python boolean: What is (True and False) or True?',
        options: ['True', 'False', 'None', 'SyntaxError'],
        ans: 0,
        note: '(False) or True evaluates to True!',
      },
      {
        prompt: '2, 5, 10, 17, 26, ___',
        options: ['35', '37', '36', '39'],
        ans: 1,
        note: 'Pattern n² + 1: 6² + 1 = 37!',
      },
    ],
    sprintLabel: '20s Board Bridge Numeracy & Formula Blitz',
    sprint: [
      { q: 'sin 30° + cos 60° = ?', opts: ['0.5', '1', '2'], ans: 1 },
      { q: 'Solve 3x − 4 = 17', opts: ['5', '7', '9'], ans: 1 },
      { q: 'Parallel 10 Ω & 10 Ω = ?', opts: ['5 Ω', '20 Ω', '100 Ω'], ans: 0 },
      { q: 'Molar mass of CO₂ (g/mol)', opts: ['28', '44', '32'], ans: 1 },
    ],
  },

  achiever: {
    quiz: [
      {
        q: 'Calculus: What is d/dx (3x⁴ − 5x)?',
        options: ['12x³ − 5', '3x³ − 5', '12x⁴ − 5', '4x³ − 5'],
        ans: 0,
        explanation: 'Power rule gives 3·4x³ − 5 = 12x³ − 5.',
      },
      {
        q: 'Thermodynamics: If ΔG < 0 at constant T & P, the reaction is:',
        options: ['Spontaneous', 'At Equilibrium', 'Impossible', 'Zero Entropy'],
        ans: 0,
        explanation: 'Negative Gibbs free-energy change signals thermodynamic spontaneity.',
      },
      {
        q: 'CS & Economics: Which SQL clause filters groups AFTER GROUP BY?',
        options: ['WHERE', 'HAVING', 'DISTINCT', 'ORDER BY'],
        ans: 1,
        explanation: 'WHERE filters individual rows first; HAVING filters aggregated groups!',
      },
      {
        q: 'Rhetoric & Humanities: Appealing strictly with verified statistics uses:',
        options: ['Pathos', 'Logos', 'Oxymoron', 'Ad Hominem'],
        ans: 1,
        explanation: 'Logos builds logical credibility from data and reasoning.',
      },
    ],
    memory: [
      { id: 'a1', pairId: 'lim', label: 'lim sin(x)/x' },
      { id: 'a2', pairId: 'lifo', label: 'Stack' },
      { id: 'a3', pairId: 'gdp', label: 'C+I+G+(X−M)' },
      { id: 'a4', pairId: 'lim', label: '1 (x→0 rad)' },
      { id: 'a5', pairId: 'lifo', label: 'LIFO Push/Pop' },
      { id: 'a6', pairId: 'gdp', label: 'Nominal GDP' },
    ],
    memorySummary: 'lim sin(x)/x ↔ 1, Stack ↔ LIFO Push/Pop, C+I+G+(X−M) ↔ GDP',
    word: [
      { scrambled: 'H E N A P T Y L', answer: 'ENTHALPY', hint: 'Thermodynamic heat content H = U + PV.' },
      { scrambled: 'P R I A C M Y', answer: 'PRIMARY', hint: 'First-hand historical or SQL key term (P-R-I-M-A-R-Y).' },
      { scrambled: 'K S A C T', answer: 'STACK', hint: 'LIFO data structure supporting push & pop.' },
    ],
    logic: [
      {
        prompt: 'Domain of real function f(x) = 1 / √(9 − x²):',
        options: ['[−3, 3]', '(−3, 3)', 'ℝ − {3}', '(0, 9)'],
        ans: 1,
        note: 'Strictly positive under root in denominator: 9 − x² > 0 ⇒ (−3, 3)!',
      },
      {
        prompt: 'Push A, B, C onto empty Stack, Pop twice, Push D. Top item?',
        options: ['A', 'B', 'D', 'C'],
        ans: 2,
        note: 'Popping C and B leaves A, then pushing D puts D right on top!',
      },
      {
        prompt: 'Assets = ₹5,00,000 and Capital = ₹3,20,000. Total Liabilities?',
        options: ['₹8,20,000', '₹1,80,000', '₹2,20,000', '₹3,20,000'],
        ans: 1,
        note: 'Liabilities = Assets − Capital = 5,00,000 − 3,20,000 = ₹1,80,000!',
      },
    ],
    sprintLabel: '20s Senior Achiever Mixed Formula Blitz',
    sprint: [
      { q: 'Max Range launch angle?', opts: ['30°', '45°', '60°'], ans: 1 },
      { q: 'd/dx (cos x) = ?', opts: ['sin x', '−sin x', 'tan x'], ans: 1 },
      { q: 'Current Ratio: 2L / 1L', opts: ['0.5 : 1', '2 : 1', '1 : 1'], ans: 1 },
      { q: 'Max e⁻ in n = 3 shell', opts: ['8', '18', '32'], ans: 1 },
    ],
  },
};
