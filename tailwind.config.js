/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'deep-black': '#0a0a0a',
                'violet': {
                    500: '#8b5cf6',
                    600: '#7c3aed',
                    700: '#6d28d9',
                },
                'silver': {
                    400: '#cbd5e1',
                    500: '#94a3b8',
                    600: '#64748b',
                }
            },
            fontFamily: {
                'playfair': ['"Playfair Display"', 'serif'],
                'inter': ['Inter', 'sans-serif'],
            },
            animation: {
                'pulse-heart': 'pulse-heart 1.5s ease-in-out infinite',
            },
            keyframes: {
                'pulse-heart': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.1)' },
                }
            },
            backgroundImage: {
                'gradient-violet': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                'gradient-silver': 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                'gradient-dark': 'linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 100%)',
            }
        },
    },
    plugins: [],
}
