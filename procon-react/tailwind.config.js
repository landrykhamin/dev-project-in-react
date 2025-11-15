// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#007bff',
        secondary: '#6c757d',
        accent: '#28a745',
        lightBg: '#f8f9fa',
        darkBg: '#343a40',
        textDark: '#343a40',
        textLight: '#ffffff',
        border: '#dee2e6',
        overlay: 'rgba(0, 0, 0, 0.6)',
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Open Sans', 'sans-serif'],
      },
      spacing: {
        'xs': '0.5rem',
        'sm': '1rem',
        'md': '1.5rem',
        'lg': '2rem',
        'xl': '3rem',
        'xxl': '5rem',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      // This is where 'containerMd' is defined and correct
      maxWidth: {
        'containerMd': '1200px',
      },

      // NEW: Extend backgroundImage for gradients
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.2))',
        // You can add more gradients here:
        // 'gradient-to-r-primary-secondary': 'linear-gradient(to right, var(--color-primary), var(--color-secondary))',
      }
      // lineHeight (should be removed or commented out)
    },
  },
  plugins: [],
}