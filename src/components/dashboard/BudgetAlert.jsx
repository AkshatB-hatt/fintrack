// src/components/dashboard/BudgetAlert.jsx

import { useState } from 'react'
import { AlertTriangle, X } from 'lucide-react'
import { BUDGET_STATUS, ALL_CATEGORIES } from '@/utils/constants'
import { formatCurrency } from '@/utils/formatters'
import styles from './BudgetAlert.module.css'

// =====================================================
// BudgetAlert — alert banner + progress bars
//
// Props:
//   budgets → [{ id, category, limit, spent }]
// =====================================================
export default function BudgetAlert({ budgets = [] }) {
  const [dismissed, setDismissed] = useState(false)

  // Find budgets that are over 80% — these trigger the alert banner
  const nearLimit = budgets.filter(b => (b.spent / b.limit) * 100 >= 80)

  // Get category metadata (emoji, color) by key
  const getCatMeta = (key) =>
    ALL_CATEGORIES.find(c => c.key === key) ?? { emoji: '💸', color: '#6b7280' }

  // Determine progress bar class based on percentage
  const getStatusClass = (pct) => {
    if (pct >= 90) return styles.danger
    if (pct >= 75) return styles.warn
    return styles.safe
  }

  return (
    <div className={styles.wrap}>

      {/* ── Alert banner — shown when any budget is near limit ── */}
      {nearLimit.length > 0 && !dismissed && (
        <div className={styles.alert}>
          <AlertTriangle size={18} className={styles.alertIcon} />
          <div className={styles.alertText}>
            <p className={styles.alertTitle}>
              {nearLimit.length} budget{nearLimit.length > 1 ? 's' : ''} near limit
            </p>
            <p className={styles.alertDesc}>
              {/* Show the first over-limit category as the main warning */}
              {getCatMeta(nearLimit[0].category).emoji} {nearLimit[0].category} is at{' '}
              {Math.round((nearLimit[0].spent / nearLimit[0].limit) * 100)}% —{' '}
              {formatCurrency(nearLimit[0].limit - nearLimit[0].spent)} remaining.
              {/* Phase 3: clicking "Set up alerts" opens notification settings */}
            </p>
          </div>
          <button
            className={styles.dismissBtn}
            onClick={() => setDismissed(true)}
            aria-label="Dismiss alert"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* ── Budget progress bars ── */}
      {budgets.length > 0 && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Budget Status</h3>
          <div className={styles.list}>
            {budgets.map((budget) => {
              const pct     = Math.min(Math.round((budget.spent / budget.limit) * 100), 100)
              const cat     = getCatMeta(budget.category)
              const remaining = budget.limit - budget.spent

              return (
                <div key={budget.id} className={styles.budgetItem}>

                  <div className={styles.budgetRow}>
                    <div className={styles.budgetLeft}>
                      <span>{cat.emoji}</span>
                      <span className={styles.budgetName}>{budget.category}</span>
                    </div>
                    <div className={styles.budgetRight}>
                      <span className={styles.budgetSpent}>
                        {formatCurrency(budget.spent)}
                      </span>
                      <span className={styles.budgetLimit}>
                        / {formatCurrency(budget.limit)}
                      </span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className={styles.barBg}>
                    <div
                      className={`${styles.barFill} ${getStatusClass(pct)}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {/* Percentage + remaining */}
                  <div className={styles.budgetFooter}>
                    <span
                      className={styles.budgetPct}
                      style={{
                        color: pct >= 90
                          ? 'var(--accent-red)'
                          : pct >= 75
                            ? 'var(--accent-amber)'
                            : 'var(--accent-green)',
                      }}
                    >
                      {pct}%
                    </span>
                    <span className={styles.budgetRemaining}>
                      {remaining > 0
                        ? `${formatCurrency(remaining)} left`
                        : 'Over budget!'}
                    </span>
                  </div>

                </div>
              )
            })}
          </div>
        </div>
      )}

    </div>
  )
}