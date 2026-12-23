'use client';

/**
 * The next/image loader for the whole site (images.loaderFile in next.config.ts). No image goes
 * through the hosted image optimiser, so none can fail when its monthly allowance runs out:
 *
 * - A local photo (png, jpg, webp under public/) is the WebP copy scripts/build-images.mjs made at
 *   that width, under /_img/<width>/. The build makes one for every width in
 *   src/config/image-sizes.json. In development the original file is served.
 * - A Sanity, Pexels or Unsplash image is resized by that CDN.
 * - Anything else (svg, gif, other hosts) is served as it is.
 */

type LoaderProps = { src: string; width: number; quality?: number };

const RESIZING_CDNS = new Set(['cdn.sanity.io', 'images.pexels.com', 'images.unsplash.com']);

export default function imageLoader({ src, width, quality }: LoaderProps): string {
  if (src.startsWith('/') && !src.startsWith('//')) return localImage(src, width);

  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return src;
  }
  if (!RESIZING_CDNS.has(url.hostname)) return src;

  // Keep a crop's shape: scale its height with the width.
  const fromWidth = Number(url.searchParams.get('w'));
  const fromHeight = Number(url.searchParams.get('h'));
  if (fromWidth && fromHeight) url.searchParams.set('h', String(Math.round((fromHeight * width) / fromWidth)));
  else url.searchParams.delete('h');
  url.searchParams.set('w', String(width));
  url.searchParams.set('q', String(quality ?? 75));
  url.searchParams.set('auto', url.hostname === 'images.pexels.com' ? 'compress' : 'format');
  return url.toString();
}

function localImage(src: string, width: number): string {
  const [path = src] = src.split('?');
  // svg and gif are served as they are; the width only tells next/image the loader read it.
  if (!/\.(png|jpe?g|webp)$/i.test(path) || process.env.NODE_ENV !== 'production') return `${path}?w=${width}`;
  // Same name rule as scripts/build-images.mjs: a .webp keeps its name, anything else gains .webp.
  return `/_img/${width}${path.endsWith('.webp') ? path : `${path}.webp`}`;
}
