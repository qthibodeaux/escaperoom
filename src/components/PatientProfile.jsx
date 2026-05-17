// ============================================
// DR. JESSICA ESCAPE ROOM — PATIENT PROFILE
// ============================================
// Full-screen profile that populates as puzzles are solved.
// Organized by chapter: Past / Present / Future + Traits.
// ============================================

import React from 'react';
import { PROFILE_FIELDS } from '../data/gameData';
import './PatientProfile.css';

export default function PatientProfile({ unlockedFields, onClose, newlyUnlocked = [] }) {
  const isUnlocked = (fieldId) => unlockedFields.includes(fieldId);
  const isNew = (fieldId) => newlyUnlocked.includes(fieldId);

  const renderField = (field) => {
    const unlocked = isUnlocked(field.id);
    const newField = isNew(field.id);

    return (
      <div
        key={field.id}
        className={`profile-field ${unlocked ? 'profile-field--unlocked' : ''} ${newField ? 'profile-field--new' : ''}`}
      >
        <span className="profile-field__label">{field.label}</span>
        <span className="profile-field__value">
          {unlocked ? field.value : '— — —'}
        </span>
        {newField && <span className="profile-field__badge">New</span>}
      </div>
    );
  };

  const pastFields = PROFILE_FIELDS.filter((f) => f.category === 'past');
  const presentFields = PROFILE_FIELDS.filter((f) => f.category === 'present');
  const futureFields = PROFILE_FIELDS.filter((f) => f.category === 'future');
  const traitFields = PROFILE_FIELDS.filter((f) => f.category === 'traits');

  return (
    <div className="patient-profile animate-fade-in">
      <div className="patient-profile__content">
        {/* Header */}
        <div className="patient-profile__header">
          <h2 className="patient-profile__title">Patient Profile</h2>
          <p className="patient-profile__subtitle">Memory reconstruction in progress</p>
          <button className="patient-profile__close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Progress */}
        <div className="patient-profile__progress">
          <div className="patient-profile__progress-bar">
            <div
              className="patient-profile__progress-fill"
              style={{ width: `${(unlockedFields.length / PROFILE_FIELDS.length) * 100}%` }}
            />
          </div>
          <span className="patient-profile__progress-label">
            {unlockedFields.length} of {PROFILE_FIELDS.length} fields recovered
          </span>
        </div>

        {/* Past */}
        <div className="patient-profile__section">
          <h3 className="patient-profile__section-title">The Past</h3>
          <div className="patient-profile__fields">
            {pastFields.map(renderField)}
          </div>
        </div>

        {/* Present */}
        <div className="patient-profile__section">
          <h3 className="patient-profile__section-title">The Present</h3>
          <div className="patient-profile__fields">
            {presentFields.map(renderField)}
          </div>
        </div>

        {/* Future */}
        <div className="patient-profile__section">
          <h3 className="patient-profile__section-title">The Future</h3>
          <div className="patient-profile__fields">
            {futureFields.map(renderField)}
          </div>
        </div>

        {/* Traits */}
        <div className="patient-profile__section">
          <h3 className="patient-profile__section-title">Traits</h3>
          <div className="patient-profile__traits">
            {traitFields.map((field) => {
              const unlocked = isUnlocked(field.id);
              const newField = isNew(field.id);
              return (
                <span
                  key={field.id}
                  className={`profile-trait ${unlocked ? 'profile-trait--unlocked' : ''} ${newField ? 'profile-trait--new' : ''}`}
                >
                  {unlocked ? field.value : '???'}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
