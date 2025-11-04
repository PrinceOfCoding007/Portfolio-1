/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7C3AED',    // Vivid Purple
        secondary: '#F472B6',  // Pink
        accent: '#3B82F6',     // Blue
        tertiary: '#10B981',   // Emerald
        quaternary: '#F59E0B', // Amber
        'gradient-1': '#7C3AED',
        'gradient-2': '#EC4899',
        'gradient-3': '#3B82F6',
        'dark-bg': '#1E293B',  // Lighter slate
        'light-bg': '#F8FAFC', // Very light slate
        'glass': 'rgba(255, 255, 255, 0.15)',
        'glass-border': 'rgba(255, 255, 255, 0.2)',
        'card-bg': 'rgba(255, 255, 255, 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-mesh': 'linear-gradient(to right bottom, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2))',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
      boxShadow: {
        'neon': '0 0 10px rgba(124, 255, 241, 0.5)',
      },
    },
  },
  plugins: [],
}