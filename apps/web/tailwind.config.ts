import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'tactile-cream': '#F8F8F5',
        'tactile-green': '#0A4A38',
        'tactile-gray': '#F2F2F0',
        'tactile-text': '#222222',
        'tactile-subtext': '#666666',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'Arial', 'sans-serif'],
      }
    }
  },
  plugins: []
} satisfies Config;
