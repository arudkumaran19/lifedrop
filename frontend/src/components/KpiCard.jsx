import React from 'react';
import './KpiCard.css';

export default function KpiCard({
  title,
  value,
  icon: Icon,
  variant = 'default', // 'default', 'primary', 'success', 'warning', 'danger', 'info'
  subtitle,
  badgeText,
  badgeVariant,
  className = '',
  onClick
}) {
  const isClickable = typeof onClick === 'function';

  return (
    <div
      className={`kpi-card kpi-${variant} ${isClickable ? 'clickable' : ''} ${className}`}
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
    >
      <div className="kpi-card-header">
        <span className="kpi-title">{title}</span>
        {Icon && (
          <div className="kpi-icon-wrapper">
            <Icon size={20} />
          </div>
        )}
      </div>

      <div className="kpi-value-row">
        <span className="kpi-value">{value}</span>
        {badgeText && (
          <span className={`kpi-badge kpi-badge-${badgeVariant || variant}`}>
            {badgeText}
          </span>
        )}
      </div>

      {subtitle && <p className="kpi-subtitle">{subtitle}</p>}
    </div>
  );
}
