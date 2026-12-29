import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](?:react|react-dom|scheduler|react-router)[\\/]/,
              priority: 20,
            },
            {
              name: 'mui-vendor',
              test: /node_modules[\\/](?:@mui|@emotion)[\\/]/,
              priority: 15,
            },
            {
              name: 'firebase-vendor',
              test: /node_modules[\\/](?:firebase|@firebase)[\\/]/,
              priority: 15,
            },
            {
              name: 'state-vendor',
              test: /node_modules[\\/](?:@reduxjs|redux|immer|reselect)[\\/]/,
              priority: 10,
            },
            {
              name: 'drag-vendor',
              test: /node_modules[\\/]@dnd-kit[\\/]/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
