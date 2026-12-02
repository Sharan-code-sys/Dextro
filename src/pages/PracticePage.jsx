import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Dumbbell,
  History,
  Lock,
  Puzzle,
  Quote,
  RotateCcw,
  Sparkles,
  Timer,
  Type,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { REWARD_TABLE, getStreakBoostInfo } from '../data/levels';
import { PRACTICE_BANKS } from '../data/practiceBank';
import { pickQuote } from '../data/quotes';
import { playSoundEffect } from '../utils/soundEffects';
import ConfettiBurst from '../components/common/ConfettiBurst';
import DexMascot from '../components/common/DexMascot';
import GameButton from '../components/common/GameButton';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

const MODES = [
  {
    id: 'quiz',
    step: 1,
    label: 'Quick Quiz',
    icon: Zap,
    color: 'from-indigo-500 to-purple-600',
    arenaTint: 'from-indigo-600/35 via-purple-600/25 to-slate-900/50',
    glowOrb: 'bg-purple-500/30',
  },
  {
    id: 'memory',
    step: 2,
    label: 'Memory Match',
    icon: Brain,
    color: 'from-teal-500 to-cyan-500',
    arenaTint: 'from-teal-500/35 via-cyan-600/25 to-slate-900/50',
    glowOrb: 'bg-teal-400/30',
  },
  {
    id: 'word',
    step: 3,
    label: 'Word Puzzle',
    icon: Type,
    color: 'from-rose-500 to-pink-500',
    arenaTint: 'from-rose-500/35 via-pink-600/25 to-slate-900/50',
    glowOrb: 'bg-pink-500/30',
  },
  {
    id: 'logic',
    step: 4,
    label: 'Logic Puzzle',
    icon: Puzzle,
    color: 'from-amber-400 to-orange-500',
    arenaTint: 'from-amber-500/30 via-orange-600/25 to-slate-900/50',
    glowOrb: 'bg-amber-400/30',
  },
  {
    id: 'timed',
    step: 5,
    label: 'Optional Sprint',
    icon: Clock,
    color: 'from-sky-500 to-indigo-600',
    arenaTint: 'from-sky-500/35 via-indigo-600/25 to-slate-900/50',
    glowOrb: 'bg-sky-400/30',
  },
];

function findNextUncompletedMode(currentId, completedList) {
  const startIdx = MODES.findIndex((m) => m.id === currentId);
  for (let offset = 1; offset <= MODES.length; offset += 1) {
    const candidate = MODES[(startIdx + offset) % MODES.length];
    if (!completedList.includes(candidate.id)) {
      return candidate;
    }
  }
  return null;
}

