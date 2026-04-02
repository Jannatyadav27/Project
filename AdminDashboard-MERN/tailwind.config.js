/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors : {
        bg1: "var(--bg-1)",
        bg2: "var(--bg-2)",
        text1: "var(--text-1)",
        text2: "var(--text-2)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        accent: "var(--accent)",
      }
    },
  },
  plugins: [],
}

