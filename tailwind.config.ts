import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { ink: '#080d19', panel: '#101a2b', cyan: '#42d9f5', violet: '#8875f5', muted: '#9aa9bf' }, fontFamily: { sans: ['Arial', 'Helvetica', 'sans-serif'], mono: ['Consolas', 'Monaco', 'monospace'] } } },
  plugins: []
} satisfies Config;
