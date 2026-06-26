// src/pages/AddTransaction.jsx

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import { useTransactions } from '@/hooks/useTransactions'
import TransactionForm from '@/components/transactions/TransactionForm'
import styles from './AddTransaction.module.css'

export default function AddTransaction() {
  const { addTransaction, loading } = useTransactions()
  const navigate = useNavigate()

  const [success, setSuccess] = useState(false)

  const handleSubmit = async (formData) => {
    const result = await addTransaction(formData)

    if (result.success) {
      // Show success state briefly then reset form
      setSuccess(true)
      setTimeout(() => {
        setSuccess(false)
      }, 2500)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>

        {/* ── Page header ── */}
        <div className={styles.header}>
          <h2 className={styles.title}>Add Transaction</h2>
          <p className={styles.sub}>Record a new income or expense entry</p>
        </div>

        {/* ── Success banner — shown after save ── */}
        {success && (
          <div className={styles.successBanner}>
            <CheckCircle size={18} />
            Transaction saved successfully!
            <button
              className={styles.viewBtn}
              onClick={() => navigate('/transactions')}
            >
              View history →
            </button>
          </div>
        )}

        {/* ── Form card ── */}
        <div className={styles.card}>
          <TransactionForm
            onSubmit={handleSubmit}
            loading={loading}
          />
        </div>

      </div>
    </div>
  )
}