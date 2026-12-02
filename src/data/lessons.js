import { ALL_JOURNEY_NODES } from './worlds';
import { CONCEPT_NOTES_BY_ID, QUESTION_BANK } from './questions';
import { SUBJECT_LIBRARY_MODULES } from './subjectModules';

export const ALL_PLAYABLE_NODES = [
  ...ALL_JOURNEY_NODES,
  ...SUBJECT_LIBRARY_MODULES,
];

/**
 * Resolves a playable lesson by Journey node ID or Subject Library module ID.
 * Returns null for invalid/unknown IDs instead of silently falling back.
 */
export function getLessonById(lessonId) {
  if (!lessonId) return null;

  const subjectMod = SUBJECT_LIBRARY_MODULES.find((m) => m.id === lessonId);
  if (subjectMod) {
    return {
      ...subjectMod,
      isTemplate: false,
      isSubjectLibrary: true,
      introText: `${subjectMod.summary} Answer all ${subjectMod.questions.length} challenges below (pause anytime, zero timer pressure)!`,
    };
  }

  const node = ALL_JOURNEY_NODES.find((n) => n.id === lessonId);
  if (!node) return null;

  const questions = QUESTION_BANK[node.id] || [];
  const conceptOverview = CONCEPT_NOTES_BY_ID[node.id] || null;

  return {
    ...node,
    isTemplate: false,
    isSubjectLibrary: false,
    conceptOverview,
    introText: `${node.summary} Answer all ${questions.length} challenges below (pause anytime, zero timer pressure)!`,
    questions,
  };
}
