import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 1,
  timeout: 45_000,
  use: {
    baseURL: 'http://127.0.0.1:4196/songframe/',
    channel: process.env.SONGFRAME_BROWSER ?? (process.platform === 'win32' ? 'msedge' : undefined),
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command: 'npm run preview',
    url: 'http://127.0.0.1:4196/songframe/',
  },
})
