/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{html,js}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#F9FAFB',
        surface: '#FFFFFF',
        'text-primary': '#212529',
        'text-secondary': '#6C757D',
        danger: '#DC3545',
        'danger-light': '#F8D7DA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    }
  },
  plugins: []
};
