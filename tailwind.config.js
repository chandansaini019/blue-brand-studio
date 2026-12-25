/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#121212',
        surface: '#0a0a0a',
        card: '#111111',
        accent: {
          DEFAULT: '#0057FF',
          bright: '#2563EB',
          glow: 'rgba(0, 87, 255, 0.35)',
          deep: '#003EC4',
        },
        lightband: '#F0F0F0',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'Inter', 'sans-serif'],
        heading: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};
