'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarDays } from 'lucide-react';
import { CONTACT_HREF } from '@/config/site';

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

  useEffect(() => {
    const onScroll = () => {
      // Looked up on every scroll: the shell outlives page changes, and each page brings its own CTA.
      const finalCta = document.getElementById(FINAL_CTA_ID);
      const pastHero = window.scrollY > window.innerHeight * 0.45;
      const beforeFinalCta = !finalCta || finalCta.getBoundingClientRect().top > window.innerHeight - 96;
      setVisible(pastHero && beforeFinalCta);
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
            href={CONTACT_HREF}
            className="flex h-12 items-center gap-2 rounded-full bg-dn-red px-6 text-[15px] font-medium text-white shadow-[0_18px_40px_-12px_rgba(237,34,38,0.75)] ring-1 ring-white/15 transition-colors hover:bg-dn-red-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <CalendarDays className="size-4" aria-hidden />
            Book a Call
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
