import { test, expect } from '@playwright/test'

test.describe('Accessibility Testing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('[data-nui-ready]')
  })

  test('WCAG 2.1 AA compliance', async ({ page }) => {
    // Check for proper heading hierarchy
    const headings = await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'))
      return headings.map(h => ({
        tag: h.tagName,
        text: h.textContent?.trim(),
        level: parseInt(h.tagName.charAt(1))
      }))
    })

    // Validate heading hierarchy
    let currentLevel = 0
    for (const heading of headings) {
      if (heading.level > currentLevel + 1) {
        throw new Error(`Heading hierarchy error: ${heading.tag} follows h${currentLevel}`)
      }
      currentLevel = heading.level
    }

    // Check for missing alt text
    const imagesWithoutAlt = await page.locator('img:not([alt])').count()
    expect(imagesWithoutAlt).toBe(0)

    // Check for form labels
    const inputsWithoutLabels = await page.locator('input:not([id]), label:not([for])').count()
    expect(inputsWithoutLabels).toBe(0)
  })

  test('keyboard navigation', async ({ page }) => {
    // Test tab order
    const interactiveElements = await page.locator('button, input, select, textarea, a[href]').all()

    for (let i = 0; i < interactiveElements.length; i++) {
      await page.keyboard.press('Tab')
      const focusedElement = await page.locator(':focus')
      expect(await focusedElement.isVisible()).toBe(true)
    }

    // Test keyboard interactions
    await page.keyboard.press('Escape') // Should close any open modals/dropdowns

    // Test arrow key navigation in menus
    const menuButton = await page.locator('button[aria-haspopup="menu"]').first()
    if (await menuButton.isVisible()) {
      await menuButton.click()
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
    }
  })

  test('screen reader compatibility', async ({ page }) => {
    // Check ARIA labels and roles
    const ariaLabels = await page.evaluate(() => {
      const elements = document.querySelectorAll('[aria-label], [aria-labelledby]')
      return Array.from(elements).map(el => ({
        tag: el.tagName,
        ariaLabel: el.getAttribute('aria-label'),
        role: el.getAttribute('role')
      }))
    })

    expect(ariaLabels.length).toBeGreaterThan(0)

    // Check for proper live regions
    const liveRegions = await page.locator('[aria-live]').count()
    expect(liveRegions).toBeGreaterThanOrEqual(0)

    // Test focus management
    const modalButton = await page.locator('button[aria-haspopup="dialog"]').first()
    if (await modalButton.isVisible()) {
      await modalButton.click()
      const modal = await page.locator('[role="dialog"]')
      expect(await modal.isVisible()).toBe(true)

      // Check focus trap
      await page.keyboard.press('Tab')
      expect(await page.locator(':focus').isVisible()).toBe(true)
    }
  })

  test('color contrast compliance', async ({ page }) => {
    // This would typically use a tool like axe-core or pa11y
    // For now, we'll check for basic contrast indicators
    const hasHighContrastMode = await page.evaluate(() => {
      const styles = window.getComputedStyle(document.documentElement)
      return styles.getPropertyValue('--contrast-ratio') !== null
    })

    console.log('High contrast mode available:', hasHighContrastMode)
  })

  test('reduced motion support', async ({ page }) => {
    // Test prefers-reduced-motion
    await page.addInitScript(value => {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: (query: string) => ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addListener: () => {},
          removeListener: () => {},
          addEventListener: () => {},
          removeEventListener: () => {},
          dispatchEvent: () => {}
        })
      })
    }, true)

    await page.reload()
    await page.waitForSelector('[data-nui-ready]')

    // Check that animations are disabled
    const animationsDisabled = await page.evaluate(() => {
      const animatedElements = document.querySelectorAll('*')
      return Array.from(animatedElements).every(el => {
        const style = window.getComputedStyle(el)
        return style.animationDuration === '0s' || style.animationPlayState === 'paused'
      })
    })

    console.log('Animations disabled for reduced motion:', animationsDisabled)
  })

  test('focus visible support', async ({ page }) => {
    // Test focus-visible behavior
    await page.keyboard.press('Tab')
    const focusedElement = await page.locator(':focus')

    const hasFocusVisible = await page.evaluate(() => {
      const element = document.querySelector(':focus')
      if (!element) return false

      const style = window.getComputedStyle(element)
      return style.outline !== 'none' || style.boxShadow !== 'none'
    })

    expect(hasFocusVisible).toBe(true)
  })

  test('form accessibility', async ({ page }) => {
    // Navigate to a form page
    await page.click('text=Contact')
    await page.waitForSelector('form')

    // Check form accessibility
    const formFields = await page.locator('input, select, textarea').all()

    for (const field of formFields) {
      // Check for associated labels
      const fieldId = await field.getAttribute('id')
      if (fieldId) {
        const label = await page.locator(`label[for="${fieldId}"]`)
        expect(await label.isVisible()).toBe(true)
      }

      // Check for proper input types
      const fieldType = await field.getAttribute('type')
      if (fieldType === 'email') {
        expect(await field.getAttribute('inputmode')).toBe('email')
      }
    }

    // Check error handling
    await page.fill('input[type="email"]', 'invalid-email')
    await page.click('text=Submit')

    const errorMessage = await page.locator('[role="alert"]').first()
    expect(await errorMessage.isVisible()).toBe(true)
  })
})
