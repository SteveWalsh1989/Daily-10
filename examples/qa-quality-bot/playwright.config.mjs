import { defineConfig } from 'playwright/test'
import { scenarios } from './scenarios.mjs'

const port = Number(process.env.QA_DEMO_PORT ?? 4174)

export default defineConfig({
  testMatch: '**/preferences.spec.mjs',
  workers: 1,
  retries: 1,
  expect: { timeout: 1000 },
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['./evidence-reporter.mjs'],
  ],
  projects: scenarios.map((name) => ({ name })),
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node server.mjs',
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
  },
})
