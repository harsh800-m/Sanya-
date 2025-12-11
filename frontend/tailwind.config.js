/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sunflower: {
          DEFAULT: '#FFF1C6',
          light: '#FFFBEB',
          dark: '#FFE89D',
        },
        blush: {
          DEFAULT: '#FFDDE6',
          light: '#FFF0F5',
          dark: '#FFC0D0',
        },
        mint: {
          DEFAULT: '#CFF7E6',
          light: '#E5FBF3',
          dark: '#A8EFD4',
        },
        cream: {
          DEFAULT: '#FFF9F0',
          light: '#FFFDFB',
          dark: '#FFF3E3',
        },
        charcoal: {
          DEFAULT: '#2C2C2C',
          light: '#4A4A4A',
          dark: '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['Quicksand', 'system-ui', 'sans-serif'],
        script: ['Dancing Script', 'cursive'],
      },
      borderRadius: {
        pookie: '12px',
        'pookie-lg': '20px',
        'pookie-xl': '28px',
      },
      boxShadow: {
        pookie: '0 4px 12px rgba(0, 0, 0, 0.08)',
        'pookie-lg': '0 8px 24px rgba(0, 0, 0, 0.12)',
        'pookie-inner': 'inset 0 2px 8px rgba(0, 0, 0, 0.06)',
        'pookie-glow': '0 0 20px rgba(255, 241, 198, 0.6)',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'sway': 'sway 4s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'petal-reveal': 'petalReveal 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        petalReveal: {
          '0%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
          '50%': { transform: 'scale(1.1) rotate(5deg)', opacity: '0.8' },
          '100%': { transform: 'scale(1.05) rotate(0deg)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
