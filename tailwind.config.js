/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'slate-950': '#020617',
        'amber': {
          400: '#FFBF00',
          500: '#F59E0B',
        },
        'cyan-neon': '#00FFFF',
        'green-success': '#22C55E',
        'steel-blue': '#4A90D9',
        'violet-brand': '#7C3AED',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'orbitron': ['Orbitron', 'monospace'],
      },
      backgroundImage: {
        'gradient-cyan-steel': 'linear-gradient(135deg, #00FFFF, #4A90D9, #22D3EE)',
        'gradient-dark': 'linear-gradient(180deg, #020617 0%, #0f172a 100%)',
        'gradient-card': 'linear-gradient(135deg, #0f172a, #1e293b)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite alternate',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 1s ease-in-out infinite',
      },
      keyframes: {
        twinkle: {
          '0%': { opacity: '0.3', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1.2)' },
        },
        glow: {
          '0%': { textShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF' },
          '100%': { textShadow: '0 0 20px #00FFFF, 0 0 40px #4A90D9, 0 0 60px #22D3EE' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 10px #00FFFF, 0 0 20px #00FFFF40',
        'neon-green': '0 0 10px #22C55E, 0 0 20px #22C55E40',
        'neon-amber': '0 0 10px #FFBF00, 0 0 20px #FFBF0040',
        'card': '0 4px 24px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}
