/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        tek: {
          blue: '#00D4FF',
          purple: '#7B2FBE',
          cyan: '#00F5FF',
          dark: '#050510',
          darker: '#020208',
          navy: '#0A0A1E',
          glow: '#4A00E0',
          green: '#00FF88',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 3s linear infinite',
        'scan': 'scan 8s linear infinite',
        'data-flow': 'dataFlow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-15px) rotate(1deg)' },
          '66%': { transform: 'translateY(-8px) rotate(-0.5deg)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px rgba(0,212,255,0.3), 0 0 40px rgba(0,212,255,0.1)' },
          to: { boxShadow: '0 0 40px rgba(0,212,255,0.6), 0 0 80px rgba(0,212,255,0.2)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        dataFlow: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '50%': { opacity: 1, transform: 'translateY(0)' },
          '100%': { opacity: 0, transform: 'translateY(-20px)' },
        },
      },
      backgroundImage: {
        'tek-grid': 'linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)',
        'tek-radial': 'radial-gradient(ellipse at center, rgba(74,0,224,0.15) 0%, transparent 70%)',
        'tek-hero': 'radial-gradient(ellipse at 50% 50%, rgba(0,212,255,0.08) 0%, rgba(123,47,190,0.06) 40%, transparent 70%)',
      },
      backgroundSize: {
        'tek-grid': '50px 50px',
      },
    },
  },
  plugins: [],
}
