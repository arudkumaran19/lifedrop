import React from 'react';
import { Droplet } from 'lucide-react';
import './BloodGroupSelector.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function BloodGroupSelector({
  value,
  onChange,
  includeAll = false,
  allLabel = 'All Blood Groups',
  disabled = false,
  className = ''
}) {
  const options = includeAll ? ['All', ...BLOOD_GROUPS] : BLOOD_GROUPS;

  return (
    <div
      className={`blood-group-selector ${className}`}
      role="radiogroup"
      aria-label="Select Blood Group"
    >
      {options.map((group) => {
        const isSelected = value === group;
        return (
          <button
            key={group}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            className={`blood-chip ${isSelected ? 'selected' : ''}`}
            onClick={() => onChange(group)}
          >
            {group !== 'All' && (
              <Droplet
                size={14}
                className="chip-droplet"
                fill={isSelected ? 'currentColor' : 'none'}
              />
            )}
            <span className="chip-label">{group === 'All' ? allLabel : group}</span>
          </button>
        );
      })}
    </div>
  );
}
