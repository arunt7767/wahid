module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#C9A84C',
        'gold-light': '#E8D5A3',
        'off-black': '#080808',
        charcoal: '#0e0e0e',
        cream: '#F5F0E8'
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        glow: '0 32px 100px rgba(0,0,0,0.4)',
        'glow-gold': '0 0 60px rgba(201,168,76,0.18)'
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        pulseGold: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.35' }
        },
        ping: {
          '75%, 100%': { transform: 'scale(2)', opacity: '0' }
        }
      },
      animation: {
        marquee:    'marquee 28s linear infinite',
        pulseGold:  'pulseGold 1.8s ease-in-out infinite',
        ping:       'ping 1.4s cubic-bezier(0,0,0.2,1) infinite'
      }
    }
  },
  plugins: []
};
