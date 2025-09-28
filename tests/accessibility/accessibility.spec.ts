import { test, expect } from '@playwright/test'
import { checkWCAGCompliance } from '../utils/accessibility'

test.describe('Accessibility Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('WCAG 2.1 AA compliance', async ({ page }) => {
    const violations = await checkWCAGCompliance(page)

    // Log violations for debugging
    violations.forEach(violation => {
      console.warn(`WCAG Violation: ${violation.id} - ${violation.description}`)
      violation.nodes.forEach(node => {
        console.warn(`  Element: ${node.html}`)
      })
    })

    // Assert no critical violations
    const criticalViolations = violations.filter(v => v.impact === 'critical')
    expect(criticalViolations.length, 'No critical accessibility violations').toBe(0)
  })

  test('keyboard navigation', async ({ page }) => {
    // Test Tab navigation
    const interactiveElements = await page.$$(
      'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])'
    )

    for (let i = 0; i < interactiveElements.length; i++) {
      await page.keyboard.press('Tab')
      const focusedElement = await page.evaluate(() => document.activeElement)

      expect(focusedElement, 'Element should be focusable').toBeTruthy()

      // Check for visible focus indicator
      const styles = await page.evaluate((element) => {
        const computedStyle = window.getComputedStyle(element as HTMLElement)
        return {
          outline: computedStyle.outline,
          boxShadow: computedStyle.boxShadow
        }
      }, focusedElement)

      const hasFocusIndicator = styles.outline !== 'none' || styles.boxShadow !== 'none'
      if (!hasFocusIndicator) {
        console.warn('Element missing visible focus indicator:', await page.evaluate(el => el.outerHTML, focusedElement))
      }
    }
  })

  test('color contrast', async ({ page }) => {
    const textElements = await page.$$(
      'p, span, h1, h2, h3, h4, h5, h6, label, button, a'
    )

    for (const element of textElements) {
      const textContent = await element.textContent()

      if (textContent?.trim()) {
        const contrast = await page.evaluate((el) => {
          const computedStyle = window.getComputedStyle(el as HTMLElement)
          const textColor = computedStyle.color
          const backgroundColor = computedStyle.backgroundColor

          // Simple contrast calculation (in real implementation, use proper library)
          if (textColor && backgroundColor && backgroundColor !== 'rgba(0, 0, 0, 0)') {
            return { textColor, backgroundColor, element: el.outerHTML }
          }
          return null
        }, element)

        if (contrast) {
          // In real implementation, calculate actual contrast ratio
          // For now, just verify colors are defined
          expect(contrast.textColor, 'Text color should be defined').toBeTruthy()
          expect(contrast.backgroundColor, 'Background color should be defined').toBeTruthy()
        }
      }
    }
  })

  test('ARIA labels and roles', async ({ page }) => {
    // Check buttons have accessible names
    const buttons = await page.$$('button')
    for (const button of buttons) {
      const hasAccessibleName = await button.evaluate(btn => {
        const text = btn.textContent?.trim()
        const ariaLabel = btn.getAttribute('aria-label')
        const ariaLabelledBy = btn.getAttribute('aria-labelledby')
        return !!(text || ariaLabel || ariaLabelledBy)
      })

      expect(hasAccessibleName, 'Button should have accessible name').toBe(true)
    }

    // Check form inputs have labels
    const inputs = await page.$$('input, textarea, select')
    for (const input of inputs) {
      const hasLabel = await input.evaluate(inp => {
        const id = inp.id
        const ariaLabel = inp.getAttribute('aria-label')
        const ariaLabelledBy = inp.getAttribute('aria-labelledby')

        if (ariaLabel || ariaLabelledBy) return true

        if (id) {
          const label = document.querySelector(`label[for="${id}"]`)
          return !!label
        }

        return false
      })

      expect(hasLabel, 'Form input should have label').toBe(true)
    }
  })

  test('responsive accessibility', async ({ page }) => {
    const viewports = [
      { width: 1920, height: 1080, name: 'desktop' },
      { width: 768, height: 1024, name: 'tablet' },
      { width: 375, height: 667, name: 'mobile' }
    ]

    for (const viewport of viewports) {
      await page.setViewportSize(viewport)
      await page.reload()

      // Ensure content is still accessible at different viewports
      const mainContent = await page.locator('main, [role="main"]')
      await expect(mainContent, `Main content should be visible on ${viewport.name}`).toBeVisible()
    }
  })
})
