import React from 'react';
import { useInView } from '../lib/motion';

interface CardPhotoProps {
  /** File name in /public/images/cards, without the extension. */
  name: string;
  /** Position in the list; staggers the drift so neighbours do not move in step. */
  index?: number;
  className?: string;
  children?: React.ReactNode;
}

// Photo strip at the top of a card. The image drifts very slowly (transform
// only) while the card is on screen and stops when it scrolls away.
export const CardPhoto: React.FC<CardPhotoProps> = ({ name, index = 0, className = '', children }) => {
  const [ref, inView] = useInView<HTMLDivElement>();
  const drift = {
    '--drift-time': `${16 + (index % 5) * 2}s`,
    '--drift-x': index % 2 ? '2.5%' : '-2.5%',
    '--drift-y': index % 3 ? '-2%' : '2%',
  } as React.CSSProperties;

  return (
    <div ref={ref} className={`card-photo ${inView ? 'is-live' : ''} ${className}`} style={drift}>
      <img
        src={`/images/cards/${name}.webp`}
        alt=""
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
      />
      <div className="card-photo-shade" aria-hidden="true" />
      {children}
    </div>
  );
};
