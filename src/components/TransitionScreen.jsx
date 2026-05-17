// ============================================
// DR. JESSICA ESCAPE ROOM — TRANSITION SCREEN
// ============================================
// Memory theme — heart filling with light
// ============================================

import React, { useEffect, useState } from 'react';
import MemoryDisplay from './MemoryDisplay';
import VideoPlayer from './VideoPlayer';
import './TransitionScreen.css';

export default function TransitionScreen({
  fromVitals,
  toVitals,
  videoUrl,
  message,
  subMessage,
  onContinue,
  nextRoomLabel,
}) {
  const [phase, setPhase] = useState('heart');
  const [currentVitals, setCurrentVitals] = useState(fromVitals);

  useEffect(() => {
    const timer = setTimeout(() => setCurrentVitals(toVitals), 600);
    return () => clearTimeout(timer);
  }, [toVitals]);

  useEffect(() => {
    if (phase === 'heart') {
      const timer = setTimeout(() => {
        setPhase(videoUrl ? 'video' : 'done');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [phase, videoUrl]);

  return (
    <div className="transition-screen">
      {phase === 'heart' && (
        <div className="transition-screen__heart animate-fade-in">
          <div className="transition-screen__badge">
            <span className="transition-screen__badge-icon">✨</span>
            Memory Restored
          </div>
          <MemoryDisplay vitals={currentVitals} />
          <div className="transition-screen__message">
            <h2 className="transition-screen__title">{message}</h2>
            {subMessage && <p className="transition-screen__sub">{subMessage}</p>}
          </div>
          <div className="transition-screen__progress">
            <div className="transition-screen__progress-bar">
              <div className="transition-screen__progress-fill" style={{ width: `${(toVitals.heartRate / 100) * 100}%` }} />
            </div>
            <span className="transition-screen__progress-label">Memories Restored: {toVitals.heartRate}%</span>
          </div>
        </div>
      )}

      {phase === 'video' && (
        <div className="transition-screen__video animate-fade-in">
          <div className="transition-screen__badge">
            <span className="transition-screen__badge-icon">🎬</span>
            A Message for You
          </div>
          <VideoPlayer url={videoUrl} title="A Message for You" autoPlay />
          <button onClick={() => setPhase('done')} className="transition-screen__skip">Skip message</button>
        </div>
      )}

      {phase === 'done' && (
        <div className="transition-screen__done animate-fade-in-up">
          <div className="transition-screen__done-icon">✓</div>
          <h2 className="transition-screen__done-title">Ready to Continue</h2>
          <p className="transition-screen__done-text">Your heart is stronger. More memories await.</p>
          <button onClick={onContinue} className="transition-screen__continue-btn">
            {nextRoomLabel}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
