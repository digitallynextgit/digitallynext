'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarDays } from 'lucide-react';
import { bookCallHref, CONTACT_HREF, SERVICES } from '@/config/site';
import { cn } from '@/lib/utils';

/** Id of the closing CTA section; the pill steps aside once it scrolls into view. */
const FINAL_CTA_ID = 'talk';

/**
 * Persistent "Book a Call" pill, fixed bottom-centre (brief §01). It waits until the visitor
 * scrolls past the top of the hero so it never covers the planet on first view, and hides again
 * when the final CTA (and the footer after it) arrives, where it would duplicate the same
 * actions and cover their contact links.
 */
export function FloatingCta() {
  const [visible, setVisible] = useState(false);
  // Over a red section (marked `data-on-red`) the red pill would vanish, so it turns ink there.
  const [onRed, setOnRed] = useState(false);
  // On a service's page, the form opens with that service already ticked.
  const pathname = usePathname();
  const service = SERVICES.find((s) => s.href === pathname);
  const href = service ? bookCallHref(service.slug) : CONTACT_HREF;

  useEffect(() => {
    const onScroll = () => {
      // Looked up on every scroll: the shell outlives page changes, and each page brings its own CTA.
      const finalCta = document.getElementById(FINAL_CTA_ID);
      const pastHero = window.scrollY > window.innerHeight * 0.45;
      const beforeFinalCta = !finalCta || finalCta.getBoundingClientRect().top > window.innerHeight - 96;
      setVisible(pastHero && beforeFinalCta);
      const below = document.elementsFromPoint(window.innerWidth / 2, window.innerHeight - 40);
      setOnRed(below.some((el) => el.closest('[data-on-red]')));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 flex justify-center sm:bottom-6"
        >
          <Link
            href={href}
            className={cn(
              'flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium text-white ring-1 ring-white/15 transition-[background-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
              onRed
                ? 'bg-dn-ink shadow-[0_18px_40px_-12px_rgba(11,11,11,0.6)] hover:bg-dn-ink-2'
                : 'bg-dn-red shadow-[0_18px_40px_-12px_rgba(237,34,38,0.75)] hover:bg-dn-red-deep'
            )}
          >
            <CalendarDays className="size-4" aria-hidden />
            Book a Call
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
