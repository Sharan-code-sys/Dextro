import { useCallback } from 'react';
import { useGame } from '../context/useGame';
import { playSoundEffect } from '../utils/soundEffects';

export function useSound() {
  const { settings } = useGame();
  const play = useCallback(
    (type, options) => {
      playSoundEffect(type, Boolean(settings?.soundEnabled), options);
    },
    [settings?.soundEnabled]
  );
  return { play, enabled: Boolean(settings?.soundEnabled) };
}
