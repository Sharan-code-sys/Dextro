import { motion, useReducedMotion } from 'framer-motion';

const CONFETTI_PIECES = [
  { id: 1, x: -160, y: -120, rotate: -140, color: '#4F46E5', delay: 0 },
  { id: 2, x: -115, y: -155, rotate: 90, color: '#14B8A6', delay: 0.03 },
  { id: 3, x: -65, y: -175, rotate: -70, color: '#FACC15', delay: 0.05 },
  { id: 4, x: -15, y: -185, rotate: 160, color: '#EC4899', delay: 0.02 },
  { id: 5, x: 40, y: -178, rotate: -110, color: '#F97316', delay: 0.06 },
  { id: 6, x: 95, y: -155, rotate: 130, color: '#06B6D4', delay: 0.04 },
  { id: 7, x: 150, y: -125, rotate: -95, color: '#7C3AED', delay: 0.01 },
  { id: 8, x: -180, y: -60, rotate: 110, color: '#FB7185', delay: 0.07 },
  { id: 9, x: -135, y: -85, rotate: -155, color: '#FACC15', delay: 0.04 },
  { id: 10, x: -80, y: -115, rotate: 65, color: '#0D9488', delay: 0.08 },
  { id: 11, x: 75, y: -110, rotate: -80, color: '#F43F5E', delay: 0.05 },
  { id: 12, x: 135, y: -80, rotate: 145, color: '#4F46E5', delay: 0.03 },
  { id: 13, x: 178, y: -55, rotate: -130, color: '#FACC15', delay: 0.06 },
  { id: 14, x: -95, y: -40, rotate: 95, color: '#22D3EE', delay: 0.09 },
  { id: 15, x: 95, y: -35, rotate: -65, color: '#F97316', delay: 0.07 },
  { id: 16, x: -35, y: -135, rotate: 175, color: '#8B5CF6', delay: 0.04 },
  { id: 17, x: 35, y: -138, rotate: -175, color: '#14B8A6', delay: 0.06 },
  { id: 18, x: 0, y: -150, rotate: 120, color: '#FACC15', delay: 0.02 },
];

function ConfettiBurst({ active = true }) {
  const prefersReducedMotion = useReducedMotion();

  if (!active || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex justify-center overflow-visible"
    >
      {CONFETTI_PIECES.map((piece) => (
        <motion.span
          key={piece.id}
          initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
          animate={{
            x: piece.x,
            y: [0, piece.y, piece.y + 90],
            scale: [0.4, 1.15, 0.85],
            opacity: [1, 1, 0],
            rotate: piece.rotate,
          }}
          transition={{
            duration: 1.35,
            delay: piece.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ backgroundColor: piece.color }}
          className="absolute h-3 w-2.5 rounded-sm shadow-sm"
        />
      ))}
    </div>
  );
}

export default ConfettiBurst;
