export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        admin: {
          bg: '#0B0B1A',
          sidebar: '#080812',
          card: '#0F0F24',
          border: '#1A1A35',
          accent: '#00D4FF',
          purple: '#7B2FBE',
          green: '#00FF88',
          red: '#FF4444',
          yellow: '#FFD700',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
