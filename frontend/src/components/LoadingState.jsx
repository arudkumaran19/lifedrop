import React from 'react';
import './LoadingState.css';

export default function LoadingState({ message = 'Loading health records...' }) {
  return (
    <div className="loading-state-container" role="status" aria-live="polite">
      <div className="loading-spinner"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
}
