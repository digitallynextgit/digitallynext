import { CircleCheck, FileText, Sparkles, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import styles from './services.module.css';

const ICONS = [FileText, Sparkles, UserCheck, CircleCheck];

/**
 * A coded diagram of an AI-assisted workflow with a person in the loop. Clearly labelled as an
 * illustration: it shows how DN works, not a client's results.
 */
export function WorkflowCard({
  steps,
  tag = 'Illustrative workflow',
  className,
}: {
  /** Four steps: input, AI assistance, human review, output. */
  steps: [string, string, string, string];
  tag?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-[18px] bg-dn-ink p-4 text-dn-cream shadow-[0_30px_60px_-24px_rgba(11,11,11,0.7)] ring-1 ring-white/10 sm:rounded-[22px] sm:p-5',
        className
      )}
    >
      <p className="flex items-center gap-2 font-dn-mono text-[9px] tracking-[0.1em] text-dn-cream/65 uppercase sm:text-[10px]">
        <span aria-hidden className="size-1.5 rounded-full bg-dn-red" />
        {tag}
      </p>
      <ol className="relative mt-3 grid gap-2.5 sm:mt-4 sm:gap-3">
        {/* The line the work travels down, and a pulse of light running along it. */}
        <span aria-hidden className="absolute top-4 bottom-4 left-[15px] w-px overflow-hidden bg-white/15">
          <span
            className={cn(
              'absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-dn-red to-transparent',
              styles.flow
            )}
          />
        </span>
        {steps.map((step, i) => {
          const Icon = ICONS[i] ?? FileText;
          const review = i === 2;
          return (
            <li key={step} className="relative flex items-center gap-3">
              <span
                aria-hidden
                className={cn(
                  'grid size-[31px] shrink-0 place-items-center rounded-full ring-1',
                  review ? 'bg-dn-red text-white ring-dn-red' : 'bg-dn-ink-2 text-dn-cream/80 ring-white/15'
                )}
              >
                <Icon className="size-3.5" strokeWidth={2} />
              </span>
              <span className="text-[13px] leading-tight font-medium sm:text-[14px]">{step}</span>
              {review && (
                <span className="ml-auto hidden rounded-full border border-dn-red/50 px-2 py-0.5 font-dn-mono text-[9px] tracking-[0.1em] text-dn-red uppercase sm:inline">
                  Approval
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
