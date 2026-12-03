import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        md: '50rem',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      spacing: {
        15: '3.75rem',
        18: '4.5rem',
        21: '5.25rem',
        22: '5.5rem',
        23: '5.75rem',
        25: '6.25rem',
        41: '10.25rem',
        43: '10.75rem',
        46: '11.5rem',
      },
      maxWidth: {
        62: '15.5rem',
      },
      minWidth: {
        20: '5rem',
        36: '9rem',
      },
    },
  },
  plugins: [],
};

export default config;
