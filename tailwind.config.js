/** @type {import('tailwind.css').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFF8E7',
        forest: {
          DEFAULT: '#1A4D2E',
          dark: '#143D24',
          light: '#256B41',
        },
        turmeric: {
          DEFAULT: '#E8A020',
          light: '#F3C15F',
          dark: '#C4840F',
        },
        terracotta: {
          DEFAULT: '#C65D3B',
          dark: '#A84A2C',
          light: '#D97F60',
        },
        cream: '#FFFDF5',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'gujarati-serif': ['"Noto Serif Gujarati"', '"Noto Sans Gujarati"', 'serif'],
        'gujarati-sans': ['"Noto Sans Gujarati"', '"Noto Serif Gujarati"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(26, 77, 46, 0.08)',
        lift: '0 16px 40px rgba(26, 77, 46, 0.14)',
      },
    },
  },
  plugins: [],
};
