// src/components/common/AppLayout.jsx

import { useState } from 'react'
import Sidebar from './Sidebar'
import Navbar  from './Navbar'
import styles  from './AppLayout.module.css'

// =====================================================
// AppLayout — wraps every protected page
//
// Structure:
//   <AppLayout>
//     ├── <Sidebar />       (fixed left panel)
//     └── <main>
//           ├── <Navbar />  (sticky top bar)
//           └── {children} (the actual page content)
//
// Usage (already set up in App.jsx):
//   <ProtectedRoute><Dashboard /></ProtectedRoute>
//   ProtectedRoute renders: <AppLayout><Dashboard /></AppLayout>
// =====================================================
export default function AppLayout({ children }) {
  // Controls mobile sidebar drawer open/close
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className={styles.shell}>

      {/* Sidebar — passes mobile state down */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main area — everything to the right of sidebar */}
      <div className={styles.main}>

        {/* Sticky topbar */}
        <Navbar
          onMenuClick={() => setSidebarOpen(true)}
          hasAlert={true}
        />

        {/* Page content — Dashboard, Transactions, etc. */}
        <div className={styles.content}>
          {children}
        </div>

      </div>
    </div>
  )
}