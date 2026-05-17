// ============================================
// DR. JESSICA ESCAPE ROOM — ADMIN / CHEAT SHEET
// ============================================
// Full answer key for each room, puzzle, code, and flow.
// Accessible from hamburger menu.
// ============================================

import React from 'react';
import { PUZZLES, VIDEOS } from '../data/gameData';
import './AdminPage.css';

export default function AdminPage({ onClose }) {
  const rooms = [
    { key: 'room1', num: 1 },
    { key: 'room2', num: 2 },
    { key: 'room3', num: 3 },
  ];

  const getVideoLabel = (videoKey) => {
    if (!videoKey) return '—';
    const map = {
      room1Sharon: 'Sharon',
      room1Lenchi: 'Lenchi',
      room2Joann: 'Joann',
      room2News: 'Amanda/Ray (News)',
      room2Pizza: 'Nathan/Sam (Pizza)',
      room3Elizabeth: 'Elizabeth',
      room3Jonathan: 'Jonathan',
    };
    return map[videoKey] || videoKey;
  };

  const getVideoUrl = (videoKey) => {
    if (!videoKey) return null;
    return VIDEOS[videoKey] || null;
  };

  return (
    <div className="admin-page animate-fade-in">
      <div className="admin-page__content">
        {/* Header */}
        <div className="admin-page__header">
          <h2 className="admin-page__title">Admin Cheat Sheet</h2>
          <p className="admin-page__subtitle">Room flows, puzzles & answers</p>
          <button className="admin-page__close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Rooms */}
        {rooms.map(({ key, num }) => {
          const room = PUZZLES[key];
          return (
            <div key={key} className="admin-page__room">
              <div className="admin-page__room-header">
                <h3 className="admin-page__room-title">
                  Chapter {num} — {room.title}
                </h3>
                <span className="admin-page__room-subtitle">{room.subtitle}</span>
              </div>

              <div className="admin-page__puzzle-list">
                {room.puzzles.map((puzzle, i) => {
                  const videoUrl = getVideoUrl(puzzle.hasVideo);
                  return (
                    <div key={puzzle.id} className="admin-page__puzzle">
                      <div className="admin-page__puzzle-header">
                        <span className="admin-page__puzzle-num">{i + 1}</span>
                        <span className="admin-page__puzzle-name">{puzzle.name}</span>
                        <span className={`admin-page__puzzle-code admin-page__puzzle-code--${puzzle.codeType}`}>
                          {puzzle.code}
                        </span>
                      </div>

                      <div className="admin-page__puzzle-details">
                        <div className="admin-page__detail">
                          <span className="admin-page__detail-label">Hint</span>
                          <span className="admin-page__detail-value">{puzzle.hint}</span>
                        </div>

                        {puzzle.hasVideo && (
                          <div className="admin-page__detail">
                            <span className="admin-page__detail-label">Video</span>
                            <span className="admin-page__detail-value">
                              {getVideoLabel(puzzle.hasVideo)}
                              {videoUrl && (
                                <a
                                  href={videoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="admin-page__video-link"
                                >
                                  ↗
                                </a>
                              )}
                            </span>
                          </div>
                        )}

                        {puzzle.isVideoOnly && (
                          <div className="admin-page__detail">
                            <span className="admin-page__detail-label">Type</span>
                            <span className="admin-page__detail-value admin-page__detail-value--highlight">Video-only (no code)</span>
                          </div>
                        )}

                        <div className="admin-page__detail">
                          <span className="admin-page__detail-label">Next</span>
                          <span className="admin-page__detail-value">{puzzle.clueReveal.nextLocation}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Completion reward */}
              <div className="admin-page__reward">
                <span className="admin-page__reward-label">Completion:</span>
                <span className="admin-page__reward-text">{room.completionReward.title}</span>
              </div>
            </div>
          );
        })}

        {/* Transitions */}
        <div className="admin-page__room">
          <div className="admin-page__room-header">
            <h3 className="admin-page__room-title">Transitions</h3>
          </div>
          <div className="admin-page__puzzle-list">
            <div className="admin-page__puzzle">
              <div className="admin-page__puzzle-header">
                <span className="admin-page__puzzle-num">→</span>
                <span className="admin-page__puzzle-name">Room 1 → Room 2</span>
              </div>
              <div className="admin-page__puzzle-details">
                <div className="admin-page__detail">
                  <span className="admin-page__detail-label">Video</span>
                  <span className="admin-page__detail-value admin-page__detail-value--none">None (text only)</span>
                </div>
                <div className="admin-page__detail">
                  <span className="admin-page__detail-label">Message</span>
                  <span className="admin-page__detail-value">"Memories Returning"</span>
                </div>
              </div>
            </div>
            <div className="admin-page__puzzle">
              <div className="admin-page__puzzle-header">
                <span className="admin-page__puzzle-num">→</span>
                <span className="admin-page__puzzle-name">Room 2 → Room 3</span>
              </div>
              <div className="admin-page__puzzle-details">
                <div className="admin-page__detail">
                  <span className="admin-page__detail-label">Video</span>
                  <span className="admin-page__detail-value admin-page__detail-value--none">None (text only)</span>
                </div>
                <div className="admin-page__detail">
                  <span className="admin-page__detail-label">Message</span>
                  <span className="admin-page__detail-value">"Heart Growing Stronger"</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Finale */}
        <div className="admin-page__room">
          <div className="admin-page__room-header">
            <h3 className="admin-page__room-title">Finale</h3>
          </div>
          <div className="admin-page__puzzle-list">
            <div className="admin-page__puzzle">
              <div className="admin-page__puzzle-header">
                <span className="admin-page__puzzle-num">★</span>
                <span className="admin-page__puzzle-name">Wake-Up Sequence</span>
              </div>
              <div className="admin-page__puzzle-details">
                <div className="admin-page__detail">
                  <span className="admin-page__detail-label">Flow</span>
                  <span className="admin-page__detail-value">Heart pulse → Summary → "I Am Awake" → Open Drawer → Full Patient Profile → Gift Box</span>
                </div>
                <div className="admin-page__detail">
                  <span className="admin-page__detail-label">Group Video</span>
                  <span className="admin-page__detail-value admin-page__detail-value--none">None</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video URLs */}
        <div className="admin-page__room">
          <div className="admin-page__room-header">
            <h3 className="admin-page__room-title">All Video URLs</h3>
          </div>
          <div className="admin-page__video-list">
            {Object.entries(VIDEOS).filter(([k]) => k !== 'intro' && k !== 'finalGroupVideo').map(([key, url]) => (
              <div key={key} className="admin-page__video-item">
                <span className="admin-page__video-name">{getVideoLabel(key)}</span>
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer" className="admin-page__video-url">
                    {url}
                  </a>
                ) : (
                  <span className="admin-page__video-url admin-page__video-url--missing">Not set</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
