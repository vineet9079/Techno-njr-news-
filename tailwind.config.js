/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        terracotta: '#BD4221',
        navy: '#0F172A',
        gold: '#C27829',
        ink: '#111827',
        ivory: '#FAF8F4',
        sand: '#F3EFE9',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        editorial: '0 2px 12px rgba(15, 23, 42, 0.06)',
        magazine: '0 20px 50px -12px rgba(15, 23, 42, 0.35)',
      }
    },
  },
  plugins: [],
};
