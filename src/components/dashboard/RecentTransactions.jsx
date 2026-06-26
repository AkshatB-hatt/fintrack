// src/components/dashboard/RecentTransactions.jsx

import { useNavigate } from 'react-router-dom'
import { Pencil, Trash2 } from 'lucide-react'
import { ALL_CATEGORIES } from '@/utils/constants'
import { formatCurrency, formatDateShort } from '@/utils/formatters'
import styles from './RecentTransactions.module.css'

// =====================================================
// RecentTransactions
//
// Props:
//   transactions    → full array (we slice to 6 inside)
//   onEdit          → fn(transaction) — opens edit modal
//   onDelete        → fn(id) — deletes after confirmation
// =====================================================
export default function RecentTransactions({ transactions = [], onEdit, onDelete }) {
  const navigate = useNavigate()

  // Only show the 6 most recent on dashboard
  const recent = transactions.slice(0, 6)

  // Look up category metadata (emoji, color) by category key
  const getCatMeta = (key) =>
    ALL_CATEGORIES.find(c => c.key === key) ?? { emoji: '💸', color: '#6b7280' }

  if (!recent.length) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📭</div>
        <p>No transactions yet. <span onClick={() => navigate('/add-transaction')} className={styles.emptyLink}>Add your first one →</span></p>
      </div>
    )
  }

  return (
    <div className={styles.wrap}>

      {/* Section header */}
      <div className={styles.header}>
        <h3 className={styles.title}>Recent Transactions</h3>
        <button
          className={styles.seeAll}
          onClick={() => navigate('/transactions')}
        >
          See all →
        </button>
      </div>

      {/* Transaction list */}
      <div className={styles.list}>
        {recent.map((txn) => {
          const cat = getCatMeta(txn.category)
          return (
            <div key={txn.id} className={styles.item}>

              {/* Category emoji circle */}
              <div
                className={styles.emoji}
                style={{ background: `${cat.color}18` }}
              >
                {cat.emoji}
              </div>

              {/* Description + meta */}
              <div className={styles.info}>
                <div className={styles.desc}>{txn.description}</div>
                <div className={styles.meta}>
                  {formatDateShort(txn.date)} · {txn.method}
                  <span
                    className={styles.badge}
                    style={{
                      background: `${cat.color}15`,
                      color: cat.color,
                    }}
                  >
                    {txn.category}
                  </span>
                </div>
              </div>

              {/* Amount */}
              <div className={`${styles.amount} ${txn.type === 'income' ? styles.income : styles.expense}`}>
                {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
              </div>

              {/* Edit / Delete — visible on hover */}
              <div className={styles.actions}>
                <button
                  className={`${styles.actionBtn} ${styles.editBtn}`}
                  onClick={() => onEdit(txn)}
                  title="Edit"
                >
                  <Pencil size={13} />
                </button>
                <button
                  className={`${styles.actionBtn} ${styles.deleteBtn}`}
                  onClick={() => onDelete(txn.id)}
                  title="Delete"
                >
                  <Trash2 size={13} />
                </button>
              </div>

            </div>
          )
        })}
      </div>
    </div>
  )
}