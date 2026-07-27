import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0C0C0C',
        surface: {
          DEFAULT: '#121416',
          alt: '#111315',
        },
        panel: '#0C0E10',
        light: '#F2F5F7',
        ink: '#0C0C0C',
        text: '#D7E2EA',
        muted: 'rgba(215,226,234,0.58)',
        accent: '#8EA7FF',
        accent2: '#79E0C3',
        accent3: '#D997FF',
        borderDark: 'rgba(215,226,234,0.18)',
        borderLight: 'rgba(12,12,12,0.15)',
      },
      fontFamily: {
        sans: ['Kanit', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
