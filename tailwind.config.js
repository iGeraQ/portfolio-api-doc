/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'api-theme': {
                    bg: '#0f172a', // slate-900
                    success: '#10b981', // emerald-500
                }
            },
        },
    },
    plugins: [],
}
