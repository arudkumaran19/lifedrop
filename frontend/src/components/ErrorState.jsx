import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';
import './ErrorState.css';

export default function ErrorState({
  title = 'System Connection Notice',
  message = 'Unable to communicate with the LifeDrop donor network server.',
  onRetry
}) {
  return (
    <div className="error-state-card" role="alert">
      <div className="error-icon-wrapper">
        <AlertCircle size={32} />
      </div>
      <h3 className="error-title">{title}</h3>
      <p className="error-message-text">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry} className="error-retry-btn">
          <RefreshCw size={14} /> Retry Connection
        </Button>
      )}
    </div>
  );
}
