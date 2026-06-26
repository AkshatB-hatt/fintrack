// src/App.jsx

import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

// Pages
import Login           from './pages/Login'
import Register        from './pages/Register'
import Dashboard       from './pages/Dashboard'
import AddTransaction  from './pages/AddTransaction'
import Transactions    from './pages/Transactions'
import Analytics       from './pages/Analytics'

// Layout shell
import AppLayout       from './components/common/AppLayout'

// ─────────────────────────────────────────────
// ProtectedRoute
// If user is not logged in, redirect to /login
// ─────────────────────────────────────────────
function ProtectedRoute({ children }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  return <AppLayout>{children}</AppLayout>
}

// ─────────────────────────────────────────────
// PublicRoute
// If user is already logged in, redirect to /dashboard
// ─────────────────────────────────────────────
function PublicRoute({ children }) {
  const { user } = useAuth()

  if (user) return <Navigate to="/dashboard" replace />

  return children
}

// ─────────────────────────────────────────────
// App - route map
// ─────────────────────────────────────────────
export default function App() {
  return (
    <Routes>

      {/* Default route */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Public routes - only for guests */}
      <Route path="/login" element={
        <PublicRoute><Login /></PublicRoute>
      }/>
      <Route path="/register" element={
        <PublicRoute><Register /></PublicRoute>
      }/>

      {/* Protected routes - only for logged in users */}
      <Route path="/dashboard" element={
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      }/>
      <Route path="/add-transaction" element={
        <ProtectedRoute><AddTransaction /></ProtectedRoute>
      }/>
      <Route path="/transactions" element={
        <ProtectedRoute><Transactions /></ProtectedRoute>
      }/>
      <Route path="/analytics" element={
        <ProtectedRoute><Analytics /></ProtectedRoute>
      }/>

      {/* Catch-all - redirect unknown URLs to dashboard */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />

    </Routes>
  )
}