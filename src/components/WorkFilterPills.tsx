import React from 'react';

export interface FilterOption {
  key: string;
  slug: string;
  label: string;
  count: number;
}

interface WorkFilterPillsProps {
  options: FilterOption[];
  activeType: string;
  onSelect: (key: string, slug: string) => void;
}

export const WorkFilterPills: React.FC<WorkFilterPillsProps> = ({
  options,
  activeType,
  onSelect,
}) => {
  return (
    <div
      role="group"
      aria-label="Filter projects by type"
      className="mt-8 sm:mt-10 flex items-center gap-2.5 overflow-x-auto flex-nowrap whitespace-nowrap -mx-[var(--gutter)] px-[var(--gutter)] pb-2 min-[900px]:mx-0 min-[900px]:px-0 min-[900px]:pb-0 min-[900px]:flex-wrap"
    >
      {options.map((pill) => {
        const active = activeType === pill.key;
        return (
          <button
            key={pill.key}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(pill.key, pill.slug)}
            className="rounded-full border px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
            style={{
              backgroundColor: active ? 'var(--fg)' : 'transparent',
              color: active ? 'var(--bg)' : 'var(--fg)',
              borderColor: active ? 'var(--fg)' : 'var(--border-strong)',
            }}
          >
            {pill.label}
          </button>
        );
      })}
    </div>
  );
};
