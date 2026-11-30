import { ALL_JOURNEY_NODES } from './worlds';
import { QUESTION_BANK } from './questions';

function buildTemplateQuestions(node) {
  return [
    {
      id: `${node.id}-t1`,
      kind: 'mcq',
      prompt: `Template Practice (${node.subject}): What makes "${node.title}" easiest to master?`,
      options: [
        'Breaking concepts into active questions and checking why each step works',
        'Guessing randomly without reading explanations',
        'Skipping worked examples completely',
        'Never reviewing mistakes',
      ],
      correctIndex: 0,
      explanation: 'Active recall and reviewing explanations turns every topic into lasting knowledge!',
      hint: 'Pick the genuine active-learning habit.',
    },
    {
      id: `${node.id}-t2`,
      kind: 'truefalse',
      prompt: `True or False: In DEXTRO, incorrect answers teach you via gentle hints instead of deducting earned coins.`,
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Yes! You keep all previously earned rewards while learning from hints.',
      hint: 'DEXTRO uses positive reinforcement!',
    },
    {
      id: `${node.id}-t3`,
      kind: 'fillblank',
      prompt: 'Complete the motto: "Every mistake is a ____."',
      answer: 'lesson',
      accepted: ['lesson'],
      explanation: 'Every mistake is a lesson helping you improve next time!',
      hint: 'Starts with L (l-e-s-s-o-n).',
    },
    {
      id: `${node.id}-t4`,
      kind: 'order',
      prompt: 'Order a smart study cycle:',
      items: ['Review Explanation', 'Read Question Carefully', 'Test Your Answer'],
      correctOrder: ['Read Question Carefully', 'Test Your Answer', 'Review Explanation'],
      explanation: 'Reading carefully, attempting actively, and reviewing builds mastery.',
      hint: 'Start by reading the question first!',
    },
    {
      id: `${node.id}-t5`,
      kind: 'match',
      prompt: 'Match DEXTRO rewards to their role:',
      pairs: [
        { left: 'XP', right: 'Levels & Academic Rank' },
        { left: 'DEX Coins', right: 'Store Upgrades' },
        { left: 'Stars', right: 'Lesson Accuracy Rating' },
      ],
      explanation: 'XP powers levels while DEX Coins unlock non-cash items in the Store!',
      hint: 'Remember XP cannot be spent; DEX Coins are spendable.',
    },
    {
      id: `${node.id}-t6`,
      kind: 'mcq',
      prompt: `Ready to clear "${node.title}" in ${node.worldName}? Choose the winning mindset:`,
      options: [
        'Stay curious, verify details, and keep growing!',
        'Give up after one tough question',
        'Rush without checking units',
        'Avoid practice altogether',
      ],
      correctIndex: 0,
      explanation: 'Curious consistency unlocks new worlds across Classes 1–12!',
      hint: 'Pick the positive growth mindset!',
    },
  ];
}

export function getLessonById(lessonId) {
  const node =
    ALL_JOURNEY_NODES.find((n) => n.id === lessonId) || ALL_JOURNEY_NODES[0];
  const customQuestions = QUESTION_BANK[node.id];
  const isTemplate = !customQuestions;

  return {
    ...node,
    isTemplate,
    introText: isTemplate
      ? `Template Practice Module for "${node.title}" (${node.subject}). Full CBSE unit expansion coming next—complete these 6 guided questions to unlock progress!`
      : `${node.summary} Answer all ${customQuestions.length} challenges below (pause anytime, zero timer pressure)!`,
    questions: customQuestions || buildTemplateQuestions(node),
  };
}
