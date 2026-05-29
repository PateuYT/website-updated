/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg:     '#0f0e17',
        s1:     '#161523',
        s2:     '#1e1c30',
        s3:     '#252340',
        border: '#2a2744',
        border2:'#3d3a6e',
        p1:     '#9b7ef8',
        muted:  '#6e6a99',
        muted2: '#a09cc4',
      },
    },
  },
  plugins: [],
}
