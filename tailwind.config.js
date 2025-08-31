// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'quicksand': ['Quicksand', 'sans-serif'],
        'rubik': ['Rubik', 'sans-serif'],
      },
      colors: {
        'figma-purple': '#8438FF',
        'figma-purple-secondary': '#5B259F',
        'figma-purple-dark': '#45197D',
        'figma-purple-darker': '#2F1155',
        'figma-purple-medium': '#6E34B8',
        'figma-text-primary': '#130138',
        'figma-text-secondary': '#BDBDBD',
      }
    }
  },
  plugins: [],
};
