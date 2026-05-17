// ============================================
// DR. JESSICA ESCAPE ROOM — FINALE / WAKE-UP SEQUENCE
// ============================================
// Phases: heart → summary → awake → drawer → profile → keepsake
// The Patient Profile is the climax — everything we've been building.
// ============================================

import React, { useState, useEffect } from 'react';
import MemoryDisplay from './MemoryDisplay';
import { NARRATION, PROFILE_FIELDS } from '../data/gameData';
import './FinaleScreen.css';

export default function FinaleScreen({ vitals, onReset, onUnlockTraits }) {
  const [phase, setPhase] = useState('heart');

  useEffect(() => {
    const timers = [];
    timers.push(setTimeout(() => setPhase('summary'), 2500));
    timers.push(setTimeout(() => setPhase('awake'), 7000));
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleAwake = () => {
    onUnlockTraits();
    setPhase('drawer');
  };

  const handleOpenDrawer = () => setPhase('profile');
  const handleProfileDone = () => setPhase('keepsake');
  const narration = NARRATION.finalWakeUp;

  // All fields are unlocked in finale
  const allFieldIds = PROFILE_FIELDS.map((f) => f.id);
  const pastFields = PROFILE_FIELDS.filter((f) => f.category === 'past');
  const presentFields = PROFILE_FIELDS.filter((f) => f.category === 'present');
  const futureFields = PROFILE_FIELDS.filter((f) => f.category === 'future');
  const traitFields = PROFILE_FIELDS.filter((f) => f.category === 'traits');

  return (
    <div className="finale-screen">
      {phase === 'heart' && (
        <div className="finale-screen__heart animate-fade-in">
          <div className="finale-screen__heart-badge">You Are Awake</div>
          <MemoryDisplay vitals={vitals} />
          <div className="finale-screen__heart-pulse">
            <div className="finale-screen__heart-pulse-ring" />
            <div className="finale-screen__heart-pulse-ring" style={{ animationDelay: '0.5s' }} />
            <div className="finale-screen__heart-pulse-ring" style={{ animationDelay: '1s' }} />
            <span className="finale-screen__heart-icon">♥</span>
          </div>
        </div>
      )}

      {phase === 'summary' && (
        <div className="finale-screen__summary animate-fade-in">
          <div className="finale-screen__summary-header">
            <div className="finale-screen__summary-line" />
            <span className="finale-screen__summary-badge">A Life Remembered</span>
            <div className="finale-screen__summary-line" />
          </div>
          <p className="finale-screen__summary-sub">Memory Reconstruction Complete</p>
          <div className="finale-screen__summary-body">
            {narration.lines.map((line, i) => (
              <p key={i} className={`finale-screen__summary-line-text ${line === '' ? 'finale-screen__summary-line-text--spacer' : ''}`} style={{ animationDelay: `${i * 0.15}s` }}>
                {line}
              </p>
            ))}
          </div>
          <div className="finale-screen__summary-stamp">
            <div className="finale-screen__stamp-mark">Whole Again</div>
          </div>
        </div>
      )}

      {phase === 'awake' && (
        <div className="finale-screen__awake animate-fade-in-up">
          <div className="finale-screen__awake-icon">✨</div>
          <h2 className="finale-screen__awake-title">It Is Time</h2>
          <p className="finale-screen__awake-text">
            You have remembered everything. The past, the present, the future.
          </p>
          <p className="finale-screen__awake-text finale-screen__awake-text--secondary">
            Tap the button when you are ready to open your eyes.
          </p>
          <button onClick={handleAwake} className="finale-screen__awake-btn">
            I Am Awake
          </button>
        </div>
      )}

      {phase === 'drawer' && (
        <div className="finale-screen__drawer animate-fade-in-up">
          <div className="finale-screen__drawer-icon">🗄️</div>
          <h2 className="finale-screen__drawer-title">One More Thing</h2>
          <p className="finale-screen__drawer-text">
            There is a drawer in this room.
          </p>
          <p className="finale-screen__drawer-text finale-screen__drawer-text--secondary">
            Inside is everything we have been building.
          </p>
          <button onClick={handleOpenDrawer} className="finale-screen__drawer-btn">
            Open the Drawer
          </button>
        </div>
      )}

      {phase === 'profile' && (
        <div className="finale-screen__profile animate-fade-in">
          <div className="finale-screen__profile-header">
            <div className="finale-screen__profile-line" />
            <span className="finale-screen__profile-badge">Patient Profile</span>
            <div className="finale-screen__profile-line" />
          </div>
          <p className="finale-screen__profile-sub">Complete Memory Reconstruction</p>

          <div className="finale-screen__profile-sections">
            {/* THE PAST */}
            <div className="finale-screen__profile-section animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="finale-screen__profile-section-title">The Past</h3>
              <p className="finale-screen__profile-section-note">
                "These are the roots that made you. We are proud of where you came from."
              </p>
              <div className="finale-screen__profile-fields">
                {pastFields.map((f) => (
                  <div key={f.id} className="finale-screen__profile-field">
                    <span className="finale-screen__profile-field-label">{f.label}</span>
                    <span className="finale-screen__profile-field-value">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* THE PRESENT */}
            <div className="finale-screen__profile-section animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <h3 className="finale-screen__profile-section-title">The Present</h3>
              <p className="finale-screen__profile-section-note">
                "This is the life you have built. We see your love, your sacrifice, your strength."
              </p>
              <div className="finale-screen__profile-fields">
                {presentFields.map((f) => (
                  <div key={f.id} className="finale-screen__profile-field">
                    <span className="finale-screen__profile-field-label">{f.label}</span>
                    <span className="finale-screen__profile-field-value">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* THE FUTURE */}
            <div className="finale-screen__profile-section animate-fade-in-up" style={{ animationDelay: '1.0s' }}>
              <h3 className="finale-screen__profile-section-title">The Future</h3>
              <p className="finale-screen__profile-section-note">
                "These are your dreams. We believe in every single one of them."
              </p>
              <div className="finale-screen__profile-fields">
                {futureFields.map((f) => (
                  <div key={f.id} className="finale-screen__profile-field">
                    <span className="finale-screen__profile-field-label">{f.label}</span>
                    <span className="finale-screen__profile-field-value">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* TRAITS */}
            <div className="finale-screen__profile-section animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
              <h3 className="finale-screen__profile-section-title">What Your Family Sees</h3>
              <p className="finale-screen__profile-section-note">
                "This is who you are to us. This is what we see when we look at you."
              </p>
              <div className="finale-screen__profile-traits">
                {traitFields.map((f) => (
                  <span key={f.id} className="finale-screen__profile-trait">{f.value}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="finale-screen__profile-message animate-fade-in-up" style={{ animationDelay: '2s' }}>
            <p className="finale-screen__profile-message-text">
              Every field in this profile was chosen with intention.
              Every memory was placed here by someone who loves you.
            </p>
            <p className="finale-screen__profile-message-text finale-screen__profile-message-text--secondary">
              You are not just a patient. You are our everything.
            </p>
          </div>

          <button onClick={handleProfileDone} className="finale-screen__profile-done-btn">
            Continue
          </button>
        </div>
      )}

      {phase === 'keepsake' && (
        <div className="finale-screen__keepsake animate-fade-in-up">
          <div className="finale-screen__keepsake-icon">🎁</div>
          <h2 className="finale-screen__keepsake-title">One More Thing</h2>
          <p className="finale-screen__keepsake-text">
            There is a gift waiting for you in this room.
            Look for the box marked <strong>"For Jessica."</strong>
          </p>
          <p className="finale-screen__keepsake-text finale-screen__keepsake-text--secondary">
            Everything inside was chosen with love.
          </p>
          <div className="finale-screen__keepsake-hearts">
            <span>♥</span><span>♥</span><span>♥</span>
          </div>
          <button onClick={onReset} className="finale-screen__reset-btn">Experience Again</button>
        </div>
      )}
    </div>
  );
}
