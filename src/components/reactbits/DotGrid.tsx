import React from 'react';

interface DotGridProps {
  className?: string;
  dotColor?: string;
  gap?: number;
  radius?: number;
}

/**
 * Adapted from React Bits (reactbits.dev) — DotGrid
 * Lightweight SVG dot-matrix / halftone pattern for the footer & technical surfaces.
 */
export const DotGrid: React.FC<DotGridProps> = ({
  className = '',
  dotColor = 'currentColor',
  gap = 14,
  radius = 1.6,
}) => {
  const patternId = React.useId();

  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width={gap}
          height={gap}
          patternUnits="userSpaceOnUse"
        >
          <circle cx={gap / 2} cy={gap / 2} r={radius} fill={dotColor} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
};
