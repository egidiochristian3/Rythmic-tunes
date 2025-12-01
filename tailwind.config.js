/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // primary palette
        'midnight-purple': {
          50:  '#efe7ff',
          100: '#dfcffb',
          200: '#c2adf6',
          300: '#a588ef',
          400: '#7f4fe1',
          500: '#5e2fcb', // main
          600: '#4d26a3',
          700: '#391d7a',
          800: '#251351',
          900: '#12092a'
        },
        // bright accent for highlights / buttons
        'alice-blue': {
          DEFAULT: '#F0F8FF' // use as text/outline highlight on dark
        },
        // softer glass tint
        'glass-blue': 'rgba(240,248,255,0.06)',
        'glass-purple': 'rgba(94,47,203,0.12)'
      },
      boxShadow: {
        'soft-glass': '0 6px 20px rgba(16,16,20,0.55)'
      },
      borderRadius: {
        'lg-2xl': '1rem'
      }
    }
  },
  plugins: []
}
