// src/components/transactions/TransactionFilters.jsx

import { Search, X } from 'lucide-react'
import { ALL_CATEGORIES } from '@/utils/constants'
import styles from './TransactionFilters.module.css'

// =====================================================
// TransactionFilters — filter bar for history page
//
// Props:
//   filters        → current filter state object
//   onFilterChange → fn(newFilters) — updates filter state
//   onReset        → fn() — resets all filters
//   resultCount    → number — shown next to search
// =====================================================
export default function TransactionFilters({
  filters,
  onFilterChange,
  onReset,
  resultCount = 0,
}) {

  // Check if any filter is active — used to show reset button
  const hasActiveFilters =
    filters.search   ||
    filters.type     ||
    filters.category ||
    filters.dateFrom ||
    filters.dateTo

  return (
    <div className={styles.wrap}>

      {/* ── Filter bar ── */}
      <div className={styles.bar}>

        {/* Search input */}
        <div className={`${styles.filterGroup} ${styles.searchGroup}`}>
          <label className={styles.filterLabel}>Search</label>
          <div className={styles.searchWrap}>
            <Search size={15} className={styles.searchIcon} />
            <input
              className={styles.filterInput}
              placeholder="Search transactions..."
              value={filters.search}
              // Phase 3: debounce this to avoid API calls on every keystroke
              onChange={e => onFilterChange({ search: e.target.value })}
            />
            {/* Clear search button */}
            {filters.search && (
              <button
                className={styles.clearSearch}
                onClick={() => onFilterChange({ search: '' })}
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Type filter */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Type</label>
          <select
            className={styles.filterInput}
            value={filters.type}
            onChange={e => onFilterChange({ type: e.target.value })}
          >
            <option value="">All types</option>
            <option value="income">📥 Income</option>
            <option value="expense">📤 Expense</option>
          </select>
        </div>

        {/* Category filter */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Category</label>
          <select
            className={styles.filterInput}
            value={filters.category}
            onChange={e => onFilterChange({ category: e.target.value })}
          >
            <option value="">All categories</option>
            {ALL_CATEGORIES.map(cat => (
              <option key={cat.key} value={cat.key}>
                {cat.emoji} {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date from */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>From</label>
          <input
            className={styles.filterInput}
            type="date"
            value={filters.dateFrom}
            onChange={e => onFilterChange({ dateFrom: e.target.value })}
          />
        </div>

        {/* Date to */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>To</label>
          <input
            className={styles.filterInput}
            type="date"
            value={filters.dateTo}
            onChange={e => onFilterChange({ dateTo: e.target.value })}
          />
        </div>

      </div>

      {/* ── Results row — count + reset button ── */}
      <div className={styles.resultsRow}>
        <span className={styles.resultCount}>
          {resultCount} transaction{resultCount !== 1 ? 's' : ''} found
        </span>

        {/* Reset button — only shown when filters are active */}
        {hasActiveFilters && (
          <button className={styles.resetBtn} onClick={onReset}>
            <X size={13} />
            Clear filters
          </button>
        )}
      </div>

    </div>
  )
}