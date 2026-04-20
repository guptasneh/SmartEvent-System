/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        accent: "#F59E0B",
        danger: "#EF4444",
        success: "#10B981",
        sidebar: "#1E1B4B"
      }
    },
  },
  plugins: [],
}
