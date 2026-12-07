import React, { useEffect, useRef, useState } from 'react';

interface BackgroundVideoProps {
  src: string;
  poster: string;
  className?: string;
  /** CSS object-position, e.g. "70% center" to keep the subject in frame. */
  position?: string;
}

// Decides once whether this device should play video at all. Phones on data
// saver, 2G connections, low-memory devices and reduced-motion users get the
// still poster instead, which costs a single small image.
const canPlayVideo = (): boolean => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /2g$/.test(nav.connection.effectiveType)) return false;
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return false;
  return true;
};

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({
  src,
  poster,
  className = '',
  position = 'center',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled] = useState(canPlayVideo);
  const [visible, setVisible] = useState(false);

  // Load the file only when the block scrolls into view, and pause it again
  // when it leaves, so an off-screen video never costs battery or frames.
  useEffect(() => {
    const el = videoRef.current;
    if (!enabled || !el || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled]);

  // The source is attached after the block becomes visible, so start playback
  // explicitly rather than relying on the autoplay attribute.
  useEffect(() => {
    if (visible) videoRef.current?.play().catch(() => undefined);
  }, [visible]);

  if (!enabled) {
    return (
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover ${className}`}
        style={{ objectPosition: position }}
        decoding="async"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      className={`absolute inset-0 w-full h-full object-cover ${className}`}
      style={{ objectPosition: position }}
      poster={poster}
      src={visible ? src : undefined}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    />
  );
};
