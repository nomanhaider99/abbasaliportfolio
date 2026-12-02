import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Token names are kept from the original palette: `cream` = background (white),
        // `blueberry` = primary brand colour (orange-red).
        cream: '#FFFFFF',
        blueberry: '#FC3F1A',
        // Third palette colour: black, used for text and the big dark sections.
        ink: '#0A0A0A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Arial', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', '"Arial Narrow"', 'Arial', 'sans-serif'],
      },
      fontSize: {
        mega: ['clamp(3rem, 12vw, 14rem)', { lineHeight: '0.85', letterSpacing: '-0.02em' }],
        huge: ['clamp(2.5rem, 8vw, 9rem)', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        big: ['clamp(1.75rem, 4vw, 4rem)', { lineHeight: '1', letterSpacing: '-0.01em' }],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        spin_slow: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'spin-slow': 'spin_slow 18s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
