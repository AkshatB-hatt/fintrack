// src/data/mockData.js
// ⚠️ PHASE 1 ONLY — All of this gets replaced by API calls in Phase 3
// The shape of each object matches your MySQL schema exactly

// =====================================================
// MOCK USER
// Phase 3: returned by POST /api/auth/login
// =====================================================
export const MOCK_USER = {
  id:        1,
  firstName: 'Akshat',
  lastName:  'Bhatt',
  email:     'akshat@example.com',
  avatar:    null, // null = show initials fallback
  createdAt: '2025-01-01',
}

// =====================================================
// MOCK TRANSACTIONS
// Phase 3: returned by GET /api/transactions
// =====================================================
export const MOCK_TRANSACTIONS = [
  {
    id: 1, userId: 1,
    description: 'Monthly Salary',
    amount: 45000, type: 'income', category: 'salary',
    emoji: '💼', date: '2025-03-01', method: 'Net Banking',
    note: 'March salary credited',
  },
  {
    id: 2, userId: 1,
    description: 'Freelance Project – Website',
    amount: 10000, type: 'income', category: 'freelance',
    emoji: '💻', date: '2025-03-05', method: 'UPI / GPay',
    note: 'E-commerce site for client',
  },
  {
    id: 3, userId: 1,
    description: 'D-Mart Grocery',
    amount: 3200, type: 'expense', category: 'food',
    emoji: '🛒', date: '2025-03-06', method: 'Credit Card',
    note: '',
  },
  {
    id: 4, userId: 1,
    description: 'Swiggy Dinner',
    amount: 680, type: 'expense', category: 'food',
    emoji: '🍔', date: '2025-03-08', method: 'UPI / GPay',
    note: '',
  },
  {
    id: 5, userId: 1,
    description: 'Electricity Bill',
    amount: 1800, type: 'expense', category: 'bills',
    emoji: '⚡', date: '2025-03-10', method: 'Net Banking',
    note: 'MSEB March bill',
  },
  {
    id: 6, userId: 1,
    description: 'Uber Rides',
    amount: 1200, type: 'expense', category: 'transport',
    emoji: '🚗', date: '2025-03-12', method: 'UPI / GPay',
    note: 'Monthly commute',
  },
  {
    id: 7, userId: 1,
    description: 'Netflix + Hotstar',
    amount: 800, type: 'expense', category: 'entertainment',
    emoji: '🎬', date: '2025-03-14', method: 'Credit Card',
    note: '',
  },
  {
    id: 8, userId: 1,
    description: 'Amazon Shopping',
    amount: 4500, type: 'expense', category: 'shopping',
    emoji: '🛍️', date: '2025-03-16', method: 'Credit Card',
    note: 'Headphones + desk accessories',
  },
  {
    id: 9, userId: 1,
    description: 'Gym Membership',
    amount: 1500, type: 'expense', category: 'health',
    emoji: '🏋️', date: '2025-03-20', method: 'Net Banking',
    note: '',
  },
  {
    id: 10, userId: 1,
    description: 'Jio Recharge',
    amount: 299, type: 'expense', category: 'bills',
    emoji: '📱', date: '2025-03-23', method: 'UPI / GPay',
    note: '',
  },
  {
    id: 11, userId: 1,
    description: 'Weekend Trip – Pune',
    amount: 6500, type: 'expense', category: 'travel',
    emoji: '✈️', date: '2025-03-25', method: 'Credit Card',
    note: 'Hotel + fuel + food',
  },
  {
    id: 12, userId: 1,
    description: 'Stock Dividend',
    amount: 2500, type: 'income', category: 'investment',
    emoji: '📈', date: '2025-03-26', method: 'Net Banking',
    note: 'Q1 dividend payout',
  },
]

// =====================================================
// MOCK BUDGETS
// Phase 3: returned by GET /api/budgets
// =====================================================
export const MOCK_BUDGETS = [
  { id: 1, userId: 1, category: 'food',          limit: 11000, spent: 9300  },
  { id: 2, userId: 1, category: 'transport',      limit: 3000,  spent: 1200  },
  { id: 3, userId: 1, category: 'entertainment',  limit: 2000,  spent: 800   },
  { id: 4, userId: 1, category: 'shopping',       limit: 8000,  spent: 4500  },
  { id: 5, userId: 1, category: 'bills',          limit: 5000,  spent: 2099  },
]

// =====================================================
// MOCK MONTHLY SUMMARY
// Phase 3: returned by GET /api/analytics/monthly
// =====================================================
export const MOCK_MONTHLY = [
  { month: 'Oct 2024', income: 48000, expense: 22000 },
  { month: 'Nov 2024', income: 50000, expense: 25500 },
  { month: 'Dec 2024', income: 55000, expense: 31000 },
  { month: 'Jan 2025', income: 52000, expense: 24000 },
  { month: 'Feb 2025', income: 55000, expense: 26800 },
  { month: 'Mar 2025', income: 57500, expense: 28340 },
]