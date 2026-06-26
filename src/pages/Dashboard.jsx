// src/pages/Dashboard.jsx

import { useState } from 'react'
import { useTransactions } from '@/hooks/useTransactions'
import { MOCK_BUDGETS } from '@/data/mockData'
import { formatCurrency } from '@/utils/formatters'

// Dashboard components
import SummaryCard        from '@/components/dashboard/SummaryCard'
import SpendingChart      from '@/components/dashboard/SpendingChart'
import RecentTransactions from '@/components/dashboard/RecentTransactions'
import BudgetAlert        from '@/components/dashboard/BudgetAlert'

// Common components
import Modal           from '@/components/common/Modal'
import TransactionForm from '@/components/transactions/TransactionForm'

import styles from './Dashboard.module.css'

export default function Dashboard() {
  const {
    transactions,
    summary,
    monthlyData,
    categoryData,
    loading,
    updateTransaction,
    deleteTransaction,
  } = useTransactions()

  // ── Edit modal state ──────────────────────────────
  const [editingTxn,  setEditingTxn]  = useState(null)  // transaction being edited
  const [editLoading, setEditLoading] = useState(false)

  const handleEdit = (txn) => setEditingTxn(txn)

  const handleEditSubmit = async (formData) => {
    setEditLoading(true)
    await updateTransaction(editingTxn.id, formData)
    setEditLoading(false)
    setEditingTxn(null)
  }

  const handleDelete = async (id) => {
    // Phase 3: replace with a proper confirm modal component
    if (window.confirm('Delete this transaction?')) {
      await deleteTransaction(id)
    }
  }

  return (
    <div className={styles.page}>

      {/* ── Budget alert banner + progress bars ── */}
      {/* Phase 3: budgets come from GET /api/budgets */}
      <BudgetAlert budgets={MOCK_BUDGETS} />

      {/* ── Summary cards ── */}
      <div className={styles.summaryGrid}>
        <SummaryCard
          label="Total Balance"
          value={formatCurrency(summary.balance)}
          trend="↑ 12% from last month"
          trendUp={true}
          icon="💰"
          variant="balance"
        />
        <SummaryCard
          label="Monthly Income"
          value={formatCurrency(summary.income)}
          trend="Salary + Freelance"
          trendUp={true}
          icon="📥"
          variant="income"
        />
        <SummaryCard
          label="Monthly Expenses"
          value={formatCurrency(summary.expense)}
          trend="↑ 8% vs last month"
          trendUp={false}
          icon="📤"
          variant="expense"
        />
        <SummaryCard
          label="Savings Rate"
          value={`${summary.savingsRate}%`}
          trend="↑ Great progress!"
          trendUp={true}
          icon="🏦"
          variant="savings"
        />
      </div>

      {/* ── Charts ── */}
      <SpendingChart
        monthlyData={monthlyData}
        categoryData={categoryData}
      />

      {/* ── Recent transactions ── */}
      <RecentTransactions
        transactions={transactions}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* ── Edit transaction modal ── */}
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