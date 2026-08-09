/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0D14',
          900: '#0F131C',
          800: '#161B27',
          700: '#1F2534',
          600: '#2B3346',
          500: '#3E4863',
        },
        paper: {
          50: '#F7F8FA',
          100: '#EEF0F4',
          200: '#E2E5EC',
        },
        signal: {
          indigo: '#5B5FEF',
          amber: '#F2A93B',
          green: '#34D399',
          red: '#F16565',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        panel: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 24px -8px rgba(0,0,0,0.35)',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(242,169,59,0.55)' },
          '70%': { boxShadow: '0 0 0 6px rgba(242,169,59,0)' },
        },
      },
      animation: {
        pulseDot: 'pulseDot 2s cubic-bezier(0.66,0,0,1) infinite',
      },
    },
  },
  plugins: [],
}
