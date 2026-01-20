/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        morgue: {
          dark: '#1a1a1a',
          darker: '#0d0d0d',
          light: '#2d2d2d',
          border: '#404040',
          text: '#e0e0e0',
          accent: '#8b0000',
        },
      },
      fontFamily: {
        pixel: ['monospace'],
      },
      boxShadow: {
        'inset': 'inset 2px 2px 4px rgba(0,0,0,0.5)',
        'outset': '2px 2px 4px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}
