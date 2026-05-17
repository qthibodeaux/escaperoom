// ============================================
// DR. JESSICA ESCAPE ROOM — CLUE REVEAL CARD
// ============================================
// Memory card with paginated text + "View Profile" button.
// ============================================

import React from 'react';
import PaginatedText from './PaginatedText';
import './ClueReveal.css';

export default function ClueReveal({ clue, onContinue, isLastPuzzle, onViewProfile }) {
  const lines = [
    clue.body,
    '',
    `📍 ${clue.nextLocation}`,
  ];

  return (
    <div className="clue-reveal animate-card-open">
      <div className="clue-reveal__header">
        <div className="clue-reveal__file-stamp">
          <span className="clue-reveal__file-icon">📋</span>
          <span className="clue-reveal__file-label">MEMORY FRAGMENT</span>
        </div>
        <div className="clue-reveal__file-id">
          {Math.random().toString(36).substring(2, 6).toUpperCase()}
        </div>
      </div>

      <div className="clue-reveal__body">
        <h3 className="clue-reveal__title">{clue.title}</h3>
      </div>

      <div className="clue-reveal__paginated">
        <PaginatedText
          lines={lines}
          linesPerPage={2}
          onComplete={onContinue}
          continueLabel={isLastPuzzle ? 'Continue to Next Room' : 'Next Memory'}
        />
      </div>

      {/* View Profile button */}
      {onViewProfile && (
        <div className="clue-reveal__profile">
          <button onClick={onViewProfile} className="clue-reveal__profile-btn">
            <span>👤</span>
            See what you remembered
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
