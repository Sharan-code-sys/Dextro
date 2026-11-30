import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';
import { useGame } from '../context/useGame';

export function useReducedMotion() {
  const systemReduced = useFramerReducedMotion();
  const { settings } = useGame();
  return Boolean(systemReduced || settings?.reducedMotion);
}
