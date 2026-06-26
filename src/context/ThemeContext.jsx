// src/context/ThemeContext.jsx

import { createContext, useContext, useEffect, useState } from 'react'
import { STORAGE_KEYS } from '@/utils/constants'

// Create the context — this is the "container" that holds theme state
const ThemeContext = createContext(null)

// =====================================================
// ThemeProvider — wraps the entire app in main.jsx
// =====================================================
export function ThemeProvider({ children }) {

  const [isDark, setIsDark] = useState(() => {
    // On first load, check localStorage for saved preference
    // If user previously chose dark → start in dark mode
    const saved = localStorage.getItem(STORAGE_KEYS.THEME)
    return saved === 'dark'
  })

  useEffect(() => {
    if (isDark) {
      // Add attribute to <html> → all CSS variables switch to dark values
      document.documentElement.setAttribute('data-theme', 'dark')
      localStorage.setItem(STORAGE_KEYS.THEME, 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
      localStorage.setItem(STORAGE_KEYS.THEME, 'light')
    }
  }, [isDark]) // Runs every time isDark changes

  const toggleTheme = () => setIsDark(prev => !prev)

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// =====================================================
// useTheme — custom hook to consume this context
// Usage in any component:
//   const { isDark, toggleTheme } = useTheme()
// =====================================================
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}