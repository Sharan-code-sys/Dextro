import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Pause,
  Quote,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { STAR_THRESHOLDS } from '../data/levels';
import { getLessonById } from '../data/lessons';
import { pickQuote } from '../data/quotes';
import { computeLessonOutcome } from '../utils/scoring';
import { applyDailyCoinCap } from '../utils/xp';
import { playSoundEffect } from '../utils/soundEffects';
import ConfettiBurst from '../components/common/ConfettiBurst';
import DexMascot from '../components/common/DexMascot';
import GameButton from '../components/common/GameButton';
import QuestionVisual from '../components/lessons/QuestionRenderer';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

const KIND_LABELS = {
  mcq: 'Multiple Choice',
  truefalse: 'True / False',
  image: 'Visual Picture Question',
  fillblank: 'Fill in the Blank',
  order: 'Tap to Order',
  match: 'Match the Following',
};

function getShuffledRightOptions(question) {
  const pairs = question?.pairs || [];
  const originals = pairs.map((p) => p.right);
  if (originals.length <= 1) return originals;

  const seed = String(question?.id || originals.join('|'));
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }

  const copy = [...originals];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    hash = (Math.imul(hash, 1664525) + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  if (copy.every((val, idx) => val === originals[idx])) {
    return [...copy.slice(1), copy[0]];
  }
  return copy;
}

