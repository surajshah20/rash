import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const VB_WIDTH = 1200;
const VB_HEIGHT = 300;
const PITCH = 11;
// Dot diameter ≈ 55% of pitch (dots never touch)
const LETTER_R = Number(((PITCH * 0.55) / 2).toFixed(2));
const BG_R = 1.0;

interface DotPoint {
  x: number;
  y: number;
  isLetter: boolean;
}

function buildStaticDotMatrix(): DotPoint[] {
  const off = document.createElement('canvas');
  off.width = VB_WIDTH;
  off.height = VB_HEIGHT;
  const ctx = off.getContext('2d');
  if (!ctx) return [];

  const fontSize = Math.round(VB_HEIGHT * 0.94);
  ctx.clearRect(0, 0, VB_WIDTH, VB_HEIGHT);
  ctx.fillStyle = '#000000';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${fontSize}px "Bricolage Grotesque", system-ui, sans-serif`;
  ctx.fillText('RASH', VB_WIDTH / 2, VB_HEIGHT * 0.54, VB_WIDTH * 0.92);

  const img = ctx.getImageData(0, 0, VB_WIDTH, VB_HEIGHT).data;
  const sampleAlpha = (sx: number, sy: number) => {
    const px = Math.max(0, Math.min(VB_WIDTH - 1, Math.round(sx)));
    const py = Math.max(0, Math.min(VB_HEIGHT - 1, Math.round(sy)));
    return img[(py * VB_WIDTH + px) * 4 + 3] / 255;
  };

  const dots: DotPoint[] = [];
  for (let y = PITCH * 0.5; y < VB_HEIGHT; y += PITCH) {
    for (let x = PITCH * 0.5; x < VB_WIDTH; x += PITCH) {
      const a = sampleAlpha(x, y);
      dots.push({
        x: Number(x.toFixed(1)),
        y: Number(y.toFixed(1)),
        isLetter: a > 0.35,
      });
    }
  }
  return dots;
}

export const FooterWordmark: React.FC = () => {
  const { isDevMode } = useTheme();
  const [dots, setDots] = useState<DotPoint[]>([]);

  useEffect(() => {
    let active = true;
    const generate = () => {
      if (!active) return;
      setDots(buildStaticDotMatrix());
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(generate).catch(generate);
    } else {
      generate();
    }
    return () => {
      active = false;
    };
  }, []);

  const letterFill = isDevMode ? '#F4F3EE' : '#0B0B0A';
  const bgFill = isDevMode ? 'rgba(244, 243, 238, 0.13)' : 'rgba(11, 11, 10, 0.13)';

  return (
    <div
      className="relative w-full overflow-hidden rounded-[24px] border px-5 py-6 sm:p-0"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <svg
        role="img"
        aria-label="RASH"
        viewBox={`0 0 ${VB_WIDTH} ${VB_HEIGHT}`}
        className="block w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.isLetter ? LETTER_R : BG_R}
            fill={d.isLetter ? letterFill : bgFill}
          />
        ))}
      </svg>
    </div>
  );
};
