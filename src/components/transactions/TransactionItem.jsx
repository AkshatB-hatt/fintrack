// src/components/transactions/TransactionItem.jsx

import { Pencil, Trash2 } from 'lucide-react'
import { ALL_CATEGORIES } from '@/utils/constants'
import { formatCurrency, formatDate } from '@/utils/formatters'
import styles from './TransactionItem.module.css'

// =====================================================
// TransactionItem — single row in transaction table
//
// Props:
//   transaction → full transaction object
//   onEdit      → fn(transaction) — opens edit modal
//   onDelete    → fn(id) — triggers delete confirmation
// =====================================================
export default function TransactionItem({ transaction, onEdit, onDelete }) {
  const { id, description, amount, type, category, date, method } = transaction

  // Look up emoji + color from constants by category key
  const catMeta = ALL_CATEGORIES.find(c => c.key === category)
    ?? { emoji: '💸', color: '#6b7280' }

  return (
    <div className={styles.row}>

      {/* ── Col 1: Emoji + Description + Method ── */}
      <div className={styles.colName}>
        <div
          className={styles.emoji}
          style={{ background: `${catMeta.color}18` }}
        >
          {catMeta.emoji}
        </div>
        <div className={styles.nameBlock}>
          <span className={styles.desc}>{description}</span>
          <span className={styles.method}>{method}</span>
        </div>
      </div>

      {/* ── Col 2: Category badge ── */}
      <div className={styles.colCategory}>
        <span
          className={styles.catBadge}
          style={{
            background: `${catMeta.color}14`,
            color: catMeta.color,
          }}
        >
          {catMeta.emoji} {category}
        </span>
      </div>

      {/* ── Col 3: Type badge (income / expense) ── */}
      <div className={styles.colType}>
        <span className={`${styles.typeBadge} ${styles[type]}`}>
          {type}
        </span>
      </div>

      {/* ── Col 4: Date ── */}
      <div className={styles.colDate}>
        {formatDate(date)}
      </div>

      {/* ── Col 5: Amount + Actions ── */}
      <div className={styles.colAmount}>
        <span className={`${styles.amount} ${type === 'income' ? styles.amtIncome : styles.amtExpense}`}>
          {type === 'income' ? '+' : '-'}{formatCurrency(amount)}
        </span>

        {/* Edit / Delete — fade in on row hover via CSS */}
        <div className={styles.actions}>
          <button
            className={`${styles.actionBtn} ${styles.editBtn}`}
            onClick={() => onEdit(transaction)}
            title="Edit transaction"
          >
            <Pencil size={13} />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.deleteBtn}`}
            onClick={() => onDelete(id)}
            title="Delete transaction"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

    </div>
  )
}