/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'text-primary': '#191919',
        'text-secondary': '#6b7280',
        'text-tertiary': '#9ca3af',
        'text-brand': '#2563eb',
        'text-alerts-error': '#dc2626',
        'background-primary': '#ffffff',
        'background-secondary': '#f3f4f6',
        'background-tertiary': '#e5e7eb',
        'border-primary': '#e5e7eb',
        'border-secondary': '#d1d5db',
        'focusRing-primary': '#2563eb',
        'icon-primary': '#6b7280',
        'icon-secondary': '#9ca3af',
      },
      boxShadow: {
        elevation100: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        elevation200: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
        elevation300: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        elevation400: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
        elevation500: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
      },
      fontSize: {
        t1_heading1: ['2rem', { lineHeight: '2.5rem' }],
        t2_heading2: ['1.5rem', { lineHeight: '2rem' }],
        t10_body_2: ['0.875rem', { lineHeight: '1.25rem' }],
        t14_caption: ['0.75rem', { lineHeight: '1rem' }],
        t16_label: ['0.875rem', { lineHeight: '1.25rem' }],
      },
    },
  },
  plugins: [],
};
