// eslint-disable-next-line no-undef
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,css,scss}'],
  theme: {
    extend: {
      colors: {
        paper: {DEFAULT: '#f8f9fa', 2: '#f1f4f8'},
        line: {DEFAULT: '#dde3ec', strong: '#c3cedd'},
        ink: {DEFAULT: '#0f172a', 2: '#334155', muted: '#5b6b80'},
        navy: {DEFAULT: '#1a3a5f', dark: '#122a46', soft: '#edf3f9'},
        accent: {DEFAULT: '#0f766e', soft: '#eaf6f4', border: '#99d5ce'},
      },
      fontFamily: {
        headline: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        label: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      screens: {
        touch: {raw: 'only screen and (pointer: coarse)'},
      },
    },
  },
  // eslint-disable-next-line no-undef
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
