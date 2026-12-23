import Image from 'next/image';
import { BriefcaseBusiness, Globe, Instagram, Linkedin, Mail, Twitter, Youtube } from 'lucide-react';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { LEADERS } from '../constants';
import type { Leader, LeaderLink } from '../types';
import styles from './leadership.module.css';

const LINK_META: Record<LeaderLink['kind'], { icon: typeof Linkedin; label: string }> = {
  linkedin: { icon: Linkedin, label: 'LinkedIn' },
  portfolio: { icon: BriefcaseBusiness, label: 'Portfolio' },
  website: { icon: Globe, label: 'Website' },
  x: { icon: Twitter, label: 'X' },
  instagram: { icon: Instagram, label: 'Instagram' },
  youtube: { icon: Youtube, label: 'YouTube' },
  email: { icon: Mail, label: 'Email' },
};

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

/**
 * The people behind the vision (brief §04), on chalk, in one screen: the heading on the left and the
 * leaders as rows beside it. Each row has the person's square portrait (their initials until a
 * photograph is supplied), name, designation and, once supplied, their social and portfolio links.
 */
export function Leadership() {
  return (
    <section aria-labelledby="leaders-title" className="bg-dn-chalk py-20 text-dn-ink sm:py-24 lg:py-[120px]">
      <Container className={styles.layout}>
        <Reveal>
          <SectionHeading id="leaders-title" lead="The people" accent="behind the vision." />
        </Reveal>

        <ul className={styles.list}>
          {LEADERS.map((leader, i) => (
            <li key={leader.name}>
              <Reveal y={16} delay={i * 0.08}>
                <LeaderRow leader={leader} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function LeaderRow({ leader }: { leader: Leader }) {
  return (
    <div className={styles.row}>
      <span className={cn('font-dn-display font-semibold', styles.mark)}>
        {leader.photo ? (
          <Image
            src={leader.photo.src}
            alt={leader.photo.alt}
            fill // .mark is clamp(120px, 11.5vw, 176px).
            sizes="(min-width: 1531px) 176px, (min-width: 1044px) 11.5vw, 120px"
            className={styles.markPhoto}
          />
        ) : (
          <>
            <span aria-hidden className={styles.markGlow} />
            <span aria-hidden className="relative">
              {initials(leader.name)}
            </span>
          </>
        )}
      </span>
      <div className="min-w-0">
        <p className={cn('font-dn-display font-semibold', styles.name)}>{leader.name}</p>
        <p className={cn('font-dn-serif italic', styles.role)}>{leader.role}</p>
        {leader.links && leader.links.length > 0 && (
          <ul className={styles.links} aria-label={`${leader.name} online`}>
            {leader.links.map((link) => {
              const { icon: Icon, label } = LINK_META[link.kind];
              const isMail = link.kind === 'email';
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    title={label}
                    className={styles.link}
                    {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
                    <span className="sr-only">
                      {leader.name} on {label}
                      {isMail ? '' : ' (opens in a new tab)'}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
