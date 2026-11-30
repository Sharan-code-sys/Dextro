import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, HeartHandshake, Sparkles, Star, X } from 'lucide-react';
import { useGame } from '../../context/useGame';
import { SAMPLE_QUIZZES } from '../../data/platformData';
import ConfettiBurst from '../common/ConfettiBurst';
import DexMascot from '../common/DexMascot';
import GameButton from '../common/GameButton';

function QuizModal({ onClose }) {
  const { world, completeQuiz } = useGame();
  const quiz = SAMPLE_QUIZZES[world] || SAMPLE_QUIZZES.foundation;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [scoreCount, setScoreCount] = useState(0);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [attemptState, setAttemptState] = useState('idle'); // 'idle' | 'correct' | 'encourage'
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const currentQuestion = quiz.questions[currentIdx];

  const handleSelectOption = (idx) => {
    if (solvedCurrent) return;
    setSelectedIdx(idx);
    if (idx === currentQuestion.correctIndex) {
      setAttemptState('correct');
      setSolvedCurrent(true);
      setScoreCount((prev) => prev + 1);
    } else {
      setAttemptState('encourage');
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < quiz.questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedIdx(null);
      setSolvedCurrent(false);
      setAttemptState('idle');
    } else {
      setFinished(true);
      completeQuiz({
        worldId: world,
        score: scoreCount,
        total: quiz.questions.length,
        xpReward: quiz.xpBonus,
        coinReward: quiz.coinBonus,
      });
    }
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
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-indigo-200 bg-white p-6 shadow-2xl sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dx-quiz-title"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quiz"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:bg-indigo-50"
        >
          <X className="h-5 w-5" />
        </button>

        {!finished ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 pr-10">
              <span className="rounded-full bg-indigo-100 px-3 py-1 font-heading text-xs font-bold text-indigo-800">
                {quiz.title}
              </span>
              <span className="dx-tabular text-xs font-extrabold text-teal-700">
                Question {currentIdx + 1} / {quiz.questions.length}
              </span>
            </div>

            {/* Progress Dots */}
            <div className="mt-3 flex gap-2">
              {quiz.questions.map((q, idx) => (
                <span
                  key={q.id}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    idx < currentIdx
                      ? 'bg-teal-500'
                      : idx === currentIdx
                        ? 'bg-indigo-600'
                        : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>

            <h2
              id="dx-quiz-title"
              className="mt-5 font-heading text-xl font-extrabold text-indigo-950"
            >
              {currentQuestion.prompt}
            </h2>

            <div className="mt-4 space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedIdx === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let styleClass =
                  'border-slate-200 bg-slate-50/70 text-indigo-950 hover:border-indigo-300 hover:bg-indigo-50/60';

                if (solvedCurrent && isCorrect) {
                  styleClass =
                    'border-teal-500 bg-teal-50 text-teal-950 shadow-sm';
                } else if (isSelected && attemptState === 'encourage') {
                  styleClass =
                    'border-amber-400 bg-amber-50 text-amber-950';
                }

                return (
                  <motion.button
                    key={opt}
                    type="button"
                    whileTap={solvedCurrent ? undefined : { scale: 0.985 }}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition ${styleClass}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white font-heading text-xs font-extrabold text-indigo-800 shadow-sm">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </span>

                    {solvedCurrent && isCorrect && (
                      <motion.span
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                        className="inline-flex items-center gap-1 rounded-full bg-yellow-300 px-2.5 py-0.5 text-xs font-extrabold text-amber-950"
                      >
                        <Star className="h-3.5 w-3.5 fill-amber-950" />
                        +Star!
                      </motion.span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Encouraging Feedback OR Correct Star Celebration */}
            {attemptState === 'encourage' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                aria-live="polite"
                className="mt-4 flex items-center gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-3.5"
              >
                <DexMascot mood="think" size={58} showBadge={false} />
                <div className="text-xs leading-relaxed text-amber-950">
                  <p className="inline-flex items-center gap-1 font-heading font-extrabold">
                    <HeartHandshake className="h-4 w-4 text-orange-600" />
                    Great effort — no XP lost! Try another option:
                  </p>
                  <p className="mt-0.5">{currentQuestion.hint}</p>
                </div>
              </motion.div>
            )}

            {attemptState === 'correct' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                aria-live="polite"
                className="mt-4 flex items-center gap-3 rounded-2xl border-2 border-teal-300 bg-teal-50 p-3.5"
              >
                <div className="flex shrink-0 gap-0.5">
                  {[1, 2, 3].map((s, i) => (
                    <motion.span
                      key={s}
                      initial={{ scale: 0, y: 8 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ delay: i * 0.08, type: 'spring' }}
                    >
                      <Star className="h-5 w-5 fill-yellow-400 text-amber-500" />
                    </motion.span>
                  ))}
                </div>
                <div className="text-xs leading-relaxed text-teal-950">
                  <p className="inline-flex items-center gap-1 font-heading font-extrabold text-teal-800">
                    <CheckCircle2 className="h-4 w-4" />
                    Awesome! Spot on!
                  </p>
                  <p className="mt-0.5">{currentQuestion.explanation}</p>
                </div>
              </motion.div>
            )}

            <div className="mt-5 flex justify-end gap-2">
              {attemptState === 'encourage' && !solvedCurrent && (
                <GameButton variant="outline" size="md" onClick={handleNextQuestion}>
                  {currentIdx + 1 < quiz.questions.length
                    ? 'Skip to Next Question →'
                    : 'Finish Quiz →'}
                </GameButton>
              )}
              {solvedCurrent && (
                <GameButton variant="primary" size="md" onClick={handleNextQuestion}>
                  {currentIdx + 1 < quiz.questions.length
                    ? 'NEXT QUESTION'
                    : 'FINISH & CELEBRATE'}
                  <ArrowRight className="h-4 w-4" />
                </GameButton>
              )}
            </div>
          </>
        ) : (
          <div className="relative py-4 text-center">
            <ConfettiBurst active />
            <div className="flex justify-center">
              <DexMascot mood="celebrate" size={112} showBadge={false} />
            </div>

            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-yellow-300 px-3.5 py-1 font-heading text-xs font-extrabold text-amber-950">
              <Sparkles className="h-3.5 w-3.5" />
              Quiz Complete!
            </span>

            <h2
              id="dx-quiz-title"
              className="mt-3 font-heading text-3xl font-extrabold text-indigo-950"
            >
              You Scored {scoreCount} / {quiz.questions.length}!
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Stars awarded, XP progress updated, and DEXTRO Coins added safely to
              your wallet!
            </p>

            <div className="mt-5 inline-flex flex-wrap justify-center gap-3">
              <span className="dx-tabular rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-2 font-heading text-sm font-extrabold text-indigo-800">
                +{Math.max(30, Math.round(quiz.xpBonus * Math.max(0.4, scoreCount / quiz.questions.length)))} XP Earned
              </span>
              <span className="dx-tabular rounded-2xl border border-amber-300 bg-yellow-100 px-4 py-2 font-heading text-sm font-extrabold text-amber-950">
                +{Math.max(10, Math.round(quiz.coinBonus * Math.max(0.35, scoreCount / quiz.questions.length)))} DEXTRO Coins
              </span>
            </div>

            <div className="mt-6">
              <GameButton variant="gold" size="lg" onClick={onClose} className="w-full">
                BACK TO DASHBOARD
              </GameButton>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default QuizModal;
