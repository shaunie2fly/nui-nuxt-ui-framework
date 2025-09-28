import type { FullConfig } from '@playwright/test'
import { chromium } from '@playwright/test'

async function globalSetup(config: FullConfig) {
  const { baseURL } = config.projects[0].use
  const browser = await chromium.launch()
  const page = await browser.newPage()

  // Navigate to the application
  await page.goto(baseURL!)

  // Wait for the application to be ready
  await page.waitForSelector('[data-nui-ready]', { state: 'attached' })

  // Take baseline screenshots for visual regression testing
  await page.screenshot({ path: 'test-results/screenshots/homepage.png', fullPage: true })

  // Set up test data
  await page.evaluate(() => {
    // Initialize test state
    window.localStorage.setItem('nui-theme', 'light')
    window.sessionStorage.setItem('test-mode', 'true')
  })

  // Close browser
  await browser.close()

  // Store test artifacts
  console.log('Global setup complete')
}

export default globalSetup
