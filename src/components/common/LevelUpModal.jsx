import { useContext, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Sparkles, X } from 'lucide-react';
import { GameContext } from '../../context/useGame';
import { useDialogA11y } from '../../hooks/useDialogA11y';
import { playSoundEffect } from '../../utils/soundEffects';
import ConfettiBurst from './ConfettiBurst';
import DexMascot from './DexMascot';
import GameButton from './GameButton';

function LevelUpModal({ event, onClose, soundEnabled }) {
  const gameCtx = useContext(GameContext);
  const resolvedSoundEnabled = Boolean(soundEnabled ?? gameCtx?.settings?.soundEnabled);
  const playedKeyRef = useRef(null);
  const closeBtnRef = useRef(null);

  useDialogA11y({
    isOpen: Boolean(event),
    onClose,
    focusRef: closeBtnRef,
  });
  const levelNumber = event?.newLevel ?? 1;
  const levelTitle = event?.levelTitle || 'Unlocked';
  const stageName = event?.stageName || 'Adventure Stage';
  const bonusCoins = event?.bonusCoins ?? 0;
  const eventKey = event ? `levelup-${levelNumber}-${levelTitle}` : null;

  useEffect(() => {
    if (!eventKey) {
      playedKeyRef.current = null;
      return;
    }
    if (playedKeyRef.current === eventKey) return;
    playedKeyRef.current = eventKey;
    playSoundEffect('levelup', resolvedSoundEnabled, {
      eventKey,
    });
  }, [eventKey, resolvedSoundEnabled]);

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dx-levelup-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose?.();
          }}
        >
          <motion.div
            initial={{ scale: 0.82, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border-2 border-yellow-300 bg-gradient-to-b from-indigo-50 via-white to-teal-50 p-7 text-center shadow-2xl"
          >
            <ConfettiBurst active />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close level up celebration"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-indigo-50"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex justify-center">
              <DexMascot mood="celebrating" stage={stageName} size={108} showBadge={false} />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-300 px-3.5 py-1 font-heading text-xs font-extrabold uppercase tracking-wider text-amber-950">
              <Sparkles className="h-3.5 w-3.5" />
              Level Up Achieved!
            </span>

            <h2
              id="dx-levelup-title"
              className="mt-3 font-heading text-3xl font-extrabold text-indigo-950"
            >
              Level {levelNumber}: {levelTitle}!
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Dex grew into the <strong>{stageName}</strong> stage! Keep learning consistently to unlock even more ranks and collectibles.
            </p>

            {bonusCoins > 0 && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-amber-300 bg-yellow-100 px-4 py-2 font-heading text-sm font-bold text-amber-950">
                <Award className="h-4 w-4 text-orange-600" />
                +{bonusCoins} Bonus DEX Coins
              </div>
            )}

            <div className="mt-6">
              <GameButton variant="primary" size="lg" onClick={onClose} className="w-full">
                CONTINUE ADVENTURE
              </GameButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LevelUpModal;
