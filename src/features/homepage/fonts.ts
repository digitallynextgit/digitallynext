import { Geist_Mono, Instrument_Serif, Stack_Sans_Headline } from 'next/font/google';

export const displayFont = Stack_Sans_Headline({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-stack-headline',
  display: 'swap',
});

export const serifFont = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export const monoFont = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const homepageFontVariables = `${displayFont.variable} ${serifFont.variable} ${monoFont.variable}`;
