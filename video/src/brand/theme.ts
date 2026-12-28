// Prosperity Market Academy brand, as used on the website (css/academy.css).
import { staticFile, delayRender, continueRender } from 'remotion';

export const C = {
  black: '#101010',
  panel: '#161616',
  panelEdge: 'rgba(245,240,230,0.08)',
  grid: 'rgba(245,240,230,0.07)',
  emerald: '#005C45',
  /** Brighter emerald for lines and up candles on the dark background. */
  emeraldBright: '#2BB88A',
  gold: '#D4AF37',
  goldSoft: 'rgba(212,175,55,0.16)',
  cream: '#F5F0E6',
  muted: 'rgba(245,240,230,0.62)',
  faint: 'rgba(245,240,230,0.35)',
  white: '#FFFFFF',
  /** Down candles and bearish labels. Paired with shape (solid bodies) and text, never colour alone. */
  copper: '#D9734E',
  copperSoft: 'rgba(217,115,78,0.18)',
  emeraldSoft: 'rgba(43,184,138,0.16)',
};

// Fonts are bundled in public/fonts (SIL Open Font License), so renders need no network and
// look the same on every machine.
export const serif = '"Playfair Display", Georgia, serif';
export const sans = 'Inter, "Helvetica Neue", Arial, sans-serif';
if (typeof document !== 'undefined') {
  for (const [family, file] of [['Playfair Display', 'fonts/PlayfairDisplay-latin.woff2'], ['Inter', 'fonts/Inter-latin.woff2']]) {
    const handle = delayRender(`Loading ${family}`);
    const face = new FontFace(family, `url(${staticFile(file)}) format('woff2')`, { weight: '100 900' });
    face.load().then(() => { (document.fonts as unknown as Set<FontFace>).add(face); continueRender(handle); }, err => { console.error(err); continueRender(handle); });
  }
}

export const TAGLINE = ['Commit.', 'Learn.', 'Grow.', 'Prosper.'];
