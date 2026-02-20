// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   darkMode: 'class',
//   content: ["./src/**/*.{js,jsx,ts,tsx}"],
//   theme: {
//     extend: {
//       keyframes: {
//         gradientX: {
//           '0%, 100%': { backgroundPosition: '0% 50%' },
//           '50%': { backgroundPosition: '100% 50%' },
//         },
//         gradientY: {
//           '0%, 100%': { backgroundPosition: '50% 0%' },
//           '50%': { backgroundPosition: '50% 100%' },
//         },
//         gradientXY: {
//           '0%, 100%': { backgroundPosition: '0% 0%' },
//           '50%': { backgroundPosition: '100% 100%' },
//         },
//         'fade-in': {
//           '0%': { opacity: '0', transform: 'translateY(10px)' },
//           '100%': { opacity: '1', transform: 'translateY(0)' },
//         },
//         'slide-up': {
//           '0%': { opacity: '0', transform: 'translateY(20px)' },
//           '100%': { opacity: '1', transform: 'translateY(0)' },
//         },
//         'pulse-slow': {
//           '0%, 100%': { opacity: '0.2' },
//           '50%': { opacity: '0.4' },
//         },
//       },
//       animation: {
//         'gradient-x': 'gradientX 2s ease infinite',
//         'gradient-y': 'gradientY 2s ease infinite',
//         'gradient-xy': 'gradientXY 2s ease infinite',
//         'fade-in': 'fade-in 0.5s ease-out',
//         'slide-up': 'slide-up 0.6s ease-out',
//         'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
//       },
//       backgroundSize: {
//         '400': '400% 400%', // makes the gradient animate smoothly
//       },
//       colors: {
//         // Text colors
//         lightText: '#041125ff',
//         darkText: '#ffffff',

//         // Accent colors
//         lightAccent: '#09154eff',  // gold for hover in light mode
//         darkAccent: '#ffffffff',   // darker muted gold for dark mode

//         // Light mode gradient colors
//         lightBgFrom:  '#71dbd4ff',
//         lightBgVia: '#4c82e6ff',
//         lightBgTo: '#5c5cf3ff',

//         // Dark mode: darker versions of same colors
//         darkBgFrom:  '#2b6b6b',
//         darkBgVia: '#3d5a80',
//         darkBgTo: '#3f3f83',
//       }
//     },
//   },
//   plugins: [],
// }


/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
      // ... animációk maradnak változatlanul ...
      colors: {
        // --- Letisztult, Egyszerű Paletta (Kulcsok megtartva a hiba elkerülésére) ---
        black: '#000000',
        white: '#ffffff',
        
        // A neonGreen-t átírjuk egy szoftabb, stílusosabb zöldre vagy szürkére
        // Ha teljesen elhagynád a zöldet, írd át '#ffffff'-re
        neonGreen: '#06b6d4', 

        // Szövegek
        lightText: '#1a1a1a', 
        darkText: '#f5f5f5', 

        // Accent színek - ezeket is simítjuk
        lightAccent: '#000000',
        darkAccent: '#ffffff', 

        // HÁTTÉR SZÍNEK (Itt volt a hiba az index.css-ben)
        // Megtartjuk a neveket, de mindet sötétre/feketére állítjuk a letisztult hatásért
        lightBgFrom: '#f9fafb',
        lightBgVia: '#f3f4f6',
        lightBgTo: '#e5e7eb',

        darkBgFrom: '#000000', // Tiszta fekete
        darkBgVia: '#050505',  // Nagyon sötét szürke
        darkBgTo: '#0a0a0a',   // Enyhe mélység
        
        // Panel és keret színek
        panelDark: '#080808',
        borderGreen: 'rgba(255, 255, 255, 0.1)', // A név maradt, de a szín már halk szürke
      }
    },
  },
  plugins: [],
}