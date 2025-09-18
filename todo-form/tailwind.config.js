/** @type {import('tailwindcss').Config} */
const designTokens = require('../ui-components/dist/tailwind.config.js');

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "../ui-components/src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      ...designTokens.theme.extend
    },
  },
  plugins: [],
}