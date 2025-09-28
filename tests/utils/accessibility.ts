// Accessibility testing utilities
export interface WCAGViolation {
  id: string
  impact: 'critical' | 'serious' | 'moderate' | 'minor' | 'info'
  description: string
  help: string
  helpUrl: string
  nodes: Array<{
    html: string
    target: string[]
  }>
}

export async function checkWCAGCompliance(page: any): Promise<WCAGViolation[]> {
  // This would integrate with axe-core or similar accessibility testing library
  // For now, return mock violations

  const violations: WCAGViolation[] = []

  // Check for missing alt text on images
  const imagesWithoutAlt = await page.$$eval('img:not([alt]), img[alt=""]', (imgs) =>
    imgs.map(img => img.outerHTML)
  )

  if (imagesWithoutAlt.length > 0) {
    violations.push({
      id: 'image-alt',
      impact: 'critical',
      description: 'Images must have alternate text',
      help: 'Provide alternate text for images',
      helpUrl: 'https://dequeuniversity.com/rules/axe/4.4/image-alt',
      nodes: imagesWithoutAlt.map(html => ({ html, target: [] }))
    })
  }

  // Check for form labels
  const inputsWithoutLabels = await page.$$eval(
    'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select',
    (inputs) => {
      return inputs
        .filter(input => {
          const id = input.id
          const ariaLabel = input.getAttribute('aria-label')
          const ariaLabelledBy = input.getAttribute('aria-labelledby')

          if (ariaLabel || ariaLabelledBy) return false
          if (!id) return true

          const label = document.querySelector(`label[for="${id}"]`)
          return !label
        })
        .map(input => input.outerHTML)
    }
  )

  if (inputsWithoutLabels.length > 0) {
    violations.push({
      id: 'label',
      impact: 'critical',
      description: 'Form inputs must have labels',
      help: 'Provide labels for form inputs',
      helpUrl: 'https://dequeuniversity.com/rules/axe/4.4/label',
      nodes: inputsWithoutLabels.map(html => ({ html, target: [] }))
    })
  }

  // Check for heading structure
  const headings = await page.$$eval('h1, h2, h3, h4, h5, h6', (headings) => {
    let lastLevel = 0
    const violations = []

    for (const heading of headings) {
      const level = parseInt(heading.tagName.charAt(1))
      if (level <= lastLevel && level > 1) {
        violations.push({
          level,
          html: heading.outerHTML,
          previousLevel: lastLevel
        })
      }
      lastLevel = level
    }

    return violations
  })

  if (headings.length > 0) {
    violations.push({
      id: 'heading-order',
      impact: 'moderate',
      description: 'Heading levels should not be skipped',
      help: 'Ensure heading levels follow a proper hierarchy',
      helpUrl: 'https://dequeuniversity.com/rules/axe/4.4/heading-order',
      nodes: headings.map(h => ({ html: h.html, target: [] }))
    })
  }

  return violations
}

export async function checkColorContrast(page: any): Promise<Array<{
  element: string
  textColor: string
  backgroundColor: string
  contrastRatio: number
  passesAA: boolean
  passesAAA: boolean
}>> {
  // This would integrate with a color contrast checking library
  return []
}

export async function checkKeyboardNavigation(page: any): Promise<Array<{
  element: string
  issue: string
  fix: string
}>> {
  const issues = []

  // Check for focusable elements
  const interactiveElements = await page.$$(
    'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])'
  )

  // Check each element for keyboard accessibility
  for (let i = 0; i < interactiveElements.length; i++) {
    const element = interactiveElements[i]

    // Check if element can receive focus
    const canFocus = await element.evaluate(el => {
      const computedStyle = window.getComputedStyle(el as HTMLElement)
      return computedStyle.display !== 'none' &&
             computedStyle.visibility !== 'hidden' &&
             !el.hasAttribute('disabled') &&
             !el.hasAttribute('aria-hidden')
    })

    if (!canFocus) {
      issues.push({
        element: await element.evaluate(el => el.outerHTML),
        issue: 'Element cannot receive keyboard focus',
        fix: 'Ensure element is visible, enabled, and not aria-hidden'
      })
      continue
    }

    // Focus the element
    await element.focus()

    // Check if focus indicator is visible
    const hasFocusIndicator = await element.evaluate(el => {
      const computedStyle = window.getComputedStyle(el as HTMLElement)
      return computedStyle.outline !== 'none' ||
             computedStyle.boxShadow !== 'none' ||
             computedStyle.border !== 'none'
    })

    if (!hasFocusIndicator) {
      issues.push({
        element: await element.evaluate(el => el.outerHTML),
        issue: 'Missing visible focus indicator',
        fix: 'Add CSS focus styles with outline or box-shadow'
      })
    }
  }

  return issues
}

export async function generateAccessibilityReport(page: any): Promise<{
  summary: {
    totalTests: number
    passed: number
    failed: number
    warnings: number
  }
  violations: WCAGViolation[]
  recommendations: string[]
}> {
  const violations = await checkWCAGCompliance(page)
  const contrastIssues = await checkColorContrast(page)
  const keyboardIssues = await checkKeyboardNavigation(page)

  const summary = {
    totalTests: violations.length + contrastIssues.length + keyboardIssues.length,
    passed: 0,
    failed: violations.filter(v => v.impact === 'critical').length,
    warnings: violations.filter(v => v.impact !== 'critical').length
  }

  summary.passed = summary.totalTests - summary.failed - summary.warnings

  const recommendations = [
    'Ensure all images have descriptive alt text',
    'Provide labels for all form inputs',
    'Maintain proper heading hierarchy',
    'Add visible focus indicators for interactive elements',
    'Ensure sufficient color contrast between text and background',
    'Test with screen readers for proper ARIA implementation'
  ]

  return {
    summary,
    violations,
    recommendations
  }
}
