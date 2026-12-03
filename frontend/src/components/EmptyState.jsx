import React from 'react';
import { SearchX } from 'lucide-react';
import Button from './Button';
import './EmptyState.css';

export default function EmptyState({
  title = 'No Matching Records Found',
  message = 'Try broadening your search filters or check back shortly as new donors register.',
  actionText,
  onAction
}) {
  return (
    <div className="empty-state-card">
      <div className="empty-icon-wrapper">
        <SearchX size={36} />
      </div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-description">{message}</p>
      {actionText && onAction && (
        <Button variant="outline" size="sm" onClick={onAction} className="empty-action-btn">
          {actionText}
        </Button>
      )}
    </div>
  );
}
