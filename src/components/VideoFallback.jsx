// ============================================
// DR. JESSICA ESCAPE ROOM — VIDEO FALLBACK
// ============================================
// When a video is missing, shows a fun themed message instead.
// ============================================

import React from 'react';
import './VideoFallback.css';

const FALLBACKS = {
  room2Joann: {
    icon: '📄',
    title: 'Message from Mother-in-Law',
    body: 'Joann was supposed to record a heartfelt character witness statement.',
    punchline: 'She forgot.',
    subline: 'In her defense... she is very organized.',
    code: '23',
    codeLabel: 'Years she has known you',
  },
  default: {
    icon: '🎬',
    title: 'Video Coming Soon',
    body: 'This memory is still being processed.',
    punchline: 'Check back later.',
    subline: '',
    code: null,
    codeLabel: '',
  },
};

export default function VideoFallback({ videoKey, onContinue }) {
  const data = FALLBACKS[videoKey] || FALLBACKS.default;

  return (
    <div className="video-fallback animate-fade-in">
      <div className="video-fallback__icon">{data.icon}</div>
      <h3 className="video-fallback__title">{data.title}</h3>
      <p className="video-fallback__body">{data.body}</p>
      <p className="video-fallback__punchline">{data.punchline}</p>
      {data.subline && <p className="video-fallback__subline">{data.subline}</p>}

      {data.code && (
        <div className="video-fallback__code">
          <span className="video-fallback__code-label">{data.codeLabel}</span>
          <span className="video-fallback__code-value">{data.code}</span>
        </div>
      )}

      {onContinue && (
        <button onClick={onContinue} className="video-fallback__btn">
          Continue
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      )}
    </div>
  );
}
