'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import type { PortfolioSite } from '../types';
import styles from './design-portfolio.module.css';

/** The desktop width the live page is laid out at before it is scaled into the card. */
const FRAME_WIDTH = 1440;

function mshotsSrc(url: string) {
  return `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=800`;
}

/**
 * A site's front page at 16:10: its own screenshot when it has one, the live page in a scaled frame
 * when the site allows framing, otherwise a live capture from mShots. Until (or unless) that loads,
 * the site's name sits on ink, so the grid never shows a hole.
 */
export function SitePreview({ site, sizes }: { site: PortfolioSite; sizes: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-dn-ink">
      <div aria-hidden className="absolute inset-0 grid place-items-center">
        <span className="font-dn-display text-[22px] font-semibold tracking-[-0.02em] text-dn-cream/25">
          {site.name}
        </span>
      </div>

      <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
        {site.offline ? null : site.screenshot ? (
          <Image
            src={site.screenshot}
            alt={`${site.name} website`}
            fill
            sizes={sizes}
            className="object-cover object-top"
          />
        ) : site.iframe ? (
          <LiveFrame site={site} />
        ) : (
          !failed && (
            // A remote capture service, so a plain img rather than next/image.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mshotsSrc(site.href)}
              alt={`${site.name} website`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={cn(
                'absolute inset-0 size-full object-cover object-top transition-opacity duration-500',
                loaded ? 'opacity-100' : 'opacity-0'
              )}
            />
          )
        )}
      </div>
    </div>
  );
}

/** The live page laid out at desktop width, scaled to the card's width as the card resizes. */
function LiveFrame({ site }: { site: PortfolioSite }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(entry.contentRect.width / FRAME_WIDTH);
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="absolute inset-0">
      {scale > 0 && (
        <iframe
          src={site.href}
          title={`${site.name} website`}
          loading="lazy"
          tabIndex={-1}
          onLoad={() => setLoaded(true)}
          className={cn(styles.frame, 'transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0')}
          style={{ width: FRAME_WIDTH, height: FRAME_WIDTH / 1.6, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}
