// ============================================
// DR. JESSICA ESCAPE ROOM — CODE ENTRY SYSTEM
// ============================================
// Input field for puzzle codes with correct/incorrect feedback.
// Supports text, number, and mixed codes. Case-insensitive.
// ============================================

import React, { useState, useRef, useEffect } from 'react';
import { getRandomError } from '../data/gameData';
import './CodeEntry.css';

export default function CodeEntry({ puzzle, onCorrect, onRevealHint }) {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('idle'); // idle | checking | error | success
  const [errorMsg, setErrorMsg] = useState('');
  const [showHint, setShowHint] = useState(false);
  const inputRef = useRef(null);

  // Auto-focus on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const normalizeCode = (code) => {
    return code.toString().trim().toUpperCase().replace(/\s/g, '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || status === 'checking') return;

    setStatus('checking');

    // Small delay for dramatic effect
    setTimeout(() => {
      const normalizedInput = normalizeCode(input);
      const normalizedAnswer = normalizeCode(puzzle.code);

      if (normalizedInput === normalizedAnswer) {
        setStatus('success');
        setErrorMsg('');
        setTimeout(() => {
          onCorrect(puzzle.id);
        }, 800);
      } else {
        setStatus('error');
        setErrorMsg(getRandomError());
        // Shake animation resets after delay
        setTimeout(() => setStatus('idle'), 400);
      }
    }, 400);
  };

  const handleHint = () => {
    setShowHint(true);
    if (onRevealHint) onRevealHint();
  };

  const isError = status === 'error';
  const isSuccess = status === 'success';

  return (
    <div className={`code-entry ${isError ? 'animate-shake' : ''}`}>
      <form onSubmit={handleSubmit} className="code-entry__form">
        <div className="code-entry__input-wrap">
          <input
            ref={inputRef}
            type="text"
            inputMode={puzzle.codeType === 'number' ? 'numeric' : 'text'}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="characters"
            spellCheck="false"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (isError) setStatus('idle');
            }}
            placeholder="ENTER CODE..."
            className={`code-entry__input ${isError ? 'code-entry__input--error' : ''} ${isSuccess ? 'code-entry__input--success' : ''}`}
            disabled={isSuccess}
          />
          <button
            type="submit"
            className={`code-entry__submit ${isSuccess ? 'code-entry__submit--success' : ''}`}
            disabled={!input.trim() || isSuccess}
          >
            {isSuccess ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            )}
          </button>
        </div>

        {isError && (
          <div className="code-entry__error animate-fade-in">
            <span className="code-entry__error-icon">⚠</span>
            {errorMsg}
          </div>
        )}

        {isSuccess && (
          <div className="code-entry__success animate-fade-in">
            <span className="code-entry__success-icon">✓</span>
            Memory fragment verified. Restoring neural pathway...
          </div>
        )}
      </form>

      {/* Hint toggle */}
      {!showHint ? (
        <button type="button" onClick={handleHint} className="code-entry__hint-btn">
          Need a hint?
        </button>
      ) : (
        <div className="code-entry__hint animate-fade-in">
          <span className="code-entry__hint-label">HINT:</span>
          {puzzle.hint}
        </div>
      )}
    </div>
  );
}
