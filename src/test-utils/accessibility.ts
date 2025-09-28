/**
 * Accessibility Testing Utilities
 *
 * Specialized utilities for testing WCAG 2.1 AA compliance and accessibility features.
 */

import type { VueWrapper } from '@vue/test-utils'

/**
 * WCAG 2.1 AA compliance checker
 */
export class AccessibilityChecker {
  private wrapper: VueWrapper<any>

  constructor(wrapper: VueWrapper<any>) {
    this.wrapper = wrapper
  }

  /**
   * Run comprehensive accessibility audit
   */
  async runAudit(): Promise<AccessibilityReport> {
    const report: AccessibilityReport = {
      passes: [],
      violations: [],
      warnings: [],
      incomplete: []
    }

    // Check keyboard navigation
    const keyboardResults = this.checkKeyboardNavigation()
    report.passes.push(...keyboardResults.passes)
    report.violations.push(...keyboardResults.violations)
    report.warnings.push(...keyboardResults.warnings)

    // Check ARIA attributes
    const ariaResults = this.checkAriaAttributes()
    report.passes.push(...ariaResults.passes)
    report.violations.push(...ariaResults.violations)
    report.warnings.push(...ariaResults.warnings)

    // Check color contrast (simplified)
    const contrastResults = this.checkColorContrast()
    report.passes.push(...contrastResults.passes)
    report.violations.push(...contrastResults.violations)
    report.incomplete.push(...contrastResults.incomplete)

    // Check focus management
    const focusResults = this.checkFocusManagement()
    report.passes.push(...focusResults.passes)
    report.violations.push(...focusResults.violations)
    report.warnings.push(...focusResults.warnings)

    // Check form labels
    const formResults = this.checkFormLabels()
    report.passes.push(...formResults.passes)
    report.violations.push(...formResults.violations)
    report.warnings.push(...formResults.warnings)

    return report
  }

  /**
   * Check keyboard navigation support
   */
  private checkKeyboardNavigation(): AccessibilityResult {
    const result: AccessibilityResult = {
      passes: [],
      violations: [],
      warnings: [],
      incomplete: []
    }

    const interactiveElements = this.wrapper.findAll(
      'button, input, select, textarea, a, [tabindex]:not([tabindex="-1"]), [role="button"], [role="link"]'
    )

    interactiveElements.forEach(element => {
      const htmlElement = element.element as HTMLElement

      // Check if element is keyboard accessible
      if (htmlElement.tabIndex < 0 && !htmlElement.hasAttribute('disabled')) {
        result.violations.push({
          ruleId: 'keyboard-navigation',
          description: `Element is not keyboard accessible: ${htmlElement.tagName.toLowerCase()}`,
          element: htmlElement.outerHTML,
          severity: 'critical'
        })
      } else {
        result.passes.push({
          ruleId: 'keyboard-navigation',
          description: `Element is keyboard accessible: ${htmlElement.tagName.toLowerCase()}`,
          element: htmlElement.outerHTML
        })
      }

      // Check for hover-only interactions
      if (htmlElement.hasAttribute('onmouseover') || htmlElement.hasAttribute('onmouseenter')) {
        if (!htmlElement.hasAttribute('onfocus')) {
          result.warnings.push({
            ruleId: 'hover-only',
            description: 'Element has hover events but no focus events',
            element: htmlElement.outerHTML,
            severity: 'moderate'
          })
        }
      }
    })

    return result
  }

  /**
   * Check ARIA attribute compliance
   */
  private checkAriaAttributes(): AccessibilityResult {
    const result: AccessibilityResult = {
      passes: [],
      violations: [],
      warnings: [],
      incomplete: []
    }

    // Check required ARIA attributes for common roles
    const roleChecks = [
      {
        role: 'button',
        required: ['aria-pressed', 'aria-expanded', 'aria-disabled'],
        conditional: {
          'aria-pressed': (el: Element) => el.getAttribute('aria-pressed') !== null,
          'aria-expanded': (el: Element) => el.getAttribute('aria-expanded') !== null,
          'aria-disabled': (el: Element) => el.getAttribute('aria-disabled') !== null
        }
      },
      {
        role: 'link',
        required: ['aria-label'],
        conditional: {
          'aria-label': (el: Element) => !el.textContent?.trim()
        }
      },
      {
        role: 'img',
        required: ['aria-label'],
        conditional: {
          'aria-label': () => true
        }
      }
    ]

    roleChecks.forEach(check => {
      const elements = this.wrapper.findAll(`[role="${check.role}"]`)

      elements.forEach(element => {
        check.required.forEach(attr => {
          if (check.conditional[attr](element.element)) {
            if (!element.element.hasAttribute(attr)) {
              result.violations.push({
                ruleId: 'aria-required',
                description: `Element with role "${check.role}" missing required ARIA attribute: ${attr}`,
                element: element.element.outerHTML,
                severity: 'critical'
              })
            } else {
              result.passes.push({
                ruleId: 'aria-required',
                description: `Element with role "${check.role}" has required ARIA attribute: ${attr}`,
                element: element.element.outerHTML
              })
            }
          }
        })
      })
    })

    // Check aria-label quality
    const labeledElements = this.wrapper.findAll('[aria-label]')
    labeledElements.forEach(element => {
      const label = element.element.getAttribute('aria-label')
      if (label && label.length < 3) {
        result.warnings.push({
          ruleId: 'aria-label-quality',
          description: 'ARIA label is very short and may not be descriptive',
          element: element.element.outerHTML,
          severity: 'minor'
        })
      }
    })

    return result
  }

