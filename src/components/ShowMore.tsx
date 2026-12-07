import React, { useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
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

// New cards fade in when the list grows. Collapsing is instant: the library's
// removal animation moves the page scroll on its own, which threw the reader
// to the top of the page. Low-end devices skip the animation altogether.
export const useGridMotion = <T extends HTMLElement>() => {
  const [ref, setEnabled] = useAutoAnimate<T>({ duration: 260, animations: { remove: false } });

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
  /** Top of the list. Kept visible on collapse when the short list fits on screen. */
  anchorRef?: React.RefObject<HTMLElement | null>;
}

// Height of the sticky header plus a little air.
const HEADER_OFFSET = 96;

const jumpTo = (top: number) => {
  try {
    window.scrollTo({ top, behavior: 'instant' });
  } catch {
    window.scrollTo(0, top);
  }
};

export const ShowMoreButton: React.FC<ShowMoreButtonProps> = ({ expanded, hidden, noun, onToggle, anchorRef }) => {
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  if (hidden <= 0) return null;

  const handleClick = () => {
    const button = buttonRef.current;
    if (!expanded || !button) {
      onToggle();
      return;
    }

    // Collapsing removes the cards above the button, so the page would jump
    // and leave the reader somewhere further down. Shorten the list first,
    // then put the page back in one step: the button stays under the pointer,
    // or the whole short list is shown when it fits on screen.
    const before = button.getBoundingClientRect().top;
    flushSync(onToggle);
    const after = button.getBoundingClientRect();
    const listTop = anchorRef?.current?.getBoundingClientRect().top ?? after.top;
    const keepButton = window.scrollY + after.top - before;
    const showList = window.scrollY + listTop - HEADER_OFFSET;
    const fits = after.bottom - listTop <= window.innerHeight - HEADER_OFFSET - 16;
    jumpTo(Math.max(0, fits ? Math.min(keepButton, showList) : keepButton));
  };

  return (
    <div className="flex items-center gap-4 mt-5">
      <span className="h-px flex-1 bg-frost-300" aria-hidden="true" />
      <button
        ref={buttonRef}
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
