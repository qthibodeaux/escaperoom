// ============================================
// DR. JESSICA ESCAPE ROOM — AUDIO HOOK
// ============================================
// Scaffold for EKG beep sounds, flatline tones, and heartbeat audio.
// Add your audio files to src/audio/ and update the paths below.
// ============================================

import { useRef, useCallback, useEffect } from 'react';

// Audio file paths — update these when you add real audio files
const AUDIO_PATHS = {
  ekgBeep: null,      // e.g., '/audio/ekg-beep.mp3'
  ekgFlatline: null,  // e.g., '/audio/flatline-tone.mp3'
  heartbeat: null,    // e.g., '/audio/heartbeat-strong.mp3'
  celebration: null,  // e.g., '/audio/celebration.mp3'
};

export function useAudio() {
  const audioRefs = useRef({});
  const intervalRef = useRef(null);

  // Initialize audio elements (lazy load on first play)
  const getAudio = useCallback((key) => {
    if (!audioRefs.current[key]) {
      const path = AUDIO_PATHS[key];
      if (!path) return null;
      const audio = new Audio(path);
      audio.preload = 'auto';
      audioRefs.current[key] = audio;
    }
    return audioRefs.current[key];
  }, []);

  const play = useCallback((key, options = {}) => {
    const audio = getAudio(key);
    if (!audio) {
      // Audio not yet available — log for debugging
      if (process.env.NODE_ENV === 'development') {
        console.log(`[Audio] Play requested: ${key} (no file configured)`);
      }
      return;
    }
    if (options.loop !== undefined) audio.loop = options.loop;
    if (options.volume !== undefined) audio.volume = options.volume;
    audio.currentTime = 0;
    audio.play().catch(() => {
      // Autoplay blocked — user interaction required first
    });
  }, [getAudio]);

  const stop = useCallback((key) => {
    const audio = getAudio(key);
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }, [getAudio]);

  const stopAll = useCallback(() => {
    Object.values(audioRefs.current).forEach((audio) => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Start periodic EKG beep based on heart rate (ms between beats)
  const startEKGBeep = useCallback((intervalMs) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (!AUDIO_PATHS.ekgBeep) return;

    const tick = () => play('ekgBeep', { volume: 0.4 });
    tick(); // First beep immediately
    intervalRef.current = setInterval(tick, intervalMs);
  }, [play]);

  const stopEKGBeep = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    stop('ekgBeep');
  }, [stop]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAll();
      Object.values(audioRefs.current).forEach((audio) => {
        if (audio) audio.src = '';
      });
    };
  }, [stopAll]);

  return {
    play,
    stop,
    stopAll,
    startEKGBeep,
    stopEKGBeep,
    // Expose paths so components can show "audio coming soon" if needed
    audioConfigured: AUDIO_PATHS,
  };
}
