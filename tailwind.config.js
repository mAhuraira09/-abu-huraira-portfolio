/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080B0B',
        shadow: '#050707',
        titanium: '#151B18',
        gunmetal: '#252D29',
        emeraldDeep: '#063D26',
        reactor: '#0D8B49',
        energy: '#39FF88',
        frost: '#E6F2E9',
        silver: '#89958D',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Hind Siliguri"', 'sans-serif'],
        sans: ['Inter', '"Hind Siliguri"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Hind Siliguri"', 'monospace'],
        bn: ['"Hind Siliguri"', 'sans-serif'],
      },
      boxShadow: {
        emerald: '0 0 24px -6px rgba(57, 255, 136, 0.25)',
        reactor: '0 0 48px -12px rgba(13, 139, 73, 0.4)',
      },
    },
  },
  plugins: [],
};
