import { useState, useCallback } from 'react';
import { audioManager } from '../utils/audio';

export const useAudio = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const playReferenceTone = useCallback((frequency: number, duration?: number) => {
    audioManager.playReferenceTone(frequency, duration);
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), duration || 1000);
  }, []);

  const playMetronomeClick = useCallback((accent: boolean = false) => {
    if (accent) {
      audioManager.playAccentClick();
    } else {
      audioManager.playMetronomeClick();
    }
  }, []);

  const playCompletionSound = useCallback(() => {
    audioManager.playCompletionSound();
  }, []);

  const setVolume = useCallback((volume: number) => {
    audioManager.setVolume(volume);
  }, []);

  return {
    isPlaying,
    playReferenceTone,
    playMetronomeClick,
    playCompletionSound,
    setVolume,
  };
};
