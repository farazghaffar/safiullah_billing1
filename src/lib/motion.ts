import { useEffect, useRef, useState } from 'react';

type NavigatorHints = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
  deviceMemory?: number;
};

// True on devices where decorative motion should be skipped: the visitor asked
// for reduced motion or data saving, or the device is clearly low-powered.
export const isLiteDevice = (): boolean => {
  if (typeof window === 'undefined') return true;
  const nav = navigator as NavigatorHints;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  if (nav.connection?.saveData) return true;
  if (nav.connection?.effectiveType && /2g$/.test(nav.connection.effectiveType)) return true;
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return true;
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) return true;
  return false;
};

// Called once at start-up. CSS switches the looping animations off under
// `html.lite`, so low-end devices only get the cheap one-shot fades.
export const markLiteDevice = () => {
  if (isLiteDevice()) document.documentElement.classList.add('lite');
};

// One IntersectionObserver shared by every element that wants to know whether
// it is on screen, instead of one observer per card.
const watchers = new WeakMap<Element, (visible: boolean) => void>();
let observer: IntersectionObserver | null = null;

const getObserver = (): IntersectionObserver | null => {
  if (observer || typeof IntersectionObserver === 'undefined') return observer;
  observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => watchers.get(entry.target)?.(entry.isIntersecting)),
    { rootMargin: '60px' }
  );
  return observer;
};

// `once` keeps the value true after the first time the element is seen.
export const useInView = <T extends Element>(once = false) => {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const io = getObserver();
    if (!el) return;
    if (!io) {
      setInView(true);
      return;
    }
    watchers.set(el, (visible) => {
      if (visible && once) {
        io.unobserve(el);
        watchers.delete(el);
      }
      setInView((prev) => (once ? prev || visible : visible));
    });
    io.observe(el);
    return () => {
      io.unobserve(el);
      watchers.delete(el);
    };
  }, [once]);

  return [ref, inView] as const;
};
