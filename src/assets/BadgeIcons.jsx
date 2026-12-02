import React from 'react';

// Redwood Tree SVG
export const RedwoodIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2L19 12H16L21 19H13V22H11V19H3L8 12H5L12 2Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 2L19 12H16L21 19H13V22H11V19H3L8 12H5L12 2Z" stroke="currentColor" />
  </svg>
);

// Fox SVG
export const FoxIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 10l3-4 3 4M20 10l-3-4-3 4" />
    <path d="M4 10h16v4c0 4-4 6-8 6s-8-2-8-6v-4z" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 14v.01M9 11v.01M15 11v.01" strokeWidth="2" />
  </svg>
);

// Eagle SVG
export const EagleIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 10c2-2 5-2 9 2 4-4 7-4 9-2" />
    <path d="M12 12c-2 4-4 6-9 6M12 12c2 4 4 6 9 6" />
    <path d="M12 4v8M10 4h4" />
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.1" />
  </svg>
);

// Fern SVG
export const FernIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22C12 22 12 12 2 10M12 22C12 22 12 12 22 10M12 22V2" />
    <path d="M12 5l-4 1M12 8l-6 2M12 11l-8 3M12 5l4 1M12 8l6 2M12 11l8 3" />
  </svg>
);

// Grizzly Bear SVG
export const GrizzlyIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="7" cy="7" r="3" />
    <circle cx="17" cy="7" r="3" />
    <path d="M4 11c0 6 4 10 8 10s8-4 8-10c0-2-2-4-4-4H8c-2 0-4 2-4 4z" fill="currentColor" fillOpacity="0.2" />
    <path d="M10 14h4M12 14v2" />
  </svg>
);
