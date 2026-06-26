// src/pages/Analytics.jsx

import { useTransactions } from '@/hooks/useTransactions'
import { MOCK_MONTHLY } from '@/data/mockData'
import { formatCurrency, getSavingsRate } from '@/utils/formatters'
import SpendingChart from '@/components/dashboard/SpendingChart'
import styles from './Analytics.module.css'

// Spending insights — static for Phase 1
// Phase 3: generate these dynamically from real transaction patterns
const INSIGHTS = [
  {
    icon: '📈',
    title: 'Top spending category',
    desc: 'Food & Dining accounts for 33% of your expenses. Consider meal planning to cut costs.',
  },
  {
    icon: '🎯',
    title: 'Savings on track',
    desc: 'Your savings rate is excellent! The recommended minimum is 20%. Keep it up.',
  },
  {
    icon: '⚡',
    title: 'Subscriptions check',
    desc: '₹2,800 in subscriptions this month. Review unused services to reduce burn.',
  },
  {
    icon: '🔮',
    title: 'AI Recommendations — coming soon',
    desc: 'Phase 3 will add smart suggestions based on your real spending patterns.',
  },
]

export default function Analytics() {
  const { monthlyData, categoryData } = useTransactions()

  return (
    <div className={styles.page}>

      {/* ── Charts row ── */}
      <SpendingChart
        monthlyData={monthlyData}
        categoryData={categoryData}
      />

      {/* ── Bottom grid: insights + monthly table ── */}
      <div className={styles.bottomGrid}>

        {/* Spending insights */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Spending Insights</h3>
          <div className={styles.insightsList}>
            {INSIGHTS.map(insight => (
              <div key={insight.title} className={styles.insightCard}>
                <span className={styles.insightIcon}>{insight.icon}</span>
                <div>
                  <p className={styles.insightTitle}>{insight.title}</p>
                  <p className={styles.insightDesc}>{insight.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly summary table */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Monthly Summary</h3>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Income</th>
                  <th>Expenses</th>
                  <th>Savings</th>
                  <th>Rate</th>
                </tr>
              </thead>
              <tbody>
                {/* Show most recent month first */}
                {[...MOCK_MONTHLY].reverse().map(row => {
                  const savings = row.income - row.expense
                  const rate    = getSavingsRate(row.income, row.expense).toFixed(1)
                  return (
                    <tr key={row.month}>
                      <td className={styles.tdMonth}>{row.month}</td>
                      <td className={styles.tdIncome}>
                        {formatCurrency(row.income)}
                      </td>
                      <td className={styles.tdExpense}>
                        {formatCurrency(row.expense)}
                      </td>
                      <td className={styles.tdSavings}>
                        {formatCurrency(savings)}
                      </td>
                      <td className={styles.tdRate}>{rate}%</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  )
}