// tailwind.config.mjs
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#14261C',
          50: '#e8f0eb',
          100: '#c5d8cb',
          200: '#9ebdac',
          300: '#77a28d',
          400: '#578f76',
          500: '#377c5f',
          600: '#2d6e52',
          700: '#205d43',
          800: '#154c35',
          900: '#14261C',
        },
        accent: {
          DEFAULT: '#C9973F',
          light: '#ddb86c',
          dark: '#a6792e',
        },
        cream: {
          DEFAULT: '#FAF3E8',
          dark: '#f0e6d0',
        },
        rust: {
          DEFAULT: '#A8442A',
          light: '#c4553a',
        },
        dark: '#1A1A1A',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out both',
        'slide-up': 'slideUp 0.6s ease-out both',
        'slide-in-left': 'slideInLeft 0.6s ease-out both',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
