/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0C1220',
          soft: '#141B2E',
          line: 'rgba(244,246,250,0.10)',
        },
        paper: {
          DEFAULT: '#EEF1F6',
          raised: '#FFFFFF',
          line: '#DCE1EC',
        },
        text: {
          light: '#101828',
          muted: '#54607A',
          dark: '#F3F5FA',
          darkmuted: '#98A3C0',
        },
        amber: {
          DEFAULT: '#E2A23B',
          soft: '#F3D9AA',
          deep: '#B87B1F',
        },
        teal: {
          DEFAULT: '#4FA79A',
          deep: '#356F66',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        content: '1180px',
      },
    },
  },
  plugins: [],
}
