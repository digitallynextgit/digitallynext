import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_PATH } from '../constants';
import { Reveal } from './Reveal';
import styles from './shared.module.css';

/** "What's next for your brand?" band that closes both the listing and every detail page. */
export function ClosingCta({ body, id }: { body: string; id?: string }) {
  const headingId = `${id ?? 'closing'}-heading`;
  return (
    <section id={id} className={`${styles.closing} ${styles.dark} ${styles.gutter}`} aria-labelledby={headingId}>
      <Reveal className={styles.closingInner}>
        <div>
          <h2 id={headingId} className={styles.closingHeading}>
            What&apos;s next for your brand<span className={styles.dot}>?</span>
          </h2>
        </div>
        <div>
          <p className={styles.closingBody}>{body}</p>
          <div className={styles.actions}>
            <Link href={CONTACT_PATH} className={styles.btn}>
              Let&apos;s Talk Growth
              <ArrowUpRight size={18} aria-hidden="true" data-dir="up" />
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.btn}>
              <Mail size={17} aria-hidden="true" />
              Email us
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
