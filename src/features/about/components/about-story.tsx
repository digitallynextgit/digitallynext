'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { ABOUT_STORY } from '../constants';
import styles from './about-story.module.css';

// Colours rather than opacity: motion hands scroll-linked opacity to the browser's scroll timeline,
// which has mapped ranges wrongly on this site.
const DIM = 'rgba(243,237,226,0.2)';
const LIT = 'rgba(243,237,226,1)';

/**
 * One step of the path. It lights up as it reaches the middle of the screen and dims again once
 * passed; the last step stays lit, its dot glowing red.
 */
function Step({ text, photo, last }: { text: string; photo: { src: string; alt: string }; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.25'] });
  const color = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    reduce ? [LIT, LIT, LIT, LIT] : [DIM, LIT, LIT, last ? LIT : DIM]
  );
  const dot = useTransform(
    scrollYProgress,
    [0, 0.35],
    reduce ? ['rgba(237,34,38,1)', 'rgba(237,34,38,1)'] : ['rgba(237,34,38,0)', 'rgba(237,34,38,1)']
  );

  return (
    <li ref={ref} className={styles.step}>
      <motion.span
        aria-hidden
        className={styles.dot}
        style={{ backgroundColor: dot, borderColor: dot, boxShadow: last ? '0 0 24px rgba(237,34,38,0.8)' : undefined }}
      />
      <div>
        <motion.p className={cn('font-dn-display font-semibold', styles.text)} style={{ color }}>
          {text}
          {last && <span className="text-dn-red">.</span>}
        </motion.p>
        <div className={styles.inlinePhoto}>
          <Image src={photo.src} alt={photo.alt} fill sizes="calc(100vw - 40px)" className="object-cover" />
        </div>
      </div>
    </li>
  );
}

/** A later step's photo, revealed upward over the one before as its step is reached. */
function Layer({
  src,
  alt,
  progress,
  range,
}: {
  src: string;
  alt: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const reduce = useReducedMotion();
  const clipPath = useTransform(progress, range, ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const scale = useTransform(progress, range, [1.18, 1]);
  if (reduce) return null;
  return (
    <motion.div className={styles.layer} style={{ clipPath }}>
      <motion.div className="absolute inset-0" style={{ scale }}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 40vw, 1px" className="object-cover" />
      </motion.div>
    </motion.div>
  );
}

/**
 * How it started (brief §02), on black. The heading, then the path from DN's roots to today: three
 * steps that light up in turn as the page scrolls, on a line that fills red. Beside them on a
 * desktop, one photo frame stays pinned and changes with each step, the next photo rising over the
 * last; on a phone each step carries its own photo.
 */
export function AboutStory() {
  const pathRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: pathRef, offset: ['start 0.5', 'end 0.5'] });
  const fill = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);
  const steps = ABOUT_STORY.steps;
  const [first, ...later] = steps;

  return (
    <section aria-labelledby="story-title" className="bg-black py-20 text-dn-cream sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            id="story-title"
            lead={ABOUT_STORY.lead}
            accent={ABOUT_STORY.accent}
            tone="dark"
            className="max-w-[1100px]"
          />
        </Reveal>

        <div className={styles.body}>
          <ol ref={pathRef} className={styles.path}>
            <span aria-hidden className={styles.track} />
            <motion.span aria-hidden className={styles.fill} style={{ scaleY: fill }} />
            {steps.map((step, i) => (
              <Step key={step.text} text={step.text} photo={step.photo} last={i === steps.length - 1} />
            ))}
          </ol>

          <div aria-hidden className={styles.aside}>
            <div className={styles.frame}>
              {first && (
                <div className={styles.layer}>
                  <Image
                    src={first.photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 40vw, 1px"
                    className="object-cover"
                  />
                </div>
              )}
              {later.map((step, i) => {
                // Each later photo rises while its step comes into the middle of the screen.
                const at = (i + 1) / steps.length;
                return (
                  <Layer
                    key={step.text}
                    src={step.photo.src}
                    alt=""
                    progress={scrollYProgress}
                    range={[at - 0.1, at + 0.06]}
                  />
                );
              })}
              <span className={styles.frameShade} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
