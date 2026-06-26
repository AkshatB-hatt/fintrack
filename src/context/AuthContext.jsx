// src/context/AuthContext.jsx

import { createContext, useContext, useState } from 'react'
import { STORAGE_KEYS } from '@/utils/constants'
import { MOCK_USER } from '@/data/mockData'

const AuthContext = createContext(null)

// =====================================================
// AuthProvider — wraps the entire app in main.jsx
// =====================================================
export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    // On refresh — check if user was already logged in
    // Phase 3: also validate the JWT token expiry here
    const saved = localStorage.getItem(STORAGE_KEYS.USER)
    return saved ? JSON.parse(saved) : null
  })

  const [token, setToken] = useState(() => {
    // Phase 3: This JWT token gets sent with every API request
    // as: Authorization: Bearer <token>
    return localStorage.getItem(STORAGE_KEYS.TOKEN) || null
  })

  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  // =====================================================
  // login — called from Login.jsx on form submit
  // =====================================================
  const login = async (email, password) => {
    setLoading(true)
    setError(null)

    try {
      // ── Phase 3: replace the block below with this ──
      // const res  = await fetch('/api/auth/login', {
      //   method:  'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body:    JSON.stringify({ email, password }),
      // })
      // const data = await res.json()
      // if (!res.ok) throw new Error(data.message)
      // const { user, token } = data
      // ─────────────────────────────────────────────────

      // Phase 1 mock — simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800))

      // Basic mock validation
      if (email === '' || password === '') {
        throw new Error('Please fill in all fields')
      }

      const loggedInUser = MOCK_USER
      const mockToken    = 'mock-jwt-token-phase1'

      // Persist to localStorage
      localStorage.setItem(STORAGE_KEYS.USER,  JSON.stringify(loggedInUser))
      localStorage.setItem(STORAGE_KEYS.TOKEN, mockToken)

      setUser(loggedInUser)
      setToken(mockToken)

      return { success: true }

    } catch (err) {
      setError(err.message)
      return { success: false, message: err.message }
    } finally {
      setLoading(false)
    }
  }

  // =====================================================
  // register — called from Register.jsx on form submit
  // =====================================================
  const register = async (firstName, lastName, email, password) => {
    setLoading(true)
    setError(null)

    try {
      // ── Phase 3: replace with ──
      // const res  = await fetch('/api/auth/register', {
      //   method:  'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body:    JSON.stringify({ firstName, lastName, email, password }),
      // })
      // const data = await res.json()
      // if (!res.ok) throw new Error(data.message)
      // ──────────────────────────

      await new Promise(resolve => setTimeout(resolve, 800))

      if (!firstName || !email || !password) {
        throw new Error('Please fill in all fields')
      }

      const newUser   = { ...MOCK_USER, firstName, lastName, email }
      const mockToken = 'mock-jwt-token-phase1'

      localStorage.setItem(STORAGE_KEYS.USER,  JSON.stringify(newUser))
      localStorage.setItem(STORAGE_KEYS.TOKEN, mockToken)

      setUser(newUser)
      setToken(mockToken)

      return { success: true }

    } catch (err) {
      setError(err.message)
      return { success: false, message: err.message }
    } finally {
      setLoading(false)
    }
  }

  // =====================================================
  // logout — clears everything, redirects to /login
  // =====================================================
  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.USER)
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    // Phase 3: also call POST /api/auth/logout to invalidate token server-side
    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// =====================================================
// useAuth — custom hook to consume AuthContext
// Usage: const { user, login, logout } = useAuth()
// =====================================================
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}