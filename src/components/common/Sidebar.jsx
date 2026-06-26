// src/components/common/Sidebar.jsx

import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, BarChart2, PlusCircle,
  Receipt, Target, Upload, LogOut
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { NAV_LINKS } from '@/utils/constants'
import styles from './Sidebar.module.css'

// Maps icon string names (from constants.js) to actual lucide components
// This way constants.js stays clean — no React imports needed there
const ICON_MAP = {
  LayoutDashboard,
  BarChart2,
  PlusCircle,
  Receipt,
  Target,
  Upload,
}

// =====================================================
// Sidebar
// Props:
//   isOpen   → boolean — controls mobile drawer open/close
//   onClose  → function — called when overlay is clicked on mobile
// =====================================================
export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // User initials for avatar fallback (e.g. "Ravi Kumar" → "RK")
  const initials = user
    ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase()
    : '?'

  return (
    <>
      {/* Mobile overlay — clicking it closes the sidebar */}
      {isOpen && (
        <div className={styles.overlay} onClick={onClose} />
      )}

      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>

        {/* ── Logo ── */}
        <div className={styles.logo}>
          <span className={styles.logoMark}>FinTrack</span>
          <span className={styles.logoSub}>Finance Manager</span>
        </div>

        {/* ── Navigation ── */}
        <nav className={styles.nav}>
          {NAV_LINKS.map((section) => (
            <div key={section.section}>

              {/* Section label e.g. "Overview", "Transactions" */}
              <span className={styles.sectionLabel}>{section.section}</span>

              {section.items.map((item) => {
                const Icon = ICON_MAP[item.icon]
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose} // Close drawer on mobile after navigation
                    className={({ isActive }) =>
                      `${styles.navItem} ${isActive ? styles.active : ''}`
                    }
                  >
                    {/* NavLink from React Router automatically adds
                        isActive=true when the current URL matches item.path */}
                    {Icon && <Icon size={17} className={styles.navIcon} />}
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </div>
          ))}
        </nav>

        {/* ── Footer — user pill + logout ── */}
        <div className={styles.footer}>
          <div className={styles.userPill}>
            <div className={styles.avatar}>{initials}</div>
            <div className={styles.userInfo}>
              <div className={styles.userName}>
                {user?.firstName} {user?.lastName}
              </div>
              <div className={styles.userEmail}>{user?.email}</div>
            </div>
          </div>

          <button className={styles.logoutBtn} onClick={handleLogout}>
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>

      </aside>
    </>
  )
}