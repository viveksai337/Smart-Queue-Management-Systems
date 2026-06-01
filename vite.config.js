import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const root = process.cwd()

const pages = {
  index: resolve(root, 'index.html'),
  login: resolve(root, 'login/index.html'),
  register: resolve(root, 'register/index.html'),
  dashboard: resolve(root, 'dashboard/index.html'),
  branches: resolve(root, 'branches/index.html'),
  'live-queue': resolve(root, 'live-queue/index.html'),
  admin: resolve(root, 'admin/index.html'),
  'admin-branches': resolve(root, 'admin/branches/index.html'),
  'admin-queue': resolve(root, 'admin/queue/index.html'),
  'admin-analytics': resolve(root, 'admin/analytics/index.html')
}

function preserveRuntimeAssets() {
  return {
    name: 'preserve-runtime-assets',
    generateBundle() {
      for (const fileName of ['assets/local-auth.js', 'assets/logo.png']) {
        this.emitFile({
          type: 'asset',
          fileName,
          source: readFileSync(resolve(root, fileName))
        })
      }
    }
  }
}

export default defineConfig({
  base: '/Smart-Queue-Management-Systems/',
  plugins: [preserveRuntimeAssets()],
  build: {
    rollupOptions: {
      input: pages
    }
  }
})
