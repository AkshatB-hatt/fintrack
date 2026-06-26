// src/components/transactions/TransactionForm.jsx

import { useState, useEffect } from 'react'
import { CATEGORIES, PAYMENT_METHODS } from '@/utils/constants'
import { formatDateInput } from '@/utils/formatters'
import Button from '@/components/common/Button'
import styles from './TransactionForm.module.css'

// =====================================================
// TransactionForm — reusable add/edit form
//
// Props:
//   initialData  → transaction object (for edit mode)
//   onSubmit     → fn(formData) — called on valid submit
//   onCancel     → fn() — called on cancel button
//   loading      → boolean — disables submit while saving
// =====================================================
export default function TransactionForm({
  initialData = null,
  onSubmit,
  onCancel,
  loading = false,
}) {
  // ── Form state ────────────────────────────────────
  const [type,        setType]        = useState(initialData?.type        ?? 'expense')
  const [amount,      setAmount]      = useState(initialData?.amount      ?? '')
  const [description, setDescription] = useState(initialData?.description ?? '')
  const [category,    setCategory]    = useState(initialData?.category    ?? '')
  const [date,        setDate]        = useState(initialData?.date        ?? formatDateInput())
  const [method,      setMethod]      = useState(initialData?.method      ?? PAYMENT_METHODS[0])
  const [note,        setNote]        = useState(initialData?.note        ?? '')
  const [errors,      setErrors]      = useState({})

  // When type changes reset category selection
  // (expense categories differ from income categories)
  useEffect(() => {
    if (!initialData) setCategory('')
  }, [type])

  // ── Validation ────────────────────────────────────
  const validate = () => {
    const newErrors = {}
    if (!amount || isNaN(amount) || Number(amount) <= 0)
      newErrors.amount = 'Enter a valid amount greater than 0'
    if (!description.trim())
      newErrors.description = 'Description is required'
    if (!category)
      newErrors.category = 'Please select a category'
    if (!date)
      newErrors.date = 'Please select a date'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ── Submit ────────────────────────────────────────
  const handleSubmit = () => {
    if (!validate()) return

    // Find emoji for selected category
    const catMeta = CATEGORIES[type].find(c => c.key === category)

    onSubmit({
      type,
      amount:      Number(amount),
      description: description.trim(),
      category,
      emoji:       catMeta?.emoji ?? '💸',
      date,
      method,
      note:        note.trim(),
    })
  }

  const isEditMode = !!initialData

  return (
    <div className={styles.form}>

      {/* ── Type toggle — Income / Expense ── */}
      {/* Hidden in edit mode — can't change type after creation */}
      {!isEditMode && (
        <div className={styles.typeToggle}>
          <button
            className={`${styles.typeBtn} ${type === 'expense' ? styles.typeBtnExpense : ''}`}
            onClick={() => setType('expense')}
          >
            📤 Expense
          </button>
          <button
            className={`${styles.typeBtn} ${type === 'income' ? styles.typeBtnIncome : ''}`}
            onClick={() => setType('income')}
          >
            📥 Income
          </button>
        </div>
      )}

      {/* ── Amount ── */}
      <div className={styles.formGroup}>
        <label className={styles.label}>Amount</label>
        <div className={styles.amountWrap}>
          <span className={styles.currencySymbol}>₹</span>
          <input
            className={`${styles.input} ${styles.amountInput} ${errors.amount ? styles.inputError : ''}`}
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={e => {
              setAmount(e.target.value)
              if (errors.amount) setErrors(p => ({ ...p, amount: '' }))
            }}
          />
        </div>
        {errors.amount && <p className={styles.error}>{errors.amount}</p>}
      </div>

      {/* ── Description ── */}
      <div className={styles.formGroup}>
        <label className={styles.label}>Description</label>
        <input
          className={`${styles.input} ${errors.description ? styles.inputError : ''}`}
          placeholder="e.g. Grocery shopping at D-Mart"
          value={description}
          onChange={e => {
            setDescription(e.target.value)
            if (errors.description) setErrors(p => ({ ...p, description: '' }))
          }}
        />
        {errors.description && <p className={styles.error}>{errors.description}</p>}
      </div>

      {/* ── Category grid ── */}
      <div className={styles.formGroup}>
        <label className={styles.label}>Category</label>
        <div className={styles.catGrid}>
          {CATEGORIES[type].map(cat => (
            <button
              key={cat.key}
              className={`${styles.catBtn} ${category === cat.key ? styles.catBtnSelected : ''}`}
              style={category === cat.key ? {
                borderColor: cat.color,
                background: `${cat.color}12`,
              } : {}}
              onClick={() => {
                setCategory(cat.key)
                if (errors.category) setErrors(p => ({ ...p, category: '' }))
              }}
            >
              <span className={styles.catEmoji}>{cat.emoji}</span>
              <span
                className={styles.catLabel}
                style={category === cat.key ? { color: cat.color } : {}}
              >
                {cat.label}
              </span>
            </button>
          ))}
        </div>
        {errors.category && <p className={styles.error}>{errors.category}</p>}
      </div>

      {/* ── Date + Payment Method (side by side) ── */}
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Date</label>
          <input
            className={`${styles.input} ${errors.date ? styles.inputError : ''}`}
            type="date"
            value={date}
            onChange={e => {
              setDate(e.target.value)
              if (errors.date) setErrors(p => ({ ...p, date: '' }))
            }}
          />
          {errors.date && <p className={styles.error}>{errors.date}</p>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Payment Method</label>
          <select
            className={styles.input}
            value={method}
            onChange={e => setMethod(e.target.value)}
          >
            {PAYMENT_METHODS.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Note (optional) ── */}
      <div className={styles.formGroup}>
        <label className={styles.label}>Note <span className={styles.optional}>(optional)</span></label>
        <input
          className={styles.input}
          placeholder="Any extra detail..."
          value={note}
          onChange={e => setNote(e.target.value)}
        />
      </div>

      {/* ── Action buttons ── */}
      <div className={styles.btnRow}>
        <Button
          variant={type === 'income' ? 'income' : 'expense'}
          full
          loading={loading}
          onClick={handleSubmit}
        >
          {isEditMode ? 'Update Transaction' : 'Save Transaction'} ✓
        </Button>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>

    </div>
  )
}