// ============================================
// DR. JESSICA ESCAPE ROOM — MEDICAL BRIEFING
// ============================================
// Hospital status update with paginated text — no scrolling.
// ============================================

import React from 'react';
import PaginatedText from './PaginatedText';
import './MedicalBriefing.css';

export default function MedicalBriefing({ narration, onComplete, linesPerPage = 3 }) {
  return (
    <div className="medical-briefing animate-fade-in">
      <div className="medical-briefing__header">
        <div className="medical-briefing__header-line" />
        <div className="medical-briefing__header-content">
          <h2 className="medical-briefing__title">{narration.header}</h2>
          {narration.subheader && (
            <span className="medical-briefing__subheader">{narration.subheader}</span>
          )}
        </div>
        <div className="medical-briefing__header-line" />
      </div>

      <PaginatedText
        lines={narration.lines}
        linesPerPage={linesPerPage}
        onComplete={onComplete}
        continueLabel="Next"
      />
    </div>
  );
}
