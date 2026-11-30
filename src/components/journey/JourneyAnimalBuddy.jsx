import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ANIMAL_CAST } from '../../data/animals';
import AnimalArtwork from '../common/AnimalArtwork';

function JourneyAnimalBuddy({
  castIndex = 0,
  side = 'left',
  nodeStatus = 'locked',
}) {
  const [tapCount, setTapCount] = useState(0);
  const animal = ANIMAL_CAST[castIndex % ANIMAL_CAST.length];

  const activeMessage =
    tapCount > 0
      ? animal.cheers[(tapCount - 1) % animal.cheers.length]
      : nodeStatus === 'completed'
        ? animal.completedCheer
        : nodeStatus === 'current'
          ? animal.currentCheer
          : animal.cheers[0];

  const isLeft = side === 'left';

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -14 : 14 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      className={`flex max-w-[280px] items-center gap-2.5 sm:max-w-[170px] sm:flex-col sm:text-center ${
        isLeft ? 'flex-row text-left' : 'flex-row-reverse text-right'
      }`}
    >
      <motion.button
        type="button"
        onClick={() => setTapCount((c) => c + 1)}
        animate={
          tapCount > 0
            ? { y: [0, -14, 0], rotate: [0, isLeft ? 10 : -10, 0] }
            : { y: [0, -5, 0], rotate: [isLeft ? -3 : 3, isLeft ? 3 : -3, isLeft ? -3 : 3] }
        }
        transition={
          tapCount > 0
            ? { duration: 0.45 }
            : { duration: 3.1 + (castIndex % 3) * 0.4, repeat: Infinity, ease: 'easeInOut' }
        }
        whileHover={{ scale: 1.12, rotate: isLeft ? -8 : 8 }}
        whileTap={{ scale: 0.9 }}
        aria-label={`High-five ${animal.name} for an encouraging quote`}
        title={`Tap ${animal.name} for a funny cheer!`}
        className="group relative shrink-0 rounded-2xl border border-white/25 bg-indigo-950/75 p-1.5 shadow-xl backdrop-blur-md transition hover:border-yellow-300"
      >
        <AnimalArtwork animalId={animal.id} size={68} />
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-yellow-300 px-2 py-0.5 font-heading text-[9px] font-extrabold text-amber-950 shadow">
          Tap me!
        </span>
      </motion.button>

      <div
        className={`dx-glass-dark rounded-2xl border ${animal.bubbleBorder} px-3 py-2 shadow-lg sm:mt-1`}
      >
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-heading text-[9px] font-extrabold uppercase tracking-wide ${animal.badgeColor}`}
        >
          <Sparkles className="h-2.5 w-2.5" />
          {animal.name}
        </span>
        <p className="mt-1 text-[11px] font-semibold leading-snug text-white">
          {activeMessage}
        </p>
      </div>
    </motion.div>
  );
}

export default JourneyAnimalBuddy;
