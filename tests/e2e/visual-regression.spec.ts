import { test, expect } from '@playwright/test'

test.describe('Visual Regression Testing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('[data-nui-ready]')
  })

  test('homepage visual layout', async ({ page }) => {
    await expect(page).toHaveScreenshot('homepage.png', {
      fullPage: true,
      animations: 'disabled',
      caret: 'hide'
    })
  })

  test('component library page', async ({ page }) => {
    await page.click('text=Components')
    await page.waitForSelector('[data-component-library]')

    await expect(page).toHaveScreenshot('component-library.png', {
      fullPage: true,
      animations: 'disabled'
    })
  })

  test('theme switching visual states', async ({ page }) => {
    // Light theme
    await page.click('text=Toggle Theme')
    await expect(page).toHaveScreenshot('light-theme.png', {
      fullPage: true,
      animations: 'disabled'
    })

    // Dark theme
    await page.click('text=Toggle Theme')
    await expect(page).toHaveScreenshot('dark-theme.png', {
      fullPage: true,
      animations: 'disabled'
    })
  })

  test('responsive layouts', async ({ page }) => {
    // Desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 })
    await expect(page).toHaveScreenshot('desktop-layout.png', {
      fullPage: true,
      animations: 'disabled'
    })

    // Tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page).toHaveScreenshot('tablet-layout.png', {
      fullPage: true,
      animations: 'disabled'
    })

    // Mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    await expect(page).toHaveScreenshot('mobile-layout.png', {
      fullPage: true,
      animations: 'disabled'
    })
  })

  test('component interactions', async ({ page }) => {
    // Test button hover states
    const button = page.locator('button:has-text("Get Started")')
    await button.hover()
    await expect(button).toHaveScreenshot('button-hover.png')

    // Test form validation states
    await page.click('input[type="email"]')
    await page.fill('input[type="email"]', 'invalid-email')
    await page.click('body')
    await expect(page.locator('.form-group')).toHaveScreenshot('form-validation-error.png')

    // Test modal/dialog states
    await page.click('text=Open Modal')
    await page.waitForSelector('[role="dialog"]')
    await expect(page.locator('[role="dialog"]')).toHaveScreenshot('modal-open.png')
  })
})
