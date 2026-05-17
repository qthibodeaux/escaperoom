// ============================================
// DR. JESSICA ESCAPE ROOM — VIDEO PLAYER
// ============================================
// YouTube embed wrapper that plays inline.
// Supports autoplay, custom poster/thumbnail, and loading state.
// ============================================

import React, { useState, useCallback } from 'react';
import './VideoPlayer.css';

export default function VideoPlayer({
  url,
  title = "Video",
  autoPlay = false,
  onEnded,
  onPlay,
  className = "",
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleError = useCallback(() => {
    setHasError(true);
    setIsLoaded(true);
  }, []);

  // Convert watch URL to embed URL if needed
  const getEmbedUrl = (inputUrl) => {
    if (!inputUrl) return null;
    if (inputUrl.includes('/embed/')) return inputUrl;

    const videoIdMatch = inputUrl.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
    );
    if (videoIdMatch) {
      const params = new URLSearchParams();
      params.set('rel', '0');
      params.set('modestbranding', '1');
      if (autoPlay) params.set('autoplay', '1');
      params.set('playsinline', '1');
      return `https://www.youtube.com/embed/${videoIdMatch[1]}?${params.toString()}`;
    }
    return inputUrl;
  };

  const embedUrl = getEmbedUrl(url);

  if (!embedUrl) {
    return (
      <div className={`video-player video-player--empty ${className}`}>
        <div className="video-player__placeholder">
          <div className="video-player__placeholder-icon">▶</div>
          <p className="video-player__placeholder-text">Video coming soon</p>
          <p className="video-player__placeholder-sub">Upload to YouTube and add the URL to gameData.js</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`video-player ${className}`}>
      {!isLoaded && (
        <div className="video-player__loading">
          <div className="video-player__loading-spinner" />
          <span className="video-player__loading-text">Loading video...</span>
        </div>
      )}

      {hasError ? (
        <div className="video-player__error">
          <p>Unable to load video.</p>
          <p className="video-player__error-sub">Check the URL in gameData.js</p>
        </div>
      ) : (
        <div className={`video-player__iframe-wrap ${isLoaded ? 'is-loaded' : ''}`}>
          <iframe
            src={embedUrl}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onLoad={handleLoad}
            onError={handleError}
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
