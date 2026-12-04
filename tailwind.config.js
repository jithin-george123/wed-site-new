/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        c0: "rgb(var(--c0-rgb) / <alpha-value>)",
        c1: "rgb(var(--c1-rgb) / <alpha-value>)",
        c2: "rgb(var(--c2-rgb) / <alpha-value>)",
        c3: "rgb(var(--c3-rgb) / <alpha-value>)",
        c4: "rgb(var(--c4-rgb) / <alpha-value>)",
        c5: "rgb(var(--c5-rgb) / <alpha-value>)",
        c6: "rgb(var(--c6-rgb) / <alpha-value>)",
        c7: "rgb(var(--c7-rgb) / <alpha-value>)",
        c8: "rgb(var(--c8-rgb) / <alpha-value>)",
        c9: "rgb(var(--c9-rgb) / <alpha-value>)",
        c10: "rgb(var(--c10-rgb) / <alpha-value>)",
        "envelope-foreground": "rgb(var(--envelope-foreground-rgb) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Cinzel"', '"Forum"', 'Georgia', 'serif'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
        serif: ['"Cinzel"', '"Forum"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
        malayalam: ['"Noto Serif Malayalam"', 'serif'],
      },
      transitionDuration: {
        2000: "2000ms",
        3000: "3000ms",
      },
    },
  },
  plugins: [],
};
