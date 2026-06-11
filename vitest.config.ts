import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    exclude: [
      '**/node_modules/**',
      '**/.git/**',
      '**/.next/**',
      '**/.worktrees/**',
      '**/coverage/**',
      '**/dist/**',
      '**/out/**',
    ],
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    server: {
      deps: {
        inline: [/@mui[\\/]material/, /react-transition-group/],
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      'react-transition-group/TransitionGroupContext': fileURLToPath(
        new URL('./node_modules/react-transition-group/cjs/TransitionGroupContext.js', import.meta.url),
      ),
    },
  },
})
