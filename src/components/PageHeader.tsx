import React from 'react';
import { Ecg } from './Ecg';
import type { Icon } from './icons';

interface PageHeaderProps {
  /** File name in /public/images/pages, without the size suffix. */
  image: string;
  eyebrow: string;
  icon?: Icon;
  title: React.ReactNode;
  text: string;
  /** CSS object-position for the photo. */
  position?: string;
}

// Banner at the top of every inner page: evergreen on the copy side, fading
// into a real photograph on the right. The photo drifts very slowly.
export const PageHeader: React.FC<PageHeaderProps> = ({
  image,
  eyebrow,
  icon: IconComponent,
  title,
  text,
  position = '50% 30%',
}) => (
  <header className="relative isolate overflow-hidden bg-navy-900 text-white">
    <div className="card-photo is-live absolute inset-0 !bg-navy-900" style={{ '--drift-time': '26s' } as React.CSSProperties}>
      <img
        src={`/images/pages/${image}-1600.webp`}
        srcSet={`/images/pages/${image}-800.webp 800w, /images/pages/${image}-1600.webp 1600w`}
        sizes="100vw"
        alt=""
        width={1600}
        height={800}
        decoding="async"
        style={{ objectPosition: position }}
      />
    </div>
    <div
      className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60 md:via-navy-900/80 md:to-navy-900/10"
      aria-hidden="true"
    />

    <div className="wrap relative py-8 sm:py-10 lg:py-12">
      <div className="max-w-2xl page-in">
        <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-sun-200 mb-4">
          {IconComponent && <IconComponent className="w-3.5 h-3.5 shrink-0" weight="fill" />}
          <span>{eyebrow}</span>
        </p>
        <h1 className="text-[1.75rem] leading-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] font-semibold mb-3">
          {title}
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-xl">{text}</p>
        <Ecg className="mt-5 h-6 w-44 text-sun-300" />
      </div>
    </div>
  </header>
);
