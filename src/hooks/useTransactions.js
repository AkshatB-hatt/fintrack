// src/hooks/useTransactions.js

import { useState, useMemo } from 'react'
import { MOCK_TRANSACTIONS } from '@/data/mockData'
import { getTotal, groupByMonth, groupByCategory } from '@/utils/formatters'

// =====================================================
// useTransactions — main transaction hook
// Usage: const { transactions, addTransaction, ... } = useTransactions()
// =====================================================
export function useTransactions() {

  // Phase 1: state is seeded from mock data
  // Phase 3: replace MOCK_TRANSACTIONS with [] and
  //          fetch from GET /api/transactions inside useEffect
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  // ── Filters state ──────────────────────────────────
  const [filters, setFilters] = useState({
    search:   '',
    type:     '',      // 'income' | 'expense' | ''
    category: '',
    dateFrom: '',
    dateTo:   '',
  })

  // =====================================================
  // addTransaction
  // Phase 3: POST /api/transactions with JWT header
  // =====================================================
  const addTransaction = async (formData) => {
    setLoading(true)
    try {
      // ── Phase 3 ──
      // const res  = await fetch('/api/transactions', {
      //   method:  'POST',
      //   headers: {
      //     'Content-Type':  'application/json',
      //     'Authorization': `Bearer ${token}`,
      //   },
      //   body: JSON.stringify(formData),
      // })
      // const newTxn = await res.json()
      // ─────────────

      // Phase 1 mock
      const newTxn = { ...formData, id: Date.now(), userId: 1 }
      setTransactions(prev => [newTxn, ...prev])
      return { success: true }

    } catch (err) {
      setError(err.message)
      return { success: false }
    } finally {
      setLoading(false)
    }
  }

  // =====================================================
  // updateTransaction
  // Phase 3: PUT /api/transactions/:id
  // =====================================================
  const updateTransaction = async (id, formData) => {
    setLoading(true)
    try {
      // ── Phase 3 ──
      // await fetch(`/api/transactions/${id}`, {
      //   method:  'PUT',
      //   headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      //   body:    JSON.stringify(formData),
      // })
      // ─────────────

      setTransactions(prev =>
        prev.map(t => t.id === id ? { ...t, ...formData } : t)
      )
      return { success: true }

    } catch (err) {
      setError(err.message)
      return { success: false }
    } finally {
      setLoading(false)
    }
  }

  // =====================================================
  // deleteTransaction
  // Phase 3: DELETE /api/transactions/:id
  // =====================================================
  const deleteTransaction = async (id) => {
    setLoading(true)
    try {
      // ── Phase 3 ──
      // await fetch(`/api/transactions/${id}`, {
      //   method:  'DELETE',
      //   headers: { 'Authorization': `Bearer ${token}` },
      // })
      // ─────────────

      setTransactions(prev => prev.filter(t => t.id !== id))
      return { success: true }

    } catch (err) {
      setError(err.message)
      return { success: false }
    } finally {
      setLoading(false)
    }
  }

  // =====================================================
  // updateFilters — called from TransactionFilters.jsx
  // =====================================================
  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  const resetFilters = () => {
    setFilters({ search: '', type: '', category: '', dateFrom: '', dateTo: '' })
  }

  // =====================================================
  // filteredTransactions — computed with useMemo
  // Only recalculates when transactions or filters change
  // =====================================================
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const search = filters.search.toLowerCase()

      if (search && !t.description.toLowerCase().includes(search) &&
                    !t.category.toLowerCase().includes(search)) return false
      if (filters.type     && t.type     !== filters.type)     return false
      if (filters.category && t.category !== filters.category) return false
      if (filters.dateFrom && t.date     <  filters.dateFrom)  return false
      if (filters.dateTo   && t.date     >  filters.dateTo)    return false
      return true
    })
  }, [transactions, filters])

  // =====================================================
  // Summary stats — computed with useMemo
  // =====================================================
  const summary = useMemo(() => {
    const income  = getTotal(transactions, 'income')
    const expense = getTotal(transactions, 'expense')
    const balance = income - expense
    const savingsRate = income > 0
      ? ((balance / income) * 100).toFixed(1)
      : '0.0'

    return { income, expense, balance, savingsRate }
  }, [transactions])

  // Analytics data — pre-computed for charts
  const monthlyData   = useMemo(() => groupByMonth(transactions),    [transactions])
  const categoryData  = useMemo(() => groupByCategory(transactions), [transactions])

  return {
    // Data
    transactions,
    filteredTransactions,
    summary,
    monthlyData,
    categoryData,
    // State
    loading,
    error,
    filters,
    // Actions
    addTransaction,
    updateTransaction,
    deleteTransaction,
    updateFilters,
    resetFilters,
  }
}