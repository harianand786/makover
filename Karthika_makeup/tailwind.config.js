/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ── Public site palette ────────────────────────────
        'rose-blush': '#F7E8E0',
        petal: '#EDCFC4',
        'dusty-rose': '#C9897A',
        'deep-rose': '#8B3A52',
        plum: '#4A1628',
        cream: '#FDF8F4',
        'warm-gold': '#C8A97E',
        ivory: '#FFFAF6',

        // ── Admin panel palette ────────────────────────────
        admin: {
          bg: '#f8f5f2',        // Page background
          sidebar: '#ffffff',   // Sidebar background
          primary: '#8b3252',   // Primary actions / active states
          'primary-hover': '#72284A',
          accent: '#c4956a',    // Accent / highlights
          text: '#2b1a22',      // Primary text
          'text-mid': '#6b5059', // Secondary text
          'text-light': '#9c7f89', // Muted text
          border: '#e7d9d0',    // Borders & dividers
          surface: '#ffffff',   // Cards / panels
          'surface-2': '#fdf9f7', // Alternate surface
          success: '#2e7d5b',
          warning: '#b45309',
          danger: '#c0392b',
          info: '#1e6da6',
        },
      },
      fontFamily: {
        // Public site fonts
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['Raleway', 'system-ui', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
        // Admin panel fonts
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
      },
      letterSpacing: {
        wideish: '0.15em',
      },
      maxWidth: {
        container: '80rem',
      },
      boxShadow: {
        'admin-sm': '0 1px 3px 0 rgba(43,26,34,0.06), 0 1px 2px 0 rgba(43,26,34,0.04)',
        'admin-md': '0 4px 12px 0 rgba(43,26,34,0.08), 0 2px 4px 0 rgba(43,26,34,0.04)',
        'admin-lg': '0 10px 30px 0 rgba(43,26,34,0.10), 0 4px 8px 0 rgba(43,26,34,0.06)',
      },
    },
  },
  plugins: [],
}
