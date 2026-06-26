// src/hooks/useAuth.js

// Re-exports useAuth from AuthContext so components
// can import from '@/hooks/useAuth' — cleaner and consistent
// with the hooks/ folder convention
export { useAuth } from '@/context/AuthContext'

// Usage in any component:
// import { useAuth } from '@/hooks/useAuth'
// const { user, login, logout, loading } = useAuth()