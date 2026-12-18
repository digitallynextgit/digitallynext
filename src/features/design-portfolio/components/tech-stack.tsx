import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { STACK } from '../constants';
import styles from './design-portfolio.module.css';

/** On chalk: the platforms as large words, each topped with a short bar in its own colour. */
export function TechStack() {
  return (
    <section aria-labelledby="stack-title" className="bg-dn-chalk py-20 sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <SectionHeading id="stack-title" lead={STACK.lead} accent={STACK.accent} className="lg:col-span-7" />
          <p className="max-w-[440px] text-[17px] leading-relaxed text-dn-ink/60 lg:col-span-5">{STACK.body}</p>
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-y-12 lg:mt-20 lg:grid-cols-5 lg:gap-y-0">
          {STACK.items.map((item, i) => (
            <li
              key={item.name}
              className={cn('group pr-4 lg:border-l lg:border-dn-ink/10 lg:px-7', i === 0 && 'lg:border-l-0 lg:pl-0')}
            >
              <Reveal y={16} delay={i * 0.05}>
                <span aria-hidden className="block h-1 w-10 rounded-full" style={{ backgroundColor: item.color }} />
                <p
                  className={cn(
                    'mt-6 font-dn-display font-semibold text-dn-ink transition-colors duration-300 group-hover:text-dn-red',
                    styles.stackName
                  )}
                >
                  {item.name}
                </p>
                <p className="mt-3 text-[15px] text-dn-ink/55">{item.note}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
