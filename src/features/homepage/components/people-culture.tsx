import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SOCIAL_LINKS, CAREERS_HREF } from '@/config/site';
import { CULTURE_COLUMNS, CULTURE_VALUES } from '../constants';
import type { CultureCaption, CulturePhoto } from '../types';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';

const INSTAGRAM_HREF = SOCIAL_LINKS.find((link) => link.network === 'instagram')?.href ?? '';

const CAPTION_TONES: Record<CultureCaption['tone'], string> = {
  ink: 'bg-dn-ink text-dn-chalk',
  red: 'bg-dn-red text-white',
  white: 'bg-[#fffdfa] text-dn-ink',
  teal: 'bg-dn-teal text-dn-ink',
};

/**
 * Each design column starts a little lower than the one before, so the mosaic steps down. On two
 * columns the second row repeats the first row's step.
 */
const COLUMN_OFFSETS = ['', 'pt-5 lg:pt-[29px]', 'lg:pt-8', 'pt-5 lg:pt-[57px]'];

/**
 * People & culture (Figma "08 People & culture"), set in the site's text face as the design is:
 * the headline and buttons, a stepped mosaic of team photos with caption cards, and four values.
 */
export function PeopleCulture() {
  return (
    <section
      aria-labelledby="culture-title"
      className="relative isolate overflow-x-clip bg-dn-chalk py-20 text-dn-ink sm:py-24 lg:py-[100px]"
    >
      <Container>
        <Reveal className="mx-auto flex max-w-[1000px] flex-col items-center text-center">
          <h2 id="culture-title" className="text-[clamp(38px,6.6vw,96px)] leading-[0.98] font-bold tracking-[-0.045em]">
            {/* The People & Culture line from the content brief. */}
            <span className="block text-dn-red">Different minds,</span>
            <span className="block">
              one direction<span className="text-dn-teal">.</span>
            </span>
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={CAREERS_HREF}
              className="group inline-flex h-[45px] items-center gap-3 rounded-full bg-dn-red pr-1.5 pl-[22px] text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-dn-red-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
            >
              Life at Digitally Next
              <span className="grid size-[34px] place-items-center rounded-full bg-black/20">
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:rotate-45"
                  strokeWidth={2}
                  absoluteStrokeWidth
                  aria-hidden
                />
              </span>
            </Link>
            <a
              href={INSTAGRAM_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[45px] items-center gap-2.5 rounded-full border border-dn-red px-[22px] text-[14px] font-semibold text-dn-red-deep transition-colors duration-300 hover:bg-dn-red hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
            >
              <Instagram className="size-[18px]" strokeWidth={2} absoluteStrokeWidth aria-hidden />
              Follow on Instagram
            </a>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 items-start gap-x-3 gap-y-3 sm:gap-x-[18px] sm:gap-y-16 lg:mt-[92px] lg:grid-cols-4">
          {CULTURE_COLUMNS.map((column, index) => (
            <Reveal
              key={column[0]?.src}
              delay={index * 0.08}
              className={cn(
                'flex flex-col',
                // From sm up a caption hangs below its photo, so one under the first photo needs room
                // before the next photo. On phones it sits inside the photo instead.
                column[0]?.caption ? 'gap-3 sm:gap-[72px] lg:gap-[62px]' : 'gap-3 sm:gap-[18px]',
                COLUMN_OFFSETS[index]
              )}
            >
              {column.map((photo) => (
                <MosaicPhoto key={photo.src} photo={photo} />
              ))}
            </Reveal>
          ))}
        </div>

        {/* Hairlines between the values are the 1px grid gaps over a line-coloured background. */}
        <ul className="mt-24 grid gap-px border-y border-dn-ink/10 bg-dn-ink/10 sm:grid-cols-2 lg:mt-[110px] lg:grid-cols-4">
          {CULTURE_VALUES.map((value, index) => (
            <li key={value.lead} className="bg-dn-chalk transition-colors duration-500 hover:bg-white">
              <Reveal delay={index * 0.06} className="h-full px-1 py-9 sm:px-7 lg:px-8 lg:py-11">
                <h3 className="text-[30px] leading-[1.02] font-bold tracking-[-0.04em] lg:text-[34px]">
                  {value.lead}
                  <span className="block font-dn-serif text-[1.12em] font-normal tracking-[-0.01em] text-dn-red italic">
                    {value.accent}
                  </span>
                </h3>
                <p className="mt-5 max-w-[300px] text-[15px] leading-[1.6] text-dn-ink/60">{value.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function MosaicPhoto({ photo }: { photo: CulturePhoto }) {
  return (
    <figure className="relative">
      <div
        className={cn(
          'group relative overflow-hidden rounded-[14px] bg-dn-ink/5',
          photo.shape === 'tall' ? 'aspect-[319/398]' : 'aspect-[319/239]'
        )}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      {photo.caption && (
        <figcaption
          className={cn(
            'absolute inset-x-2 bottom-2 rounded-[10px] px-3 py-2.5 text-[12px] leading-[1.35] font-semibold tracking-[-0.015em] shadow-[0_12px_28px_rgba(0,0,0,0.16)] sm:inset-x-3.5 sm:top-[calc(100%-28px)] sm:bottom-auto sm:rounded-[12px] sm:px-[18px] sm:py-4 sm:text-[14.4px]',
            CAPTION_TONES[photo.caption.tone]
          )}
        >
          {photo.caption.text}
        </figcaption>
      )}
    </figure>
  );
}
