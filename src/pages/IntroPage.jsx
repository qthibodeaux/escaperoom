// ============================================
// DR. JESSICA ESCAPE ROOM — INTRO PAGE
// ============================================
// Memory theme: dreamy, warm, film-projector aesthetic
// ============================================

import React from 'react';
import MedicalBriefing from '../components/MedicalBriefing';
import { NARRATION } from '../data/gameData';
import './IntroPage.css';

export default function IntroPage({ onBegin }) {
  return (
    <div className="intro-page">
      {/* Dreamy header */}
      <div className="intro-page__dream animate-fade-in">
        <div className="intro-page__dream-icon">✨</div>
        <h1 className="intro-page__dream-title">A Dream of Memories</h1>
        <p className="intro-page__dream-subtitle">An Experience for Jessica</p>
      </div>

      {/* Film frame — her name */}
      <div className="intro-page__film-frame animate-fade-in-up">
        <div className="intro-page__film-label">Now Playing</div>
        <div className="intro-page__film-name">
          <span className="intro-page__film-name-prefix">The Life of </span>
          Dr. Jessica
        </div>
        <div className="intro-page__film-status">
          <span className="intro-page__film-status-dot" />
          Memory Fragmentation Detected
        </div>
      </div>

      {/* Story briefing */}
      <div className="intro-page__bottom">
        <MedicalBriefing narration={NARRATION.intro} onComplete={onBegin} linesPerPage={3} />
      </div>
    </div>
  );
}
