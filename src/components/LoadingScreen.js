import React from 'react';

/**
 * Loading screen shown while the portfolio initializes
 * Features animated progress bar and pulsing logo
 */
export default function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-logo">SM</div>
      <div className="loading-bar-track">
        <div className="loading-bar-fill" />
      </div>
      <div className="loading-text">Initializing Portfolio...</div>
    </div>
  );
}
