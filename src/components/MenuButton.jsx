// ============================================
// DR. JESSICA ESCAPE ROOM — MENU BUTTON
// ============================================
// Hamburger icon in top-right corner. Always visible.
// ============================================

import React from 'react';
import './MenuButton.css';

export default function MenuButton({ onClick, isOpen }) {
  return (
    <button
      className={`menu-button ${isOpen ? 'menu-button--open' : ''}`}
      onClick={onClick}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
    >
      <span className="menu-button__line" />
      <span className="menu-button__line" />
      <span className="menu-button__line" />
    </button>
  );
}
