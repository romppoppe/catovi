/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Paleta Quiet Luxury — Constructora CATOVI
        limestone: {
          DEFAULT: '#F8F7F4', // fondo piedra caliza
          dark: '#EFEDE7', // bloques alternos y separadores suaves
        },
        surface: '#FFFFFF', // superficie blanca pura (tarjetas, formularios)
        charcoal: {
          DEFAULT: '#121212', // carbón arquitectónico (texto principal, fondos oscuros)
          soft: '#1C1C1C', // capas sobre carbón
          muted: '#2A2A2A',
        },
        slate: {
          DEFAULT: '#4A4A4A', // gris pizarra (texto secundario)
          light: '#7A7A7A',
        },
        bronze: {
          DEFAULT: '#B8860B', // bronce cepillado profundo (acentos, hover)
          light: '#C5A059', // bronce satinado (detalles sobre fondos oscuros)
          pale: '#E9DCC0', // velos y fondos de acento
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        // Escala editorial fluida (mobile-first con clamp)
        eyebrow: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.28em' }],
        'display-sm': ['clamp(1.875rem, 1.4rem + 1.6vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(2.5rem, 1.8rem + 2.6vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        'display-lg': ['clamp(3rem, 2rem + 4vw, 5.75rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-xl': ['clamp(3.5rem, 2rem + 6vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.025em' }],
      },
      letterSpacing: {
        architectural: '0.28em',
        wide: '0.12em',
      },
      maxWidth: {
        editorial: '88rem',
        prose: '38rem',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
        section: 'clamp(5rem, 3rem + 8vw, 10rem)',
      },
      borderColor: {
        hairline: 'rgba(18, 18, 18, 0.1)',
        'hairline-light': 'rgba(255, 255, 255, 0.14)',
      },
      boxShadow: {
        architectural: '0 30px 60px -30px rgba(18, 18, 18, 0.25)',
        float: '0 12px 32px -8px rgba(18, 18, 18, 0.35)',
      },
      transitionTimingFunction: {
        architectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        900: '900ms',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'line-grow': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'soft-pulse': {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '100%': { transform: 'scale(1.65)', opacity: '0' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1.12)' },
          '100%': { transform: 'scale(1)' },
        },
        'scroll-cue': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'line-grow': 'line-grow 1.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        'soft-pulse': 'soft-pulse 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'slow-zoom': 'slow-zoom 18s cubic-bezier(0.22, 1, 0.36, 1) both',
        'scroll-cue': 'scroll-cue 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite',
      },
    },
  },
  plugins: [],
};
