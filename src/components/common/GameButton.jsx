import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const VARIANTS = {
  // Sunny Yellow 3D Pressable Primary CTA (Reference A)
  primary:
    'dx-3d-btn bg-gradient-to-b from-yellow-300 via-yellow-400 to-amber-400 text-amber-950 border-b-4 border-amber-600 shadow-lg shadow-amber-500/25 hover:brightness-105',
  // Deep Indigo / Royal Purple Secondary CTA
  secondary:
    'dx-3d-btn bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white border-b-4 border-indigo-900 shadow-lg shadow-indigo-500/30 hover:brightness-105',
  teal:
    'dx-3d-btn bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 text-white border-b-4 border-teal-800 shadow-lg shadow-teal-500/25 hover:brightness-105',
  gold:
    'dx-3d-btn bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-400 text-amber-950 border-b-4 border-orange-600 shadow-lg shadow-amber-500/30 hover:brightness-105',
  danger:
    'dx-3d-btn bg-gradient-to-r from-rose-500 to-pink-500 text-white border-b-4 border-rose-700 shadow-lg shadow-rose-500/25 hover:brightness-105',
  coral:
    'dx-3d-btn bg-gradient-to-r from-rose-500 to-pink-500 text-white border-b-4 border-rose-700 shadow-lg shadow-rose-500/25 hover:brightness-105',
  ghost:
    'bg-transparent text-indigo-900 hover:bg-indigo-50 border border-transparent',
  outline:
    'dx-3d-btn bg-white text-indigo-950 border-2 border-indigo-200 border-b-4 border-b-indigo-300 hover:bg-indigo-50/80 shadow-sm',
};

const SIZES = {
  sm: 'min-h-[40px] px-4 py-1.5 text-xs',
  md: 'min-h-[46px] px-5 py-2.5 text-sm',
  lg: 'min-h-[52px] px-7 py-3 text-base',
};

function GameButton({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  selected = false,
  className = '',
  onClick,
  type = 'button',
  to,
  ...rest
}) {
  const classes = `dx-btn-sheen relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-heading font-bold tracking-tight transition-all focus-visible:ring-4 focus-visible:ring-yellow-300 ${VARIANTS[variant] || VARIANTS.primary
    } ${SIZES[size] || SIZES.md} ${selected ? 'ring-4 ring-yellow-300 ring-offset-2' : ''
    } ${disabled ? 'cursor-not-allowed opacity-50 saturate-50' : ''} ${className}`;

  if (to && !disabled) {
    return (
      <Link
        to={to}
        onClick={onClick}
        className={`${classes} hover:-translate-y-0.5 active:translate-y-px`}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -2, scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.97, y: 1 }}
      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
      className={classes}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

export default GameButton;
