import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { CV_NOTE, OPEN_ROLES } from '../constants';
import type { OpenRolesByMode } from '../types';
import styles from './careers.module.css';

/**
 * Open roles, on white: every open role from DN's HR system, by full-time and internship, then by
 * group. Each role opens its live page, where candidates read the brief and apply. Then the note
 * for anyone whose role isn't listed.
 */
export function OpenRoles({ modes }: { modes: OpenRolesByMode[] }) {
  const total = modes.reduce((sum, m) => sum + m.count, 0);

  return (
    <section
      id="open-roles"
      aria-labelledby="roles-title"
      className="scroll-mt-24 bg-white py-20 text-dn-ink sm:py-24 lg:py-[120px]"
    >
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <SectionHeading
            id="roles-title"
            lead={OPEN_ROLES.lead}
            accent={OPEN_ROLES.accent}
            className="lg:col-span-7"
          />
          <p className="max-w-[440px] text-[17px] leading-relaxed text-dn-ink/60 lg:col-span-5">{OPEN_ROLES.line}</p>
        </Reveal>

        {total === 0 ? (
          <p className="mt-12 text-[17px] text-dn-ink/60">{OPEN_ROLES.empty}</p>
        ) : (
          <div className="mt-14 grid gap-16 lg:mt-20">
            {modes
              .filter((m) => m.count > 0)
              .map((m) => {
                const copy = OPEN_ROLES.modes[m.mode];
                return (
                  <div key={m.mode} className="grid gap-8 lg:grid-cols-12 lg:gap-16">
                    <Reveal className="lg:col-span-4">
                      <div className="lg:sticky lg:top-32">
                        <h3 className={cn('font-dn-display font-semibold', styles.modeTitle)}>
                          {copy.title}
                          <span className="text-dn-red">.</span>
                        </h3>
                        <p className="mt-3 text-[16px] leading-relaxed text-dn-ink/55">{copy.body}</p>
                        <p className="mt-5 font-dn-serif text-[22px] text-dn-red italic">
                          {m.count} open {m.count === 1 ? 'role' : 'roles'}
                        </p>
                      </div>
                    </Reveal>

                    <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:gap-x-12">
                      {m.groups.map((group, gi) => (
                        <Reveal key={group.id} y={16} delay={gi * 0.04}>
                          <Link
                            href={group.href}
                            className="group/g inline-flex items-baseline gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
                          >
                            <span className={cn('font-dn-display font-semibold', styles.groupTitle)}>
                              {group.title}
                            </span>
                            {group.code !== group.title && (
                              <span className="font-dn-mono text-[11px] tracking-[0.12em] text-dn-ink/45 uppercase">
                                {group.code}
                              </span>
                            )}
                          </Link>
                          <ul className="mt-3 border-t border-dn-ink/10">
                            {group.roles.map((role) => (
                              <li key={role.id}>
                                <Link href={role.href} className={styles.role}>
                                  <span className="min-w-0">
                                    <span className={cn('block', styles.roleTitle)}>{role.title}</span>
                                    {role.department && (
                                      <span className="mt-0.5 block text-[13px] text-dn-ink/45">{role.department}</span>
                                    )}
                                  </span>
                                  <span className={styles.roleArrow}>
                                    <ArrowUpRight className="size-4" aria-hidden />
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        )}

        <Reveal delay={0.08} className="mt-20 lg:mt-28">
          <div className={cn('grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16', styles.cv)}>
            <div className="lg:col-span-7">
              <h3 className={cn('font-dn-display font-semibold', styles.cvTitle)}>
                {CV_NOTE.title.replace(/\?$/, '')}
                <span className="font-dn-serif font-normal text-dn-red italic">?</span>
              </h3>
              <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-dn-cream/65">{CV_NOTE.body}</p>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <a
                href={`mailto:${CV_NOTE.email}`}
                className="group inline-flex items-center gap-4 rounded-full text-[18px] font-medium text-dn-cream transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red sm:text-[20px]"
              >
                <span className="grid size-12 place-items-center rounded-full bg-dn-red text-white transition-colors duration-300 group-hover:bg-dn-cream group-hover:text-dn-red">
                  <Mail className="size-[18px]" aria-hidden />
                </span>
                {CV_NOTE.email}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
