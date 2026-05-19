/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono:    ['DM Mono', 'monospace'],
        serif:   ['Crimson Pro', 'serif'],
      },
      colors: {
        bg:      '#0a0a0a',
        bg2:     '#0f0f0f',
        surface: '#161616',
        accent:  '#d4cfc7',
        accent2: '#8a8680',
        accent3: '#c2bdb5',
      },
      letterSpacing: {
        widest2: '0.2em',
        widest3: '0.25em',
      },
    },
  },
  plugins: [],
}