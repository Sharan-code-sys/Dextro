import { useState } from 'react';
import { motion } from 'framer-motion';
import { playSoundEffect } from '../../utils/soundEffects';
import AnimalArtwork from './AnimalArtwork';
import DexMascot from '../mascot/DexMascot';

const ROUTE_TITLES = [
  { prefix: '/dashboard', label: 'Home Base...' },
  { prefix: '/journey', label: 'Adventure Map...' },
  { prefix: '/lesson', label: 'Opening Quest...' },
  { prefix: '/practice', label: 'Practice Arena...' },
  { prefix: '/quests', label: 'Quests Hub...' },
  { prefix: '/store', label: 'Rewards Store...' },
  { prefix: '/leaderboard', label: 'Leaderboard...' },
  { prefix: '/profile', label: 'Explorer Profile...' },
  { prefix: '/friends', label: 'Study Buddies...' },
  { prefix: '/notifications', label: 'Streak Alerts...' },
  { prefix: '/settings', label: 'Settings...' },
  { prefix: '/ai-tutor', label: 'DEXTRO AI...' },
  { prefix: '/parent', label: 'Parent Controls...' },
  { prefix: '/login', label: 'Signing In...' },
  { prefix: '/signup', label: 'Explorer Pass...' },
];

const POP_ORBS = [
  { id: 'orb-amber', label: 'Pop sunny bubble', tone: 'bg-amber-300 border-amber-400' },
  { id: 'orb-teal', label: 'Pop mint bubble', tone: 'bg-teal-300 border-teal-400' },
  { id: 'orb-violet', label: 'Pop grape bubble', tone: 'bg-purple-300 border-purple-400' },
];

const LOADER_ANIMALS = ['bunny', 'penguin', 'frog', 'chick', 'monkey', 'panda', 'fox'];
const LOADER_ACCESSORIES = ['shades', 'party', 'headphones', 'crown'];

function getFriendlyLabel(routePath, fallbackLabel) {
  if (!routePath) return fallbackLabel;
  const hit = ROUTE_TITLES.find((r) => routePath.startsWith(r.prefix));
  return hit ? hit.label : fallbackLabel;
}

function RouteLoader({
  label = 'Loading...',
  routePath = '',
  band = 'foundation',
  soundEnabled = false,
  overlay = false,
}) {
  const [poppedIds, setPoppedIds] = useState([]);
  const [dexHop, setDexHop] = useState(0);

  const seed = routePath.length + (routePath.length > 1 ? routePath.charCodeAt(1) : 1);
  const animalId = LOADER_ANIMALS[seed % LOADER_ANIMALS.length];
  const accessory = LOADER_ACCESSORIES[seed % LOADER_ACCESSORIES.length];
  const friendlyLabel = getFriendlyLabel(routePath, label);

  const handlePop = (id) => {
    if (poppedIds.includes(id)) return;
    setPoppedIds((prev) => [...prev, id]);
    playSoundEffect('coin', soundEnabled);
  };

  const caughtCount = poppedIds.length;

  const card = (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -4 }}
      transition={{ duration: 0.16 }}
      className="relative w-full max-w-[290px] overflow-hidden rounded-full border-2 border-amber-200 bg-gradient-to-r from-[#fffdf5] via-[#f0fdfa] to-[#eef2ff] px-3 py-2 shadow-xl"
    >
      <div className="flex items-center gap-2">
        <motion.button
          type="button"
          onClick={() => {
            setDexHop((h) => h + 1);
            playSoundEffect('correct', soundEnabled);
          }}
          aria-label="High-five Dex while loading"
          animate={
            dexHop > 0
              ? { y: [0, -7, 0], rotate: [0, -8, 8, 0] }
              : { y: [0, -2.5, 0] }
          }
          transition={{ duration: dexHop > 0 ? 0.3 : 1.1, repeat: dexHop > 0 ? 0 : Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          className="shrink-0 cursor-pointer rounded-full focus:outline-none"
        >
          <DexMascot
            mood={caughtCount > 0 || dexHop > 0 ? 'celebrating' : 'excited'}
            size={34}
            showBadge={false}
          />
        </motion.button>

        {band === 'foundation' && (
          <motion.button
            type="button"
            onClick={() => {
              setDexHop((h) => h + 1);
              playSoundEffect('coin', soundEnabled);
            }}
            aria-label="Boop loading buddy"
            animate={{ y: [0, -2.5, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
            whileTap={{ scale: 0.85, rotate: 12 }}
            className="shrink-0 cursor-pointer rounded-full border border-amber-200 bg-white/95 p-0.5 shadow-2xs focus:outline-none"
          >
            <AnimalArtwork animalId={animalId} accessory={accessory} size={26} />
          </motion.button>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate font-heading text-xs font-extrabold leading-tight text-indigo-950">
            {caughtCount >= POP_ORBS.length ? 'Ready! Popped 3/3!' : friendlyLabel}
          </p>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-indigo-100/80">
            <motion.div
              initial={{ width: '10%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.18, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-teal-400 to-indigo-500"
            />
          </div>
        </div>

        {/* Tiny 3-Bubble Pop Strip (Zero Icons) */}
        <div className="flex shrink-0 items-center gap-1 pr-0.5">
          {POP_ORBS.map((orb, idx) => {
            const popped = poppedIds.includes(orb.id);
            return (
              <motion.button
                key={orb.id}
                type="button"
                onClick={() => handlePop(orb.id)}
                onMouseEnter={() => {
                  if (!popped) handlePop(orb.id);
                }}
                aria-label={orb.label}
                animate={
                  popped
                    ? { scale: [1.3, 0.75, 1] }
                    : { y: [0, idx % 2 === 0 ? -2.5 : 2.5, 0] }
                }
                transition={{
                  duration: popped ? 0.22 : 1.0 + idx * 0.12,
                  repeat: popped ? 0 : Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                className={`h-3.5 w-3.5 rounded-full border shadow-2xs transition ${
                  popped
                    ? 'border-teal-400 bg-teal-400/35 ring-1 ring-teal-300'
                    : `${orb.tone}`
                }`}
              />
            );
          })}
        </div>
      </div>
    </motion.div>
  );

  if (overlay) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={friendlyLabel}
        className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/25 px-4 backdrop-blur-[2px]"
      >
        {card}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={friendlyLabel}
      className="flex min-h-[38vh] flex-col items-center justify-center px-4 py-6"
    >
      {card}
    </div>
  );
}

export default RouteLoader;
