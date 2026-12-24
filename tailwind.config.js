/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class', // theme toggled by a `dark` class on a wrapper element
  theme: {
    extend: {
      colors: { brand: '#F97316' }, // the brief's orange accent
      fontFamily: { sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'] },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
      animation: { float: 'float 3s ease-in-out infinite' },
    },
  },
  plugins: [],
};
