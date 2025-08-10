import './src/shims/node-crypto-setup.js'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createHash } from 'node:crypto'

// https://vite.dev/config/
export default defineConfig({
  optimizeDeps: {
    disabled: true,
  },
  plugins: [
    vue({
      features: {
        componentIdGenerator: (normalizedPath, source, isProduction) => {
          const text = normalizedPath + (isProduction ? source : '')
          return createHash('sha256').update(text).digest('hex').substring(0, 8)
        }
      }
    })
  ],
})
