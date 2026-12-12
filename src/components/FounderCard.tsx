import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
        alt={founder.name}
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

      {activeLinks.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-5">
          {activeLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4 hover:opacity-75 transition-opacity"
              style={{ color: 'var(--fg)' }}
            >
              {link.label}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}

      {founder.blushbookNote && (
        <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
          <button
            type="button"
            onClick={() => navigateWithWipe(founder.blushbookNote!.to)}
            data-cursor="pointer"
            className="text-left underline underline-offset-4 hover:opacity-75 transition-opacity"
            style={{ color: 'var(--fg)' }}
          >
            {founder.blushbookNote.text}
          </button>
        </p>
      )}
    </div>
  );
};