function QuestionInteractiveBody({
  question,
  status,
  selectedOption,
  blankInput,
  setBlankInput,
  orderList,
  setOrderList,
  matchPairs,
  activeLeftMatch,
  setActiveLeftMatch,
  onSelectMcq,
  onCheckBlank,
  onCheckOrder,
  onPairMatch,
  onUnpairMatch,
  onCheckMatch,
}) {
  if (
    question.kind === 'mcq' ||
    question.kind === 'truefalse' ||
    question.kind === 'image'
  ) {
    return (
      <div className="mt-5 space-y-3">
        {(question.options || []).map((opt, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrectOpt = idx === question.correctIndex;
          let style =
            'border-indigo-300/30 bg-[#252866]/85 text-white hover:border-yellow-300 hover:bg-[#313687]';

          if (status === 'correct' && isCorrectOpt) {
            style = 'border-teal-300 bg-white text-indigo-950 shadow-xl ring-2 ring-teal-400';
          } else if (isSelected && status === 'wrong') {
            style = 'border-amber-300 bg-amber-100 text-amber-950';
          } else if (isSelected) {
            style = 'border-yellow-300 bg-white text-indigo-950 shadow-lg';
          }

          return (
            <motion.button
              key={opt}
              type="button"
              whileTap={status === 'correct' ? undefined : { scale: 0.985 }}
              onClick={() => onSelectMcq(idx)}
              className={`dx-3d-btn flex min-h-[58px] w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition ${style}`}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-heading text-xs font-extrabold shadow-xs ${isSelected || (status === 'correct' && isCorrectOpt)
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-950 text-yellow-300 border border-indigo-400/40'
                    }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </span>

              {status === 'correct' && isCorrectOpt && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-1 rounded-full bg-yellow-300 px-3 py-1 text-xs font-extrabold text-amber-950"
                >
                  <Star className="h-3.5 w-3.5 fill-amber-950" />
                  Correct!
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    );
  }

  if (question.kind === 'fillblank') {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onCheckBlank();
        }}
        className="mt-5 space-y-3"
      >
        <input
          type="text"
          value={blankInput}
          disabled={status === 'correct'}
          onChange={(e) => setBlankInput(e.target.value)}
          placeholder="Type your exact answer here..."
          aria-label="Fill in the blank answer"
          className="w-full rounded-2xl border-2 border-indigo-300/50 bg-white px-4 py-3.5 text-base font-bold text-indigo-950 focus:border-yellow-300 focus:outline-none disabled:bg-teal-50"
        />
        {status !== 'correct' && (
          <GameButton type="submit" variant="primary" size="md">
            CHECK ANSWER
          </GameButton>
        )}
      </form>
    );
  }

  if (question.kind === 'order') {
    const moveItem = (idx, dir) => {
      if (status === 'correct') return;
      const target = idx + dir;
      if (target < 0 || target >= orderList.length) return;
      const copy = [...orderList];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      setOrderList(copy);
    };

    return (
      <div className="mt-5 space-y-3">
        <p className="text-xs font-semibold text-indigo-200">
          Use the up/down arrows to put these steps in the correct sequence:
        </p>
        {orderList.map((item, idx) => (
          <div
            key={item}
            className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 ${status === 'correct'
              ? 'border-teal-300 bg-white text-indigo-950'
              : 'border-indigo-300/40 bg-[#252866]/85 text-white'
              }`}
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-yellow-300 font-heading text-xs font-extrabold text-amber-950">
                {idx + 1}
              </span>
              <span className="text-sm font-bold">{item}</span>
            </div>
            {status !== 'correct' && (
              <div className="flex gap-1.5">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveItem(idx, -1)}
                  aria-label={`Move "${item}" up`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-950 text-white hover:bg-indigo-800 disabled:opacity-40"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === orderList.length - 1}
                  onClick={() => moveItem(idx, 1)}
                  aria-label={`Move "${item}" down`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-950 text-white hover:bg-indigo-800 disabled:opacity-40"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        ))}
        {status !== 'correct' && (
          <GameButton variant="primary" size="md" onClick={onCheckOrder}>
            CHECK ORDER
          </GameButton>
        )}
      </div>
    );
  }

  if (question.kind === 'match') {
    const pairs = question.pairs || [];
    const rightOptions = getShuffledRightOptions(question);

    return (
      <div className="mt-5 space-y-4">
        <p className="text-xs font-semibold text-indigo-200">
          Tap a card on the left, then tap its matching card on the right:
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-2.5">
            {pairs.map((p) => {
              const isSelected = activeLeftMatch === p.left;
              const linkedRight = matchPairs[p.left];
              return (
                <div key={p.left} className="flex items-stretch gap-1.5">
                  <button
                    type="button"
                    disabled={status === 'correct'}
                    onClick={() => setActiveLeftMatch(p.left)}
                    className={`flex min-h-[52px] flex-1 flex-col items-start justify-center rounded-2xl border-2 px-4 py-2 text-left text-sm font-bold transition ${isSelected
                      ? 'border-yellow-300 bg-white text-indigo-950'
                      : linkedRight
                        ? 'border-teal-300 bg-teal-900/50 text-white'
                        : 'border-indigo-300/35 bg-[#252866]/85 text-white hover:border-yellow-300'
                      }`}
                  >
                    <span>{p.left}</span>
                    {linkedRight && (
                      <span className="text-[11px] font-semibold text-yellow-300">
                        → {linkedRight}
                      </span>
                    )}
                  </button>
                  {linkedRight && status !== 'correct' && (
                    <button
                      type="button"
                      onClick={() => onUnpairMatch(p.left)}
                      aria-label={`Clear match for ${p.left}`}
                      className="inline-flex min-h-[52px] items-center justify-center rounded-2xl border border-indigo-300/35 bg-indigo-950/80 px-2.5 text-indigo-200 hover:bg-rose-500/80 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {rightOptions.map((rText) => {
              const isPicked = Object.values(matchPairs).includes(rText);
              return (
                <button
                  key={rText}
                  type="button"
                  disabled={status === 'correct' || !activeLeftMatch}
                  onClick={() => onPairMatch(rText)}
                  className={`flex min-h-[52px] w-full items-center justify-between rounded-2xl border-2 px-4 py-2 text-left text-sm font-bold transition ${isPicked
                    ? 'border-teal-300 bg-white text-indigo-950'
                    : activeLeftMatch
                      ? 'border-yellow-300/70 bg-indigo-800/80 text-white hover:bg-indigo-700'
                      : 'border-indigo-300/25 bg-indigo-950/60 text-indigo-200'
                    }`}
                >
                  <span>{rText}</span>
                </button>
              );
            })}
          </div>
        </div>

        {status !== 'correct' && (
          <GameButton variant="primary" size="md" onClick={onCheckMatch}>
            CHECK PAIRS
          </GameButton>
        )}
      </div>
    );
  }

  return null;
}

function LessonSession({ lesson }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    completedLessons,
    pausedLessons,
    completeLessonNode,
    savePausedLesson,
    equipped,
    settings,
    level,
    streak = 0,
    coinsEarnedToday = 0,
    dayOffset,
  } = useGame();

  const paused = pausedLessons[lesson.id];
  const initialIndex =
    paused && paused.questionIndex < lesson.questions.length ? paused.questionIndex : 0;

  const [questionIndex, setQuestionIndex] = useState(initialIndex);
  const [selectedOption, setSelectedOption] = useState(null);
  const [blankInput, setBlankInput] = useState('');
  const [orderList, setOrderList] = useState(() =>
    lesson.questions[initialIndex]?.items ? [...lesson.questions[initialIndex].items] : []
  );
  const [matchPairs, setMatchPairs] = useState({});
  const [activeLeftMatch, setActiveLeftMatch] = useState(null);

  const [status, setStatus] = useState('idle'); // 'idle' | 'correct' | 'wrong'
  const [correctOnFirstTry, setCorrectOnFirstTry] = useState(paused?.correctCount || 0);
  const [firstTryCombo, setFirstTryCombo] = useState(paused?.firstTryCombo || 0);
  const [hadMistakeOnCurrent, setHadMistakeOnCurrent] = useState(
    Boolean(paused?.hadMistakeOnCurrent)
  );
  const [showConceptNotes, setShowConceptNotes] = useState(initialIndex === 0);
  const [completionSummary, setCompletionSummary] = useState(null);
  const submittingRef = useRef(false);
  const startedAtRef = useRef(null);

  useEffect(() => {
    submittingRef.current = false;
    startedAtRef.current = Date.now();
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [lesson.id]);

  const band = user?.band || 'foundation';
  const currentQuestion = lesson.questions[questionIndex];
  const progressPct = Math.round(
    ((questionIndex + (status === 'correct' ? 1 : 0)) / lesson.questions.length) * 100
  );

  const initQuestionState = (q) => {
    setSelectedOption(null);
    setBlankInput('');
    setOrderList(q?.items ? [...q.items] : []);
    setMatchPairs({});
    setActiveLeftMatch(null);
    setStatus('idle');
    setHadMistakeOnCurrent(false);
  };

  const handleCorrectAnswer = () => {
    setStatus('correct');
    if (!hadMistakeOnCurrent) {
      setCorrectOnFirstTry((prev) => prev + 1);
      setFirstTryCombo((prev) => prev + 1);
    }
  };

  const handleWrongAnswer = () => {
    setStatus('wrong');
    setHadMistakeOnCurrent(true);
    setFirstTryCombo(0);
  };

  const handleSelectMcq = (idx) => {
    if (status === 'correct') return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  };

  const handleCheckBlank = () => {
    if (status === 'correct') return;
    const normalized = blankInput.trim().toLowerCase();
    const accepted = (currentQuestion.accepted || [currentQuestion.answer]).map((a) =>
      String(a).trim().toLowerCase()
    );
    if (accepted.includes(normalized)) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  };

  const handleCheckOrder = () => {
    if (status === 'correct') return;
    const expected = currentQuestion.correctOrder || [];
    const ok =
      orderList.length === expected.length &&
      orderList.every((val, i) => val === expected[i]);
    if (ok) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  };

  const handlePairMatch = (rightVal) => {
    if (!activeLeftMatch) return;
    setMatchPairs((prev) => ({ ...prev, [activeLeftMatch]: rightVal }));
    setActiveLeftMatch(null);
  };

  const handleUnpairMatch = (leftKey) => {
    setMatchPairs((prev) => {
      const next = { ...prev };
      delete next[leftKey];
      return next;
    });
  };

  const handleCheckMatch = () => {
    if (status === 'correct') return;
    const expected = currentQuestion.pairs || [];
    const ok =
      expected.length > 0 &&
      expected.every((p) => matchPairs[p.left] === p.right);
    if (ok) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  };

  const cancelSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handlePauseAndExit = () => {
    cancelSpeech();
    savePausedLesson(lesson.id, {
      questionIndex,
      correctCount: correctOnFirstTry,
      firstTryCombo,
      hadMistakeOnCurrent,
    });
    navigate('/journey');
  };

  const handleSpeakPrompt = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentQuestion.prompt);
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const handleNext = () => {
    if (submittingRef.current || completionSummary) return;
    cancelSpeech();

    if (questionIndex + 1 < lesson.questions.length) {
      const nextQ = lesson.questions[questionIndex + 1];
      setQuestionIndex((prev) => prev + 1);
      initQuestionState(nextQ);
      return;
    }

    submittingRef.current = true;
    const accuracy = Math.round(
      (correctOnFirstTry / lesson.questions.length) * 100
    );
    const prevRecord = completedLessons[lesson.id];
    const isWorldBoss = lesson.step === 9 && !lesson.isSubjectLibrary;
    const outcome = computeLessonOutcome({
      nodeType: lesson.type,
      accuracy,
      previousRecord: prevRecord,
      correctCount: correctOnFirstTry,
      streak,
      isWorldFinal: isWorldBoss,
    });
    const coinCalc = applyDailyCoinCap(outcome.totalCoins, coinsEarnedToday);
    const elapsedMins = startedAtRef.current
      ? Math.max(1, Math.round((Date.now() - startedAtRef.current) / 60000))
      : undefined;

    completeLessonNode({
      lessonId: lesson.id,
      nodeType: lesson.type,
      subject: lesson.subject,
      correctCount: correctOnFirstTry,
      accuracy,
      isWorldFinal: isWorldBoss,
      durationMins: elapsedMins,
    });

    playSoundEffect('levelup', Boolean(settings?.soundEnabled), {
      eventKey: `lesson-complete-${lesson.id}`,
      dedupeWindowMs: 500,
    });

    setCompletionSummary({
      accuracy,
      stars: outcome.newStars,
      xpAwarded: outcome.totalXp,
      coinsAwarded: coinCalc.granted,
      coinsCapped: coinCalc.capped,
      boostBonusPct: outcome.boostBonusPct,
      isReplay: !outcome.isFirstAttempt,
      improved: outcome.improved,
    });
  };

  const handleReplay = () => {
    cancelSpeech();
    submittingRef.current = false;
    startedAtRef.current = Date.now();
    setQuestionIndex(0);
    setCorrectOnFirstTry(0);
    setFirstTryCombo(0);
    setCompletionSummary(null);
    initQuestionState(lesson.questions[0]);
  };

  const answerQuote = pickQuote({
    band,
    category: status === 'correct' ? 'confidence' : 'persistence',
    seed: questionIndex + dayOffset,
  });

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden rounded-[32px] border border-white/15 bg-white/5 p-4 shadow-2xl sm:p-6">
      <div className="mx-auto max-w-3xl space-y-5">
        {/* Plixie Dark Circle Back + Pause Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link
              to="/journey"
              aria-label="Back to Journey Map"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-indigo-300/35 bg-indigo-950/80 text-white shadow-md hover:bg-indigo-800"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            {!completionSummary && (
              <button
                type="button"
                onClick={handlePauseAndExit}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-indigo-300/35 bg-indigo-950/80 px-4 py-2 font-heading text-xs font-bold text-white shadow-md hover:bg-indigo-800"
              >
                <Pause className="h-4 w-4 text-yellow-300" />
                Save &amp; Pause
              </button>
            )}
          </div>

          <span className="dx-glass-dark rounded-full px-4 py-1.5 font-heading text-xs font-bold text-cyan-200">
            {lesson.worldName} · Step {lesson.step} ({lesson.subject})
          </span>
        </div>

        {!completionSummary ? (
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="dx-glass-dark rounded-[32px] p-6 sm:p-8"
          >
            {/* Lesson Title + Progress */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="font-heading text-xl font-extrabold text-white sm:text-2xl">
                  {lesson.title}
                </h1>
                <p className="mt-0.5 text-xs text-indigo-200">{lesson.introText}</p>
              </div>
              <div className="flex items-center gap-2">
                {firstTryCombo >= 2 && (
                  <motion.span
                    initial={{ scale: 0.7 }}
                    animate={{ scale: 1 }}
                    className="dx-tabular inline-flex items-center gap-1 rounded-full border border-amber-300 bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 font-heading text-xs font-extrabold text-white shadow"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-yellow-200" />
                    {firstTryCombo}x Combo!
                  </motion.span>
                )}
                <span className="dx-tabular rounded-full bg-yellow-300 px-3 py-1 font-heading text-xs font-extrabold text-amber-950 shadow-2xs">
                  {questionIndex + 1} / {lesson.questions.length}
                </span>
              </div>
            </div>

            {lesson.conceptOverview && (
              <div className="mt-3 rounded-2xl border border-cyan-300/35 bg-indigo-950/65 p-3.5 text-xs text-indigo-100">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-heading font-extrabold text-cyan-200">
                    <BookOpen className="h-4 w-4 text-yellow-300" />
                    Concept Briefing · Key Idea &amp; Rule
                  </span>
                  <button
                    type="button"
                    aria-expanded={showConceptNotes}
                    onClick={() => setShowConceptNotes((prev) => !prev)}
                    className="rounded-full border border-cyan-300/40 bg-indigo-900/80 px-2.5 py-0.5 font-heading text-[11px] font-bold text-cyan-100 hover:bg-indigo-800"
                  >
                    {showConceptNotes ? 'Hide Notes' : 'Show Concept Notes'}
                  </button>
                </div>
                {showConceptNotes && (
                  <div className="mt-2.5 space-y-1.5 border-t border-indigo-400/20 pt-2.5 leading-relaxed">
                    <p>{lesson.conceptOverview.keyIdea}</p>
                    {lesson.conceptOverview.keyFormulaOrRule && (
                      <p className="font-heading font-bold text-yellow-200">
                        Rule: {lesson.conceptOverview.keyFormulaOrRule}
                      </p>
                    )}
                    {lesson.conceptOverview.workedExample && (
                      <p className="text-teal-200">
                        Example: {lesson.conceptOverview.workedExample}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            <div
              className="mt-4 h-3 w-full overflow-hidden rounded-full bg-indigo-950 p-0.5"
              role="progressbar"
              aria-label="Lesson question progress"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                style={{ width: `${Math.max(8, progressPct)}%` }}
                className="h-full rounded-full bg-gradient-to-r from-yellow-300 via-teal-400 to-cyan-400 transition-all duration-300"
              />
            </div>

            {/* Segmented Step Dots */}
            <div className="mt-2.5 flex items-center gap-1.5" aria-hidden="true">
              {lesson.questions.map((qItem, qIdx) => (
                <span
                  key={qItem.id || qIdx}
                  className={`h-1.5 flex-1 rounded-full transition-all ${qIdx < questionIndex || (qIdx === questionIndex && status === 'correct')
                    ? 'bg-teal-400'
                    : qIdx === questionIndex
                      ? 'bg-yellow-300'
                      : 'bg-white/20'
                    }`}
                />
              ))}
            </div>

            <div className="mt-4">
              <FoundationSectionBuddy
                band={band}
                castIndex={questionIndex}
                darkSurface
                compact
              />
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-yellow-300 px-3 py-1 font-heading text-[11px] font-extrabold text-amber-950">
                  <Sparkles className="h-3 w-3" />
                  {KIND_LABELS[currentQuestion.kind] || 'Challenge'}
                </span>

                <button
                  type="button"
                  onClick={handleSpeakPrompt}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-cyan-300/50 bg-cyan-500/20 px-3 py-1 font-heading text-xs font-bold text-cyan-100 hover:bg-cyan-500/35"
                >
                  <Volume2 className="h-4 w-4" />
                  Read Aloud
                </button>
              </div>

              <h2 className="mt-3 font-heading text-lg font-extrabold text-white sm:text-xl">
                {currentQuestion.prompt}
              </h2>

              {currentQuestion.visualKey && (
                <QuestionVisual visualKey={currentQuestion.visualKey} />
              )}

              <QuestionInteractiveBody
                question={currentQuestion}
                status={status}
                selectedOption={selectedOption}
                blankInput={blankInput}
                setBlankInput={setBlankInput}
                orderList={orderList}
                setOrderList={setOrderList}
                matchPairs={matchPairs}
                activeLeftMatch={activeLeftMatch}
                setActiveLeftMatch={setActiveLeftMatch}
                onSelectMcq={handleSelectMcq}
                onCheckBlank={handleCheckBlank}
                onCheckOrder={handleCheckOrder}
                onPairMatch={handlePairMatch}
                onUnpairMatch={handleUnpairMatch}
                onCheckMatch={handleCheckMatch}
              />

              {/* Wrong Answer Feedback + Mandatory Motivational Quote */}
              {status === 'wrong' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                  className="mt-5 space-y-2 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-amber-950"
                >
                  <div className="flex items-center gap-3">
                    <DexMascot
                      mood="encouraging"
                      size={58}
                      hat={equipped.hat}
                      costume={equipped.costume}
                      showBadge={false}
                    />
                    <div className="text-xs leading-relaxed">
                      <p className="inline-flex items-center gap-1 font-heading font-extrabold">
                        <HeartHandshake className="h-4 w-4 text-orange-600" />
                        Almost there! Zero coins deducted—here is Dex&apos;s hint:
                      </p>
                      <p className="mt-0.5 font-semibold">{currentQuestion.hint}</p>
                    </div>
                  </div>
                  <p className="flex items-center gap-1.5 border-t border-amber-200 pt-2 text-[11px] font-bold italic text-indigo-900">
                    <Quote className="h-3.5 w-3.5 shrink-0 text-amber-700" />
                    {answerQuote}
                  </p>
                </motion.div>
              )}

              {/* Correct Answer Feedback + Motivational Quote */}
              {status === 'correct' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  role="status"
                  aria-live="polite"
                  className="mt-5 space-y-3 rounded-2xl border-2 border-teal-300 bg-teal-50 p-4 text-teal-950"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-600" />
                      <div className="text-xs leading-relaxed">
                        <p className="font-heading text-sm font-extrabold text-teal-800">
                          Spot on! Brilliant work!
                        </p>
                        <p className="mt-0.5 font-medium">{currentQuestion.explanation}</p>
                      </div>
                    </div>
                    <GameButton variant="primary" size="md" onClick={handleNext}>
                      {questionIndex + 1 < lesson.questions.length
                        ? 'NEXT QUESTION'
                        : 'COMPLETE LESSON'}
                      <ArrowRight className="h-4 w-4" />
                    </GameButton>
                  </div>
                  <p className="flex items-center gap-1.5 border-t border-teal-200 pt-2 text-[11px] font-bold italic text-indigo-900">
                    <Quote className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                    {answerQuote}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : (
          /* Lesson Completion Celebration Screen */
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative overflow-hidden rounded-[32px] border-2 border-yellow-300 bg-gradient-to-b from-indigo-50 via-white to-teal-50 p-8 text-center text-indigo-950 shadow-2xl"
          >
            <ConfettiBurst active />
            <div className="flex justify-center">
              <DexMascot
                mood="celebrating"
                stage={level}
                size={128}
                hat={equipped.hat}
                costume={equipped.costume}
                goggles={equipped.goggles}
                backpack={equipped.backpack}
                upgrade={equipped.upgrade}
                showBadge={false}
              />
            </div>

            <div className="mt-3 flex justify-center gap-2">
              {[1, 2, 3].map((s) => (
                <motion.span
                  key={s}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: s * 0.12, type: 'spring' }}
                >
                  <Star
                    className={`h-10 w-10 ${s <= completionSummary.stars
                      ? 'fill-yellow-400 text-amber-500 drop-shadow'
                      : 'text-slate-300'
                      }`}
                  />
                </motion.span>
              ))}
            </div>

            <h1 className="mt-3 font-heading text-3xl font-extrabold text-indigo-950">
              Lesson Complete!
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              You finished <strong>{lesson.title}</strong> with{' '}
              <strong className="dx-tabular text-teal-700">
                {completionSummary.accuracy}%
              </strong>{' '}
              first-try accuracy ({STAR_THRESHOLDS.THREE_STARS}%+ for 3 stars)!
            </p>

            {completionSummary.isReplay && !completionSummary.improved && (
              <p className="mt-2 rounded-2xl bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-800">
                Practice Replay Mode: Only score/star improvements award replay bonus XP so progress stays fair!
              </p>
            )}

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <span className="dx-tabular rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-2 font-heading text-sm font-extrabold text-indigo-800">
                +{completionSummary.xpAwarded} XP Awarded
                {completionSummary.boostBonusPct > 0
                  ? ` (+${completionSummary.boostBonusPct}% Streak Boost!)`
                  : ''}
              </span>
              <span className="dx-tabular rounded-2xl border border-amber-300 bg-yellow-100 px-4 py-2 font-heading text-sm font-extrabold text-amber-950">
                +{completionSummary.coinsAwarded} DEX Coins
                {completionSummary.coinsCapped ? ' (daily 50-coin cap reached)' : ' (subject to 50/day cap)'}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <GameButton
                variant="primary"
                size="lg"
                onClick={() => navigate('/journey')}
              >
                CONTINUE JOURNEY MAP
                <ArrowRight className="h-4 w-4" />
              </GameButton>
              <GameButton variant="outline" size="lg" onClick={handleReplay}>
                <RotateCcw className="h-4 w-4" />
                REPLAY LESSON
              </GameButton>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function LessonPage() {
  const params = useParams();
  const resolvedId =
    params.lessonId !== undefined
      ? params.lessonId
      : typeof params['*'] === 'string' && params['*'].startsWith('lesson/')
        ? params['*'].slice('lesson/'.length)
        : 'w1-n1';
  const { user } = useAuth();
  const lesson = getLessonById(resolvedId);

  if (!lesson) {
    return (
      <div className="mx-auto max-w-xl rounded-[32px] border border-indigo-300/30 bg-indigo-950/80 p-8 text-center text-white shadow-2xl">
        <DexMascot
          mood="thinking"
          size={110}
          showBadge={false}
          speech="Hmm—I couldn't find that lesson module!"
        />
        <h1 className="mt-4 font-heading text-2xl font-extrabold text-white">
          Lesson Module Not Found
        </h1>
        <p className="mt-2 text-sm text-indigo-200">
          The lesson link <code>{resolvedId}</code> doesn&apos;t match an active topic in our catalog. Pick any unlocked lesson on the Journey Map or Subject Explorer!
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <GameButton to="/journey" variant="primary" size="md">
            <Compass className="h-4 w-4" />
            OPEN JOURNEY MAP
          </GameButton>
          <GameButton to="/dashboard" variant="outline" size="md">
            BACK TO DASHBOARD
          </GameButton>
        </div>
      </div>
    );
  }

  return <LessonSession key={`${user?.id || 'guest'}:${lesson.id}`} lesson={lesson} />;
}

export default LessonPage;