function formatDurationParts(ms) {
  const clamped = Math.max(0, Math.floor(ms / 1000));
  const hours = String(Math.floor(clamped / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((clamped % 3600) / 60)).padStart(2, '0');
  const seconds = String(clamped % 60).padStart(2, '0');
  return { hours, minutes, seconds };
}

function getElapsedStageMinutes(startedAtMs) {
  if (!startedAtMs) return undefined;
  return Math.max(1, Math.round((Date.now() - startedAtMs) / 60000));
}

function PracticePageContent({ user }) {
  const {
    practiceHistory = [],
    totalPracticeSessions = 0,
    completedPracticeModes = [],
    practiceCooldownUntil = null,
    recordPracticeActivity,
    unlockExpiredPractice,
    streak = 0,
    dayOffset = 0,
    equipped = {},
    settings = {},
  } = useGame();

  const [nowMs, setNowMs] = useState(() => Date.now());
  const isLocked24h = Boolean(practiceCooldownUntil && nowMs < practiceCooldownUntil);

  const initialMode =
    MODES.find((m) => !completedPracticeModes.includes(m.id))?.id || 'quiz';
  const [activeMode, setActiveMode] = useState(initialMode);
  const [freePracticeOpen, setFreePracticeOpen] = useState(false);
  const [freeRoundBanner, setFreeRoundBanner] = useState('');
  const [celebrateKey, setCelebrateKey] = useState(0);
  const [transitionInfo, setTransitionInfo] = useState(null);
  const submittingModeRef = useRef(null);
  const stageStartedAtRef = useRef(null);
  const memoryTimeoutRef = useRef(null);

  useEffect(() => {
    submittingModeRef.current = null;
    stageStartedAtRef.current = Date.now();
  }, [activeMode]);

  useEffect(() => {
    return () => {
      if (memoryTimeoutRef.current !== null) {
        window.clearTimeout(memoryTimeoutRef.current);
        memoryTimeoutRef.current = null;
      }
    };
  }, []);

  // 1. Quick Quiz
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizPickedIdx, setQuizPickedIdx] = useState(null);

  // 2. Memory Match
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);

  // 3. Word Puzzle (3 sequential words -> finishes mode)
  const [wordIdx, setWordIdx] = useState(0);
  const [wordGuess, setWordGuess] = useState('');
  const [wordFeedback, setWordFeedback] = useState('');
  const [wordMistakeCurrent, setWordMistakeCurrent] = useState(false);
  const [wordCleanCount, setWordCleanCount] = useState(0);

  // 4. Logic Puzzle (3 sequential puzzles -> finishes mode)
  const [logicIdx, setLogicIdx] = useState(0);
  const [logicMsg, setLogicMsg] = useState('');
  const [logicMistakeCurrent, setLogicMistakeCurrent] = useState(false);
  const [logicCleanCount, setLogicCleanCount] = useState(0);

  // 5. Optional Timed Sprint
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [sprintCount, setSprintCount] = useState(0);
  const [sprintQuestionIdx, setSprintQuestionIdx] = useState(0);
  const [sprintStartedOnce, setSprintStartedOnce] = useState(false);

  const band = user?.band || 'foundation';
  const bandBank = PRACTICE_BANKS[band] || PRACTICE_BANKS.foundation;
  const quickQuiz = bandBank.quiz;
  const memoryCards = bandBank.memory;
  const memorySummary = bandBank.memorySummary;
  const wordPuzzles = bandBank.word;
  const logicQuestions = bandBank.logic;
  const sprintItems = bandBank.sprint;
  const sprintLabel = bandBank.sprintLabel;

  const sessionQuote = pickQuote({
    band,
    category: 'creativity',
    seed: celebrateKey + dayOffset,
  });

  // Live 1s ticker while 24h cooldown is active
  useEffect(() => {
    if (!practiceCooldownUntil) return undefined;
    const id = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= practiceCooldownUntil) {
        unlockExpiredPractice();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [practiceCooldownUntil, unlockExpiredPractice]);

  // Sprint 20s timer
  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const clearMemoryTimer = useCallback(() => {
    if (memoryTimeoutRef.current !== null) {
      window.clearTimeout(memoryTimeoutRef.current);
      memoryTimeoutRef.current = null;
    }
  }, []);

  const resetLocalRoundStates = useCallback(() => {
    clearMemoryTimer();
    setQuizStep(0);
    setQuizScore(0);
    setQuizPickedIdx(null);
    setFlippedIds([]);
    setMatchedPairs([]);
    setWordIdx(0);
    setWordGuess('');
    setWordFeedback('');
    setWordMistakeCurrent(false);
    setWordCleanCount(0);
    setLogicIdx(0);
    setLogicMsg('');
    setLogicMistakeCurrent(false);
    setLogicCleanCount(0);
    setTimerRunning(false);
    setSecondsLeft(20);
    setSprintCount(0);
    setSprintQuestionIdx(0);
    setSprintStartedOnce(false);
  }, [clearMemoryTimer]);

  // Auto-advance timer after finishing a challenge
  useEffect(() => {
    if (!transitionInfo?.toMode) return undefined;
    const timer = window.setTimeout(() => {
      submittingModeRef.current = null;
      resetLocalRoundStates();
      setActiveMode(transitionInfo.toMode);
      setTransitionInfo(null);
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [transitionInfo, resetLocalRoundStates]);

  const handleCompleteMode = (modeId, payload) => {
    if (isLocked24h && freePracticeOpen) {
      setFreeRoundBanner(`${payload.mode} Free Warmup finished (${payload.scoreText})! Cooldown stays active with 0 extra XP/Coins.`);
      resetLocalRoundStates();
      return;
    }
    if (
      isLocked24h ||
      transitionInfo ||
      completedPracticeModes.includes(modeId) ||
      submittingModeRef.current === modeId
    ) {
      return;
    }
    submittingModeRef.current = modeId;

    const elapsedMins = getElapsedStageMinutes(stageStartedAtRef.current);

    playSoundEffect('coin', Boolean(settings?.soundEnabled), {
      eventKey: `practice-stage-${modeId}`,
      dedupeWindowMs: 1500,
    });
    recordPracticeActivity({
      ...payload,
      modeId,
      durationMins: elapsedMins,
    });
    setCelebrateKey((k) => k + 1);

    const updatedCompleted = completedPracticeModes.includes(modeId)
      ? completedPracticeModes
      : [...completedPracticeModes, modeId];
    const currentMeta = MODES.find((m) => m.id === modeId);
    const nextMeta = findNextUncompletedMode(modeId, updatedCompleted);

    if (nextMeta) {
      setTransitionInfo({
        fromLabel: currentMeta?.label || payload.mode,
        toMode: nextMeta.id,
        toLabel: nextMeta.label,
      });
    } else {
      setTransitionInfo(null);
    }
  };

  const handleJumpNow = () => {
    if (!transitionInfo?.toMode) return;
    submittingModeRef.current = null;
    resetLocalRoundStates();
    setActiveMode(transitionInfo.toMode);
    setTransitionInfo(null);
  };

  const isModeBlocked = (modeId = activeMode) =>
    (isLocked24h && !freePracticeOpen) ||
    Boolean(transitionInfo) ||
    (!freePracticeOpen && completedPracticeModes.includes(modeId)) ||
    submittingModeRef.current === modeId;

  const handleQuizAnswer = (optIdx) => {
    if (isModeBlocked('quiz') || quizPickedIdx !== null) return;
    setQuizPickedIdx(optIdx);
    const isRight = optIdx === quickQuiz[quizStep].ans;
    if (isRight) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleQuizNext = () => {
    if (quizPickedIdx === null) return;
    if (quizStep + 1 < quickQuiz.length) {
      setQuizStep((p) => p + 1);
      setQuizPickedIdx(null);
    } else {
      handleCompleteMode('quiz', {
        mode: 'Quick Quiz',
        title: 'Multi-Subject Warmup',
        scoreText: `${quizScore}/${quickQuiz.length}`,
        accuracy: Math.round((quizScore / quickQuiz.length) * 100),
        correctCount: quizScore,
      });
    }
  };

  const handleFlipMemory = (card) => {
    if (
      isModeBlocked('memory') ||
      matchedPairs.includes(card.pairId) ||
      flippedIds.includes(card.id) ||
      flippedIds.length >= 2
    ) {
      return;
    }
    const nextFlipped = [...flippedIds, card.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      const [firstId, secondId] = nextFlipped;
      const first = memoryCards.find((c) => c.id === firstId);
      const second = memoryCards.find((c) => c.id === secondId);
      if (first && second && first.pairId === second.pairId) {
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlippedIds([]);
        if (nextMatched.length === 3) {
          handleCompleteMode('memory', {
            mode: 'Memory Match',
            title: 'Concept Pairs Match',
            scoreText: '3/3 Pairs',
            accuracy: 100,
            correctCount: 3,
          });
        }
      } else {
        clearMemoryTimer();
        memoryTimeoutRef.current = window.setTimeout(() => {
          memoryTimeoutRef.current = null;
          setFlippedIds([]);
        }, 650);
      }
    }
  };

  const handleCheckWord = (e) => {
    e.preventDefault();
    if (isModeBlocked('word')) return;
    const target = wordPuzzles[wordIdx];
    if (wordGuess.trim().toUpperCase() === target.answer) {
      const nextClean = wordCleanCount + (wordMistakeCurrent ? 0 : 1);
      setWordCleanCount(nextClean);
      setWordMistakeCurrent(false);
      setWordGuess('');
      if (wordIdx + 1 < wordPuzzles.length) {
        setWordFeedback(`Spot on! "${target.answer}" solved — get ready for the next word!`);
        setWordIdx((p) => p + 1);
      } else {
        setWordFeedback(`All ${wordPuzzles.length} words unscrambled!`);
        handleCompleteMode('word', {
          mode: 'Word Puzzle',
          title: `Term Scramble (${wordPuzzles.length}/${wordPuzzles.length})`,
          scoreText: `${wordPuzzles.length}/${wordPuzzles.length} Words`,
          accuracy: Math.round((nextClean / wordPuzzles.length) * 100),
          correctCount: nextClean,
        });
      }
    } else {
      setWordMistakeCurrent(true);
      setWordFeedback(`Close! Hint: ${target.hint}`);
    }
  };

  const handleLogicAnswer = (idx) => {
    if (isModeBlocked('logic')) return;
    const item = logicQuestions[logicIdx];
    if (idx === item.ans) {
      const nextClean = logicCleanCount + (logicMistakeCurrent ? 0 : 1);
      setLogicCleanCount(nextClean);
      setLogicMistakeCurrent(false);
      if (logicIdx + 1 < logicQuestions.length) {
        setLogicMsg(`Brilliant! ${item.note} Next puzzle unlocked!`);
        setLogicIdx((p) => p + 1);
      } else {
        setLogicMsg(`All ${logicQuestions.length} logic puzzles solved!`);
        handleCompleteMode('logic', {
          mode: 'Logic Puzzle',
          title: `Pattern Deduction (${logicQuestions.length}/${logicQuestions.length})`,
          scoreText: `${logicQuestions.length}/${logicQuestions.length} Solved`,
          accuracy: Math.round((nextClean / logicQuestions.length) * 100),
          correctCount: nextClean,
        });
      }
    } else {
      setLogicMistakeCurrent(true);
      setLogicMsg('Close try! Look closely at the pattern rule between terms.');
    }
  };

  const handleSprintPick = (idx) => {
    if (!timerRunning || isModeBlocked('timed')) return;
    const item = sprintItems[sprintQuestionIdx % sprintItems.length];
    const nextCount = sprintCount + (idx === item.ans ? 1 : 0);
    setSprintCount(nextCount);
    if (sprintQuestionIdx + 1 >= sprintItems.length) {
      setTimerRunning(false);
      if (nextCount > 0) {
        handleCompleteMode('timed', {
          mode: 'Optional Sprint',
          title: sprintLabel,
          scoreText: `${nextCount}/${sprintItems.length}`,
          accuracy: Math.round((nextCount / sprintItems.length) * 100),
          correctCount: nextCount,
        });
      }
    } else {
      setSprintQuestionIdx((p) => p + 1);
    }
  };

  const streakBoost = getStreakBoostInfo(streak);
  const activeMeta = MODES.find((m) => m.id === activeMode) || MODES[0];
  const isCurrentModeCompleted = completedPracticeModes.includes(activeMode);
  const nextPendingMode = MODES.find((m) => !completedPracticeModes.includes(m.id)) || MODES[0];

  const remainingMs = practiceCooldownUntil
    ? Math.min(86400000, Math.max(0, practiceCooldownUntil - nowMs))
    : 0;
  const countdown = formatDurationParts(remainingMs);
  const cooldownProgressPct = practiceCooldownUntil
    ? Math.min(100, Math.max(0, Math.round(((86400000 - remainingMs) / 86400000) * 100)))
    : 0;

  return (
    <div
      className={`relative overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br ${activeMeta.arenaTint} p-4 shadow-2xl transition-all duration-500 sm:p-6`}
    >
      {/* Dynamic Mode-Reactive Ambient Glow Orb */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full blur-3xl transition-colors duration-500 ${activeMeta.glowOrb}`}
      />

      <div className="relative z-10 space-y-6">
        {/* Arena Header + 5-Step Circuit Selector */}
        <div className="dx-glass-dark rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-300 px-3 py-1 font-heading text-xs font-extrabold text-amber-950">
                <Dumbbell className="h-3.5 w-3.5" />
                5-Stage Daily Practice Circuit ({completedPracticeModes.length}/5 Done)
              </span>
              <h1 className="mt-2 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                Train Your Brain, Play &amp; Revise
              </h1>
              <p className="mt-1 text-xs text-indigo-200">
                Earn +{REWARD_TABLE.COMPLETE_QUIZ.xp} base XP (+{REWARD_TABLE.CORRECT_ANSWER.xp} XP/correct
                {streakBoost.bonusPct > 0 ? `, +${streakBoost.bonusPct}% Streak Boost` : ''}) &amp; +{REWARD_TABLE.COMPLETE_QUIZ.coins} DEX Coins per stage! Complete all 5 challenges in order (<strong>Quick Quiz → Memory Match → Word Puzzle → Logic Puzzle → Optional Sprint</strong>) once per 24-hour circuit.
              </p>
            </div>
            <span className="dx-tabular rounded-full border border-cyan-300/40 bg-indigo-950/80 px-4 py-2 font-heading text-xs font-extrabold text-cyan-200">
              {totalPracticeSessions} Sessions Logged
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {MODES.map((m) => {
              const Icon = m.icon;
              const lockedModeBtn = isLocked24h && !freePracticeOpen;
              const active = activeMode === m.id && !lockedModeBtn;
              const done = completedPracticeModes.includes(m.id);

              return (
                <motion.button
                  key={m.id}
                  type="button"
                  disabled={lockedModeBtn}
                  whileHover={lockedModeBtn ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={lockedModeBtn ? undefined : { scale: 0.97 }}
                  onClick={() => {
                    if (!lockedModeBtn) {
                      setFreeRoundBanner('');
                      resetLocalRoundStates();
                      setActiveMode(m.id);
                    }
                  }}
                  className={`relative flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition ${lockedModeBtn
                      ? 'cursor-not-allowed border-indigo-400/20 bg-indigo-950/50 text-indigo-300/70'
                      : active
                        ? 'border-yellow-300 bg-white text-indigo-950 shadow-xl ring-2 ring-yellow-300/60'
                        : done
                          ? 'border-teal-400/60 bg-teal-950/50 text-teal-100 hover:border-teal-300'
                          : 'border-indigo-300/30 bg-[#252866]/80 text-white hover:border-yellow-300/70'
                    }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${m.color} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-heading text-[10px] font-extrabold ${done
                          ? 'bg-teal-400 text-teal-950'
                          : active
                            ? 'bg-indigo-100 text-indigo-900'
                            : 'bg-white/10 text-indigo-200'
                        }`}
                    >
                      {done ? 'Done ✓' : `Step ${m.step}`}
                    </span>
                  </div>
                  <span className="font-heading text-sm font-extrabold">
                    {m.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="dx-glass-dark relative overflow-hidden rounded-3xl p-6 lg:col-span-8">
            {celebrateKey > 0 && <ConfettiBurst key={celebrateKey} active />}

            <div className="mb-4">
              <FoundationSectionBuddy
                band={band}
                castIndex={Math.max(
                  0,
                  MODES.findIndex((m) => m.id === activeMode)
                )}
                darkSurface
                compact
                practiceMode
                onHighFiveClaimed={() => setCelebrateKey((k) => k + 1)}
              />
            </div>

            {/* 24-HOUR LOCKOUT VIEW (After All 5 Challenges Completed) */}
            {isLocked24h && !freePracticeOpen ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center rounded-3xl border border-amber-300/40 bg-indigo-950/75 p-6 text-center sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <DexMascot
                    mood="proud"
                    size={96}
                    hat={equipped?.hat}
                    costume={equipped?.costume}
                    showBadge={false}
                  />
                </div>

                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-yellow-300 px-3.5 py-1 font-heading text-xs font-extrabold text-amber-950">
                  <Lock className="h-3.5 w-3.5" />
                  All 5 Practice Challenges Completed!
                </span>

                <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  24-Hour Practice Arena Cooldown
                </h2>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-indigo-200 sm:text-sm">
                  Amazing effort! You completed Quick Quiz, Memory Match, Word Puzzle, Logic Puzzle, and Optional Sprint. Come back after this 24-hour timer completes to unlock the next round!
                </p>

                {/* Live HH:MM:SS Ticking Countdown */}
                <div
                  role="timer"
                  aria-live="off"
                  className="mt-6 grid grid-cols-3 gap-3 sm:gap-4"
                >
                  {[
                    { value: countdown.hours, label: 'Hours' },
                    { value: countdown.minutes, label: 'Minutes' },
                    { value: countdown.seconds, label: 'Seconds' },
                  ].map((part) => (
                    <div
                      key={part.label}
                      className="min-w-[82px] rounded-2xl border-2 border-cyan-300/50 bg-[#1a205c] px-4 py-3 shadow-lg"
                    >
                      <p className="dx-tabular font-heading text-3xl font-extrabold text-yellow-300 sm:text-4xl">
                        {part.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-cyan-200">
                        {part.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 w-full max-w-md">
                  <div className="mb-1 flex justify-between text-[11px] font-bold text-indigo-200">
                    <span className="inline-flex items-center gap-1">
                      <Timer className="h-3.5 w-3.5 text-yellow-300" />
                      Cooldown Progress
                    </span>
                    <span className="dx-tabular">{cooldownProgressPct}% elapsed</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Practice Arena cooldown progress"
                    aria-valuenow={cooldownProgressPct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2.5 w-full overflow-hidden rounded-full bg-indigo-900"
                  >
                    <div
                      style={{ width: `${cooldownProgressPct === 0 ? 0 : Math.max(4, cooldownProgressPct)}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-yellow-300 to-teal-400 transition-all"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <GameButton to="/journey" variant="primary" size="md">
                    CONTINUE JOURNEY MAP
                    <ArrowRight className="h-4 w-4" />
                  </GameButton>
                  <GameButton to="/quests" variant="teal" size="md">
                    CHECK DAILY QUESTS
                  </GameButton>
                  <GameButton
                    variant="outline"
                    size="md"
                    onClick={() => {
                      resetLocalRoundStates();
                      setFreeRoundBanner('');
                      setFreePracticeOpen(true);
                    }}
                  >
                    <RotateCcw className="h-4 w-4" />
                    FREE PRACTICE (0 XP)
                  </GameButton>
                </div>
              </motion.div>
            ) : transitionInfo ? (
              /* Auto-Advance Transition Card Between Modes */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border-2 border-teal-300 bg-teal-50 p-6 text-center text-indigo-950"
              >
                <CheckCircle2 className="mx-auto h-12 w-12 text-teal-600" />
                <h2 className="mt-2 font-heading text-2xl font-extrabold">
                  {transitionInfo.fromLabel} Complete!
                </h2>
                <p className="mt-1 text-sm font-semibold text-teal-800">
                  Advancing automatically to <strong>{transitionInfo.toLabel}</strong>...
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold italic text-indigo-800">
                  <Quote className="h-3.5 w-3.5" />
                  {sessionQuote}
                </p>
                <div className="mt-5">
                  <GameButton variant="primary" size="md" onClick={handleJumpNow}>
                    GO TO {transitionInfo.toLabel.toUpperCase()} NOW
                    <ArrowRight className="h-4 w-4" />
                  </GameButton>
                </div>
              </motion.div>
            ) : !freePracticeOpen && isCurrentModeCompleted ? (
              /* Already-Cleared Mode Mid-Circuit Notice */
              <div className="rounded-3xl border border-teal-300/50 bg-teal-950/50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-teal-300" />
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-white">
                  {activeMeta.label} Cleared!
                </h2>
                <p className="mt-1 text-sm text-teal-100">
                  You already completed {activeMeta.label} and claimed this circuit&apos;s rewards ({completedPracticeModes.length}/5 finished). Continue to your next uncompleted challenge!
                </p>
                <GameButton
                  variant="primary"
                  size="md"
                  className="mt-5"
                  onClick={() => {
                    resetLocalRoundStates();
                    setActiveMode(nextPendingMode.id);
                  }}
                >
                  GO TO {nextPendingMode.label.toUpperCase()}
                  <ArrowRight className="h-4 w-4" />
                </GameButton>
              </div>
            ) : (
              <>
                {freePracticeOpen && isLocked24h && (
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-cyan-300/40 bg-cyan-950/50 px-4 py-2.5 text-xs text-cyan-100">
                    <span>
                      <strong>Free Revision Mode:</strong> Cooldown timer running — practice freely without extra XP/Coins.
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setFreePracticeOpen(false);
                        setFreeRoundBanner('');
                      }}
                      className="rounded-full bg-white/15 px-3 py-1 font-heading font-bold text-yellow-200 hover:bg-white/25"
                    >
                      Back to Timer
                    </button>
                  </div>
                )}

                {freeRoundBanner && (
                  <div
                    role="status"
                    className="mb-4 rounded-2xl border border-teal-300/50 bg-teal-950/60 px-4 py-2.5 text-xs font-bold text-teal-100"
                  >
                    {freeRoundBanner}
                  </div>
                )}

                {activeMode === 'quiz' && (
                  <div>
                    <h2 className="font-heading text-xl font-extrabold text-white">
                      Step 1 · Quick Revision Quiz
                    </h2>
                    <div className="mt-4">
                      <p className="text-xs font-bold text-cyan-300">
                        Question {quizStep + 1} / {quickQuiz.length}
                      </p>
                      <p className="mt-2 font-heading text-lg font-bold text-white">
                        {quickQuiz[quizStep].q}
                      </p>
                      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {quickQuiz[quizStep].options.map((opt, idx) => {
                          const answered = quizPickedIdx !== null;
                          const isCorrectOpt = idx === quickQuiz[quizStep].ans;
                          const isChosen = quizPickedIdx === idx;
                          let btnStyle =
                            'border-indigo-300/40 bg-[#252866] text-white hover:border-yellow-300 hover:bg-white hover:text-indigo-950';
                          if (answered && isCorrectOpt) {
                            btnStyle = 'border-teal-300 bg-teal-100 text-teal-950 ring-2 ring-teal-400';
                          } else if (answered && isChosen && !isCorrectOpt) {
                            btnStyle = 'border-amber-300 bg-amber-100 text-amber-950';
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={answered}
                              onClick={() => handleQuizAnswer(idx)}
                              className={`dx-3d-btn min-h-[52px] rounded-2xl border-2 px-4 font-heading text-sm font-bold transition ${btnStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {quizPickedIdx !== null && (
                        <div
                          role="status"
                          className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-xs ${quizPickedIdx === quickQuiz[quizStep].ans
                              ? 'border-teal-300 bg-teal-50 text-teal-950'
                              : 'border-amber-300 bg-amber-50 text-amber-950'
                            }`}
                        >
                          <div>
                            <p className="font-heading text-sm font-extrabold">
                              {quizPickedIdx === quickQuiz[quizStep].ans
                                ? 'Spot on!'
                                : `Answer: ${quickQuiz[quizStep].options[quickQuiz[quizStep].ans]}`}
                            </p>
                            <p className="mt-0.5 font-medium">{quickQuiz[quizStep].explanation}</p>
                          </div>
                          <GameButton variant="primary" size="sm" onClick={handleQuizNext}>
                            {quizStep + 1 < quickQuiz.length ? 'NEXT QUESTION' : 'FINISH QUIZ'}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </GameButton>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeMode === 'memory' && (
                  <div>
                    <div className="flex items-center justify-between">
                      <h2 className="font-heading text-xl font-extrabold text-white">
                        Step 2 · Concept Memory Match ({matchedPairs.length}/3 Pairs)
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          clearMemoryTimer();
                          setMatchedPairs([]);
                          setFlippedIds([]);
                        }}
                        className="text-xs font-bold text-yellow-300 hover:underline"
                      >
                        Reset Board
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-indigo-200">
                      Match all 3 pairs ({memorySummary}) to advance to Word Puzzle!
                    </p>

                    <div className="mt-4 grid grid-cols-3 gap-3">
                      {memoryCards.map((card) => {
                        const isVisible =
                          flippedIds.includes(card.id) || matchedPairs.includes(card.pairId);
                        const isMatched = matchedPairs.includes(card.pairId);

                        return (
                          <motion.button
                            key={card.id}
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleFlipMemory(card)}
                            className={`min-h-[82px] rounded-2xl border-2 font-heading text-base font-extrabold transition ${isMatched
                                ? 'border-teal-300 bg-teal-100 text-teal-950'
                                : isVisible
                                  ? 'border-yellow-300 bg-white text-indigo-950'
                                  : 'border-indigo-300/35 bg-[#252866] text-yellow-300 shadow'
                              }`}
                          >
                            {isVisible ? card.label : '?'}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeMode === 'word' && (
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-heading text-xl font-extrabold text-white">
                        Step 3 · Subject Term Scramble
                      </h2>
                      <span className="rounded-full bg-rose-500/30 px-3 py-1 font-heading text-xs font-extrabold text-pink-200">
                        Word {wordIdx + 1} / {wordPuzzles.length}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-indigo-200">
                      Solve all 3 scrambled terms to unlock Logic Puzzle!
                    </p>
                    <div className="mt-4 rounded-2xl border border-pink-300/40 bg-indigo-950/70 p-5 text-center">
                      <p className="font-heading text-2xl font-extrabold tracking-[0.22em] text-yellow-300">
                        {wordPuzzles[wordIdx].scrambled}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-indigo-200">
                        Hint: {wordPuzzles[wordIdx].hint}
                      </p>
                    </div>

                    <form onSubmit={handleCheckWord} className="mt-4 flex flex-wrap gap-2">
                      <input
                        type="text"
                        value={wordGuess}
                        onChange={(e) => setWordGuess(e.target.value)}
                        placeholder="Type your answer..."
                        aria-label="Unscrambled word answer"
                        className="min-h-[46px] flex-1 rounded-full border-2 border-indigo-200 bg-white px-4 text-sm font-bold uppercase text-indigo-950 focus:border-yellow-300 focus:outline-none"
                      />
                      <GameButton type="submit" variant="primary" size="md">
                        CHECK WORD
                      </GameButton>
                    </form>
                    {wordFeedback && (
                      <p role="status" className="mt-3 text-xs font-bold text-cyan-300">
                        {wordFeedback}
                      </p>
                    )}
                  </div>
                )}

                {activeMode === 'logic' && (
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-heading text-xl font-extrabold text-white">
                        Step 4 · Logic Sequence Puzzle
                      </h2>
                      <span className="rounded-full bg-amber-400/25 px-3 py-1 font-heading text-xs font-extrabold text-yellow-200">
                        Puzzle {logicIdx + 1} / {logicQuestions.length}
                      </span>
                    </div>
                    <p className="mt-3 rounded-2xl border border-yellow-300/50 bg-indigo-950/75 p-4 font-heading text-lg font-extrabold text-yellow-300">
                      {logicQuestions[logicIdx].prompt}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      {logicQuestions[logicIdx].options.map((opt, idx) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleLogicAnswer(idx)}
                          className="min-h-[48px] rounded-2xl border-2 border-indigo-300/40 bg-[#252866] px-4 font-heading text-sm font-bold text-white hover:border-yellow-300 hover:bg-white hover:text-indigo-950"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {logicMsg && (
                      <p role="status" className="mt-3 text-xs font-bold text-cyan-300">
                        {logicMsg}
                      </p>
                    )}
                  </div>
                )}

                {activeMode === 'timed' && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-heading text-xl font-extrabold text-white">
                        Step 5 · Optional 20-Second Sprint
                      </h2>
                      <span className="dx-tabular rounded-full bg-yellow-300 px-3.5 py-1 font-heading text-sm font-extrabold text-amber-950">
                        {secondsLeft}s left
                      </span>
                    </div>

                    {!timerRunning ? (
                      <div className="mt-4 rounded-2xl border border-indigo-300/30 bg-indigo-950/70 p-5 text-center">
                        <Sparkles className="mx-auto h-8 w-8 text-yellow-300" />
                        <p className="mt-2 font-heading text-base font-bold text-white">
                          {secondsLeft === 0 && sprintStartedOnce
                            ? sprintCount > 0
                              ? `Time up! You answered ${sprintCount}/${sprintItems.length} correctly!`
                              : `Time up (0/${sprintItems.length}) — score at least 1 correct answer to complete this stage!`
                            : `Final stage! Answer ${sprintItems.length} quick prompts before 20s runs out.`}
                        </p>
                        <div className="mt-4 flex flex-wrap justify-center gap-3">
                          <GameButton
                            variant="primary"
                            size="md"
                            onClick={() => {
                              setSecondsLeft(20);
                              setSprintCount(0);
                              setSprintQuestionIdx(0);
                              setSprintStartedOnce(true);
                              setTimerRunning(true);
                            }}
                          >
                            {secondsLeft === 0 && sprintStartedOnce ? 'RETRY SPRINT' : 'START TIMED SPRINT'}
                          </GameButton>
                          {secondsLeft === 0 && sprintStartedOnce && sprintCount > 0 && (
                            <GameButton
                              variant="teal"
                              size="md"
                              onClick={() =>
                                handleCompleteMode('timed', {
                                  mode: 'Optional Sprint',
                                  title: sprintLabel,
                                  scoreText: `${sprintCount}/${sprintItems.length}`,
                                  accuracy: Math.round((sprintCount / sprintItems.length) * 100),
                                  correctCount: sprintCount,
                                })
                              }
                            >
                              {freePracticeOpen ? 'FINISH WARMUP' : 'FINISH CIRCUIT & LOCK 24H'}
                            </GameButton>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4">
                        <p className="text-xs font-bold text-cyan-300">
                          Question {sprintQuestionIdx + 1} / {sprintItems.length}
                        </p>
                        <p className="mt-1 font-heading text-2xl font-extrabold text-yellow-300">
                          {sprintItems[sprintQuestionIdx % sprintItems.length].q}
                        </p>
                        <div className="mt-4 grid grid-cols-3 gap-3">
                          {sprintItems[sprintQuestionIdx % sprintItems.length].opts.map(
                            (opt, idx) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleSprintPick(idx)}
                                className="dx-3d-btn min-h-[52px] rounded-2xl border-2 border-indigo-300/40 bg-[#252866] font-heading text-base font-extrabold text-white hover:border-yellow-300 hover:bg-white hover:text-indigo-950"
                              >
                                {opt}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <aside className="dx-glass-dark rounded-3xl p-6 lg:col-span-4">
            <div className="mb-4 flex items-center gap-2">
              <History className="h-5 w-5 text-yellow-300" />
              <h2 className="font-heading text-lg font-extrabold text-white">
                Practice History
              </h2>
            </div>

            <div className="space-y-2.5">
              {practiceHistory.length > 0 ? (
                practiceHistory.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-indigo-300/20 bg-indigo-950/70 p-3"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-cyan-300">{item.mode}</span>
                      <span className="text-indigo-300">{item.when}</span>
                    </div>
                    <p className="mt-0.5 font-heading text-sm font-bold text-white">
                      {item.title} ({item.scoreText})
                    </p>
                    <p className="dx-tabular mt-1 text-[11px] font-bold text-yellow-300">
                      +{item.xp} XP · +{item.coins} DEX Coins
                    </p>
                  </div>
                ))
              ) : (
                <p className="rounded-2xl border border-indigo-300/20 bg-indigo-950/60 p-4 text-xs text-indigo-200">
                  Complete Quick Quiz to start your 5-stage daily Practice Circuit!
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function PracticePage() {
  const { user } = useAuth();
  return <PracticePageContent key={user?.id || 'guest'} user={user} />;
}

export default PracticePage;
