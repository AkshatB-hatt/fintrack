// src/pages/Transactions.jsx

import { useState } from 'react'
import { useTransactions } from '@/hooks/useTransactions'
import { formatCurrency } from '@/utils/formatters'
import TransactionFilters from '@/components/transactions/TransactionFilters'
import TransactionItem    from '@/components/transactions/TransactionItem'
import Modal              from '@/components/common/Modal'
import TransactionForm    from '@/components/transactions/TransactionForm'
import { TransactionSkeleton } from '@/components/common/Loader'
import styles from './Transactions.module.css'

export default function Transactions() {
  const {
    filteredTransactions,
    filters,
    loading,
    updateTransaction,
    deleteTransaction,
    updateFilters,
    resetFilters,
  } = useTransactions()

  // ── Edit modal ────────────────────────────────────
  const [editingTxn,  setEditingTxn]  = useState(null)
  const [editLoading, setEditLoading] = useState(false)

  const handleEditSubmit = async (formData) => {
    setEditLoading(true)
    await updateTransaction(editingTxn.id, formData)
    setEditLoading(false)
    setEditingTxn(null)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this transaction?')) {
      await deleteTransaction(id)
    }
  }

  // ── Stats from filtered results ───────────────────
  const income  = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0)

  const expense = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0)

  return (
    <div className={styles.page}>

      {/* ── Filter bar ── */}
      <TransactionFilters
        filters={filters}
        onFilterChange={updateFilters}
        onReset={resetFilters}
        resultCount={filteredTransactions.length}
      />

      {/* ── Quick stats row ── */}
      <div className={styles.statsRow}>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Transactions</div>
          <div className={styles.statVal}>{filteredTransactions.length}</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Total Income</div>
          <div className={`${styles.statVal} ${styles.green}`}>
            {formatCurrency(income)}
          </div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Total Expenses</div>
          <div className={`${styles.statVal} ${styles.red}`}>
            {formatCurrency(expense)}
          </div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Net</div>
          <div className={`${styles.statVal} ${income - expense >= 0 ? styles.green : styles.red}`}>
            {formatCurrency(Math.abs(income - expense))}
          </div>
        </div>
      </div>

      {/* ── Transaction table ── */}
      <div className={styles.tableWrap}>

        {/* Table header row */}
        <div className={styles.tableHeader}>
          <span className={styles.th}>Transaction</span>
          <span className={styles.th}>Category</span>
          <span className={styles.th}>Type</span>
          <span className={styles.th}>Date</span>
          <span className={`${styles.th} ${styles.thRight}`}>Amount</span>
        </div>

        {/* Loading skeletons */}
        {loading && (
          Array.from({ length: 6 }).map((_, i) => (
            <TransactionSkeleton key={i} />
          ))
        )}

        {/* Empty state */}
        {!loading && filteredTransactions.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>📭</div>
            <p>No transactions match your filters.</p>
            <button className={styles.emptyReset} onClick={resetFilters}>
              Clear all filters
            </button>
          </div>
        )}

        {/* Transaction rows */}
        {!loading && filteredTransactions.map(txn => (
          <TransactionItem
            key={txn.id}
            transaction={txn}
            onEdit={setEditingTxn}
            onDelete={handleDelete}
          />
        ))}

      </div>

      {/* ── Edit modal ── */}
      <Modal
        isOpen={!!editingTxn}
        onClose={() => setEditingTxn(null)}
        title="Edit Transaction"
        size="md"
      >
        {editingTxn && (
          <TransactionForm
            initialData={editingTxn}
            onSubmit={handleEditSubmit}
            onCancel={() => setEditingTxn(null)}
            loading={editLoading}
          />
        )}
      </Modal>

    </div>
  )
}