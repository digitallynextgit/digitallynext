'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Building2, ChevronDown, Mail, Menu, Users, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { COMPANY_LINKS, CONTACT, CONTACT_HREF, NAV_ITEMS, SERVICES } from '../constants';
import type { NavItem } from '../types';
import { PillLink } from './ui/primitives';

type MenuKey = NonNullable<NavItem['menu']>;

const EASE = [0.16, 1, 0.3, 1] as const;
const COMPANY_ICONS: Record<string, typeof Building2> = { About: Building2, Careers: Users, Contact: Mail };

/** The full logo, the same red-and-white mark the footer uses. */
function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/logo1-white.webp"
      alt="Digitally Next — Think. Act. Disrupt."
      width={1512}
      height={321}
      sizes="(min-width: 640px) 170px, 142px"
      priority={priority}
      className={cn('w-auto', className)}
    />
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<MenuKey | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const showPanel = (key: MenuKey) => {
    window.clearTimeout(closeTimer.current);
    setOpenPanel(key);
  };
  // A short delay lets the pointer cross from the trigger into the panel without it closing.
  const hidePanelSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenPanel(null), 140);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!openPanel) return;
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenPanel(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenPanel(null);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [openPanel]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  // The soft pill follows the pointer. With no pointer over the menu, it marks the open dropdown.
  const pillOn = hovered ?? NAV_ITEMS.find((item) => item.menu && item.menu === openPanel)?.label ?? null;

  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-[1344px] sm:inset-x-6 sm:top-6">
      <div
        className={cn(
          'flex h-[60px] items-center justify-between rounded-full border border-dn-cream/10 pr-2 pl-5 backdrop-blur-xl transition-[background-color,box-shadow] duration-500 sm:h-[68px] sm:pl-7',
          scrolled ? 'bg-dn-ink-2/85 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]' : 'bg-dn-ink-2/60'
        )}
      >
        <Link href="/homepage" aria-label="Digitally Next — home" className="shrink-0">
          <Logo priority className="h-[30px] sm:h-9" />
        </Link>

        <nav ref={navRef} aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1" onPointerLeave={() => setHovered(null)}>
            {NAV_ITEMS.map((item) => {
              const key = item.menu;
              const isOpen = key !== undefined && openPanel === key;
              const itemClass =
                'relative flex h-11 items-center gap-1.5 rounded-full px-4 text-[15px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dn-red xl:px-5';
              const pill = pillOn === item.label && (
                <motion.span
                  layoutId="dn-nav-pill"
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-full bg-dn-cream/[0.08]"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              );

              if (!key) {
                return (
                  <li key={item.label} className="relative isolate" onPointerEnter={() => setHovered(item.label)}>
                    <Link
                      href={item.href}
                      className={cn(itemClass, 'text-dn-cream/70 hover:text-dn-cream')}
                      onFocus={() => setOpenPanel(null)}
                    >
                      {pill}
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={item.label}
                  // The Services panel centres under the whole header, so only Company anchors to its item.
                  className={cn('isolate', key === 'company' && 'relative')}
                  onPointerEnter={(e) => {
                    setHovered(item.label);
                    if (e.pointerType === 'mouse') showPanel(key);
                  }}
                  onPointerLeave={(e) => e.pointerType === 'mouse' && hidePanelSoon()}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`dn-menu-${key}`}
                    onClick={() => (isOpen ? setOpenPanel(null) : showPanel(key))}
                    className={cn(itemClass, isOpen ? 'text-dn-cream' : 'text-dn-cream/70 hover:text-dn-cream')}
                  >
                    {pill}
                    {item.label}
                    <ChevronDown
                      className={cn('size-3.5 transition-transform duration-300', isOpen && 'rotate-180')}
                      aria-hidden
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      // The top padding is a bridge: the pointer stays inside the item on its way down.
                      <div
                        id={`dn-menu-${key}`}
                        className={cn(
                          'absolute top-full z-10',
                          key === 'services' ? 'left-1/2 -translate-x-1/2 pt-3' : '-right-3 pt-[18px]'
                        )}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.28, ease: EASE }}
                          className={cn(
                            'rounded-[26px] border border-white/10 bg-[#121111] p-2.5 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.75)]',
                            key === 'services' ? 'origin-top' : 'origin-top-right'
                          )}
                        >
                          {key === 'services' ? (
                            <ServicesPanel onNavigate={() => setOpenPanel(null)} />
                          ) : (
                            <CompanyPanel onNavigate={() => setOpenPanel(null)} />
                          )}
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <PillLink href={CONTACT_HREF} size="sm" className="hidden h-11 px-5 sm:inline-flex sm:h-[52px] sm:px-6">
            Let’s Talk Growth
          </PillLink>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="grid size-11 place-items-center rounded-full bg-dn-cream/10 text-dn-cream lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <AnimatePresence>{menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}</AnimatePresence>
    </header>
  );
}

/** The five services as cards in one row: each glass icon stands on a lit stage that brightens on hover. */
function ServicesPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <ul className="grid w-[min(1320px,calc(100vw-48px))] grid-cols-5 gap-2">
      {SERVICES.map((service) => (
        <li key={service.name}>
          <Link
            href={service.href}
            onClick={onNavigate}
            className="group flex h-full flex-col rounded-[20px] p-2.5 pb-4 transition-colors duration-300 hover:bg-white/[0.04] focus-visible:bg-white/[0.04] focus-visible:outline-none"
          >
            <span className="relative grid aspect-[5/4] place-items-center overflow-hidden rounded-[16px] bg-[radial-gradient(circle_at_50%_78%,rgba(237,34,38,0.3),rgba(255,255,255,0.025)_68%)] ring-1 ring-white/[0.08] transition-[box-shadow] duration-300 ring-inset group-hover:ring-dn-red/40">
              {/* A brighter glow fades in on hover; only its opacity animates. */}
              <span
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_78%,rgba(237,34,38,0.55),transparent_62%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <Image
                src={service.icon.src}
                alt=""
                width={service.icon.width}
                height={service.icon.height}
                sizes="160px"
                className="relative h-[58%] w-auto max-w-[72%] object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.06]"
              />
              <span
                aria-hidden
                className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-white/[0.06] text-dn-cream/60 transition-colors duration-300 group-hover:bg-dn-red group-hover:text-white"
              >
                <ArrowUpRight className="size-3.5" aria-hidden />
              </span>
            </span>
            <span className="mt-4 block px-1.5 text-[15px] leading-snug font-semibold text-dn-cream">
              {service.name}
            </span>
            <span className="mt-1.5 block px-1.5 text-[13px] leading-snug text-dn-cream/50">{service.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function CompanyPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <ul className="grid w-[300px] gap-1">
      {COMPANY_LINKS.map((link) => {
        const Icon = COMPANY_ICONS[link.label] ?? Building2;
        return (
          <li key={link.label}>
            <PanelLink
              href={link.href}
              onNavigate={onNavigate}
              label={link.label}
              description={link.description}
              compact
              visual={<Icon className="size-[18px] text-dn-cream/80" strokeWidth={1.75} aria-hidden />}
            />
          </li>
        );
      })}
    </ul>
  );
}

function PanelLink({
  href,
  label,
  description,
  visual,
  compact,
  onNavigate,
}: {
  href: string;
  label: string;
  description?: string;
  visual: ReactNode;
  compact?: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="group flex items-center gap-4 rounded-[18px] p-3 transition-colors duration-200 hover:bg-white/[0.05] focus-visible:bg-white/[0.05] focus-visible:outline-none"
    >
      <span
        className={cn(
          'grid shrink-0 place-items-center rounded-[14px] bg-[radial-gradient(circle_at_50%_65%,rgba(237,34,38,0.32),rgba(255,255,255,0.03)_72%)] ring-1 ring-white/10 transition-colors duration-300 ring-inset group-hover:ring-dn-red/50',
          compact ? 'size-11' : 'size-[52px]'
        )}
      >
        {visual}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium text-dn-cream">{label}</span>
        {description && <span className="mt-0.5 block text-[13px] leading-snug text-dn-cream/50">{description}</span>}
      </span>
      <ArrowUpRight
        className="size-4 shrink-0 text-dn-cream/0 transition-colors duration-200 group-hover:text-dn-red"
        aria-hidden
      />
    </Link>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<MenuKey | null>(null);
  const groups: Record<MenuKey, NavItem[]> = {
    services: SERVICES.map((service) => ({ label: service.name, href: service.href })),
    company: COMPANY_LINKS,
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex flex-col bg-dn-ink px-6 pt-6 pb-10 lg:hidden"
    >
      <div className="flex items-center justify-between">
        <Logo className="h-8" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid size-11 place-items-center rounded-full bg-dn-cream/10 text-dn-cream"
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>

      <nav aria-label="Mobile" className="mt-10 flex-1 overflow-y-auto">
        <ul className="divide-y divide-dn-cream/10">
          {NAV_ITEMS.map((item, i) => {
            const key = item.menu;
            return (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i + 0.1, duration: 0.4 }}
              >
                {key ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={expanded === key}
                      onClick={() => setExpanded((open) => (open === key ? null : key))}
                      className="flex w-full items-center justify-between py-4 font-dn-display text-[32px] font-semibold tracking-[-0.02em] text-dn-cream"
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          'size-6 text-dn-cream/60 transition-transform duration-300',
                          expanded === key && 'rotate-180'
                        )}
                        aria-hidden
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded === key && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="overflow-hidden"
                        >
                          {groups[key].map((child) => (
                            <li key={child.label}>
                              <Link
                                href={child.href}
                                onClick={onClose}
                                className="flex items-center justify-between py-2.5 pl-1 text-[18px] text-dn-cream/70 transition-colors hover:text-dn-cream"
                              >
                                {child.label}
                                <ArrowUpRight className="size-4 text-dn-red" aria-hidden />
                              </Link>
                            </li>
                          ))}
                          <li aria-hidden className="h-3" />
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block py-4 font-dn-display text-[32px] font-semibold tracking-[-0.02em] text-dn-cream"
                  >
                    {item.label}
                  </Link>
                )}
              </motion.li>
            );
          })}
        </ul>
      </nav>

      <div className="space-y-4 pt-6">
        <PillLink href={CONTACT_HREF} className="w-full" onClick={onClose}>
          Let’s Talk Growth
        </PillLink>
        <p className="text-center text-[13px] text-dn-cream/50">
          {CONTACT.email} · {CONTACT.phone}
        </p>
      </div>
    </motion.div>
  );
}
