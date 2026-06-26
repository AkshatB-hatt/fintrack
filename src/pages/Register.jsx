// src/pages/Register.jsx

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, User } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import Button from '@/components/common/Button'
import styles from './Auth.module.css'

export default function Register() {
  const { register, loading } = useAuth()
  const navigate = useNavigate()

  // ── Form state ────────────────────────────────────
  const [firstName,   setFirstName]   = useState('')
  const [lastName,    setLastName]    = useState('')
  const [email,       setEmail]       = useState('')
  const [password,    setPassword]    = useState('')
  const [confirmPwd,  setConfirmPwd]  = useState('')
  const [showPwd,     setShowPwd]     = useState(false)
  const [errors,      setErrors]      = useState({})

  // ── Validation ────────────────────────────────────
  const validate = () => {
    const e = {}
    if (!firstName.trim())  e.firstName  = 'First name is required'
    if (!email.trim())      e.email      = 'Email is required'
    if (!password)          e.password   = 'Password is required'
    if (password.length < 8)
      e.password = 'Password must be at least 8 characters'
    if (password !== confirmPwd)
      e.confirmPwd = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  // ── Submit ────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    const result = await register(firstName, lastName, email, password)

    if (result.success) {
      navigate('/dashboard')
    } else {
      setErrors({ global: result.message || 'Registration failed.' })
    }
  }

  return (
    <div className={styles.page}>

      {/* ── Left visual panel — same structure as Login ── */}
      <div className={styles.visual}>
        <div className={styles.visualInner}>
          <div className={styles.logoMark}>FinTrack</div>
          <p className={styles.tagline}>
            Join thousands who've taken control of their finances.
            Start your journey today — it's free.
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

          <h1 className={styles.formTitle}>Create account</h1>
          <p className={styles.formSub}>Start tracking your finances today</p>

          {errors.global && (
            <div className={styles.errorBanner}>{errors.global}</div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>

            {/* First + Last name row */}
            <div className={styles.nameRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>First Name</label>
                <div className={styles.inputWrap}>
                  <User size={16} className={styles.inputIcon} />
                  <input
                    className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`}
                    placeholder="Ravi"
                    value={firstName}
                    onChange={e => {
                      setFirstName(e.target.value)
                      if (errors.firstName) setErrors(p => ({ ...p, firstName: '' }))
                    }}
                  />
                </div>
                {errors.firstName && (
                  <p className={styles.fieldError}>{errors.firstName}</p>
                )}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Last Name</label>
                <div className={styles.inputWrap}>
                  <User size={16} className={styles.inputIcon} />
                  <input
                    className={styles.input}
                    placeholder="Kumar"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Email address</label>
              <div className={styles.inputWrap}>
                <Mail size={16} className={styles.inputIcon} />
                <input
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors(p => ({ ...p, email: '' }))
                  }}
                />
              </div>
              {errors.email && (
                <p className={styles.fieldError}>{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Password</label>
              <div className={styles.inputWrap}>
                <Lock size={16} className={styles.inputIcon} />
                <input
                  className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                  type={showPwd ? 'text' : 'password'}
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors(p => ({ ...p, password: '' }))
                  }}
                />
                <button
                  type="button"
                  className={styles.pwdToggle}
                  onClick={() => setShowPwd(p => !p)}
                  tabIndex={-1}
                >
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && (
                <p className={styles.fieldError}>{errors.password}</p>
              )}
            </div>

            {/* Confirm password */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Confirm Password</label>
              <div className={styles.inputWrap}>
                <Lock size={16} className={styles.inputIcon} />
                <input
                  className={`${styles.input} ${errors.confirmPwd ? styles.inputError : ''}`}
                  type={showPwd ? 'text' : 'password'}
                  placeholder="Repeat your password"
                  value={confirmPwd}
                  onChange={e => {
                    setConfirmPwd(e.target.value)
                    if (errors.confirmPwd) setErrors(p => ({ ...p, confirmPwd: '' }))
                  }}
                />
              </div>
              {errors.confirmPwd && (
                <p className={styles.fieldError}>{errors.confirmPwd}</p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              full
              loading={loading}
            >
              Create account →
            </Button>

          </form>

          <p className={styles.switchText}>
            Already have an account?{' '}
            <Link to="/login" className={styles.switchLink}>
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

const FEATURES = [
  { icon: '🔐', text: 'Bank-level JWT security' },
  { icon: '📱', text: 'Works on mobile & desktop' },
  { icon: '💰', text: 'Unlimited transactions' },
  { icon: '🎯', text: 'Custom budget categories' },
]