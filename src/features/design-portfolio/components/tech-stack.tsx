import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { STACK } from '../constants';
import styles from './design-portfolio.module.css';
import { StackLogo } from './stack-logo';

/**
 * On chalk: the platforms as large words, each topped with its official logo and a short bar in its
 * own colour. On a phone they sit as evenly ruled rows: logo, name and note, the bar at the end.
 */
export function TechStack() {
  return (
    <section aria-labelledby="stack-title" className="bg-dn-chalk py-20 sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <SectionHeading id="stack-title" lead={STACK.lead} accent={STACK.accent} className="lg:col-span-7" />
          <p className="max-w-[440px] text-[17px] leading-relaxed text-dn-ink/60 lg:col-span-5">{STACK.body}</p>
        </Reveal>

        <ul className="mt-12 border-b border-dn-ink/10 sm:mt-14 sm:grid sm:grid-cols-3 sm:gap-y-12 sm:border-b-0 lg:mt-20 lg:grid-cols-5 lg:gap-y-0">
          {STACK.items.map((item, i) => (
            <li
              key={item.name}
              className={cn(
                'group border-t border-dn-ink/10 py-5 sm:border-t-0 sm:py-0 sm:pr-4 lg:border-l lg:border-dn-ink/10 lg:px-7',
                i === 0 && 'lg:border-l-0 lg:pl-0'
              )}
            >
              <Reveal y={16} delay={i * 0.05} className="flex items-center gap-5 sm:block">
                <span
                  className="grid size-14 shrink-0 place-items-center rounded-2xl sm:size-16 bg-white shadow-[0_10px_24px_-14px_rgba(11,11,11,0.35)] ring-1 ring-dn-ink/10 transition-[translate,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_32px_-16px_rgba(11,11,11,0.4)] motion-reduce:group-hover:translate-y-0"
                  style={{ color: item.color }}
                >
                  <StackLogo name={item.logo} className="size-8 sm:size-9" />
                </span>
                <span
                  aria-hidden
                  className="mt-6 hidden h-1 w-10 rounded-full sm:block"
                  style={{ backgroundColor: item.color }}
                />
                <div className="min-w-0">
                  <p
                    className={cn(
                      'font-dn-display font-semibold text-dn-ink transition-colors duration-300 group-hover:text-dn-red sm:mt-6',
                      styles.stackName
                    )}
                  >
                    {item.name}
                  </p>
                  <p className="mt-1 text-[15px] text-dn-ink/55 sm:mt-3">{item.note}</p>
                </div>
                <span
                  aria-hidden
                  className="ml-auto h-9 w-1 shrink-0 rounded-full sm:hidden"
                  style={{ backgroundColor: item.color }}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
