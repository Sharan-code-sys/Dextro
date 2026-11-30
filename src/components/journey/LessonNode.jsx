import { motion } from 'framer-motion';
import { Check, Crown, Flag, Lock, Play, ShieldAlert, Star } from 'lucide-react';
import { REWARD_TABLE } from '../../data/levels';
import DexMascot from '../common/DexMascot';

const OFFSETS = [
  'translate-x-0',
  'sm:translate-x-12 translate-x-6',
  'sm:-translate-x-10 -translate-x-5',
  'sm:translate-x-10 translate-x-5',
  'translate-x-0',
];

function LessonNode({
  node,
  index,
  status,
  stars,
  isSelected,
  isCurrentGlobal,
  isPaused,
  equipped,
  onClick,
}) {
  const offsetClass = OFFSETS[index % OFFSETS.length];
  const reward =
    node.type === 'lesson'
      ? REWARD_TABLE.COMPLETE_LESSON
      : REWARD_TABLE.COMPLETE_CHECKPOINT;

  const getIcon = () => {
    if (status === 'locked') return <Lock className="h-6 w-6" />;
    if (status === 'completed') return <Check className="h-7 w-7 stroke-[3]" />;
    if (node.type === 'boss') return <Crown className="h-7 w-7" />;
    if (node.type === 'miniboss') return <ShieldAlert className="h-6 w-6" />;
    if (node.type === 'checkpoint') return <Flag className="h-6 w-6" />;
    return <Play className="h-6 w-6 fill-current" />;
  };

  const getCircleClass = () => {
    if (status === 'completed') {
      return 'border-4 border-teal-200 bg-gradient-to-br from-teal-400 to-emerald-600 text-white shadow-lg shadow-teal-400/40';
    }
    if (status === 'current') {
      return 'dx-node-halo border-4 border-yellow-300 bg-gradient-to-br from-amber-400 via-orange-500 to-pink-500 text-white ring-4 ring-yellow-300/45';
    }
    if (node.type === 'boss') {
      return 'border-4 border-purple-400/40 bg-indigo-950/75 text-purple-200/75 shadow-inner';
    }
    return 'border-4 border-indigo-400/30 bg-indigo-950/70 text-indigo-300/60 shadow-inner';
  };

  return (
    <div className={`relative z-10 flex flex-col items-center ${offsetClass}`}>
      {status === 'current' && (
        <motion.span
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="mb-2 rounded-full border border-amber-300 bg-yellow-300 px-3 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-amber-950 shadow-md"
        >
          {isPaused ? 'RESUME HERE' : 'START HERE'}
        </motion.span>
      )}

      {node.type !== 'lesson' && status !== 'current' && (
        <span className="mb-1.5 rounded-full border border-indigo-300/30 bg-indigo-900/80 px-2.5 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wide text-indigo-100 shadow-xs">
          {node.type === 'boss'
            ? 'Final Boss'
            : node.type === 'miniboss'
              ? 'Mini-Boss'
              : 'Checkpoint'}
        </span>
      )}

      <div className="relative flex items-center">
        {/* Dex Space Explorer Avatar Token next to Active Node */}
        {isCurrentGlobal && (
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-20 hidden sm:block"
            aria-hidden="true"
          >
            <DexMascot
              mood="excited"
              size={68}
              hat={equipped?.hat}
              goggles={equipped?.goggles}
              showBadge={false}
            />
          </motion.div>
        )}

        <motion.button
          type="button"
          onClick={() => onClick(node, status)}
          whileHover={{ scale: status === 'locked' ? 1.03 : 1.09 }}
          whileTap={{ scale: 0.94 }}
          aria-label={`${node.title} (${status})`}
          className={`relative flex h-20 w-20 items-center justify-center rounded-full transition-all ${getCircleClass()} ${
            isSelected ? 'ring-4 ring-yellow-300 ring-offset-2 ring-offset-[#1a1850]' : ''
          }`}
        >
          {getIcon()}
        </motion.button>
      </div>

      {/* Stars under completed nodes */}
      {status === 'completed' && (
        <div className="mt-1.5 flex items-center gap-0.5 rounded-full bg-indigo-950/90 px-2.5 py-0.5 border border-teal-400/40 shadow-xs">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className={`h-3.5 w-3.5 ${
                s <= stars ? 'fill-yellow-400 text-amber-400' : 'text-indigo-500'
              }`}
            />
          ))}
        </div>
      )}

      <div className="dx-glass-dark mt-1.5 max-w-[185px] rounded-xl px-3 py-1.5 text-center">
        <p className="font-heading text-xs font-extrabold text-white">
          {node.title}
        </p>
        <p className="text-[10px] font-semibold text-indigo-200">
          {node.subject} · +{reward.xp} XP
        </p>
      </div>
    </div>
  );
}

export default LessonNode;
