/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        cream: '#F3EFE5',
        sand: '#D9D0BE',
        forest: { DEFAULT: '#354B3A', deep: '#1B3025', ink: '#243B2F' },
        gold: { DEFAULT: '#B49A62', deep: '#A98A47' },
        ink: '#292B27',
        sage: '#8A9585',
      },
      fontFamily: {
        script: ['"Instrument Serif"', 'serif'],
        display: ['Fraunces', 'serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        tight: ['"Inter Tight"', 'Inter', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
