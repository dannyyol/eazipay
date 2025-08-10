/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.tsx",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        gray: {
          900: '#2C2C2C',
        },
        primary: {
          500: '#4F4A9C',
        },
        disabled: {
          bg: '#CCCCCC',
          text: '#999999',
        },
      },
      fontSize: {
        15: '15px',
        14: '14px',
      },
      height: {
        '100': '56px'
      },
      fontFamily: {
        'switzer-light': ['Switzer-Light', 'sans-serif'],
        'switzer-regular': ['Switzer-Regular', 'sans-serif'],
        'switzer-medium': ['Switzer-Medium', 'sans-serif'],
      },
      borderRadius: {
        '10': '10px',
      },
      spacing: {
        '15': '15px',
        '20': '20px',
        '10': '10px',
      },
    },
  },
  plugins: [],
}