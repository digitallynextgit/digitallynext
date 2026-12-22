'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Link2, Lock, Search, ShieldCheck, Smartphone, Sparkles, Zap } from 'lucide-react';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { TEAMS } from '../constants';
import type { Team } from '../types';
import styles from './design-portfolio.module.css';

const CYCLE_MS = 2800;

/**
 * On white: the six teams beside the website they build together. Each team owns a part of the
 * mock (brand in the nav, words in the hero, the visual, the technical cards, the search result,
 * the AI answer); the list cycles through them and lights that part up, and hovering a team jumps
 * straight to it.
 */
export function PortfolioTeams() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const teams = TEAMS.items;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % teams.length), CYCLE_MS);
    return () => clearInterval(timer);
  }, [paused, teams.length]);

  const team = teams[active] ?? teams[0]!;

  return (
    <section aria-labelledby="teams-title" className="relative overflow-clip bg-white py-20 sm:py-24 lg:py-[120px]">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-[-10%] h-[760px] w-[900px] -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(237,34,38,0.08),transparent)]"
      />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading id="teams-title" lead={TEAMS.lead} accent={TEAMS.accent} />
              <p className="mt-5 max-w-[440px] text-[17px] leading-relaxed text-dn-ink/60">{TEAMS.body}</p>
            </Reveal>

            <ol
              className="mt-10 border-b border-dn-ink/10"
              onMouseLeave={() => setPaused(false)}
              onBlur={() => setPaused(false)}
            >
              {teams.map((t, i) => {
                const on = i === active;
                return (
                  <li key={t.key} className="relative border-t border-dn-ink/10">
                    <button
                      type="button"
                      aria-pressed={on}
                      onMouseEnter={() => {
                        setPaused(true);
                        setActive(i);
                      }}
                      onFocus={() => {
                        setPaused(true);
                        setActive(i);
                      }}
                      onClick={() => setActive(i)}
                      className="grid w-full grid-cols-[34px_minmax(0,1fr)] items-baseline py-4 text-left"
                    >
                      <span
                        className={cn(
                          'font-dn-mono text-[11px] tracking-[0.08em] transition-colors duration-300',
                          on ? 'text-dn-red' : 'text-dn-ink/30'
                        )}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            'block font-dn-display font-semibold transition-colors duration-300',
                            styles.teamName,
                            on ? 'text-dn-ink' : 'text-dn-ink/50'
                          )}
                        >
                          {t.name}
                        </span>
                        <span
                          className={cn(
                            'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                            on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          )}
                        >
                          <span className={cn('overflow-hidden font-dn-serif text-dn-red italic', styles.teamNote)}>
                            <span className="block pt-1.5">{t.note}</span>
                          </span>
                        </span>
                      </span>
                    </button>
                    {on && (
                      <span aria-hidden className="absolute inset-x-0 -bottom-px h-px overflow-hidden">
                        <span
                          key={`${active}-${paused}`}
                          className={cn('block h-full bg-dn-red', paused ? 'w-full' : styles.teamProgress)}
                          style={{ animationDuration: `${CYCLE_MS}ms` }}
                        />
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <Reveal y={24} delay={0.1}>
            <SiteMock team={team} index={active} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** A part of the mock: lit with a red ring and its team's label while that team is active. */
function Part({
  id,
  team,
  index,
  className,
  children,
}: {
  id: Team['key'];
  team: Team;
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const on = team.key === id;
  return (
    <div
      className={cn(
        'relative rounded-2xl transition-[box-shadow,opacity,scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        on
          ? 'z-10 scale-[1.02] opacity-100 shadow-[0_0_0_2px_#ED2226,0_0_0_8px_rgba(237,34,38,0.12),0_24px_50px_-20px_rgba(237,34,38,0.45)]'
          : 'opacity-85',
        className
      )}
    >
      {children}
      {on && (
        <span className="absolute -top-3 left-3 z-20 rounded-full bg-dn-red px-2.5 py-1 font-dn-mono text-[9.5px] tracking-[0.08em] whitespace-nowrap text-white uppercase shadow-[0_8px_20px_-6px_rgba(237,34,38,0.7)]">
          {String(index + 1).padStart(2, '0')} · {team.name}
        </span>
      )}
    </div>
  );
}

const bar = 'block rounded-full';

/** "Your website", drawn in blocks, with the search result and the AI answer floating beside it. */
function SiteMock({ team, index }: { team: Team; index: number }) {
  const part = { team, index };
  return (
    <div aria-hidden className="relative px-2 pt-14 pb-24 sm:px-8 lg:px-10">
      <div className="relative rounded-[22px] bg-white shadow-[0_50px_100px_-40px_rgba(11,11,11,0.45)] ring-1 ring-dn-ink/10">
        <div className="flex items-center gap-3 rounded-t-[22px] border-b border-dn-ink/[0.07] bg-dn-paper px-4 py-3">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-dn-red/70" />
            <span className="size-2.5 rounded-full bg-dn-ink/15" />
            <span className="size-2.5 rounded-full bg-dn-ink/15" />
          </span>
          <span className="mx-auto flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-dn-mono text-[10.5px] text-dn-ink/55 ring-1 ring-dn-ink/[0.07]">
            <Lock className="size-3" /> your-website.com
          </span>
          <span className="w-[42px]" />
        </div>

        <div className="space-y-4 p-4 sm:p-6">
          <Part id="brand" {...part} className="flex items-center justify-between bg-white p-2.5">
            <span className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-lg bg-dn-red">
                <span className="size-2.5 rotate-45 bg-white" />
              </span>
              <span className={cn(bar, 'h-2.5 w-16 bg-dn-ink')} />
            </span>
            <span className="hidden gap-3 sm:flex">
              <span className={cn(bar, 'h-1.5 w-9 bg-dn-ink/20')} />
              <span className={cn(bar, 'h-1.5 w-9 bg-dn-ink/20')} />
              <span className={cn(bar, 'h-1.5 w-9 bg-dn-ink/20')} />
            </span>
            <span className="h-6 w-16 rounded-full bg-dn-ink" />
          </Part>

          <div className="grid grid-cols-[1.05fr_1fr] gap-4">
            <Part id="content" {...part} className="space-y-2.5 bg-white p-3">
              <span className={cn(bar, 'h-3.5 w-[94%] bg-dn-ink')} />
              <span className={cn(bar, 'h-3.5 w-[72%] bg-dn-ink')} />
              <span className={cn(bar, 'h-3.5 w-[48%] bg-dn-red')} />
              <span className="block pt-1.5" />
              <span className={cn(bar, 'h-1.5 w-full bg-dn-ink/15')} />
              <span className={cn(bar, 'h-1.5 w-[88%] bg-dn-ink/15')} />
              <span className={cn(bar, 'h-1.5 w-[60%] bg-dn-ink/15')} />
              <span className="flex gap-2 pt-2">
                <span className="h-7 w-20 rounded-full bg-dn-red" />
                <span className="h-7 w-16 rounded-full ring-1 ring-dn-ink/20" />
              </span>
            </Part>

            <Part id="visual" {...part} className="overflow-hidden">
              <div className="relative h-full min-h-[170px] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_28%_30%,#ff8a8c,transparent_42%),radial-gradient(circle_at_78%_72%,#ED2226,transparent_48%),linear-gradient(140deg,#3a0f11,#0b0b0b)]">
                <span className="absolute top-[22%] left-[52%] size-16 rounded-full bg-dn-paper/90 shadow-[0_10px_30px_rgba(0,0,0,0.35)]" />
                <span className="absolute bottom-[16%] left-[14%] size-10 rotate-12 rounded-xl bg-white/15 ring-1 ring-white/30 backdrop-blur" />
                <span className="absolute right-3 bottom-3 left-3 rounded-xl bg-white/90 p-2.5 shadow-lg">
                  <span className={cn(bar, 'h-1.5 w-[60%] bg-dn-ink/70')} />
                  <span className={cn(bar, 'mt-1.5 h-1.5 w-[40%] bg-dn-ink/25')} />
                </span>
              </div>
            </Part>
          </div>

          <Part id="essentials" {...part} className="grid grid-cols-3 gap-3 bg-white p-2.5">
            {[Zap, ShieldCheck, Smartphone].map((Icon, i) => (
              <span key={i} className="rounded-xl bg-dn-paper p-3 ring-1 ring-dn-ink/[0.06]">
                <span className="grid size-7 place-items-center rounded-lg bg-dn-ink text-white">
                  <Icon className="size-3.5" />
                </span>
                <span className={cn(bar, 'mt-2.5 h-1.5 w-[80%] bg-dn-ink/30')} />
                <span className={cn(bar, 'mt-1.5 h-1.5 w-[55%] bg-dn-ink/15')} />
              </span>
            ))}
          </Part>
        </div>
      </div>

      <Part
        id="seo"
        {...part}
        className="absolute bottom-0 left-0 w-[min(300px,62%)] bg-white p-4 ring-1 ring-dn-ink/10 shadow-[0_30px_60px_-30px_rgba(11,11,11,0.45)] lg:-left-6"
      >
        <span className="flex items-center gap-2 rounded-full bg-dn-paper px-3 py-2 font-dn-mono text-[10.5px] text-dn-ink/60">
          <Search className="size-3.5 text-dn-ink/50" /> website design agency
        </span>
        <span className="mt-3 flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded-full bg-dn-red">
            <span className="size-1.5 rotate-45 bg-white" />
          </span>
          <span className="font-dn-mono text-[10px] text-dn-ink/55">your-website.com</span>
        </span>
        <span className={cn(bar, 'mt-2 h-2.5 w-[85%] bg-[#1a0dab]/75')} />
        <span className={cn(bar, 'mt-2 h-1.5 w-full bg-dn-ink/15')} />
        <span className={cn(bar, 'mt-1.5 h-1.5 w-[70%] bg-dn-ink/15')} />
      </Part>

      <Part
        id="ai"
        {...part}
        className="absolute top-0 right-0 w-[min(270px,58%)] bg-dn-ink p-4 text-dn-cream shadow-[0_30px_60px_-30px_rgba(11,11,11,0.6)] lg:-right-4"
      >
        <span className="flex items-center gap-2 font-dn-mono text-[10px] tracking-[0.08em] text-dn-cream/60 uppercase">
          <Sparkles className="size-3.5 text-[#ff8a8c]" /> AI answer
        </span>
        <span className={cn(bar, 'mt-3 h-1.5 w-full bg-dn-cream/25')} />
        <span className={cn(bar, 'mt-1.5 h-1.5 w-[92%] bg-dn-cream/25')} />
        <span className={cn(bar, 'mt-1.5 h-1.5 w-[64%] bg-dn-cream/25')} />
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-dn-red/20 px-2.5 py-1 font-dn-mono text-[9.5px] text-[#ff8a8c] ring-1 ring-dn-red/40">
          <Link2 className="size-3" /> your-website.com
        </span>
      </Part>
    </div>
  );
}
