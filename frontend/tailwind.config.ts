import type { Config } from "tailwindcss";
import { nextui } from "@nextui-org/react";

import { fontFamily } from 'tailwindcss/defaultTheme'

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      keyframes: {
        rainbow: {
          '0%': { color: '#ff0000' },
          '14%': { color: '#ff7f00' },
          '28%': { color: '#ffff00' },
          '42%': { color: '#00ff00' },
          '57%': { color: '#0000ff' },
          '71%': { color: '#4b0082' },
          '85%': { color: '#8f00ff' },
          '100%': { color: '#ff0000' },
        },
        slideOutUp: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-100%)', opacity: '0' }
        },
        slideInDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        arcade: {
          purple: "#8B5CF6",
          pink: "#EC4899", 
          "dark-blue": "#1E3A8A",
          "light-purple": "#A78BFA",
          "light-pink": "#F472B6",
          "light-blue": "#3B82F6",
        }
      },
      fontFamily: {
        sans: ['"Press Start 2P"', ...fontFamily.sans],
      },
      animation: {
        rainbow: 'rainbow 4s linear infinite',
        slideOutUp: 'slideOutUp 1s ease-in-out forwards',
        slideInDown: 'slideInDown 1s ease-in-out forwards'
      },
    },
  },
  plugins: [nextui()]
} satisfies Config;
