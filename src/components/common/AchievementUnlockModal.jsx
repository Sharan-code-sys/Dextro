import { useContext, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, Sparkles, X } from 'lucide-react';
import { GameContext } from '../../context/useGame';
import { useDialogA11y } from '../../hooks/useDialogA11y';
import { playSoundEffect } from '../../utils/soundEffects';
import ConfettiBurst from './ConfettiBurst';
import DexMascot from './DexMascot';
import GameButton from './GameButton';

function AchievementUnlockModal({ achievement, onClose, soundEnabled }) {
  const gameCtx = useContext(GameContext);
  const resolvedSoundEnabled = Boolean(soundEnabled ?? gameCtx?.settings?.soundEnabled);
  const playedIdRef = useRef(null);
  const closeBtnRef = useRef(null);

  useDialogA11y({
    isOpen: Boolean(achievement),
    onClose,
    focusRef: closeBtnRef,
  });

  useEffect(() => {
    const id = achievement?.id || null;
    if (!id) {
      playedIdRef.current = null;
      return;
    }
    if (playedIdRef.current === id) return;
    playedIdRef.current = id;
    playSoundEffect('badge', resolvedSoundEnabled, {
      eventKey: `achievement-unlock-${id}`,
    });
  }, [achievement?.id, resolvedSoundEnabled]);

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dx-ach-unlock-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose?.();
          }}
        >
          <motion.div
            initial={{ scale: 0.84, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border-2 border-teal-300 bg-gradient-to-b from-teal-50 via-white to-amber-50 p-7 text-center shadow-2xl"
          >
            <ConfettiBurst active />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close achievement celebration"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-indigo-50"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex justify-center">
              <DexMascot mood="proud" size={96} showBadge={false} />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3.5 py-1 font-heading text-xs font-extrabold uppercase tracking-wider text-white">
              <Sparkles className="h-3.5 w-3.5" />
              New Badge Unlocked!
            </span>

            <div className="mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-amber-300 bg-yellow-300 text-amber-950 shadow-md">
              <Award className="h-8 w-8" />
            </div>

            <h2
              id="dx-ach-unlock-title"
              className="mt-3 font-heading text-2xl font-extrabold text-indigo-950"
            >
              {achievement.title}
            </h2>
            <p className="mt-1 text-xs font-bold uppercase tracking-wide text-teal-700">
              {achievement.category}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {achievement.description}
            </p>

            <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 font-heading text-xs font-extrabold text-amber-950">
              <span className="inline-flex items-center gap-1 text-teal-700">
                <CheckCircle2 className="h-4 w-4" />
                +{achievement.xpReward} XP
              </span>
              <span>·</span>
              <span>+{achievement.coinReward} DEX Coins</span>
            </div>

            <div className="mt-6">
              <GameButton variant="primary" size="lg" onClick={onClose} className="w-full">
                COLLECT BADGE
              </GameButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AchievementUnlockModal;
