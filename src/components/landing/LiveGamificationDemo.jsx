import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Flame, Sparkles, Star } from 'lucide-react';
import { useGame } from '../../context/useGame';
import CoinBadge from '../common/CoinBadge';
import ConfettiBurst from '../common/ConfettiBurst';
import DexMascot from '../common/DexMascot';
import GameButton from '../common/GameButton';
import XPProgressBar from '../common/XPProgressBar';

function LiveGamificationDemo({ onEnterDashboard }) {
  const { xp, coins, streak, level, xpInCurrentLevel, xpRequiredPerLevel, triggerLandingDemoBoost } =
    useGame();
  const [burstKey, setBurstKey] = useState(0);
  const [answeredRight, setAnsweredRight] = useState(false);

  const handleTryChallenge = () => {
    setAnsweredRight(true);
    setBurstKey((k) => k + 1);
    triggerLandingDemoBoost();
  };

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
                Test DEXTRO’s reward loop right here! Complete a 1-tap mini
                question to see Dex cheer, watch your XP progress bar fill, and
                collect DEXTRO Coins instantly.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <GameButton variant="gold" size="md" onClick={handleTryChallenge}>
                  <Star className="h-4 w-4 fill-amber-950" />
                  {answeredRight ? 'WIN ANOTHER +65 XP' : 'SOLVE MINI CHALLENGE (+65 XP)'}
                </GameButton>
                <GameButton
                  variant="outline"
                  size="md"
                  onClick={onEnterDashboard}
                  className="border-white/30 bg-white/95"
                >
                  OPEN FULL DASHBOARD →
                </GameButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/40 bg-white/95 p-5 text-indigo-950 shadow-xl">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700 border border-orange-200">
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

                <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-purple-50 to-teal-50 p-3.5 sm:flex-row">
                  <DexMascot mood={answeredRight ? 'celebrate' : 'wave'} size={68} showBadge={false} />
                  <div className="flex-1 text-center sm:text-left">
                    <p className="font-heading text-sm font-bold text-indigo-950">
                      {answeredRight
                        ? 'Boom! +65 XP & +25 DEXTRO Coins added!'
                        : 'Mini Question: What is 2/4 simplified? (Hint: 1/2!)'}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {answeredRight
                        ? 'Every right step moves you closer to Level Up & new Trophies!'
                        : 'Click the gold button on the left to test the live reward animation.'}
                    </p>
                  </div>
                  <motion.span
                    animate={answeredRight ? { scale: [1, 1.2, 1], rotate: [0, 8, -8, 0] } : {}}
                    className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-1.5 font-heading text-xs font-bold text-white shadow"
                  >
                    {answeredRight ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Badge Glow!
                      </>
                    ) : (
                      <>
                        <Award className="h-4 w-4" />
                        Ready
                      </>
                    )}
                  </motion.span>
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
