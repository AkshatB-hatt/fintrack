// src/pages/Login.jsx

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import Button from '@/components/common/Button'
import styles from './Auth.module.css'

export default function Login() {
  const { login, loading } = useAuth()
  const navigate = useNavigate()

  // ── Form state ────────────────────────────────────
  const [email,       setEmail]       = useState('')
  const [password,    setPassword]    = useState('')
  const [showPwd,     setShowPwd]     = useState(false)
  const [error,       setError]       = useState('')

  // ── Submit ────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Basic client-side check before hitting the API
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    const result = await login(email, password)

    if (result.success) {
      // ProtectedRoute in App.jsx will redirect but
      // we also push manually for instant feedback
      navigate('/dashboard')
    } else {
      setError(result.message || 'Login failed. Please try again.')
    }
  }

  return (
    <div className={styles.page}>

      {/* ── Left visual panel ── */}
      <div className={styles.visual}>
        <div className={styles.visualInner}>
          <div className={styles.logoMark}>FinTrack</div>
          <p className={styles.tagline}>
            Your complete personal finance companion.
            Track, analyse, and grow your wealth with clarity.
          </p>
          <div className={styles.featureList}>
            {FEATURES.map(f => (
              <div key={f.text} className={styles.featureItem}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className={styles.formPanel}>
        <div className={styles.formWrap}>

          <h1 className={styles.formTitle}>Welcome back</h1>
          <p className={styles.formSub}>Sign in to your FinTrack account</p>

          {/* Global error message */}
          {error && <div className={styles.errorBanner}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>

            {/* Email */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Email address</label>
              <div className={styles.inputWrap}>
                <Mail size={16} className={styles.inputIcon} />
                <input
                  className={styles.input}
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Password</label>
              <div className={styles.inputWrap}>
                <Lock size={16} className={styles.inputIcon} />
                <input
                  className={styles.input}
                  type={showPwd ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                {/* Toggle password visibility */}
                <button
                  type="button"
                  className={styles.pwdToggle}
                  onClick={() => setShowPwd(p => !p)}
                  tabIndex={-1}
                >
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              full
              loading={loading}
            >
              Sign in →
            </Button>

          </form>

          <p className={styles.switchText}>
            Don't have an account?{' '}
            <Link to="/register" className={styles.switchLink}>
              Create one
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

// Feature list shown on the left visual panel
const FEATURES = [
  { icon: '📊', text: 'Smart spending analytics & insights' },
  { icon: '🔔', text: 'Budget alerts before you overspend' },
  { icon: '📤', text: 'Export reports to CSV & PDF' },
  { icon: '🌙', text: 'Beautiful dark mode interface' },
]