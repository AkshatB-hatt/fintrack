// src/components/common/Button.jsx

import styles from './Button.module.css'

// =====================================================
// Button — reusable across entire app
//
// Props:
//   variant  → 'primary' | 'secondary' | 'danger' | 'income' | 'expense'
//   size     → 'sm' | 'md' | 'lg'
//   full     → true = full width
//   loading  → true = shows spinner, disables click
//   icon     → JSX element (lucide icon)
//   onClick  → handler function
//   type     → 'button' | 'submit' | 'reset'
//
// Usage:
//   <Button variant="primary" onClick={handleSave}>Save</Button>
//   <Button variant="danger" size="sm" icon={<Trash2 />}>Delete</Button>
//   <Button variant="primary" loading={isSubmitting} full>Sign In</Button>
// =====================================================
export default function Button({
  children,
  variant  = 'primary',
  size     = 'md',
  full     = false,
  loading  = false,
  disabled = false,
  icon     = null,
  onClick,
  type     = 'button',
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={[
        styles.btn,
        styles[variant],   // e.g. styles.primary
        styles[size],      // e.g. styles.md
        full     ? styles.full    : '',
        loading  ? styles.loading : '',
        className,
      ].join(' ')}
    >
      {/* Spinner shown when loading=true */}
      {loading && <span className={styles.spinner} />}

      {/* Icon shown when passed and not loading */}
      {!loading && icon && <span className={styles.icon}>{icon}</span>}

      {/* Button label */}
      {children}
    </button>
  )
}