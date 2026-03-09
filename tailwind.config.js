/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#1B3329',
                accent: '#D4AF37',
                background: '#F8F5F0',
                dark: '#1A1A1A'
            },
            fontFamily: {
                heading: ['Inter', 'sans-serif'],
                drama: ['Playfair Display', 'serif'],
                mono: ['Roboto Mono', 'monospace'],
            }
        },
    },
    plugins: [],
}
