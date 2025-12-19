/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'button-primary': '0px 0px 1px rgba(26,32,79,0.32), 0px 1px 2px rgba(26,32,79,0.32), 0px 4px 8px rgba(26,32,79,0.08), 0px 16px 32px rgba(26,32,79,0.08)',
        'button-primary-hover': '0px 0px 1px rgba(26,32,79,0.32), 0px 1px 2px rgba(26,32,79,0.32), 0px 8px 16px rgba(26,32,79,0.12), 0px 32px 64px rgba(26,32,79,0.12)',
        'card': '0 3px 1px -2px rgba(0,0,0,0.05), 0 2px 2px 0 rgba(0,0,0,0.06), 0 1px 5px 0 rgba(0,0,0,0.07)',
        'card-hover': '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
        'input-focus': '0 0 0 4px rgba(59,130,246,0.1)',
      },
    },
  },
  plugins: [],
}

