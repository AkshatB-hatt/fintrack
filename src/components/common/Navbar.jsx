// src/components/common/Navbar.jsx

import { useLocation } from 'react-router-dom'
import { Bell, Menu } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import styles from './Navbar.module.css'

// Maps route paths to human-readable page titles
const PAGE_TITLES = {
  '/dashboard':       { title: 'Dashboard',           sub: 'Welcome back 👋' },
  '/analytics':       { title: 'Analytics',           sub: 'Your financial overview' },
  '/add-transaction': { title: 'Add Transaction',     sub: 'Record a new entry' },
  '/transactions':    { title: 'Transaction History', sub: 'All your records' },
  '/budgets':         { title: 'Budgets',             sub: 'Manage spending limits' },
  '/export':          { title: 'Export Data',         sub: 'Download your records' },
}

// =====================================================
// Navbar
// Props:
//   onMenuClick  → function — opens sidebar on mobile
//   hasAlert     → boolean — shows red dot on bell icon
// =====================================================
export default function Navbar({ onMenuClick, hasAlert = true }) {
  const location  = useLocation()

  // Get page meta from current URL path
  const pageMeta  = PAGE_TITLES[location.pathname] ?? {
    title: 'FinTrack',
    sub: '',
  }

  return (
    <header className={styles.navbar}>

      <div className={styles.left}>
        {/* Hamburger — only visible on mobile */}
        <button
          className={styles.menuBtn}
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <div>
          <h1 className={styles.title}>{pageMeta.title}</h1>
          <p className={styles.sub}>{pageMeta.sub}</p>
        </div>
      </div>

      <div className={styles.right}>
        {/* Dark mode toggle — ThemeToggle.jsx */}
        <ThemeToggle />

        {/* Notification bell
            Phase 3: clicking this opens a notification drawer
            showing budget alerts + monthly summary reminders */}
        <button className={styles.bellBtn} aria-label="Notifications">
          <Bell size={18} />
          {/* Red dot shown when there are unread alerts */}
          {hasAlert && <span className={styles.bellDot} />}
        </button>
      </div>

    </header>
  )
}