// src/components/common/Loader.jsx

import styles from './Loader.module.css'

// =====================================================
// Skeleton — generic shimmer block
// Props:
//   width   → CSS width  e.g. '100%' | '120px'
//   height  → CSS height e.g. '20px' | '48px'
//   rounded → true = pill shape (for avatars, badges)
//
// Usage:
//   <Skeleton width="100%" height="20px" />
//   <Skeleton width="48px" height="48px" rounded />
// =====================================================
export function Skeleton({ width = '100%', height = '16px', rounded = false }) {
  return (
    <div
      className={`${styles.skeleton} ${rounded ? styles.rounded : ''}`}
      style={{ width, height }}
    />
  )
}

// =====================================================
// CardSkeleton — mimics a SummaryCard while loading
// =====================================================
export function CardSkeleton() {
  return (
    <div className={styles.cardSkeleton}>
      <Skeleton width="40px" height="40px" rounded />
      <Skeleton width="60%" height="12px" />
      <Skeleton width="80%" height="32px" />
      <Skeleton width="40%" height="12px" />
    </div>
  )
}

// =====================================================
// TransactionSkeleton — mimics a transaction row
// =====================================================
export function TransactionSkeleton() {
  return (
    <div className={styles.txnSkeleton}>
      <Skeleton width="40px" height="40px" rounded />
      <div className={styles.txnSkeletonInfo}>
        <Skeleton width="55%" height="14px" />
        <Skeleton width="35%" height="11px" />
      </div>
      <Skeleton width="70px" height="16px" />
    </div>
  )
}

// =====================================================
// PageLoader — full page spinner
// Shown while auth state is being checked on refresh
// =====================================================
export function PageLoader() {
  return (
    <div className={styles.pageLoader}>
      <div className={styles.pageSpinner} />
      <p className={styles.pageLoaderText}>Loading FinTrack...</p>
    </div>
  )
}