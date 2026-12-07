import React, { useEffect, useMemo, useState } from 'react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { isLiteDevice } from '../lib/motion';
import { ChevronDown, ChevronUp } from './icons';

// Card grids use these columns; keep the class and the breakpoints together.
export const CARD_GRID =
  'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6 gap-3 sm:gap-4';

const BREAKPOINTS: Array<[number, number]> = [
  [1800, 6],
  [1536, 5],
  [1280, 4],
  [1024, 3],
  [640, 2],
];

const readColumns = (): number => {
  if (typeof window === 'undefined') return 4;
  const hit = BREAKPOINTS.find(([width]) => window.matchMedia(`(min-width: ${width}px)`).matches);
  return hit ? hit[1] : 1;
};

// How many columns the card grid currently has.
export const useColumns = (): number => {
  const [columns, setColumns] = useState(readColumns);

  useEffect(() => {
    const update = () => setColumns(readColumns());
    const queries = BREAKPOINTS.map(([width]) => window.matchMedia(`(min-width: ${width}px)`));
    queries.forEach((query) => query.addEventListener('change', update));
    update();
    return () => queries.forEach((query) => query.removeEventListener('change', update));
  }, []);

  return columns;
};

// Cards shown before "Show more": one full row of 4 to 6 on wide screens, two
// short rows on tablets, four on phones.
export const firstRows = (columns: number): number => (columns <= 2 ? 4 : columns === 3 ? 6 : columns);

export const useShowMore = <T,>(items: T[], limit: number) => {
  const [expanded, setExpanded] = useState(false);
  const shown = useMemo(() => (expanded ? items : items.slice(0, limit)), [expanded, items, limit]);
  return { shown, expanded, setExpanded, hidden: Math.max(0, items.length - limit) };
};

// Cards slide and fade as the list grows or shrinks. Low-end devices skip the
// animation and the list simply changes.
export const useGridMotion = <T extends HTMLElement>() => {
  const [ref, setEnabled] = useAutoAnimate<T>({ duration: 260 });

  useEffect(() => {
    if (isLiteDevice()) setEnabled(false);
  }, [setEnabled]);

  return ref;
};

interface ShowMoreButtonProps {
  expanded: boolean;
  hidden: number;
  noun: string;
  onToggle: () => void;
  /** Scrolled back into view on collapse so the reader is not left below the list. */
  anchorRef?: React.RefObject<HTMLElement | null>;
}

export const ShowMoreButton: React.FC<ShowMoreButtonProps> = ({ expanded, hidden, noun, onToggle, anchorRef }) => {
  if (hidden <= 0) return null;

  const handleClick = () => {
    if (expanded) {
      const top = anchorRef?.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) {
        window.scrollTo({ top: window.scrollY + top - 96, behavior: 'smooth' });
      }
    }
    onToggle();
  };

  return (
    <div className="flex items-center gap-4 mt-5">
      <span className="h-px flex-1 bg-frost-300" aria-hidden="true" />
      <button
        type="button"
        onClick={handleClick}
        aria-expanded={expanded}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full spatial-button text-xs sm:text-[13px] font-semibold text-azure-700"
      >
        {expanded ? (
          <>
            <span>Show less</span>
            <ChevronUp className="w-3.5 h-3.5" weight="bold" />
          </>
        ) : (
          <>
            <span>
              Show {hidden} more {noun}
            </span>
            <ChevronDown className="w-3.5 h-3.5" weight="bold" />
          </>
        )}
      </button>
      <span className="h-px flex-1 bg-frost-300" aria-hidden="true" />
    </div>
  );
};
