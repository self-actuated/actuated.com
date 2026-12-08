/** @type {import('tailwindcss').Config} */

const defaultTheme = require('tailwindcss/defaultTheme')

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        indigo: { 50: '#f1f2ff', 100: '#e3e5ff', 500: '#575cdd', 600: '#4146d7', 700: '#3034b6' },
        gray: { 50: '#f7f9fc', 100: '#edf0f5', 200: '#dce2ec', 500: '#475467', 600: '#475467', 700: '#344054', 900: '#182230' },
      },
      fontFamily: {
        sans: ['Inter var', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    //require('@tailwindcss/forms')
  ],
}