  /**
   * Check color contrast (simplified version)
   */
  private checkColorContrast(): AccessibilityResult {
    const result: AccessibilityResult = {
      passes: [],
      violations: [],
      warnings: [],
      incomplete: []
    }

    // This is a simplified check - in a real implementation you'd use a color contrast library
    // For now, we'll mark this as incomplete since we can't accurately calculate contrast without the actual rendering

    const textElements = this.wrapper.findAll('p, span, h1, h2, h3, h4, h5, h6, a, button')

    if (textElements.length > 0) {
      result.incomplete.push({
        ruleId: 'color-contrast',
        description: 'Color contrast checking requires visual testing environment',
        severity: 'moderate'
      })
    }

    return result
  }

  /**
   * Check focus management
   */
  private checkFocusManagement(): AccessibilityResult {
    const result: AccessibilityResult = {
      passes: [],
      violations: [],
      warnings: [],
      incomplete: []
    }

    // Check for focus traps (modals, dialogs)
    const modals = this.wrapper.findAll('[role="dialog"], [role="alertdialog"]')

    modals.forEach(modal => {
      if (!modal.element.hasAttribute('aria-modal') || modal.element.getAttribute('aria-modal') !== 'true') {
        result.warnings.push({
          ruleId: 'focus-trap',
          description: 'Dialog element should have aria-modal="true"',
          element: modal.element.outerHTML,
          severity: 'moderate'
        })
      }
    })

    // Check visible focus indicators
    const focusableElements = this.wrapper.findAll(
      'button, input, select, textarea, a, [tabindex]:not([tabindex="-1"])'
    )

    focusableElements.forEach(element => {
      const style = window.getComputedStyle(element.element)

      // Check if element has focus styles
      if (!style.outline && !style.boxShadow) {
        result.warnings.push({
          ruleId: 'focus-indicator',
          description: 'Focusable element may not have visible focus indicator',
          element: element.element.outerHTML,
          severity: 'minor'
        })
      }
    })

    return result
  }

  /**
   * Check form labels and associations
   */
  private checkFormLabels(): AccessibilityResult {
    const result: AccessibilityResult = {
      passes: [],
      violations: [],
      warnings: [],
      incomplete: []
    }

    // Check form inputs have labels
    const inputs = this.wrapper.findAll('input, select, textarea')

    inputs.forEach(input => {
      const htmlInput = input.element as HTMLInputElement

      if (htmlInput.type === 'hidden') {
        return // Skip hidden inputs
      }

      const hasLabel =
        htmlInput.id && document.querySelector(`label[for="${htmlInput.id}"]`) ||
        htmlInput.closest('label') ||
        htmlInput.getAttribute('aria-label') ||
        htmlInput.getAttribute('aria-labelledby')

      if (!hasLabel) {
        result.violations.push({
          ruleId: 'form-label',
          description: 'Form input missing accessible label',
          element: htmlInput.outerHTML,
          severity: 'critical'
        })
      } else {
        result.passes.push({
          ruleId: 'form-label',
          description: 'Form input has accessible label',
          element: htmlInput.outerHTML
        })
      }

      // Check required fields
      if (htmlInput.hasAttribute('required')) {
        const requiredIndicator = htmlInput.closest('form')?.querySelector('[aria-required="true"], [required]')
        if (!requiredIndicator) {
          result.warnings.push({
            ruleId: 'required-field',
            description: 'Required field should have aria-required="true" or visual indicator',
            element: htmlInput.outerHTML,
            severity: 'minor'
          })
        }
      }
    })

    return result
  }
}

// Type definitions
export interface AccessibilityReport {
  passes: AccessibilityIssue[]
  violations: AccessibilityIssue[]
  warnings: AccessibilityIssue[]
  incomplete: AccessibilityIssue[]
}

export interface AccessibilityResult {
  passes: AccessibilityIssue[]
  violations: AccessibilityIssue[]
  warnings: AccessibilityIssue[]
  incomplete: AccessibilityIssue[]
}

export interface AccessibilityIssue {
  ruleId: string
  description: string
  element?: string
  severity: 'critical' | 'serious' | 'moderate' | 'minor'
}

/**
 * Helper function to run accessibility check on a component
 */
export async function checkAccessibility(wrapper: VueWrapper<any>): Promise<AccessibilityReport> {
  const checker = new AccessibilityChecker(wrapper)
  return await checker.runAudit()
}

/**
 * Expect accessibility compliance
 */
export function expectAccessibility(report: AccessibilityReport, expectNoViolations = true) {
  if (expectNoViolations) {
    expect(report.violations).toHaveLength(0)
  }

  // Log issues for debugging
  if (report.violations.length > 0) {
    console.error('Accessibility violations found:')
    report.violations.forEach(violation => {
      console.error(`  - ${violation.description} (${violation.severity})`)
      if (violation.element) {
        console.error(`    Element: ${violation.element}`)
      }
    })
  }

  if (report.warnings.length > 0) {
    console.warn('Accessibility warnings:')
    report.warnings.forEach(warning => {
      console.warn(`  - ${warning.description} (${warning.severity})`)
    })
  }
}
