// src/components/dashboard/SummaryCard.jsx

import styles from './SummaryCard.module.css'

// =====================================================
// SummaryCard — reusable stat card
//
// Props:
//   label    → string  — card heading e.g. "Total Balance"
//   value    → string  — formatted value e.g. "₹84,250"
//   trend    → string  — trend text e.g. "↑ 12% from last month"
//   trendUp  → boolean — true = green trend, false = red trend
//   icon     → string  — emoji icon e.g. "💰"
//   variant  → 'balance' | 'income' | 'expense' | 'savings'
//
// Usage:
//   <SummaryCard
//     label="Total Balance"
//     value={formatCurrency(summary.balance)}
//     trend="↑ 12% from last month"
//     trendUp={true}
//     icon="💰"
//     variant="balance"
//   />
// =====================================================
export default function SummaryCard({
  label,
  value,
  trend,
  trendUp = true,
  icon,
  variant = 'balance',
}) {
  return (
    <div className={`${styles.card} ${styles[variant]}`}>

      {/* Decorative background circle — purely visual */}
      <div className={styles.bgCircle} />

      {/* Icon box */}
      <div className={styles.iconBox}>
        <span>{icon}</span>
      </div>

      {/* Label e.g. "TOTAL BALANCE" */}
      <div className={styles.label}>{label}</div>

      {/* Main value e.g. "₹84,250" */}
      <div className={styles.value}>{value}</div>

      {/* Trend indicator e.g. "↑ 12% from last month" */}
      {trend && (
        <div className={`${styles.trend} ${trendUp ? styles.up : styles.down}`}>
          {trend}
        </div>
      )}

    </div>
  )
}