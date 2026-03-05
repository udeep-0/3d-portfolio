/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Orbitron"', 'monospace'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"Syne"', 'sans-serif'],
      },
      colors: {
        island: {
          bg: '#050d1a',
          panel: '#0a1628',
          border: '#1a3a5c',
          cyan: '#00f5ff',
          amber: '#ffb800',
          green: '#00ff9d',
          purple: '#b14aed',
          red: '#ff4466',
        },
      },
      boxShadow: {
        neon: '0 0 20px rgba(0, 245, 255, 0.4), 0 0 40px rgba(0, 245, 255, 0.1)',
        'neon-amber': '0 0 20px rgba(255, 184, 0, 0.4)',
        'neon-green': '0 0 20px rgba(0, 255, 157, 0.4)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.4)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
