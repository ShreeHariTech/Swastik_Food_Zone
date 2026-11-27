/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        ink: '#080808', // primary black
        paper: '#FAFAF7', // light background
        body: '#171717', // text
        gold: { DEFAULT: '#F5C400', soft: '#FFF4C2', deep: '#D9AD00' },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      maxWidth: { site: '1320px' },
      boxShadow: {
        soft: '0 1px 2px rgba(8,8,8,.04), 0 12px 32px -12px rgba(8,8,8,.12)',
        lift: '0 2px 4px rgba(8,8,8,.05), 0 24px 48px -16px rgba(8,8,8,.22)',
      },
      transitionTimingFunction: { premium: 'cubic-bezier(.22,1,.36,1)' },
    },
  },
  plugins: [],
};
