import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './PageHeader.css';

export default function PageHeader({
  title,
  description,
  breadcrumbs = [], // [{ label: 'Home', path: '/' }, { label: 'Requests' }]
  badge,
  actions,
  className = ''
}) {
  return (
    <div className={`page-header ${className}`}>
      {breadcrumbs.length > 0 && (
        <nav className="page-breadcrumbs" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={idx}>
                {crumb.path && !isLast ? (
                  <Link to={crumb.path} className="breadcrumb-link">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="breadcrumb-current">{crumb.label}</span>
                )}
                {!isLast && (
                  <ChevronRight size={14} className="breadcrumb-separator" />
                )}
              </React.Fragment>
            );
          })}
        </nav>
      )}

      <div className="page-header-main">
        <div className="page-header-text">
          <div className="title-row">
            <h1 className="page-title">{title}</h1>
            {badge && <div className="header-badge-wrapper">{badge}</div>}
          </div>
          {description && <p className="page-description">{description}</p>}
        </div>

        {actions && <div className="page-header-actions">{actions}</div>}
      </div>
    </div>
  );
}
