// src/utils/formatters.js

// =====================================================
// CURRENCY FORMATTER
// Formats a number into Indian Rupee format
// e.g. 55000 → "₹55,000"  |  1234567 → "₹12,34,567"
// =====================================================
export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '₹0'

  return new Intl.NumberFormat('en-IN', {
    style:    'currency',
    currency: 'INR',
    maximumFractionDigits: 0, // No paise — keeps UI clean
  }).format(amount)
}

// Compact version for chart labels where space is tight
// e.g. 55000 → "₹55K"  |  1200000 → "₹12L"
export const formatCurrencyCompact = (amount) => {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
  if (amount >= 1000)   return `₹${(amount / 1000).toFixed(0)}K`
  return `₹${amount}`
}

// =====================================================
// DATE FORMATTERS
// =====================================================

// Full date: "15 Mar 2025"
export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day:   'numeric',
    month: 'short',
    year:  'numeric',
  })
}

// Short date for tables: "15 Mar"
export const formatDateShort = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day:   'numeric',
    month: 'short',
  })
}

// Month + Year for chart axes: "Mar 2025"
export const formatMonthYear = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    month: 'short',
    year:  'numeric',
  })
}

// ISO format for <input type="date"> default value: "2025-03-15"
export const formatDateInput = (date = new Date()) => {
  return date.toISOString().split('T')[0]
}

// =====================================================
// PERCENTAGE FORMATTER
// e.g. 0.485 → "48.5%"
// =====================================================
export const formatPercent = (value, decimals = 1) => {
  return `${(value * 100).toFixed(decimals)}%`
}

// =====================================================
// TRANSACTION HELPERS
// =====================================================

// Get total of income OR expense from a transactions array
export const getTotal = (transactions, type) => {
  return transactions
    .filter(t => t.type === type)
    .reduce((sum, t) => sum + t.amount, 0)
}

// Calculate savings rate: (income - expense) / income
export const getSavingsRate = (income, expense) => {
  if (income === 0) return 0
  return ((income - expense) / income) * 100
}

// Group transactions by month for charts
// Returns: [{ month: 'Mar 2025', income: 55000, expense: 28340 }, ...]
export const groupByMonth = (transactions) => {
  const map = {}

  transactions.forEach(t => {
    const key = formatMonthYear(t.date)
    if (!map[key]) map[key] = { month: key, income: 0, expense: 0 }
    map[key][t.type] += t.amount
  })

  // Sort chronologically
  return Object.values(map).sort(
    (a, b) => new Date(a.month) - new Date(b.month)
  )
}

// Group transactions by category for donut chart
// Returns: [{ category: 'food', total: 9300, percent: 33 }, ...]
export const groupByCategory = (transactions) => {
  const map = {}
  const expenseOnly = transactions.filter(t => t.type === 'expense')
  const total = getTotal(expenseOnly, 'expense')

  expenseOnly.forEach(t => {
    if (!map[t.category]) map[t.category] = 0
    map[t.category] += t.amount
  })

  return Object.entries(map)
    .map(([category, amount]) => ({
      category,
      amount,
      percent: total > 0 ? Math.round((amount / total) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount) // Highest first
}