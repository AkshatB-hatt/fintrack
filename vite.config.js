import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3200,
    host: true,        // ADD THIS - binds to all interfaces
    strictPort: true,  // ADD THIS - fails if port is taken instead of switching
  }
})