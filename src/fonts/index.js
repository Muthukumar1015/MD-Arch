import { Playfair_Display, Montserrat, Cormorant_Garamond } from 'next/font/google';

// Primary Display Font - Elegant serif for headings
export const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

// Secondary Font - Clean sans-serif for body text
export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

// Accent Font - For special elements
export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

// Font configuration object
export const fontConfig = {
  heading: playfair,
  body: montserrat,
  accent: cormorant,
};

// CSS variable names for use in stylesheets
export const fontVariables = {
  heading: 'var(--font-playfair)',
  body: 'var(--font-montserrat)',
  accent: 'var(--font-cormorant)',
};
