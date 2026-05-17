// ============================================
// DR. JESSICA ESCAPE ROOM — GAME STATE HOOK
// ============================================
// Manages progression, profile fields, menu state.
// ============================================

import { useState, useCallback, useEffect } from 'react';
import { PUZZLES, VITALS_CONFIG, PROFILE_FIELDS } from '../data/gameData';

export const STAGES = {
  INTRO: 'intro',
  ROOM1: 'room1',
  TRANSITION_1_2: 'transition_1_2',
  ROOM2: 'room2',
  TRANSITION_2_3: 'transition_2_3',
  ROOM3: 'room3',
  FINALE: 'finale',
};

const STORAGE_KEY = 'drjessica_game_state';

function getInitialState() {
  return {
    stage: STAGES.INTRO,
    vitals: 'flatline',
    solvedPuzzles: [],
    unlockedProfileFields: [],
    currentRoomPuzzleIndex: { room1: 0, room2: 0, room3: 0 },
    hasSeenIntro: false,
    hasSeenRoom1Intro: false,
    hasSeenRoom2Intro: false,
    hasSeenRoom3Intro: false,
    menuOpen: false,
    view: 'room', // 'room' | 'profile'
    newlyUnlockedFields: [],
  };
}

function loadState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return getInitialState();
}

function saveState(state) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function useGameState() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const advanceStage = useCallback((nextStage) => {
    setState((prev) => ({
      ...prev,
      stage: nextStage,
      view: 'room',
      newlyUnlockedFields: [],
    }));
  }, []);

  const markIntroSeen = useCallback(() => {
    setState((prev) => ({ ...prev, hasSeenIntro: true }));
  }, []);

  const markRoomIntroSeen = useCallback((roomNum) => {
    setState((prev) => ({
      ...prev,
      [`hasSeenRoom${roomNum}Intro`]: true,
    }));
  }, []);

  const solvePuzzle = useCallback((puzzleId) => {
    setState((prev) => {
      if (prev.solvedPuzzles.includes(puzzleId)) return prev;

      const roomKey = puzzleId.startsWith('r1') ? 'room1' : puzzleId.startsWith('r2') ? 'room2' : 'room3';
      const newSolved = [...prev.solvedPuzzles, puzzleId];
      const newIndex = { ...prev.currentRoomPuzzleIndex };
      newIndex[roomKey] = (newIndex[roomKey] || 0) + 1;

      // Unlock profile fields for this puzzle
      const newlyUnlocked = PROFILE_FIELDS
        .filter((f) => f.unlockPuzzle === puzzleId && !prev.unlockedProfileFields.includes(f.id))
        .map((f) => f.id);

      return {
        ...prev,
        solvedPuzzles: newSolved,
        currentRoomPuzzleIndex: newIndex,
        unlockedProfileFields: [...prev.unlockedProfileFields, ...newlyUnlocked],
        newlyUnlockedFields: newlyUnlocked,
      };
    });
  }, []);

  const unlockFinaleTraits = useCallback(() => {
    setState((prev) => {
      const traitIds = PROFILE_FIELDS
        .filter((f) => f.category === 'traits' && !prev.unlockedProfileFields.includes(f.id))
        .map((f) => f.id);
      return {
        ...prev,
        unlockedProfileFields: [...prev.unlockedProfileFields, ...traitIds],
        newlyUnlockedFields: traitIds,
      };
    });
  }, []);

  const updateVitals = useCallback((vitalsKey) => {
    setState((prev) => ({ ...prev, vitals: vitalsKey }));
  }, []);

  const toggleMenu = useCallback(() => {
    setState((prev) => ({ ...prev, menuOpen: !prev.menuOpen }));
  }, []);

  const closeMenu = useCallback(() => {
    setState((prev) => ({ ...prev, menuOpen: false }));
  }, []);

  const setView = useCallback((view) => {
    setState((prev) => ({ ...prev, view, menuOpen: false }));
  }, []);

  const clearNewlyUnlocked = useCallback(() => {
    setState((prev) => ({ ...prev, newlyUnlockedFields: [] }));
  }, []);

  const resetGame = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setState(getInitialState());
  }, []);

  // Helpers
  const isRoomComplete = useCallback((roomKey) => {
    const room = PUZZLES[roomKey];
    if (!room) return false;
    return room.puzzles.every((p) => state.solvedPuzzles.includes(p.id));
  }, [state.solvedPuzzles]);

  const getCurrentPuzzle = useCallback((roomKey) => {
    const room = PUZZLES[roomKey];
    if (!room) return null;
    const idx = state.currentRoomPuzzleIndex[roomKey] || 0;
    return room.puzzles[idx] || null;
  }, [state.currentRoomPuzzleIndex]);

  const getSolvedCount = useCallback((roomKey) => {
    const room = PUZZLES[roomKey];
    if (!room) return 0;
    return room.puzzles.filter((p) => state.solvedPuzzles.includes(p.id)).length;
  }, [state.solvedPuzzles]);

  const getTotalPuzzles = useCallback((roomKey) => {
    return PUZZLES[roomKey]?.puzzles.length || 0;
  }, []);

  return {
    state,
    advanceStage,
    markIntroSeen,
    markRoomIntroSeen,
    solvePuzzle,
    unlockFinaleTraits,
    updateVitals,
    toggleMenu,
    closeMenu,
    setView,
    clearNewlyUnlocked,
    resetGame,
    isRoomComplete,
    getCurrentPuzzle,
    getSolvedCount,
    getTotalPuzzles,
    vitalsConfig: VITALS_CONFIG.stages[state.vitals],
  };
}
