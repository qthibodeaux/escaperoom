// ============================================
// DR. JESSICA ESCAPE ROOM — ROOM PAGE
// ============================================
// Mystery theme — memory names hidden until solved.
// Supports video triggers, bridge screens, and "View Profile" button.
// ============================================

import React, { useState, useCallback } from 'react';
import VideoPlayer from '../components/VideoPlayer';
import VideoFallback from '../components/VideoFallback';
import CodeEntry from '../components/CodeEntry';
import ClueReveal from '../components/ClueReveal';
import MedicalBriefing from '../components/MedicalBriefing';
import { PUZZLES, VIDEOS, NARRATION } from '../data/gameData';
import './RoomPage.css';

export default function RoomPage({
  roomNumber,
  solvedPuzzles,
  currentPuzzleIndex,
  onSolvePuzzle,
  onRoomComplete,
  hasSeenIntro,
  onMarkIntroSeen,
  onViewProfile,
}) {
  const roomKey = `room${roomNumber}`;
  const roomData = PUZZLES[roomKey];
  const narration = NARRATION[`${roomKey}Start`];

  const [showClue, setShowClue] = useState(false);
  const [lastSolvedPuzzle, setLastSolvedPuzzle] = useState(null);
  const [showReward, setShowReward] = useState(false);

  const currentPuzzle = roomData.puzzles[currentPuzzleIndex];
  const totalPuzzles = roomData.puzzles.length;
  const solvedCount = roomData.puzzles.filter((p) => solvedPuzzles.includes(p.id)).length;
  const isRoomComplete = solvedCount >= totalPuzzles;

  const handleCorrectCode = useCallback((puzzleId) => {
    const puzzle = roomData.puzzles.find((p) => p.id === puzzleId);
    setLastSolvedPuzzle(puzzle);
    setShowClue(true);
    onSolvePuzzle(puzzleId);
  }, [roomData.puzzles, onSolvePuzzle]);

  const handleContinueFromClue = useCallback(() => {
    setShowClue(false);
    setLastSolvedPuzzle(null);
    const newSolvedCount = solvedCount + 1;
    if (newSolvedCount >= totalPuzzles) {
      setShowReward(true);
    }
  }, [solvedCount, totalPuzzles]);

  const handleRewardContinue = useCallback(() => {
    setShowReward(false);
    onRoomComplete();
  }, [onRoomComplete]);

  const getPuzzleDisplayName = (puzzle, index) => {
    if (solvedPuzzles.includes(puzzle.id)) {
      return puzzle.name;
    }
    return `Memory ${index + 1}`;
  };

  const getMysteryTitle = () => {
    if (roomNumber === 1) return 'A Memory from Long Ago';
    if (roomNumber === 2) return 'A Memory from Right Now';
    return 'A Memory Yet to Come';
  };

  // Intro view
  if (!hasSeenIntro) {
    return (
      <div className="room-page room-page--intro">
        <div className="room-page__header animate-fade-in">
          <span className="room-page__room-num">Chapter {roomNumber}</span>
          <h2 className="room-page__title">{roomData.title}</h2>
          <p className="room-page__subtitle">{roomData.subtitle}</p>
        </div>

        <div className="room-page__briefing">
          <MedicalBriefing narration={narration} onComplete={onMarkIntroSeen} linesPerPage={2} />
        </div>
      </div>
    );
  }

  // Reward view
  if (showReward) {
    return (
      <div className="room-page room-page--reward">
        <div className="room-page__reward animate-fade-in">
          <div className="room-page__reward-badge">✨ Chapter Complete</div>
          <h2 className="room-page__reward-title">{roomData.completionReward.title}</h2>
          <p className="room-page__reward-message">{roomData.completionReward.message}</p>
          <button onClick={handleRewardContinue} className="room-page__reward-btn">
            Continue
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  // Main puzzle view
  return (
    <div className="room-page">
      {/* Room header */}
      <div className="room-page__header">
        <span className="room-page__room-num">Chapter {roomNumber}</span>
        <h2 className="room-page__title">{roomData.title}</h2>
        <p className="room-page__subtitle">{roomData.subtitle}</p>
      </div>

      {/* Progress tracker */}
      <div className="room-page__progress">
        <div className="room-page__progress-track">
          {roomData.puzzles.map((p, i) => (
            <div
              key={p.id}
              className={`room-page__progress-step ${
                solvedPuzzles.includes(p.id)
                  ? 'room-page__progress-step--solved'
                  : i === currentPuzzleIndex
                  ? 'room-page__progress-step--current'
                  : ''
              }`}
            >
              <div className="room-page__progress-dot">
                {solvedPuzzles.includes(p.id) ? '✓' : i + 1}
              </div>
              <span className="room-page__progress-label">
                {getPuzzleDisplayName(p, i)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Puzzle card — always shows video + code entry together */}
      {!showClue && currentPuzzle && (
        <div className="room-page__puzzle animate-fade-in-up">
          <div className="room-page__puzzle-header">
            <span className="room-page__puzzle-num">
              Memory {currentPuzzleIndex + 1} of {totalPuzzles}
            </span>
            <h3 className="room-page__puzzle-name">
              {solvedPuzzles.includes(currentPuzzle.id)
                ? currentPuzzle.name
                : getMysteryTitle()}
            </h3>
          </div>

          {/* Video (if this puzzle has one) */}
          {currentPuzzle?.hasVideo && !solvedPuzzles.includes(currentPuzzle.id) && (
            <div className="room-page__puzzle-video">
              <p className="room-page__video-trigger-text">Someone has a message for you...</p>
              {VIDEOS[currentPuzzle.hasVideo] ? (
                <VideoPlayer url={VIDEOS[currentPuzzle.hasVideo]} title={currentPuzzle.name} />
              ) : (
                <VideoFallback videoKey={currentPuzzle.hasVideo} />
              )}
            </div>
          )}

          {/* Continue button for video-only puzzles */}
          {currentPuzzle?.isVideoOnly && (
            <div className="room-page__video-continue">
              <button onClick={() => handleCorrectCode(currentPuzzle.id)} className="room-page__video-continue-btn">
                Continue
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          )}

          {/* Code entry (hidden for video-only puzzles) */}
          {!currentPuzzle?.isVideoOnly && (
            <>
              <div className="room-page__puzzle-instruction">
                <p>Solve the puzzle in the room to recover this memory.</p>
              </div>

              <div className="room-page__puzzle-input">
                <CodeEntry puzzle={currentPuzzle} onCorrect={handleCorrectCode} />
              </div>
            </>
          )}
        </div>
      )}

      {/* Clue reveal */}
      {showClue && lastSolvedPuzzle && (
        <div className="room-page__clue">
          <ClueReveal
            clue={{
              ...lastSolvedPuzzle.clueReveal,
              title: `Recovered: ${lastSolvedPuzzle.name}`,
            }}
            onContinue={handleContinueFromClue}
            isLastPuzzle={currentPuzzleIndex + 1 >= totalPuzzles}
            onViewProfile={onViewProfile}
          />
        </div>
      )}

      {/* All puzzles solved placeholder */}
      {isRoomComplete && !showClue && !showReward && (
        <div className="room-page__complete animate-fade-in">
          <p>All memories restored. Preparing reflection...</p>
        </div>
      )}
    </div>
  );
}
