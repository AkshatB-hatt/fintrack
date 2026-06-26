// src/components/dashboard/SpendingChart.jsx

import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'
import { CHART_COLORS } from '@/utils/constants'
import { formatCurrencyCompact } from '@/utils/formatters'
import styles from './SpendingChart.module.css'

// =====================================================
// Custom Tooltip — shown on bar chart hover
// Recharts passes payload automatically
// =====================================================
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className={styles.tooltip}>
      <p className={styles.tooltipLabel}>{label}</p>
      {payload.map((entry) => (
        <p
          key={entry.name}
          className={styles.tooltipRow}
          style={{ color: entry.color }}
        >
          {entry.name === 'income' ? '📥' : '📤'} {entry.name}:{' '}
          <strong>{formatCurrencyCompact(entry.value)}</strong>
        </p>
      ))}
    </div>
  )
}

// =====================================================
// SpendingChart
//
// Props:
//   monthlyData  → [{ month, income, expense }]  — for bar chart
//   categoryData → [{ category, amount, percent }] — for donut chart
// =====================================================
export default function SpendingChart({ monthlyData = [], categoryData = [] }) {
  // Period tab state — 6M | 1Y | All
  // Phase 3: changing tab fires GET /api/analytics?period=6m
  const [activePeriod, setActivePeriod] = useState('6M')
  const periods = ['6M', '1Y', 'All']

  return (
    <div className={styles.grid}>

      {/* ── Bar Chart — Income vs Expenses ── */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Income vs Expenses</h3>

          {/* Period tabs */}
          <div className={styles.tabs}>
            {periods.map((p) => (
              <button
                key={p}
                className={`${styles.tab} ${activePeriod === p ? styles.tabActive : ''}`}
                onClick={() => setActivePeriod(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Recharts bar chart — fully responsive */}
        <ResponsiveContainer width="100%" height={200}>
          <BarChart
            data={monthlyData}
            barGap={4}
            margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
          >
            {/* X axis shows month names */}
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}
              axisLine={false}
              tickLine={false}
            />
            {/* Y axis shows compact currency */}
            <YAxis
              tickFormatter={formatCurrencyCompact}
              tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-input)' }} />

            {/* Income bars — green */}
            <Bar
              dataKey="income"
              fill="var(--accent-green)"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
            {/* Expense bars — red */}
            <Bar
              dataKey="expense"
              fill="var(--accent-red)"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
              opacity={0.85}
            />
          </BarChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span className={styles.dot} style={{ background: 'var(--accent-green)' }} />
            Income
          </span>
          <span className={styles.legendItem}>
            <span className={styles.dot} style={{ background: 'var(--accent-red)' }} />
            Expenses
          </span>
        </div>
      </div>

      {/* ── Donut Chart — Spending by Category ── */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Spending by Category</h3>
        </div>

        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={52}   /* innerRadius > 0 makes it a donut */
              outerRadius={80}
              paddingAngle={2}
            >
              {categoryData.map((entry, index) => (
                <Cell
                  key={entry.category}
                  fill={CHART_COLORS[index % CHART_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatCurrencyCompact(value)}
              contentStyle={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Category list with color dots + percentages */}
        <div className={styles.catList}>
          {categoryData.slice(0, 5).map((item, index) => (
            <div key={item.category} className={styles.catRow}>
              <div className={styles.catLeft}>
                <span
                  className={styles.catDot}
                  style={{ background: CHART_COLORS[index % CHART_COLORS.length] }}
                />
                <span className={styles.catName}>{item.category}</span>
              </div>
              <span className={styles.catPct}>{item.percent}%</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}