import type { CSSProperties } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import styles from './photo-wall.module.css';

export type WallPhoto = { src: string; position?: string };

const SPEEDS = ['72s', '92s', '80s'];

/**
 * A tilted wall of photos drifting slowly in alternating columns, for a page hero: absolutely
 * placed, behind the content, across the screen on a phone and on the right from lg up. It is
 * decoration only; the hero adds its own washes so the text stays readable.
 */
/** On a phone the wall is a dimmed, drifting background, so it takes a lighter copy. */
const WALL_SIZES = '(min-width: 1024px) 40vw, 50vw';

export function PhotoWall({
  photos,
  sizes = WALL_SIZES,
  className,
}: {
  photos: WallPhoto[];
  /** Pass a section's own `sizes` when it shows the same photos, so the browser fetches each once. */
  sizes?: string;
  className?: string;
}) {
  // Deal the photos into columns, then repeat each column's set so one pass is taller than the wall.
  const columns = SPEEDS.map((_, col) => {
    const set = photos.filter((_, i) => i % SPEEDS.length === col);
    const pass = [...set, ...set];
    return { photos: [...pass, ...pass], size: set.length };
  });

  return (
    <div
      aria-hidden
      className={cn(
        'absolute top-1/2 left-1/2 -z-20 flex h-[160%] w-[150%] -translate-x-1/2 -translate-y-1/2 rotate-[-9deg] gap-3 opacity-80 sm:gap-4 lg:right-[-14%] lg:left-auto lg:w-[72%] lg:translate-x-0 lg:opacity-100',
        className
      )}
    >
      {columns.map(({ photos: column, size }, col) => (
        <div key={col} className="min-w-0 flex-1">
          <div
            className={cn('flex flex-col gap-3 sm:gap-4', styles.column, col % 2 === 1 && styles.columnReverse)}
            style={{ '--wall-speed': SPEEDS[col] } as CSSProperties}
          >
            {column.map((photo, i) => (
              <div
                key={`${photo.src}-${i}`}
                className={cn('relative aspect-[4/5] overflow-hidden rounded-[16px]', styles.tile)}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes={sizes}
                  // The first three photos of each column are in view as the hero paints (reversed
                  // columns start half way down, on a repeat of them), so none of their copies wait.
                  loading={i % size < 3 ? 'eager' : 'lazy'}
                  className="object-cover"
                  style={photo.position ? { objectPosition: photo.position } : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
