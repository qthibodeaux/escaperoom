// ============================================
// DR. JESSICA ESCAPE ROOM — MENU OVERLAY
// ============================================
// Full-screen overlay with: Current Room, Chapters, Profile, Reset
// ============================================

import React from 'react';
import { PUZZLES } from '../data/gameData';
import './MenuOverlay.css';

export default function MenuOverlay({
  isOpen,
  onClose,
  state,
  onNavigate,
  onReset,
  onViewProfile,
  onViewSupporters,
  onViewAdmin,
}) {
  if (!isOpen) return null;

  const currentStage = state.stage;
  const solved = state.solvedPuzzles;

  const getRoomStatus = (roomNum) => {
    const roomKey = `room${roomNum}`;
    const room = PUZZLES[roomKey];
    if (!room) return [];
    return room.puzzles.map((p, i) => ({
      ...p,
      isSolved: solved.includes(p.id),
      displayName: solved.includes(p.id) ? p.name : `Memory ${i + 1}`,
    }));
  };

  const handleNavigate = (target) => {
    onNavigate(target);
    onClose();
  };

  return (
    <div className="menu-overlay animate-fade-in">
      <div className="menu-overlay__content">
        {/* Header */}
        <div className="menu-overlay__header">
          <h2 className="menu-overlay__title">Memory Archive</h2>
          <p className="menu-overlay__subtitle">Dr. Jessica's Journey</p>
        </div>

        {/* Current Room */}
        <div className="menu-overlay__section">
          <button
            className="menu-overlay__action-btn"
            onClick={() => handleNavigate('current')}
          >
            <span className="menu-overlay__action-icon">🏠</span>
            <span className="menu-overlay__action-label">Return to Current Room</span>
          </button>
        </div>

        {/* Chapters */}
        <div className="menu-overlay__section">
          <h3 className="menu-overlay__section-title">📖 Chapters</h3>

          {[1, 2, 3].map((roomNum) => {
            const puzzles = getRoomStatus(roomNum);
            const solvedCount = puzzles.filter((p) => p.isSolved).length;
            const isActive = currentStage === `room${roomNum}` || currentStage === `transition_${roomNum}_${roomNum + 1}`;
            const isComplete = solvedCount === puzzles.length;

            return (
              <div key={roomNum} className={`menu-overlay__chapter ${isActive ? 'menu-overlay__chapter--active' : ''} ${isComplete ? 'menu-overlay__chapter--complete' : ''}`}>
                <div className="menu-overlay__chapter-header">
                  <span className="menu-overlay__chapter-num">Chapter {roomNum}</span>
                  <span className="menu-overlay__chapter-progress">
                    {solvedCount}/{puzzles.length}
                  </span>
                </div>
                <div className="menu-overlay__puzzle-list">
                  {puzzles.map((p, i) => (
                    <div
                      key={p.id}
                      className={`menu-overlay__puzzle ${p.isSolved ? 'menu-overlay__puzzle--solved' : ''}`}
                    >
                      <span className="menu-overlay__puzzle-dot">
                        {p.isSolved ? '✓' : i + 1}
                      </span>
                      <span className="menu-overlay__puzzle-name">
                        {p.displayName}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Patient Profile */}
        <div className="menu-overlay__section">
          <button
            className="menu-overlay__action-btn"
            onClick={() => {
              onViewProfile();
              onClose();
            }}
          >
            <span className="menu-overlay__action-icon">👤</span>
            <span className="menu-overlay__action-label">View Patient Profile</span>
          </button>
        </div>

        {/* Supporters */}
        <div className="menu-overlay__section">
          <button
            className="menu-overlay__action-btn"
            onClick={() => {
              onViewSupporters();
              onClose();
            }}
          >
            <span className="menu-overlay__action-icon">🎬</span>
            <span className="menu-overlay__action-label">The People Who Love You</span>
          </button>
        </div>

        {/* Admin Cheat Sheet */}
        <div className="menu-overlay__section">
          <button
            className="menu-overlay__action-btn"
            onClick={() => {
              onViewAdmin();
              onClose();
            }}
          >
            <span className="menu-overlay__action-icon">🔑</span>
            <span className="menu-overlay__action-label">Admin Cheat Sheet</span>
          </button>
        </div>

        {/* Reset */}
        <div className="menu-overlay__section menu-overlay__section--reset">
          <button
            className="menu-overlay__reset-btn"
            onClick={() => {
              if (window.confirm('Reset the entire experience? All progress will be lost.')) {
                onReset();
                onClose();
              }
            }}
          >
            <span className="menu-overlay__action-icon">↺</span>
            <span className="menu-overlay__action-label">Reset Experience</span>
          </button>
        </div>
      </div>
    </div>
  );
}
