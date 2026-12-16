import React from 'react';
import { usePageTransition } from '../context/TransitionContext';
import type { FounderItem } from '../data/studioData';
import { HalftonePortrait } from './HalftonePortrait';

interface FounderCardProps {
  founder: FounderItem;
  index?: number;
}

export const FounderCard: React.FC<FounderCardProps> = ({ founder, index = 0 }) => {
  const { navigateWithWipe } = usePageTransition();
  const activeLinks = founder.links.filter((link) => link.url.trim().length > 0);

  return (
    <div className="flex flex-col">
      <HalftonePortrait
        src={founder.portraitSrc}
        alt={`Portrait of ${founder.name}`}
        roleLabel={founder.fallbackWord}
        fallbackWord={founder.fallbackWord}
        softBottomScrim={founder.softBottomScrim}
        staggerIndex={index}
      />

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          {founder.name}
        </h3>
      </div>

      <p className="text-sm font-medium mt-1" style={{ color: 'var(--fg-muted)' }}>
        {founder.role}
      </p>

      <p className="text-sm sm:text-base leading-relaxed mt-3 max-w-lg" style={{ color: 'var(--fg-muted)' }}>
        {founder.bio}
      </p>

      {founder.blushbookNote && (
        <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
          <button
            type="button"
            onClick={() => navigateWithWipe(founder.blushbookNote!.to)}
            data-cursor="pointer"
            className="text-left underline underline-offset-4 hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            style={{ color: 'var(--fg)' }}
          >
            {founder.blushbookNote.text}
          </button>
        </p>
      )}

      {activeLinks.length > 0 && (
        <p className="mt-3 font-mono-label text-xs uppercase tracking-wider" style={{ color: 'var(--fg-muted)' }}>
          {activeLinks.map((link, i) => (
            <React.Fragment key={link.label}>
              {i > 0 && <span aria-hidden="true"> &middot; </span>}
              <a
                href={link.url}
                target="_blank"
                rel="noopener"
                data-cursor="pointer"
                className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                style={{ color: 'var(--fg)' }}
              >
                {link.label}
              </a>
            </React.Fragment>
          ))}
        </p>
      )}
    </div>
  );
};
