import Image from 'next/image';
import { TEAM_PHOTOS } from '../constants';
import styles from './careers.module.css';

/** The team, drifting slowly across a black band. Decoration only; it holds the set twice to loop. */
export function PhotoRun() {
  const photos = [...TEAM_PHOTOS, ...TEAM_PHOTOS];
  return (
    <section aria-hidden className="overflow-clip bg-black py-16 sm:py-20 lg:py-24">
      <div className={styles.run}>
        {photos.map((src, i) => (
          <div key={`${src}-${i}`} className={styles.runPhoto}>
            <Image
              src={src}
              alt=""
              fill // .runPhoto is clamp(200px, 22vw, 340px).
              sizes="(min-width: 1546px) 340px, (min-width: 910px) 22vw, 200px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
