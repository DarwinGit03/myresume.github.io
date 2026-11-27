/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17231f',
        muted: '#64716a',
        paper: '#f7f8f4',
        forest: '#26745c',
        lime: '#d5f277',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 50px rgba(23, 35, 31, 0.08)',
      },
    },
  },
  plugins: [],
}
