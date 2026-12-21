'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { COUNTRIES, CUSTOM_SERVICE, ENTITY_TYPES, SERVICE_BY_SLUG, SERVICE_OPTIONS } from '../constants';
import { BlankSelect } from './blank-select';
import styles from './contact-form.module.css';

type Status =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'sent'; name: string }
  | { state: 'error'; message: string };

/**
 * The enquiry form, written as a sentence to complete: "Hi, I'm …, a … based in …". It sends the
 * live form's fields to the same endpoint (/api/contact) as form data. Name, phone and "Are you a"
 * are required and checked by the browser; a blank left empty turns its underline red once the
 * visitor has tried to send. Status shows in place: an error line above the button, or a thank-you
 * that replaces the form.
 */
export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const ids = useId();
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const [services, setServices] = useState<string[]>([]);
  const [custom, setCustom] = useState(false);

  // Arriving from a service page's "Book a Call" (`?service=<slug>`), that service starts ticked.
  // Read once on mount rather than through useSearchParams, which would need a Suspense boundary.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service');
    const name = slug ? SERVICE_BY_SLUG[slug] : undefined;
    if (name) setServices([name]);
  }, []);

  const toggleService = (service: string) =>
    setServices((current) =>
      current.includes(service) ? current.filter((s) => s !== service) : [...current, service]
    );

  const reset = () => {
    formRef.current?.reset();
    setServices([]);
    setCustom(false);
    setStatus({ state: 'idle' });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.state === 'sending') return;

    const data = new FormData(event.currentTarget);
    data.delete('services');
    services.forEach((service) => data.append('services', service));
    if (custom) data.append('services', CUSTOM_SERVICE);
    else data.delete('customServiceNote');

    setStatus({ state: 'sending' });
    try {
      const response = await fetch('/api/contact', { method: 'POST', body: data });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setStatus({ state: 'error', message: result.error || 'We couldn’t send your message. Please try again.' });
        return;
      }
      setStatus({
        state: 'sent',
        name:
          String(data.get('name') ?? '')
            .trim()
            .split(/\s+/)[0] ?? '',
      });
    } catch {
      setStatus({
        state: 'error',
        message: 'We couldn’t send your message. Please check your connection and try again.',
      });
    }
  };

  if (status.state === 'sent') {
    return (
      <div className={styles.done} role="status">
        <p className={cn('font-dn-display font-semibold', styles.doneTitle)}>
          Thank you{status.name ? `, ${status.name}` : ''}
          <span className="font-dn-serif font-normal text-dn-red italic">.</span>
        </p>
        <p className={styles.doneBody}>Your message is with us. We typically respond within 2 business days.</p>
        <button type="button" className={styles.again} onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  const sending = status.state === 'sending';

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit}>
      <div className={cn('font-dn-display font-medium', styles.sentence)}>
        <p>
          Hi, I’m{' '}
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-label="Your name (required)"
            placeholder="your name"
            className={cn(styles.blank, styles.blankWide)}
          />
          , a{' '}
          <BlankSelect
            name="entityType"
            label="Are you a (required)"
            placeholder="choose one"
            options={ENTITY_TYPES}
            required
          />{' '}
          based in{' '}
          <input
            name="city"
            type="text"
            autoComplete="address-level2"
            aria-label="City"
            placeholder="city"
            className={styles.blank}
          />
          , <BlankSelect name="country" label="Country" placeholder="country" options={COUNTRIES} />.
        </p>

        <p id={`${ids}-services`}>
          I’d like to talk about <span className={styles.strong}>…</span>
        </p>
        <div role="group" aria-labelledby={`${ids}-services`} className={styles.choices}>
          {SERVICE_OPTIONS.map((service) => (
            <button
              key={service}
              type="button"
              aria-pressed={services.includes(service)}
              className={styles.chip}
              onClick={() => toggleService(service)}
            >
              <span aria-hidden className={styles.tick}>
                <Check strokeWidth={3} />
              </span>
              {service}
            </button>
          ))}
          <button type="button" aria-pressed={custom} className={styles.chip} onClick={() => setCustom((on) => !on)}>
            <span aria-hidden className={styles.tick}>
              <Check strokeWidth={3} />
            </span>
            Something custom
          </button>
        </div>

        {custom && (
          <textarea
            name="customServiceNote"
            maxLength={500}
            aria-label="Describe your custom requirement"
            placeholder="Tell us what you have in mind, e.g. Performance and AI combined for my brand"
            className={cn(styles.area, styles.areaCustom)}
          />
        )}

        <p className={styles.later}>
          You can reach me on{' '}
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            aria-label="Phone (required)"
            placeholder="+91 00000 00000"
            className={cn(styles.blank, styles.blankWide)}
          />{' '}
          or on LinkedIn at{' '}
          <input
            name="linkedIn"
            type="url"
            aria-label="LinkedIn profile"
            placeholder="linkedin.com/in/you"
            className={cn(styles.blank, styles.blankWide)}
          />
          .
        </p>

        <p id={`${ids}-message`} className={styles.later}>
          Here’s what I have in mind:
        </p>
        <textarea
          name="message"
          maxLength={2000}
          aria-labelledby={`${ids}-message`}
          placeholder="your project, goals and timeline…"
          className={styles.area}
        />
      </div>

      {status.state === 'error' && (
        <p role="alert" className={styles.error}>
          {status.message}
        </p>
      )}

      <div className={styles.footer}>
        <p className={styles.note}>Only your name, who you are and a phone number are required.</p>
        <button type="submit" disabled={sending} className={styles.submit}>
          {sending ? 'Sending…' : 'Send message'}
          <span className={styles.submitIcon}>
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </button>
      </div>
    </form>
  );
}
