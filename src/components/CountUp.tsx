import React, { useEffect, useState } from 'react';
import { isLiteDevice, useInView } from '../lib/motion';

interface CountUpProps {
  /** A figure as written in the copy, e.g. "98.7%", "< 30 Days", "$250M+". */
  value: string;
  className?: string;
  duration?: number;
}

// Counts the number inside a figure up from zero the first time it is seen.
// Anything around the number ("<", "%", "Days") stays as written.
export const CountUp: React.FC<CountUpProps> = ({ value, className = '', duration = 1300 }) => {
  const [ref, inView] = useInView<HTMLSpanElement>(true);
  const match = value.match(/\d+(?:\.\d+)?/);
  const target = match ? parseFloat(match[0]) : 0;
  const decimals = match && match[0].includes('.') ? match[0].split('.')[1].length : 0;
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    if (!match || !inView) return;
    if (isLiteDevice()) {
      setCurrent(target);
      return;
    }
    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(target * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, duration]);

  const text =
    match && current !== null
      ? value.replace(match[0], current.toFixed(decimals))
      : match
        ? value.replace(match[0], (0).toFixed(decimals))
        : value;

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}>
      {text}
    </span>
  );
};
