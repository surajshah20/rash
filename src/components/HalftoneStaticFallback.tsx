import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface HalftoneStaticFallbackProps {
  portraitSrc?: string | null;
}

/**
 * Lightweight static halftone SVG fallback used when:
 * - prefers-reduced-motion is enabled
 * - low-power device (hardwareConcurrency <= 2)
 * - WebGL is unavailable or fails
 */
export const HalftoneStaticFallback: React.FC<HalftoneStaticFallbackProps> = ({
  portraitSrc,
}) => {
  const { isDevMode } = useTheme();
  const bg = isDevMode ? '#0B0B0A' : '#F4F3EE';
  const dot = isDevMode ? '#F4F3EE' : '#0B0B0A';
  const patternId = React.useId();

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {portraitSrc ? (
        <div className="relative w-full h-full">
          <img
            src={portraitSrc}
            alt="RASH Studio Portrait"
            className="w-full h-full object-cover grayscale contrast-125"
          />
          <div
            className="absolute inset-0 opacity-45 mix-blend-multiply"
            style={{
              backgroundImage: `radial-gradient(${dot} 1.5px, transparent 1.5px)`,
              backgroundSize: '8px 8px',
            }}
          />
        </div>
      ) : (
        <svg viewBox="0 0 400 400" className="w-full h-full" aria-label="Halftone RASH R">
          <defs>
            <pattern
              id={patternId}
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <circle cx="6" cy="6" r="3.2" fill={dot} />
            </pattern>
          </defs>
          <rect width="400" height="400" fill={bg} />
          <text
            x="200"
            y="310"
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontWeight="800"
            fontSize="320"
            fill={`url(#${patternId})`}
          >
            R
          </text>
          <circle cx="298" cy="108" r="16" fill="#C8E01C" />
        </svg>
      )}
    </div>
  );
};
