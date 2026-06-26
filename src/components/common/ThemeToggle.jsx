// src/components/common/ThemeToggle.jsx

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import styles from './ThemeToggle.module.css'

// =====================================================
// ThemeToggle — used in Navbar.jsx
// No props needed — reads everything from context
// =====================================================
export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      className={styles.toggle}
      onClick={toggleTheme}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label="Toggle theme"
    >
      {/* Sun icon for light mode, Moon for dark */}
      <span className={styles.icon}>
        {isDark ? <Sun size={14} /> : <Moon size={14} />}
      </span>

      {/* Sliding pill indicator */}
      <span className={`${styles.pill} ${isDark ? styles.right : styles.left}`} />
    </button>
  )
}