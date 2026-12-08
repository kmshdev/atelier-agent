/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Meridian', 'system-ui', 'sans-serif'],
                mono: ['ui-monospace', 'SF Mono', 'Menlo', 'monospace'],
            },
        },
    },
    plugins: [],
}
