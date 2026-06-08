/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['Nunito', 'system-ui', 'sans-serif'],
      },
      colors: {
        coral: {
          DEFAULT: 'hsl(12, 76%, 61%)',
          light: 'hsl(12, 80%, 92%)',
          dark: 'hsl(12, 76%, 50%)',
        },
        kudos: {
          teal: 'hsl(168, 45%, 45%)',
          'teal-light': 'hsl(168, 50%, 92%)',
          purple: 'hsl(280, 60%, 65%)',
          'purple-light': 'hsl(280, 65%, 93%)',
          cream: 'hsl(40, 33%, 98%)',
          muted: 'hsl(40, 20%, 94%)',
          border: 'hsl(40, 20%, 88%)',
          foreground: 'hsl(20, 14%, 15%)',
          'warm-gray': 'hsl(20, 10%, 45%)',
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        card: '0 4px 24px 0 rgba(0,0,0,0.07)',
        'card-hover': '0 8px 40px 0 rgba(0,0,0,0.13)',
        btn: '0 4px 14px 0 rgba(230, 100, 60, 0.35)',
      },
    },
  },
  plugins: [],
}
