'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SEARCH_PER_TOPIC } from '../constants';
import type { BlogPostSummary } from '../types';

const EASE = [0.16, 1, 0.3, 1] as const;
const UNTAGGED = '__untagged__';

type Item = { id: string; title: string; excerpt: string; topic: string; topicId: string; href: string };

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-white/15 bg-white/[0.06] px-1 font-dn-mono text-[10px] text-dn-cream/70">
      {children}
    </kbd>
  );
}

/**
 * The live /blog search, in the redesign's dark panel: a field-like trigger (or ⌘K / Ctrl+K) opens
 * a palette that searches titles, excerpts and topics, grouped by topic, with keyboard navigation.
 */
export function BlogSearch({ posts, onSelect }: { posts: BlogPostSummary[]; onSelect: (href: string) => void }) {
  const reactId = useId();
  const listboxId = `${reactId}-listbox`;
  const titleId = `${reactId}-title`;
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMac(/mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent));
  }, []);

  const items = useMemo<Item[]>(
    () =>
      posts.map((post) => ({
        id: post.id,
        title: post.title,
        excerpt: post.excerpt ?? '',
        topic: post.topics[0]?.title ?? 'More',
        topicId: post.topics[0]?.id ?? UNTAGGED,
        href: post.href,
      })),
    [posts]
  );

  const q = query.trim().toLowerCase();
  const matches = useMemo(
    () => (q ? items.filter((item) => `${item.title} ${item.excerpt} ${item.topic}`.toLowerCase().includes(q)) : items),
    [items, q]
  );

  // Grouped by each post's first topic, in the order topics first appear, a few posts each.
  const groups = useMemo(() => {
    const byTopic = new Map<string, { topic: string; items: Item[] }>();
    for (const item of matches) {
      const group = byTopic.get(item.topicId) ?? { topic: item.topic, items: [] };
      group.items.push(item);
      byTopic.set(item.topicId, group);
    }
    return [...byTopic.entries()].map(([id, group]) => ({
      id,
      topic: group.topic,
      total: group.items.length,
      items: group.items.slice(0, SEARCH_PER_TOPIC),
    }));
  }, [matches]);
  const flat = useMemo(() => groups.flatMap((group) => group.items), [groups]);

  const show = useCallback(() => {
    lastFocused.current = document.activeElement as HTMLElement;
    setActive(0);
    setOpen(true);
  }, []);
  const hide = useCallback(() => {
    setOpen(false);
    setQuery('');
    window.setTimeout(() => lastFocused.current?.focus(), 0);
  }, []);

  // ⌘K / Ctrl+K toggles the palette from anywhere on the page.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (open) hide();
        else show();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, show, hide]);

  // While open: lock the page, focus the field, close on Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    const focus = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        hide();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = previous;
      window.clearTimeout(focus);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, hide]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const choose = (item: Item) => {
    hide();
    onSelect(item.href);
  };

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!flat.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % flat.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i - 1 + flat.length) % flat.length);
    } else if (e.key === 'Enter' && flat[active]) {
      e.preventDefault();
      choose(flat[active]);
    }
  };

  const highlight = (text: string) => {
    const at = q ? text.toLowerCase().indexOf(q) : -1;
    if (at === -1) return text;
    return (
      <>
        {text.slice(0, at)}
        <mark className="rounded-[3px] bg-dn-red/30 px-0.5 text-dn-cream">{text.slice(at, at + q.length)}</mark>
        {text.slice(at + q.length)}
      </>
    );
  };

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="group flex h-12 w-full items-center gap-3 rounded-full border border-white/[0.12] bg-[#121111]/80 pr-2 pl-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl text-left transition-colors hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dn-red"
      >
        <Search className="size-4 shrink-0 text-dn-cream/45" aria-hidden />
        <span className="flex-1 truncate text-[15px] text-dn-cream/40">Search blogs by title, excerpt, or tag…</span>
        <kbd className="hidden h-8 shrink-0 items-center gap-1 rounded-full bg-white/[0.06] px-3 font-dn-mono text-[11px] text-dn-cream/55 sm:inline-flex">
          {isMac ? '⌘' : 'Ctrl'} K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            // Lenis leaves wheel scrolling inside the palette to the browser.
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[12vh]"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Close search"
              onClick={hide}
              className="absolute inset-0 cursor-default bg-black/70"
            />

            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.26, ease: EASE }}
              className="relative flex max-h-[min(70vh,640px)] w-full max-w-2xl flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#121111] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.75)]"
            >
              <h2 id={titleId} className="sr-only">
                Search blog posts
              </h2>

              <div className="flex shrink-0 items-center gap-3 border-b border-white/[0.08] px-5 py-4">
                <Search className="size-[18px] shrink-0 text-dn-cream/50" aria-hidden />
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="search"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Search blogs by title, excerpt, or tag…"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={listboxId}
                  aria-autocomplete="list"
                  aria-activedescendant={flat[active] ? `${listboxId}-${flat[active].id}` : undefined}
                  aria-label="Search blog posts"
                  className="min-w-0 flex-1 bg-transparent text-base text-dn-cream outline-none placeholder:text-dn-cream/35"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="grid size-7 shrink-0 place-items-center rounded-full text-dn-cream/50 transition-colors hover:bg-white/10 hover:text-dn-cream"
                  >
                    <X className="size-3.5" aria-hidden />
                  </button>
                )}
                <button
                  type="button"
                  onClick={hide}
                  aria-label="Close search"
                  className="shrink-0 rounded-md transition-opacity hover:opacity-80"
                >
                  <Kbd>esc</Kbd>
                </button>
              </div>

              <div
                ref={listRef}
                id={listboxId}
                role="listbox"
                aria-label="Blog posts grouped by tag"
                className="min-h-0 flex-1 overflow-y-auto p-2"
              >
                {matches.length === 0 ? (
                  <p className="px-4 py-14 text-center text-[15px] text-dn-cream/55">
                    {q ? <>No blogs match “{query.trim()}”. Try a different keyword.</> : 'No blogs available.'}
                  </p>
                ) : (
                  groups.map((group) => (
                    <div key={group.id} className="pb-1">
                      <div className="flex items-center justify-between px-3 pt-3 pb-1.5 font-dn-mono text-[10px] tracking-[0.08em] uppercase">
                        <span className="text-dn-red">{group.topic}</span>
                        <span className="text-dn-cream/40">
                          {group.total > group.items.length
                            ? `showing ${group.items.length} of ${group.total}`
                            : `${group.total} ${group.total === 1 ? 'blog' : 'blogs'}`}
                        </span>
                      </div>
                      <ul>
                        {group.items.map((item) => {
                          const index = flat.indexOf(item);
                          const selected = index === active;
                          return (
                            <li key={item.id}>
                              <button
                                id={`${listboxId}-${item.id}`}
                                role="option"
                                type="button"
                                data-idx={index}
                                aria-selected={selected}
                                onMouseDown={(e) => e.preventDefault()}
                                onMouseEnter={() => setActive(index)}
                                onClick={() => choose(item)}
                                className={cn(
                                  'flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-left transition-colors',
                                  selected ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]'
                                )}
                              >
                                <span
                                  className={cn(
                                    'grid size-7 shrink-0 place-items-center rounded-full transition-colors',
                                    selected ? 'bg-dn-red text-white' : 'bg-white/[0.06] text-dn-cream/50'
                                  )}
                                >
                                  <ArrowRight className="size-3.5" aria-hidden />
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col">
                                  <span className="truncate text-[15px] leading-snug font-medium text-dn-cream">
                                    {highlight(item.title)}
                                  </span>
                                  {item.excerpt && (
                                    <span className="truncate text-[12px] leading-snug text-dn-cream/45">
                                      {highlight(item.excerpt)}
                                    </span>
                                  )}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              <div className="flex shrink-0 items-center justify-between border-t border-white/[0.08] px-5 py-3 text-[12px] text-dn-cream/50">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Kbd>
                      <CornerDownLeft className="size-2.5" aria-hidden />
                    </Kbd>
                    Open blog
                  </span>
                  <span className="hidden items-center gap-1.5 sm:inline-flex">
                    <Kbd>↑↓</Kbd>
                    Navigate
                  </span>
                  <span className="hidden items-center gap-1.5 sm:inline-flex">
                    <Kbd>esc</Kbd>
                    Close
                  </span>
                </div>
                <span className="font-dn-mono tabular-nums">
                  {matches.length === 0 ? '0 results' : `${flat.length} of ${matches.length}`}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
