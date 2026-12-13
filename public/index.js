tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                obsidian: '#090D16',
                slateDark: '#0F172A',
                cardDark: '#131C31',
                cobaltAccent: '#3B82F6',
                amberAccent: '#F59E0B',
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        }
    }
}