'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import styles from './contact-form.module.css';

/**
 * A blank in the sentence that opens a list: the site's own dropdown in place of the browser's,
 * whose list took the sentence's large type on a white sheet. It follows the listbox pattern
 * (arrow keys, Home, End, a letter to jump, Enter or Space to choose, Escape to close) and sends
 * its answer in a field of the same name, which the browser checks when an answer is required.
 */
export function BlankSelect({
  name,
  label,
  placeholder,
  options,
  required = false,
}: {
  name: string;
  /** What the blank asks, for screen readers. */
  label: string;
  placeholder: string;
  options: readonly string[];
  required?: boolean;
}) {
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [invalid, setInvalid] = useState(false);
  // Near the right edge of a phone the list opens leftwards so it stays on the screen.
  const [alignEnd, setAlignEnd] = useState(false);

  const current = options.indexOf(value);

  const show = (at: number) => {
    const box = buttonRef.current?.getBoundingClientRect();
    if (box) setAlignEnd(box.left + 280 > window.innerWidth);
    setActive(at);
    setOpen(true);
  };

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  };

  const choose = (i: number) => {
    const option = options[i];
    if (option === undefined) return;
    setValue(option);
    setInvalid(false);
    close();
  };

  // The list takes focus as it opens; a press anywhere else closes it.
  useEffect(() => {
    if (!open) return;
    listRef.current?.focus({ preventScroll: true });
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!listRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // Keep the active option in view in a long list.
  useEffect(() => {
    if (open) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active, id]);

  const onButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    show(current >= 0 ? current : event.key === 'ArrowUp' ? options.length - 1 : 0);
  };

  const onListKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };
    const move = moves[event.key];
    if (move !== undefined) {
      event.preventDefault();
      setActive(move);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(active);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      setOpen(false);
    } else if (event.key.length === 1 && /\S/.test(event.key)) {
      // A letter jumps to the next option starting with it.
      const letter = event.key.toLowerCase();
      const starts = (option: string) => option.toLowerCase().startsWith(letter);
      const next = options.findIndex((option, i) => i > active && starts(option));
      const at = next >= 0 ? next : options.findIndex(starts);
      if (at >= 0) setActive(at);
    }
  };

  return (
    <span className={styles.pick}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-required={required || undefined}
        aria-invalid={invalid || undefined}
        data-empty={value ? undefined : ''}
        className={cn(styles.blank, styles.blankSelect)}
        onClick={() => (open ? close(false) : show(current >= 0 ? current : 0))}
        onKeyDown={onButtonKeyDown}
      >
        <span id={`${id}-label`} className="sr-only">
          {label}
        </span>
        <span id={`${id}-value`}>{value || placeholder}</span>
        <ChevronDown aria-hidden className={cn(styles.pickIcon, open && styles.pickIconOpen)} strokeWidth={2.5} />
      </button>

      {/* The answer the form sends. Not focusable; the browser's required check runs on it. */}
      <input
        tabIndex={-1}
        aria-hidden
        name={name}
        value={value}
        required={required}
        onChange={() => undefined}
        onInvalid={(event) => {
          // The blank turns red instead of the browser's bubble pointing at a hidden field.
          event.preventDefault();
          setInvalid(true);
        }}
        className={styles.pickField}
      />

      {open && (
        // Spans, not a list: the blank sits inside the sentence's paragraph, which can't hold one.
        <span
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={`${id}-${active}`}
          onKeyDown={onListKeyDown}
          // Lenis would otherwise take the wheel from a list taller than its box.
          data-lenis-prevent
          className={cn(styles.pickList, alignEnd && styles.pickListEnd)}
        >
          {options.map((option, i) => (
            <span
              key={option}
              id={`${id}-${i}`}
              role="option"
              aria-selected={option === value}
              data-active={i === active ? '' : undefined}
              className={styles.pickOption}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
            >
              {option}
              <Check aria-hidden className={styles.pickCheck} strokeWidth={3} />
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
