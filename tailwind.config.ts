import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors
        midnight: '#10172E',
        'midnight-dark': '#101010',
        sand: '#DBC191',
        eggshell: '#F3EFE8',

        // Secondary Brand Colors
        'gulf-blue': '#13214E',
        'light-navy': '#3C5079',
        'dark-olive': '#1D2613',

        // Accent Colors
        'charcoal': '#231F20',
        'coral': '#E55C5F',
        'ocean-blue': '#265E8E',
        'navy-deep': '#1B263B',

        // Neutral Colors
        'gray-50': '#F3F4F6',
        'gray-400': '#9CA3AF',
        'gray-500': '#6B7280',
        'gray-700': '#374151',
        'gray-900': '#111827',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'brand': '0 4px 20px rgba(16, 23, 46, 0.1)',
        'brand-lg': '0 10px 40px rgba(16, 23, 46, 0.15)',
      },
    },
  },
  plugins: [],
}

export default config
