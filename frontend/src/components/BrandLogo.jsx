import React from 'react';

/**
 * Bespoke LifeDrop brand emblem:
 * Precision crimson drop silhouette with negative-space clinical cross
 * and twin coordination bridge, rendered as a clean flat vector mark.
 */
export function BrandMark({ size = 32, variant = 'light' }) {
  const fill = variant === 'dark' ? '#E11D48' : '#C8102E';
  const cutFill = variant === 'dark' ? '#0F172A' : '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      {/* Precision geometric drop body */}
      <path
        d="M18 3.5C18 3.5 7.5 15.1 7.5 22.1C7.5 27.9 12.2 32.5 18 32.5C23.8 32.5 28.5 27.9 28.5 22.1C28.5 15.1 18 3.5 18 3.5Z"
        fill={fill}
      />
      {/* Precision clinical cross cut-out */}
      <path
        d="M16.6 16.5H19.4V20.1H23V22.9H19.4V26.5H16.6V22.9H13V20.1H16.6V16.5Z"
        fill={cutFill}
      />
    </svg>
  );
}

export default function BrandLogo({
  size = 32,
  showSubtitle = false,
  variant = 'light',
  className = ''
}) {
  const primaryText = variant === 'dark' ? '#FFFFFF' : '#0F172A';
  const accentText = variant === 'dark' ? '#FDA4AF' : '#C8102E';
  const subText = variant === 'dark' ? '#CBD5E1' : '#475569';

  return (
    <span
      className={`lifedrop-brand ${className}`}
      translate="no"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.625rem'
      }}
    >
      <BrandMark size={size} variant={variant} />
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <span
          style={{
            fontSize: size >= 32 ? '1.25rem' : '1.125rem',
            fontWeight: 800,
            letterSpacing: '-0.025em',
            color: primaryText
          }}
        >
          Life<span style={{ color: accentText }}>Drop</span>
        </span>
        {showSubtitle && (
          <span
            style={{
              fontSize: '0.725rem',
              fontWeight: 600,
              letterSpacing: '0.02em',
              color: subText,
              marginTop: '2px'
            }}
          >
            Sri Lanka Network
          </span>
        )}
      </span>
    </span>
  );
}
