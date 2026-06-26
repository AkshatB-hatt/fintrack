// src/utils/constants.js

// =====================================================
// TRANSACTION CATEGORIES
// Each has: key (used in DB), label (displayed), 
// emoji, and color (used in charts + badges)
// =====================================================
export const CATEGORIES = {
  expense: [
    { key: 'food',          label: 'Food & Dining',  emoji: '🍔', color: '#ff6b6b' },
    { key: 'transport',     label: 'Transport',       emoji: '🚗', color: '#4361ee' },
    { key: 'bills',         label: 'Bills',           emoji: '⚡', color: '#f4a261' },
    { key: 'shopping',      label: 'Shopping',        emoji: '🛍️', color: '#a855f7' },
    { key: 'entertainment', label: 'Entertainment',   emoji: '🎬', color: '#06b6d4' },
    { key: 'health',        label: 'Health',          emoji: '💊', color: '#10b981' },
    { key: 'travel',        label: 'Travel',          emoji: '✈️', color: '#3b82f6' },
    { key: 'education',     label: 'Education',       emoji: '📚', color: '#8b5cf6' },
    { key: 'other',         label: 'Other',           emoji: '💸', color: '#6b7280' },
  ],
  income: [
    { key: 'salary',        label: 'Salary',          emoji: '💼', color: '#00c896' },
    { key: 'freelance',     label: 'Freelance',       emoji: '💻', color: '#4361ee' },
    { key: 'investment',    label: 'Investment',      emoji: '📈', color: '#f4a261' },
    { key: 'business',      label: 'Business',        emoji: '🏢', color: '#a855f7' },
    { key: 'gift',          label: 'Gift',            emoji: '🎁', color: '#ec4899' },
    { key: 'rental',        label: 'Rental',          emoji: '🏠', color: '#06b6d4' },
    { key: 'refund',        label: 'Refund',          emoji: '💸', color: '#10b981' },
    { key: 'other',         label: 'Other',           emoji: '💰', color: '#6b7280' },
  ],
}

// Flat list of ALL categories (expense + income combined)
// Useful for filter dropdowns that show everything
export const ALL_CATEGORIES = [
  ...CATEGORIES.expense,
  ...CATEGORIES.income,
]

// =====================================================
// PAYMENT METHODS
// =====================================================
export const PAYMENT_METHODS = [
  'UPI / GPay',
  'Credit Card',
  'Debit Card',
  'Cash',
  'Net Banking',
  'Wallet',
]

// =====================================================
// BUDGET THRESHOLDS
// Controls color of budget progress bars
// =====================================================
export const BUDGET_STATUS = {
  SAFE:    { max: 74,  class: 'fill-safe',   color: '#00c896' },
  WARNING: { max: 89,  class: 'fill-warn',   color: '#f4a261' },
  DANGER:  { max: 100, class: 'fill-danger', color: '#ff4d6d' },
}

// =====================================================
// SIDEBAR NAV LINKS
// Used in Sidebar.jsx to render nav items dynamically
// Icon names map to lucide-react components
// =====================================================
export const NAV_LINKS = [
  {
    section: 'Overview',
    items: [
      { label: 'Dashboard',    path: '/dashboard',        icon: 'LayoutDashboard' },
      { label: 'Analytics',    path: '/analytics',        icon: 'BarChart2' },
    ]
  },
  {
    section: 'Transactions',
    items: [
      { label: 'Add Transaction', path: '/add-transaction', icon: 'PlusCircle' },
      { label: 'History',         path: '/transactions',    icon: 'Receipt' },
    ]
  },
  {
    section: 'Settings',
    items: [
      { label: 'Budgets',      path: '/budgets',           icon: 'Target' },
      { label: 'Export Data',  path: '/export',            icon: 'Upload' },
    ]
  },
]

// =====================================================
// CHART COLORS
// Ordered palette for recharts (used in Analytics)
// =====================================================
export const CHART_COLORS = [
  '#ff6b6b', '#4361ee', '#f4a261',
  '#a855f7', '#06b6d4', '#10b981',
  '#3b82f6', '#8b5cf6',
]

// =====================================================
// LOCAL STORAGE KEYS
// Centralised so you never mistype a key string
// In Phase 3 the JWT token key is the critical one
// =====================================================
export const STORAGE_KEYS = {
  TOKEN:        'fintrack_token',   // JWT token (Phase 3)
  USER:         'fintrack_user',    // Logged-in user object
  THEME:        'fintrack_theme',   // 'dark' | 'light'
  TRANSACTIONS: 'fintrack_txns',    // Mock data (Phase 1 only)
}