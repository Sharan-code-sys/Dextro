import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

function CoinBadge({ coins, size = 'md', onClick }) {
  const Wrapper = onClick ? motion.button : motion.div;

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      whileHover={onClick ? { scale: 1.04 } : undefined}
      whileTap={onClick ? { scale: 0.96 } : undefined}
      className={`inline-flex items-center gap-2 rounded-full border-2 border-yellow-400 bg-gradient-to-r from-yellow-100 via-amber-50 to-orange-100 font-heading font-bold text-amber-950 shadow-sm ${
        size === 'sm' ? 'px-3 py-1 text-xs' : 'px-3.5 py-1.5 text-sm'
      } ${onClick ? 'cursor-pointer hover:shadow-md' : ''}`}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-amber-500 bg-gradient-to-br from-yellow-300 to-orange-400 text-xs font-extrabold text-amber-950 shadow-inner"
      >
        D
      </span>
      <AnimatedCounter value={coins} suffix=" Coins" />
    </Wrapper>
  );
}

export default CoinBadge;
