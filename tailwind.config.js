/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        textDark: '#1E293B',
        textGray: '#64748B',
        lightBg: '#F1F5F9'
      },
      boxShadow: {
        soft: '0 8px 24px rgba(37, 99, 235, 0.12)'
      }
    }
  },
  plugins: []
};
