import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Flame, RotateCcw, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { useGame } from '../../context/useGame';
import CoinBadge from '../common/CoinBadge';
import ConfettiBurst from '../common/ConfettiBurst';
import DexMascot from '../common/DexMascot';
import GameButton from '../common/GameButton';
import XPProgressBar from '../common/XPProgressBar';

const PREVIEW_QUESTIONS = [
  {
    prompt: 'What is 2/4 simplified to lowest terms?',
    options: ['1/4', '1/2', '2/3'],
    ans: 1,
    hint: 'Divide both top and bottom by 2!',
  },
  {
    prompt: 'Which gas do green plants absorb during photosynthesis?',
    options: ['Oxygen', 'Carbon Dioxide', 'Helium'],
    ans: 1,
    hint: 'Plants breathe this in through leaf stomata and release Oxygen.',
  },
  {
    prompt: 'In Python, what values does range(3) produce?',
    options: ['0, 1, 2', '1, 2, 3', '0, 1, 2, 3'],
    ans: 0,
    hint: 'Python starts counting at 0 and stops before 3!',
  },
];

function LiveGamificationDemo({ onEnterDashboard }) {
  const { isAuthenticated } = useAuth();
  const { xp, coins, streak, level, xpInCurrentLevel, xpRequiredPerLevel, triggerLandingDemoBoost } =
    useGame();
  const [burstKey, setBurstKey] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [pickedIdx, setPickedIdx] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'right' | 'wrong'

  const activeQ = PREVIEW_QUESTIONS[qIndex % PREVIEW_QUESTIONS.length];

  const handleSelectChoice = (idx) => {
    setPickedIdx(idx);
    if (idx === activeQ.ans) {
      setStatus('right');
      setBurstKey((k) => k + 1);
      triggerLandingDemoBoost();
    } else {
      setStatus('wrong');
    }
  };

  const handleNextPreview = () => {
    setQIndex((prev) => (prev + 1) % PREVIEW_QUESTIONS.length);
    setPickedIdx(null);
    setStatus('idle');
  };

  const answeredRight = status === 'right';

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] border-2 border-indigo-200 bg-gradient-to-br from-indigo-600 via-purple-700 to-teal-600 p-6 text-white shadow-2xl shadow-indigo-900/20 sm:p-9">
          {burstKey > 0 && <ConfettiBurst key={burstKey} active />}

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 font-heading text-xs font-bold text-yellow-200 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
                Live Interactive Gamification Demo
              </span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                Feel How XP, Coins &amp; Badges Come Alive
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-indigo-100 sm:text-base">
                Test DEXTRO’s reward loop right here! Pick the right answer on the card to see Dex cheer, watch your XP progress bar react, and preview DEXTRO Coins cleanly.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {answeredRight && (
                  <GameButton variant="gold" size="md" onClick={handleNextPreview}>
                    <RotateCcw className="h-4 w-4" />
                    TRY NEXT SAMPLE QUESTION
                  </GameButton>
                )}
                <GameButton
                  variant="outline"
                  size="md"
                  onClick={onEnterDashboard}
                  className="border-white/30 bg-white/95"
                >
                  {isAuthenticated ? 'GO TO MY DASHBOARD →' : 'OPEN FULL DASHBOARD →'}
                </GameButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/40 bg-white/95 p-5 text-indigo-950 shadow-xl">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
                    <Flame className="dx-flame-pulse h-4 w-4 text-orange-500" />
                    <span className="dx-tabular">{streak} Day Streak</span>
                  </div>
                  <CoinBadge coins={coins} size="sm" />
                </div>

                <XPProgressBar
                  level={level}
                  xpInLevel={xpInCurrentLevel}
                  xpRequired={xpRequiredPerLevel}
                  totalXp={xp}
                />

                <div className="mt-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-purple-50 to-teal-50 p-4">
                  <div className="flex flex-col items-center gap-3 sm:flex-row">
                    <DexMascot
                      mood={answeredRight ? 'celebrating' : status === 'wrong' ? 'encouraging' : 'happy'}
                      size={64}
                      showBadge={false}
                    />
                    <div className="flex-1 text-center sm:text-left">
                      <p className="font-heading text-sm font-bold text-indigo-950">
                        {activeQ.prompt}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        {answeredRight
                          ? isAuthenticated
                            ? 'Spot on! (Preview only — complete Journey or Practice sessions to grow your saved XP.)'
                            : 'Spot on! Preview boost applied — sign up or log in to save real XP & Coins!'
                          : status === 'wrong'
                            ? `Nice try! Hint: ${activeQ.hint}`
                            : 'Pick an option below to test DEXTRO’s instant feedback:'}
                      </p>
                    </div>
                    <motion.span
                      animate={answeredRight ? { scale: [1, 1.18, 1] } : {}}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-teal-600 px-3 py-1.5 font-heading text-xs font-bold text-white shadow"
                    >
                      {answeredRight ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Verified!
                        </>
                      ) : (
                        <>
                          <Award className="h-4 w-4" />
                          Try It
                        </>
                      )}
                    </motion.span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {activeQ.options.map((opt, idx) => {
                      const isCorrect = idx === activeQ.ans;
                      const isSelected = pickedIdx === idx;
                      let btnCls =
                        'border-indigo-200 bg-white text-indigo-950 hover:border-indigo-500 hover:bg-indigo-50';
                      if (answeredRight && isCorrect) {
                        btnCls = 'border-teal-500 bg-teal-600 text-white';
                      } else if (isSelected && status === 'wrong') {
                        btnCls = 'border-amber-400 bg-amber-100 text-amber-950';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectChoice(idx)}
                          className={`min-h-[38px] rounded-xl border-2 px-2 py-1.5 font-heading text-xs font-extrabold transition ${btnCls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LiveGamificationDemo;
