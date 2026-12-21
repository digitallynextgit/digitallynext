import { Mail, MessageCircle, Phone, UserRound } from 'lucide-react';

const ACTIONS = [
  { label: 'Call', Icon: Phone },
  { label: 'Email', Icon: Mail },
  { label: 'Chat', Icon: MessageCircle },
];

/**
 * "One point of contact", as the thing a client actually sees: one named lead, available, on a
 * direct line (call, email or chat), with no ticket queue in between.
 */
export function LeadCard() {
  return (
    <div className="w-full rounded-2xl bg-dn-ink/90 p-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
      <div className="flex items-center gap-3">
        <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-dn-red to-[#7a0f12] shadow-[0_0_24px_rgba(237,34,38,0.45)]">
          <UserRound aria-hidden className="size-5 text-white" />
          <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full bg-[#22c55e] ring-2 ring-dn-ink" />
        </span>
        <div className="min-w-0">
          <p className="text-[14px] leading-tight font-semibold text-dn-cream">Your project lead</p>
          <p className="mt-1 font-dn-mono text-[9px] tracking-[0.1em] text-[#4ade80] uppercase">Available now</p>
        </div>
        <span className="ml-auto rounded-full bg-dn-red/15 px-2 py-1 font-dn-mono text-[8.5px] tracking-[0.1em] whitespace-nowrap text-[#ff8a8c] uppercase ring-1 ring-dn-red/30">
          Direct line
        </span>
      </div>

      <p className="mt-3.5 rounded-2xl rounded-tl-sm bg-white/[0.06] px-3.5 py-2.5 text-[12.5px] leading-snug text-dn-cream/85">
        Hi! I own your project, from kick-off to launch.
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {ACTIONS.map(({ label, Icon }) => (
          <span
            key={label}
            className="flex items-center justify-center gap-1.5 rounded-full bg-white/[0.05] py-1.5 text-[11px] text-dn-cream/75 ring-1 ring-white/10"
          >
            <Icon aria-hidden className="size-3.5 text-[#ff8a8c]" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
