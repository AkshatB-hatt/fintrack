// src/components/common/Modal.jsx

import { useEffect } from 'react'
import { X } from 'lucide-react'
import styles from './Modal.module.css'

// =====================================================
// Modal — reusable dialog component
//
// Props:
//   isOpen    → boolean — controls visibility
//   onClose   → function — called when user closes modal
//   title     → string — modal heading
//   children  → modal body content
//   size      → 'sm' | 'md' | 'lg'
//
// Usage:
//   <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Edit Transaction">
//     <TransactionForm ... />
//   </Modal>
// =====================================================
export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
}) {

  // Close on Escape key press
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Don't render anything if closed
  if (!isOpen) return null

  return (
    // Backdrop — click outside to close
    <div
      className={styles.overlay}
      onClick={(e) => {
        // Only close if clicking the overlay itself, not the modal
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className={`${styles.modal} ${styles[size]}`}>

        {/* Header */}
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {/* Body — children rendered here */}
        <div className={styles.body}>
          {children}
        </div>

      </div>
    </div>
  )
}