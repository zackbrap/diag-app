/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17202A',
        muted: '#667085',
        brand: '#145C5C',
        accent: '#E7B75F',
        surface: '#F6F8FA',
      },
      boxShadow: {
        soft: '0 16px 40px rgba(23, 32, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
