/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      colors: {
        bg: '#080808',
        card: '#111111',
        line: '#1d1d1d',
        muted: '#7a7a82',
        accent: '#D6336C',
        'accent-soft': '#FF5C92',
      },
    },
  },
  plugins: [],
}
