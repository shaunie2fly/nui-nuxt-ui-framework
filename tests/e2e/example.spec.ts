import { test, expect } from '@playwright/test'

test.describe('Nuxt UI Framework', () => {
  test('homepage loads correctly', async ({ page }) => {
    await page.goto('/')

    // Check for basic page elements
    await expect(page).toHaveTitle(/Nuxt UI Framework/)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('theme switching works', async ({ page }) => {
    await page.goto('/')

    // Find and click theme toggle button
    const themeToggle = page.locator('[data-testid="theme-toggle"]')
    if (await themeToggle.isVisible()) {
      await themeToggle.click()

      // Verify theme has changed
      const html = page.locator('html')
      await expect(html).toHaveAttribute('data-theme', 'dark')
    }
  })

  test('components are accessible', async ({ page }) => {
    await page.goto('/')

    // Basic accessibility checks
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('nav')).toBeVisible()

    // Check for proper ARIA labels
    const buttons = page.locator('button')
    const buttonCount = await buttons.count()

    for (let i = 0; i < buttonCount; i++) {
      const button = buttons.nth(i)
      const text = await button.textContent()
      const hasAriaLabel = await button.getAttribute('aria-label')

      if (!text?.trim() && !hasAriaLabel) {
        console.warn('Button missing accessible name:', await button.innerHTML())
      }
    }
  })

  test('responsive design works', async ({ page }) => {
    await page.goto('/')

    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 })
    await expect(page.locator('.container')).toBeVisible()

    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    await expect(page.locator('.container')).toBeVisible()
  })
})
