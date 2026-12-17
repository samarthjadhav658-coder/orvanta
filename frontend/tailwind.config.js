/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#080B14',
        soft: '#0E1424',
        raised: '#141D30',
        hover: '#1A2540',
        accent: {
          DEFAULT: '#826BFF',
          soft: '#A99AFF',
          dim: '#5B4BD1',
        },
        cyan: {
          brand: '#35C6E8',
        },
        ink: {
          DEFAULT: '#F4F6FF',
          dim: '#A5AEC4',
          faint: '#6B7690',
        },
        line: {
          DEFAULT: 'rgba(126, 143, 189, 0.16)',
          strong: 'rgba(126, 143, 189, 0.30)',
        },
        success: { DEFAULT: '#3ECF8E', dim: '#2A7A57' },
        warn: { DEFAULT: '#F5B942', dim: '#8A6520' },
        danger: { DEFAULT: '#F0526A', dim: '#8A2F3D' },
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        xl: '14px',
        '2xl': '20px',
        '3xl': '28px',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
        shimmer: 'shimmer 2.8s linear infinite',
      },
    },
  },
  plugins: [],
};
