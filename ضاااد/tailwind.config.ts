import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
    './pages/**/*.{ts,tsx,js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#501323',
          light: '#6b1f36',
          accent: '#D5C5A0',
          sand: '#E0D6BC',
          text: '#F2E8D8'
        }
      },
      fontFamily: {
        sans: ['Cairo', 'Inter Arabic', 'system-ui', 'sans-serif'],
        heading: ['Tajawal', 'Cairo', 'sans-serif']
      }
    }
  },
  plugins: []
}

export default config
