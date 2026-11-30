import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, MessageCircle, Play, Sparkles, X } from 'lucide-react';
import { useGame } from '../../context/useGame';
import { SAMPLE_LESSONS } from '../../data/platformData';
import DexMascot from '../common/DexMascot';
import GameButton from '../common/GameButton';

function LessonModal({ onClose, onOpenQuiz, onOpenAskDex }) {
  const { world, completeLessonStep } = useGame();
  const lesson = SAMPLE_LESSONS[world] || SAMPLE_LESSONS.foundation;

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleComplete = () => {
    completeLessonStep(world, lesson.xp, lesson.coins);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/60 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-indigo-100 bg-white p-6 shadow-2xl sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dx-lesson-title"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lesson"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:bg-indigo-50"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 pr-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 font-heading text-xs font-bold text-indigo-800">
            <BookOpen className="h-3.5 w-3.5" />
            {lesson.subject}
          </span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
            {lesson.duration}
          </span>
          <span className="dx-tabular rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-amber-950">
            +{lesson.xp} XP · +{lesson.coins} Coins
          </span>
        </div>

        <h2
          id="dx-lesson-title"
          className="mt-3 font-heading text-2xl font-extrabold text-indigo-950"
        >
          {lesson.title}
        </h2>

        <div className="mt-5 space-y-4">
          {lesson.steps.map((step) => (
            <article
              key={step.heading}
              className="rounded-2xl border border-indigo-100 bg-slate-50/70 p-4 sm:p-5"
            >
              <h3 className="font-heading text-base font-bold text-indigo-950">
                {step.heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {step.body}
              </p>
              <div className="mt-3 rounded-xl border-l-4 border-teal-500 bg-teal-50/90 p-3 text-xs text-teal-950">
                <strong className="font-heading uppercase tracking-wide text-teal-800">
                  {step.calloutTitle}:{' '}
                </strong>
                <span>{step.calloutText}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-purple-50 to-teal-50 p-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <DexMascot mood="cheer" size={56} showBadge={false} />
            <p className="text-xs font-semibold text-indigo-950">
              Stuck on a concept? Ask Dex for an age-friendly clue anytime!
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAskDex();
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-600 px-4 py-2 font-heading text-xs font-bold text-white shadow hover:bg-teal-700"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            ASK DEX
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <GameButton variant="gold" size="lg" onClick={handleComplete}>
            <CheckCircle2 className="h-5 w-5" />
            COMPLETE &amp; UNLOCK NEXT LEVEL
          </GameButton>
          <GameButton
            variant="primary"
            size="lg"
            onClick={() => {
              completeLessonStep(world, lesson.xp, lesson.coins);
              onClose();
              onOpenQuiz();
            }}
          >
            <Play className="h-4 w-4" />
            PLAY CHAPTER QUIZ
          </GameButton>
          <span className="ml-auto inline-flex items-center gap-1 self-center text-[11px] font-semibold text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Sample Prototype Lesson
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default LessonModal;
