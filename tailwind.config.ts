import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'monospace'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: 'var(--bg)',
        card: 'var(--card)',
        'surface-2': 'var(--surface-2)',
        border: 'var(--border)',
        text: 'var(--text)',
        muted: 'var(--text-muted)',
        accent: 'var(--accent)',
        'on-accent': 'var(--on-accent)',
        link: 'var(--link)',
        'accent-2': 'var(--accent-2)',
        highlight: 'var(--highlight)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        image: 'var(--radius-image)',
        input: 'var(--radius-input)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        token: 'var(--shadow)',
        lift: 'var(--shadow-lift)',
      },
      maxWidth: {
        content: '1100px',
      },
    },
  },
  plugins: [],
};

export default config;
