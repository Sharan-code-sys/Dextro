import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Heart, Lock, Sparkles, Star } from 'lucide-react';
import { useGame } from '../../context/useGame';
import {
  ANIMAL_CAST,
  COOL_ACCESSORIES,
  getPracticeHighFiveMilestone,
} from '../../data/animals';
import { playSoundEffect } from '../../utils/soundEffects';
import AnimalArtwork from '../common/AnimalArtwork';

const LIGHT_VARIANTS = {
  apricot: 'border-amber-200 bg-gradient-to-r from-[#fff7ed] via-[#fefce8] to-[#f0fdfa] text-indigo-950',
  honey: 'border-yellow-300 bg-gradient-to-r from-[#fef3c7]/80 via-[#fffbeb] to-[#fff1f2]/80 text-indigo-950',
  lavender: 'border-indigo-200 bg-gradient-to-r from-[#f5f3ff] via-[#fefce8] to-[#ecfeff] text-indigo-950',
  mint: 'border-teal-200 bg-gradient-to-r from-[#f0fdfa] via-[#fefce8] to-[#eef2ff] text-indigo-950',
};

/**
 * Interactive Zoo Squad banner rendered ONLY for Classes 1-7 (Foundation band).
 */
export function FoundationWonderBanner({ band }) {
  const { settings } = useGame();
  const [stickerCount, setStickerCount] = useState(0);
  const [selectedId, setSelectedId] = useState('bunny');
  const [animalTaps, setAnimalTaps] = useState({ panda: 1, fox: 2, bunny: 1 });
  const [sparkCheer, setSparkCheer] = useState(
    'Tap any animal friend below to swap cool shades/hats & grab a joyful cheer!'
  );

  if (band !== 'foundation') return null;

  const handleAnimalTap = (animal) => {
    setSelectedId(animal.id);
    const next = stickerCount + 1;
    setStickerCount(next);
    const nextAccessoryTap = (animalTaps[animal.id] || 0) + 1;
    setAnimalTaps((prev) => ({ ...prev, [animal.id]: nextAccessoryTap }));
    const look = COOL_ACCESSORIES[nextAccessoryTap % COOL_ACCESSORIES.length];
    playSoundEffect('coin', Boolean(settings?.soundEnabled));
    setSparkCheer(
      `${animal.name} (${look.label}): "${animal.cheers[next % animal.cheers.length]}"`
    );
  };

  return (
    <section
      aria-label="Foundation Grades 1 to 7 Wonder Zoo Friends"
      className="relative overflow-hidden rounded-[28px] border-2 border-amber-200 bg-gradient-to-r from-[#fff7ed] via-[#fefce8] to-[#f0fdfa] p-5 shadow-lg sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-300 px-3 py-1 font-heading text-xs font-extrabold text-amber-950 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-orange-600" />
            Classes 1–7 Wonder Zoo Squad
          </span>
          <h2 className="mt-1.5 font-heading text-xl font-extrabold text-indigo-950 sm:text-2xl">
            Your Cool & Funny Animal Study Pals
          </h2>
        </div>

        <div className="dx-tabular inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-4 py-2 font-heading text-xs font-extrabold text-rose-700 shadow-xs">
          <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
          {stickerCount} High-Five Sticker{stickerCount === 1 ? '' : 's'} Today
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8 sm:gap-2.5">
        {ANIMAL_CAST.map((animal, idx) => {
          const isActive = selectedId === animal.id;
          const tapIdx = animalTaps[animal.id] ?? (idx % COOL_ACCESSORIES.length);
          const accessory = COOL_ACCESSORIES[tapIdx % COOL_ACCESSORIES.length].id;
          return (
            <motion.button
              key={animal.id}
              type="button"
              onClick={() => handleAnimalTap(animal)}
              animate={{
                y: [0, -4, 0],
                rotate: isActive ? [0, -7, 7, 0] : 0,
              }}
              transition={{
                duration: 2.5 + (idx % 4) * 0.35,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.9, rotate: 14 }}
              aria-label={`Tap ${animal.name}`}
              className={`flex flex-col items-center rounded-2xl border-2 p-2 text-center transition ${
                isActive
                  ? 'border-amber-400 bg-white shadow-md ring-2 ring-yellow-200'
                  : 'border-indigo-100/80 bg-white/80 hover:border-teal-300'
              }`}
            >
              <AnimalArtwork animalId={animal.id} accessory={accessory} size={50} />
              <span className="mt-1 font-heading text-[11px] font-extrabold text-indigo-950">
                {animal.name.split(' ')[0]}
              </span>
            </motion.button>
          );
        })}
      </div>

      <p
        role="status"
        aria-live="polite"
        className="mt-4 flex items-center gap-2 rounded-2xl border border-amber-200/80 bg-white/90 px-4 py-2.5 text-xs font-bold text-indigo-950 shadow-xs sm:text-sm"
      >
        <Star className="h-4 w-4 shrink-0 fill-yellow-400 text-amber-500" />
        <span>{sparkCheer}</span>
      </p>
    </section>
  );
}

