import React from 'react';

// EHCS mark: a medical cross with a saffron pulse line running through it.
export const LogoMark: React.FC<{ className?: string; onDark?: boolean }> = ({
  className = 'w-10 h-10',
  onDark = false,
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
    <rect width="40" height="40" rx="11" fill={onDark ? '#163733' : '#0B2A28'} />
    <path d="M16.5 8.5h7v8h8v7h-8v8h-7v-8h-8v-7h8z" fill="#17705F" />
    <path
      d="M7.5 21h7.2l3-7.2 4.2 12.4 3-5.2h7.6"
      fill="none"
      stroke="#E9B144"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
