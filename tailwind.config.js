/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
    "./public/index.html",
  ],
  theme: {
    // Extend Tailwind's default theme with your custom configurations.
    extend: {
      // Custom box-shadows for neon effects
      boxShadow: {
        'neon-cyan': '0 0 10px #00FFFF, 0 0 20px #00FFFF, 0 0 30px #00FFFF, 0 0 40px #00FFFF',
        'neon-purple': '0 0 10px #A020F0, 0 0 20px #A020F0, 0 0 30px #A020F0, 0 0 40px #A020F0',
        'neon-green': '0 0 10px #00FF00, 0 0 20px #00FF00, 0 0 30px #00FF00, 0 0 40px #00FF00',
        'neon-pink': '0 0 10px #FF69B4, 0 0 20px #FF69B4, 0 0 30px #FF69B4, 0 0 40px #FF69B4',
        // Add more neon colors as needed for consistency
      },

      // Custom keyframes for animations
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
      },

      // Custom animations
      animation: {
        'fade-in': 'fade-in 1.5s ease-out forwards', // 1.5 seconds fade-in animation
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite', // Tailwind's default pulse
      },

      // You can extend other theme properties here as well, e.g., colors, fonts, spacing, etc.
      // For example, if you want to define your neon colors explicitly:
      colors: {
        'neon-cyan': '#00FFFF',
        'neon-purple': '#A020F0',
        'neon-green': '#00FF00',
        'neon-pink': '#FF69B4',
        'neon-magenta': '#FF00FF',
        'neon-yellow': '#FFFF00',
        'neon-lime': '#9ACD32',
      },
    },
  },
  // Plugins section for adding Tailwind CSS plugins
  plugins: [
    // require('@tailwindcss/forms'), // Example: if you use @tailwindcss/forms plugin
    // require('@tailwindcss/typography'), // Example: if you use @tailwindcss/typography plugin
  ],
}