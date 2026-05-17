// ============================================
// DR. JESSICA ESCAPE ROOM — MEMORY DISPLAY
// ============================================
// Replaces EKG. A "heart of memories" that fills with light
// as Jessica recovers. Soft, dreamy, ethereal.
// ============================================

import React from 'react';
import './MemoryDisplay.css';

export default function MemoryDisplay({ vitals, compact = false }) {
  const isCritical = vitals.status === 'CRITICAL';
  const isAwake = vitals.status === 'DISCHARGED' || vitals.status === 'NORMAL';
  const fillPercent = vitals.heartRate;

  return (
    <div className={`memory-display ${compact ? 'memory-display--compact' : ''}`}>
      <div className="memory-display__inner">
        {/* Heart icon with fill */}
        <div className="memory-display__heart-wrap">
          <svg
            className={`memory-display__heart ${isAwake ? 'animate-heartbeat' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="heartFill" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="var(--heart-warm)" />
                <stop offset="100%" stopColor="var(--memory-primary)" />
              </linearGradient>
              <clipPath id="heartClip">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </clipPath>
            </defs>
            {/* Background heart (empty) */}
            <path
              className="memory-display__heart-bg"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
            {/* Filled heart with clip */}
            <g clipPath="url(#heartClip)">
              <rect
                className="memory-display__heart-fill"
                x="0"
                y={24 - (24 * fillPercent) / 100}
                width="24"
                height="24"
                fill="url(#heartFill)"
                style={{ transition: 'y 1.5s ease' }}
              />
            </g>
            {/* Heart outline */}
            <path
              className="memory-display__heart-outline"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>

          {/* Pulse rings for awake state */}
          {isAwake && (
            <>
              <div className="memory-display__pulse-ring" />
              <div className="memory-display__pulse-ring" style={{ animationDelay: '0.5s' }} />
            </>
          )}
        </div>

        {/* Status text */}
        <div className="memory-display__info">
          <span className={`memory-display__label ${isCritical ? 'text-critical' : isAwake ? 'glow-memory' : ''}`}>
            {vitals.label || '--'}
          </span>
          <span className={`memory-display__status ${isCritical ? 'text-critical' : isAwake ? 'text-success' : ''}`}>
            {vitals.status}
          </span>
        </div>
      </div>
    </div>
  );
}
