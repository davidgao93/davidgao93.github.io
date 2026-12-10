// eslint-disable-next-line no-undef
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,css,scss}'],
  theme: {
    extend: {
      colors: {
        night: {DEFAULT: '#050d18', 2: '#0a1726', 3: '#10223a', line: '#1c3350'},
        teal: {DEFAULT: '#3cddc7', soft: '#62fae3', deep: '#0b4c45'},
        mist: '#abc8f5',
        fog: '#8ea3bd',
      },
      fontFamily: {
        headline: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        label: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        'fade-up': {
          '0%': {opacity: 0, transform: 'translateY(16px)'},
          '100%': {opacity: 1, transform: 'translateY(0)'},
        },
        'pulse-ring': {
          '0%': {transform: 'scale(1)', opacity: 0.6},
          '100%': {transform: 'scale(2.2)', opacity: 0},
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.2, 0.7, 0.2, 1) infinite',
      },
      screens: {
        touch: {raw: 'only screen and (pointer: coarse)'},
      },
    },
  },
  // eslint-disable-next-line no-undef
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
