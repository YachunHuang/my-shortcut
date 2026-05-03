/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}",
  ],
  theme: {
    extend: {
      colors: {
        'gh-dark': '#0d1117',
        'gh-card': '#161b22',
        'gh-border': '#30363d',
        'gh-purple': '#8b5cf6',
        'gh-purple-light': '#a78bfa',
        'gh-blue': '#58a6ff',
      },
      fontFamily: {
        sans: ['"Roboto"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
