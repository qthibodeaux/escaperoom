// ============================================
// DR. JESSICA ESCAPE ROOM — MAIN APP
// ============================================
// Memory theme orchestrator with menu, profile, and all 3 rooms.
// ============================================

import React from 'react';
import { useGameState, STAGES } from './hooks/useGameState';
import { VITALS_CONFIG, VIDEOS } from './data/gameData';
import MemoryDisplay from './components/MemoryDisplay';
import MenuButton from './components/MenuButton';
import MenuOverlay from './components/MenuOverlay';
import PatientProfile from './components/PatientProfile';
import SupportersPage from './components/SupportersPage';
import AdminPage from './components/AdminPage';
import IntroPage from './pages/IntroPage';
import RoomPage from './pages/RoomPage';
import TransitionScreen from './components/TransitionScreen';
import FinaleScreen from './components/FinaleScreen';
import './App.css';

export default function App() {
  const {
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
    vitalsConfig,
  } = useGameState();

  const handleBegin = () => {
    markIntroSeen();
    updateVitals('critical');
    advanceStage(STAGES.ROOM1);
  };

  const handleRoomComplete = (roomNum) => {
    const nextStage =
      roomNum === 1 ? STAGES.TRANSITION_1_2 :
      roomNum === 2 ? STAGES.TRANSITION_2_3 :
      STAGES.FINALE;

    const vitalsKey =
      roomNum === 1 ? 'critical' :
      roomNum === 2 ? 'improving' :
      'celebration';

    updateVitals(vitalsKey);
    advanceStage(nextStage);
  };

  const handleTransitionContinue = (nextRoom) => {
    advanceStage(nextRoom === 2 ? STAGES.ROOM2 : STAGES.ROOM3);
  };

  const handleReset = () => {
    resetGame();
  };

  const handleViewProfile = () => {
    setView('profile');
    clearNewlyUnlocked();
  };

  const handleCloseProfile = () => {
    setView('room');
    clearNewlyUnlocked();
  };

  const handleViewSupporters = () => {
    setView('supporters');
    clearNewlyUnlocked();
  };

  const handleCloseSupporters = () => {
    setView('room');
    clearNewlyUnlocked();
  };

  const handleViewAdmin = () => {
    setView('admin');
    clearNewlyUnlocked();
  };

  const handleCloseAdmin = () => {
    setView('room');
    clearNewlyUnlocked();
  };

  const handleNavigate = (target) => {
    if (target === 'current') {
      setView('room');
    }
    // 'profile' is handled by onViewProfile
  };

  // Determine which room is currently active for the menu
  const getCurrentRoomNum = () => {
    if (state.stage === STAGES.ROOM1 || state.stage === STAGES.TRANSITION_1_2) return 1;
    if (state.stage === STAGES.ROOM2 || state.stage === STAGES.TRANSITION_2_3) return 2;
    if (state.stage === STAGES.ROOM3 || state.stage === STAGES.FINALE) return 3;
    return 1;
  };

  return (
    <div className="app">
      {/* Memory bar */}
      {state.stage !== STAGES.TRANSITION_1_2 &&
       state.stage !== STAGES.TRANSITION_2_3 &&
       state.stage !== STAGES.FINALE && (
        <div className="app__memory-bar">
          <MemoryDisplay vitals={vitalsConfig} compact />
        </div>
      )}

      {/* Menu button */}
      <MenuButton onClick={toggleMenu} isOpen={state.menuOpen} />

      {/* Menu overlay */}
      <MenuOverlay
        isOpen={state.menuOpen}
        onClose={closeMenu}
        state={state}
        onNavigate={handleNavigate}
        onReset={handleReset}
        onViewProfile={handleViewProfile}
        onViewSupporters={handleViewSupporters}
        onViewAdmin={handleViewAdmin}
      />

      {/* Patient Profile */}
      {state.view === 'profile' && (
        <PatientProfile
          unlockedFields={state.unlockedProfileFields}
          newlyUnlocked={state.newlyUnlockedFields}
          onClose={handleCloseProfile}
        />
      )}

      {/* Supporters Page */}
      {state.view === 'supporters' && (
        <SupportersPage onClose={handleCloseSupporters} />
      )}

      {/* Admin Cheat Sheet */}
      {state.view === 'admin' && (
        <AdminPage onClose={handleCloseAdmin} />
      )}

      {/* Main content */}
      {state.view === 'room' && (
        <div className="app__content">
          {state.stage === STAGES.INTRO && (
            <IntroPage onBegin={handleBegin} />
          )}

          {state.stage === STAGES.ROOM1 && (
            <RoomPage
              roomNumber={1}
              solvedPuzzles={state.solvedPuzzles}
              currentPuzzleIndex={state.currentRoomPuzzleIndex.room1}
              onSolvePuzzle={solvePuzzle}
              onRoomComplete={() => handleRoomComplete(1)}
              hasSeenIntro={state.hasSeenRoom1Intro}
              onMarkIntroSeen={() => markRoomIntroSeen(1)}
              onViewProfile={handleViewProfile}
            />
          )}

          {state.stage === STAGES.TRANSITION_1_2 && (
            <TransitionScreen
              fromVitals={VITALS_CONFIG.stages.critical}
              toVitals={VITALS_CONFIG.stages.critical}
              videoUrl={null}
              message="Memories Returning"
              subMessage="The past is becoming clearer. You are remembering who you are."
              onContinue={() => handleTransitionContinue(2)}
              nextRoomLabel="Enter the Present"
            />
          )}

          {state.stage === STAGES.ROOM2 && (
            <RoomPage
              roomNumber={2}
              solvedPuzzles={state.solvedPuzzles}
              currentPuzzleIndex={state.currentRoomPuzzleIndex.room2}
              onSolvePuzzle={solvePuzzle}
              onRoomComplete={() => handleRoomComplete(2)}
              hasSeenIntro={state.hasSeenRoom2Intro}
              onMarkIntroSeen={() => markRoomIntroSeen(2)}
              onViewProfile={handleViewProfile}
            />
          )}

          {state.stage === STAGES.TRANSITION_2_3 && (
            <TransitionScreen
              fromVitals={VITALS_CONFIG.stages.critical}
              toVitals={VITALS_CONFIG.stages.improving}
              videoUrl={null}
              message="Heart Growing Stronger"
              subMessage="Your present is full of love. It pulls you back toward the light."
              onContinue={() => handleTransitionContinue(3)}
              nextRoomLabel="Enter the Future"
            />
          )}

          {state.stage === STAGES.ROOM3 && (
            <RoomPage
              roomNumber={3}
              solvedPuzzles={state.solvedPuzzles}
              currentPuzzleIndex={state.currentRoomPuzzleIndex.room3}
              onSolvePuzzle={solvePuzzle}
              onRoomComplete={() => handleRoomComplete(3)}
              hasSeenIntro={state.hasSeenRoom3Intro}
              onMarkIntroSeen={() => markRoomIntroSeen(3)}
              onViewProfile={handleViewProfile}
            />
          )}

          {state.stage === STAGES.FINALE && (
            <FinaleScreen
              vitals={VITALS_CONFIG.stages.celebration}
              onReset={handleReset}
              onUnlockTraits={unlockFinaleTraits}
            />
          )}
        </div>
      )}
    </div>
  );
}
