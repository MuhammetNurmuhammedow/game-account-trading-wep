/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050509",
          soft: "#0f1116",
          card: "#14171f",
        },
        primary: {
          DEFAULT: "#f5c542", // PUBG sarı
          dark: "#d9a624",
        },
        accent: {
          red: "#f05454",
          green: "#1dd1a1",
        },
      },
      boxShadow: {
        "pubg-card": "0 10px 35px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
}
