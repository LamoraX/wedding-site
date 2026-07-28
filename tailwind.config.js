/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F1E3',
        ivorydeep: '#F0E6CE',
        gold: '#C89B3C',
        goldlight: '#E4C878',
        maroon: '#7A1F2B',
        maroondeep: '#5A1520',
        palm: '#2F4A3C',
        palmdeep: '#1E332A',
        ink: '#241C15',
      },
      fontFamily: {
        display: ['"Marcellus"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
        script: ['"Cormorant SC"', 'serif'],
      },
      letterSpacing: {
        wideish: '0.08em',
        widest2: '0.28em',
      },
    },
  },
  plugins: [],
}
