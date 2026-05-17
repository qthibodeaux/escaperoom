// ============================================
// DR. JESSICA ESCAPE ROOM — SUPPORTERS PAGE
// ============================================
// All videos in order — a tribute to everyone who contributed.
// Accessible from the hamburger menu.
// ============================================

import React from 'react';
import VideoPlayer from './VideoPlayer';
import { VIDEOS } from '../data/gameData';
import './SupportersPage.css';

const SUPPORTERS = [
  {
    name: 'Sharon',
    role: 'Mom',
    chapter: 'The Past',
    videoKey: 'room1Sharon',
    description: 'Bedside testimony from the woman who knew Jessica first.',
  },
  {
    name: 'Lenchi',
    role: 'College Bestie / Soul Steppers',
    chapter: 'The Past',
    videoKey: 'room1Lenchi',
    description: 'The callout that started it all. STEP ON IT.',
  },
  {
    name: 'Joann',
    role: 'Mother-in-Law',
    chapter: 'The Present',
    videoKey: 'room2Joann',
    description: 'A formal character witness... with a cooking joke.',
  },
  {
    name: 'Amanda & Ray',
    role: 'Coworkers',
    chapter: 'The Present',
    videoKey: 'room2News',
    description: 'Breaking news from the memory ward.',
  },
  {
    name: 'Nathan & Sam',
    role: 'Coworkers',
    chapter: 'The Present',
    videoKey: 'room2Pizza',
    description: 'The suspect has been identified. Pizza was brought.',
  },
  {
    name: 'Elizabeth & Drew',
    role: 'Bestie & Friend',
    chapter: 'The Future',
    videoKey: 'room3Elizabeth',
    description: 'Paris debrief. Year fifteen. She got on stage.',
  },
  {
    name: 'Jonathan',
    role: 'Brother',
    chapter: 'The Future',
    videoKey: 'room3Jonathan',
    description: 'The roast that only a brother could deliver.',
  },
];

export default function SupportersPage({ onClose }) {
  return (
    <div className="supporters-page animate-fade-in">
      <div className="supporters-page__content">
        {/* Header */}
        <div className="supporters-page__header">
          <button className="supporters-page__close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <h2 className="supporters-page__title">The People Who Love You</h2>
          <p className="supporters-page__subtitle">Every voice that helped wake you up</p>
        </div>

        {/* Supporter cards */}
        <div className="supporters-page__list">
          {SUPPORTERS.map((supporter, index) => {
            const videoUrl = VIDEOS[supporter.videoKey];
            const isMissing = !videoUrl;

            return (
              <div key={supporter.videoKey} className={`supporter-card ${isMissing ? 'supporter-card--missing' : ''}`}>
                <div className="supporter-card__header">
                  <div className="supporter-card__num">{String(index + 1).padStart(2, '0')}</div>
                  <div className="supporter-card__info">
                    <h3 className="supporter-card__name">{supporter.name}</h3>
                    <span className="supporter-card__role">{supporter.role}</span>
                  </div>
                  <span className="supporter-card__chapter">{supporter.chapter}</span>
                </div>

                <p className="supporter-card__desc">{supporter.description}</p>

                {isMissing ? (
                  <div className="supporter-card__missing">
                    <span className="supporter-card__missing-icon">📹</span>
                    <span className="supporter-card__missing-text">Video coming soon</span>
                  </div>
                ) : (
                  <div className="supporter-card__video">
                    <VideoPlayer url={videoUrl} title={supporter.name} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="supporters-page__footer">
          <p className="supporters-page__footer-text">
            Built with love by Q, Tyler, and James.
          </p>
          <p className="supporters-page__footer-sub">
            Happy 41st Birthday, Jessica.
          </p>
        </div>
      </div>
    </div>
  );
}
