/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#1A1A1A',
          gold: '#D4AF37',
          aqua: '#00B4D8',
          ruby: '#E63946',
          cream: '#FAFAF8',
          gray: '#333333',
          fucsia: '#FF006E',
          'gold-light': '#E8C65C',
          'gold-dark': '#B8941F',
          'aqua-light': '#33C6E3',
          'aqua-dark': '#008BA8',
          'ruby-light': '#EB5A66',
          'ruby-dark': '#C41E30',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
        accent: ['Dancing Script', 'cursive'],
      },
    },
  },
  plugins: [],
};