/**
 * Compact interactive animal buddy cheer strip rendered ONLY when band === 'foundation'.
 * When practiceMode=true, enforces the unique 1 High-Five per 4 sessions logged milestone rule.
 */
export function FoundationSectionBuddy({
  band,
  castIndex = 0,
  variant = 'mint',
  darkSurface = false,
  compact = false,
  practiceMode = false,
  onHighFiveClaimed,
}) {
  const [tapCount, setTapCount] = useState(0);
  const {
    totalPracticeSessions = 0,
    claimedHighFiveMilestones = [],
    claimPracticeHighFive,
    settings,
  } = useGame();

  if (band !== 'foundation') return null;

  // Practice section uses unique 1-per-4-sessions High-Five milestones
  if (practiceMode) {
    const claimedList = Array.isArray(claimedHighFiveMilestones)
      ? claimedHighFiveMilestones
      : [];
    const nextMilestoneNum = claimedList.length + 1;
    const milestone = getPracticeHighFiveMilestone(nextMilestoneNum);
    const prevThreshold = (nextMilestoneNum - 1) * 4;
    const isUnlocked = totalPracticeSessions >= milestone.sessionsRequired;
    const sessionsInCurrentBlock = Math.min(
      4,
      Math.max(0, totalPracticeSessions - prevThreshold)
    );
    const remainingToUnlock = Math.max(
      0,
      milestone.sessionsRequired - totalPracticeSessions
    );
    const milestoneAnimal =
      ANIMAL_CAST.find((a) => a.id === milestone.animalId) || ANIMAL_CAST[0];

    const handleClaim = () => {
      if (!isUnlocked) return;
      claimPracticeHighFive(nextMilestoneNum);
      onHighFiveClaimed?.();
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3 rounded-3xl border-2 border-yellow-300/40 bg-indigo-950/60 px-4 py-3.5 text-white shadow-md backdrop-blur-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <motion.div
              animate={
                isUnlocked
                  ? { y: [0, -6, 0], rotate: [-4, 4, -4] }
                  : { y: [0, -3, 0] }
              }
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className={`shrink-0 rounded-2xl border p-1 shadow-sm ${
                isUnlocked
                  ? 'border-yellow-300 bg-gradient-to-br ' + milestone.gradient
                  : 'border-white/25 bg-indigo-950/80'
              }`}
            >
              <AnimalArtwork
                animalId={milestone.animalId}
                accessory={isUnlocked ? 'crown' : 'shades'}
                size={52}
              />
            </motion.div>

            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-heading text-[10px] font-extrabold uppercase ${milestoneAnimal.badgeColor}`}
                >
                  <Sparkles className="h-3 w-3" />
                  High-Five #{nextMilestoneNum} · {milestone.title}
                </span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 font-heading text-[10px] font-bold text-yellow-200">
                  +{milestone.xpReward} XP · +{milestone.coinReward} Coins
                </span>
              </div>
              <p className="mt-1 text-xs font-bold text-indigo-50 sm:text-sm">
                {isUnlocked
                  ? milestone.cheer
                  : `Log ${remainingToUnlock} more practice session${
                      remainingToUnlock === 1 ? '' : 's'
                    } (${totalPracticeSessions}/${milestone.sessionsRequired}) to unlock ${milestone.stickerTag}!`}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-2 w-36 overflow-hidden rounded-full bg-indigo-900 sm:w-44">
                  <div
                    style={{ width: `${(sessionsInCurrentBlock / 4) * 100}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-yellow-300 to-teal-400 transition-all"
                  />
                </div>
                <span className="dx-tabular text-[10px] font-extrabold text-cyan-200">
                  {sessionsInCurrentBlock}/4 this tier
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!isUnlocked}
            onClick={handleClaim}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 font-heading text-xs font-extrabold shadow-xs transition ${
              isUnlocked
                ? 'bg-yellow-300 text-amber-950 hover:bg-yellow-200'
                : 'cursor-not-allowed border border-white/20 bg-white/10 text-indigo-200/80'
            }`}
          >
            {isUnlocked ? (
              <>
                <Sparkles className="h-3.5 w-3.5 text-orange-600" />
                High-Five!
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5" />
                High-Five! ({sessionsInCurrentBlock}/4)
              </>
            )}
          </button>
        </div>

        {claimedList.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-white/15 pt-2.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wide text-yellow-200">
              <Award className="h-3 w-3" />
              Unique High-Fives Claimed:
            </span>
            {claimedList.map((num) => {
              const item = getPracticeHighFiveMilestone(num);
              return (
                <span
                  key={num}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${item.badgeClass}`}
                >
                  #{num} {item.stickerTag}
                </span>
              );
            })}
          </div>
        )}
      </motion.div>
    );
  }

  const animal = ANIMAL_CAST[Math.abs(castIndex) % ANIMAL_CAST.length];
  const currentLook =
    COOL_ACCESSORIES[(Math.abs(castIndex) + tapCount) % COOL_ACCESSORIES.length];
  const line = animal.cheers[tapCount % animal.cheers.length];

  const handleCheerTap = () => {
    setTapCount((c) => c + 1);
    playSoundEffect('coin', Boolean(settings?.soundEnabled));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 px-4 py-3 shadow-md ${
        darkSurface
          ? 'dx-glass-dark border-yellow-300/35 text-white'
          : LIGHT_VARIANTS[variant] || LIGHT_VARIANTS.mint
      }`}
    >
      <div className="flex items-center gap-3">
        <motion.button
          type="button"
          onClick={handleCheerTap}
          animate={
            tapCount > 0
              ? { y: [0, -10, 0], rotate: [0, -12, 12, 0] }
              : { y: [0, -4, 0], rotate: [-2, 2, -2] }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.15, rotate: 6 }}
          whileTap={{ scale: 0.88, rotate: -14 }}
          aria-label={`Cheer with ${animal.name}`}
          className={`shrink-0 rounded-2xl border p-1 shadow-sm ${
            darkSurface ? 'border-white/25 bg-indigo-950/80' : 'border-amber-200 bg-white'
          }`}
        >
          <AnimalArtwork
            animalId={animal.id}
            accessory={currentLook.id}
            size={compact ? 48 : 58}
          />
        </motion.button>

        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-heading text-[10px] font-extrabold uppercase ${
                darkSurface ? animal.badgeColor : animal.lightBadge
              }`}
            >
              <Sparkles className="h-3 w-3" />
              {animal.name} · Classes 1–7 Cheer Buddy
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 font-heading text-[10px] font-extrabold ${
                darkSurface
                  ? 'bg-cyan-400/20 text-cyan-200'
                  : 'bg-white/90 text-indigo-700 border border-indigo-200'
              }`}
            >
              {currentLook.label}
            </span>
          </div>
          <p
            className={`mt-1 text-xs font-bold sm:text-sm ${
              darkSurface ? 'text-indigo-50' : 'text-indigo-950'
            }`}
          >
            {line}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleCheerTap}
        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-yellow-300 px-3.5 py-1.5 font-heading text-xs font-extrabold text-amber-950 shadow-xs transition hover:bg-yellow-200"
      >
        <Sparkles className="h-3.5 w-3.5 text-orange-600" />
        Send Cheer ({tapCount})
      </button>
    </motion.div>
  );
}
