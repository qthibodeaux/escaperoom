// ============================================
// DR. JESSICA ESCAPE ROOM — EKG / VITALS DISPLAY
// Canvas-based EKG waveform, compact for sticky bar
// ============================================

import React, { useRef, useEffect, useCallback } from 'react';
import './EKGDisplay.css';

const WAVEFORMS = {
  flatline: () => new Array(150).fill(0),
  slow: () => {
    const arr = new Array(150).fill(0);
    arr[60] = 0.1; arr[61] = 0.3; arr[62] = -0.2; arr[63] = 0.8; arr[64] = -0.4;
    arr[65] = 0.15; arr[66] = 0.05;
    return arr;
  },
  normal: () => {
    const arr = new Array(150).fill(0);
    [30, 90].forEach((base) => {
      arr[base] = 0.1; arr[base + 1] = 0.3; arr[base + 2] = -0.2; arr[base + 3] = 0.8;
      arr[base + 4] = -0.4; arr[base + 5] = 0.15; arr[base + 6] = 0.05;
    });
    return arr;
  },
  strong: () => {
    const arr = new Array(150).fill(0);
    [22, 68, 114].forEach((base) => {
      arr[base] = 0.15; arr[base + 1] = 0.4; arr[base + 2] = -0.3; arr[base + 3] = 1.0;
      arr[base + 4] = -0.5; arr[base + 5] = 0.2; arr[base + 6] = 0.08;
    });
    return arr;
  },
  celebration: () => {
    const arr = new Array(150).fill(0);
    [15, 42, 69, 96, 123].forEach((base) => {
      arr[base] = 0.2; arr[base + 1] = 0.5; arr[base + 2] = -0.3; arr[base + 3] = 1.0;
      arr[base + 4] = -0.5; arr[base + 5] = 0.25; arr[base + 6] = 0.1;
    });
    return arr;
  },
};

export default function EKGDisplay({ vitals, compact = false }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const offsetRef = useRef(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const baseline = h / 2;
    const amplitude = h * 0.38;

    ctx.clearRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.05)';
    ctx.lineWidth = 1;
    const gridSize = compact ? 16 : 20;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const pattern = vitals.ekgPattern || 'flatline';
    const waveform = WAVEFORMS[pattern] ? WAVEFORMS[pattern]() : WAVEFORMS.flatline();
    const speed = vitals.ekgSpeed || 2000;
    const isFlatline = pattern === 'flatline';

    ctx.strokeStyle = isFlatline ? 'var(--alert-critical)' : 'var(--ekg-primary)';
    ctx.lineWidth = isFlatline ? 2 : 1.8;
    ctx.shadowColor = isFlatline ? 'var(--alert-critical)' : 'var(--ekg-primary)';
    ctx.shadowBlur = isFlatline ? 6 : 5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    ctx.beginPath();
    const step = w / waveform.length;
    const scrollOffset = offsetRef.current;

    for (let px = 0; px < w; px++) {
      const waveIndex = Math.floor((px + scrollOffset) / step) % waveform.length;
      const y = baseline - waveform[waveIndex] * amplitude;
      if (px === 0) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Leading dot
    if (!isFlatline) {
      const lastWaveIndex = Math.floor((w - 1 + scrollOffset) / step) % waveform.length;
      const lastY = baseline - waveform[lastWaveIndex] * amplitude;
      ctx.fillStyle = 'var(--ekg-primary)';
      ctx.shadowColor = 'var(--ekg-primary)';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(w - 2, lastY, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    const pixelsPerFrame = w / (speed / 16);
    offsetRef.current += pixelsPerFrame;
    animRef.current = requestAnimationFrame(draw);
  }, [vitals, compact]);

  useEffect(() => {
    animRef.current = requestAnimationFrame(draw);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [draw]);

  const isCritical = vitals.status === 'CRITICAL';
  const isAwake = vitals.status === 'DISCHARGED' || vitals.status === 'NORMAL';

  return (
    <div className={`ekg-display ${compact ? 'ekg-display--compact' : ''}`}>
      <div className="ekg-vitals">
        <div className="ekg-vitals__row">
          <span className="ekg-vitals__label">HR</span>
          <span className={`ekg-vitals__value ${isCritical ? 'text-critical glow-critical' : isAwake ? 'text-success glow-ekg' : 'glow-ekg'}`}>
            {vitals.label || '--'}
          </span>
          <span className={`ekg-vitals__status ${isCritical ? 'text-critical' : isAwake ? 'text-success' : ''}`}>
            {vitals.status}
          </span>
        </div>
        {!compact && (
          <div className="ekg-vitals__row ekg-vitals__row--secondary">
            <span className="ekg-vitals__label">SpO₂</span>
            <span className="ekg-vitals__value--secondary">
              {isCritical ? '72%' : isAwake ? '99%' : '88%'}
            </span>
            <span className="ekg-vitals__label">BP</span>
            <span className="ekg-vitals__value--secondary">
              {isCritical ? '60/40' : isAwake ? '120/80' : '90/60'}
            </span>
          </div>
        )}
      </div>
      <div className="ekg-canvas-wrap">
        <canvas ref={canvasRef} className="ekg-canvas" />
      </div>
    </div>
  );
}
