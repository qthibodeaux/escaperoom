// ============================================
// DR. JESSICA ESCAPE ROOM — PAGINATED TEXT
// ============================================
// Splits long text into pages that fit on screen.
// Tap "Continue" to advance. No scrolling.
// ============================================

import React, { useState } from 'react';
import './PaginatedText.css';

export default function PaginatedText({
  lines,
  linesPerPage = 4,
  onComplete,
  continueLabel = 'Continue',
  className = '',
}) {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(lines.length / linesPerPage);
  const currentLines = lines.slice(page * linesPerPage, (page + 1) * linesPerPage);
  const isLastPage = page >= totalPages - 1;

  const handleContinue = () => {
    if (isLastPage) {
      if (onComplete) onComplete();
    } else {
      setPage(page + 1);
    }
  };

  return (
    <div className={`paginated-text ${className}`}>
      <div className="paginated-text__pages">
        {currentLines.map((line, index) => (
          <p
            key={`${page}-${index}`}
            className={`paginated-text__line ${line === '' ? 'paginated-text__line--spacer' : ''} animate-fade-in-up`}
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            {line}
          </p>
        ))}
      </div>

      {/* Page dots */}
      {totalPages > 1 && (
        <div className="paginated-text__dots">
          {Array.from({ length: totalPages }).map((_, i) => (
            <span
              key={i}
              className={`paginated-text__dot ${i === page ? 'paginated-text__dot--active' : ''}`}
            />
          ))}
        </div>
      )}

      <button onClick={handleContinue} className="paginated-text__continue">
        {isLastPage && onComplete ? 'Continue' : continueLabel}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </div>
  );
}
