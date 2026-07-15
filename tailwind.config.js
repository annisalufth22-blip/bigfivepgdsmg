import { nextui } from '@nextui-org/theme';

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      keyframes: {
        heartbeat: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' }
        },
        'infinite-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        heartbeat: 'heartbeat 1s ease-in-out infinite',
        'infinite-scroll': 'infinite-scroll 25s linear infinite'
      }
    }
  },
  darkMode: 'class',
  plugins: [
    nextui({
      themes: {
        light: {
          colors: {
            primary: {
              50: '#D4F1E2',
              100: '#AAE3C4',
              200: '#80D5A6',
              300: '#55C789',
              400: '#2AB96C',
              500: '#00AB4E',
              600: '#009044',
              700: '#00753A',
              800: '#005A31',
              900: '#003F27',
              DEFAULT: '#00AB4E',
              foreground: '#FFFFFF'
            },
            secondary: {
              50: '#F5F9E3',
              100: '#EBF2C7',
              200: '#DCE894',
              300: '#CDDD62',
              400: '#BFD730',
              500: '#A7C023',
              600: '#8AA01D',
              700: '#6E8017',
              800: '#526011',
              900: '#37400B',
              DEFAULT: '#BFD730',
              foreground: '#00241D'
            },
            focus: '#00AB4E'
          }
        },
        dark: {
          colors: {
            primary: {
              50: '#003F27',
              100: '#005A31',
              200: '#00753A',
              300: '#009044',
              400: '#00AB4E',
              500: '#2AB96C',
              600: '#55C789',
              700: '#80D5A6',
              800: '#AAE3C4',
              900: '#D4F1E2',
              DEFAULT: '#00AB4E',
              foreground: '#FFFFFF'
            },
            secondary: {
              DEFAULT: '#BFD730',
              foreground: '#00241D'
            },
            focus: '#00AB4E'
          }
        }
      }
    })
  ]
};
