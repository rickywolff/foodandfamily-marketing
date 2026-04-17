/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4A7C6F',
          hover:   '#3A6359',
          subtle:  '#EAF2F0',
        },
        secondary: {
          DEFAULT: '#C4856A',
          hover:   '#B0714F',
          subtle:  '#FAF0EB',
        },
        neutral: {
          bg:              '#F8F6F3',
          surface:         '#FFFFFF',
          'surface-raised':'#F2EFE9',
          border:          '#E2DDD6',
          'border-strong': '#C8C1B8',
          heading:         '#1C1917',
          body:            '#44403C',
          muted:           '#78716C',
          disabled:        '#A8A29E',
        },
      },
      fontFamily: {
        sans:    ['DM Sans', 'sans-serif'],
        display: ['DM Serif Display', 'serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
