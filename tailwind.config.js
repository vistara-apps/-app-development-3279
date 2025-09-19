/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 10%, 15%)',
        accent: 'hsl(280, 90%, 50%)',
        primary: 'hsl(210, 90%, 50%)',
        surface: 'hsl(220, 10%, 20%)',
        'text-primary': 'hsl(210, 10%, 95%)',
        'text-secondary': 'hsl(210, 10%, 75%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.1)',
      },
    },
  },
  plugins: [],
}