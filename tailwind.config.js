/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Indian Heritage Colors
        'royal-saffron': '#FF9933',
        'emerald-green': '#138808',
        'temple-gold': '#DAA520',
        'peacock-blue': '#0F52BA',
        'terracotta': '#E07856',
        'sandalwood': '#F4C430',
        'lotus-pink': '#FF69B4',
        
        // Enhanced existing colors
        primary: '#8B4513',
        secondary: '#FFD700',
        accent: '#FF6B35',
        'bg-gradient-1': '#FFF8DC',
        'bg-gradient-2': '#F5E6D3',
        'text-light': '#f5f5f5',
        'text-dark': '#2C1810',
        'card-bg': 'rgba(255,255,255,0.75)',
        'card-border': 'rgba(218,165,32,0.3)'
      },
      animation: {
        shimmer: 'shimmer 20s linear infinite',
        fadeIn: 'fadeIn 0.6s ease',
        fadeInUp: 'fadeInUp 0.8s ease',
        slideInLeft: 'slideInLeft 0.6s ease',
        slideInRight: 'slideInRight 0.6s ease',
        pulse: 'pulse 2s ease infinite',
        fadeOut: 'fadeOut 3s ease forwards',
        float: 'float 3s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite',
        bounce: 'bounce 1s infinite'
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translate(-50%,-50%) rotate(0deg)' },
          '100%': { transform: 'translate(-50%,-50%) rotate(360deg)' }
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-50px)' },
          to: { opacity: '1', transform: 'translateX(0)' }
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(50px)' },
          to: { opacity: '1', transform: 'translateX(0)' }
        },
        fadeOut: {
          to: { opacity: '0', visibility: 'hidden' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,215,0,0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255,215,0,0.8)' }
        }
      },
      backgroundImage: {
        'indian-pattern': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23DAA520\" fill-opacity=\"0.08\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
      }
    },
  },
  plugins: [],
}
