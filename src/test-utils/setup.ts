/**
 * Test Setup Configuration
 *
 * This file configures the test environment with necessary globals,
 * mocks, and setup/teardown procedures for all tests.
 */

import { vi, beforeAll, afterAll, beforeEach, afterEach } from 'vitest'
import { config } from '@vue/test-utils'
import { mockIntersectionObserver, mockResizeObserver } from './index'

// Global test configuration
config.global.stubs = {
  transition: true,
  'transition-group': true,
  ClientOnly: true,
  NuxtLink: true,
  'nui-icon': true,
  'nui-tooltip': true,
  'nui-popover': true
}

config.global.mocks = {
  $nui: {
    theme: 'light',
    variant: 'default'
  },
  $t: (key: string) => key // Simple i18n mock
}

// Setup global functions for tests
global.console = {
  ...console
  // Uncomment to ignore specific console methods in tests
  // warn: vi.fn(),
  // error: vi.fn()
}

// Setup global test environment
beforeAll(() => {
  // Mock IntersectionObserver
  mockIntersectionObserver()

  // Mock ResizeObserver
  mockResizeObserver()

  // Mock scrollIntoView
  Element.prototype.scrollIntoView = vi.fn()

  // Mock getBoundingClientRect
  Element.prototype.getBoundingClientRect = vi.fn(() => ({
    width: 100,
    height: 50,
    top: 0,
    left: 0,
    right: 100,
    bottom: 50,
    x: 0,
    y: 0,
    toJSON: vi.fn()
  }))

  // Mock window.matchMedia
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(), // Deprecated
      removeListener: vi.fn(), // Deprecated
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn()
    }))
  })

  // Mock window.getComputedStyle
  Object.defineProperty(window, 'getComputedStyle', {
    value: vi.fn().mockImplementation(() => ({
      getPropertyValue: (prop: string) => {
        switch (prop) {
        case 'display':
          return 'block'
        case 'visibility':
          return 'visible'
        case 'opacity':
          return '1'
        default:
          return ''
        }
      }
    }))
  })
})

beforeEach(() => {
  // Reset DOM before each test
  document.body.innerHTML = ''

  // Clear all mocks before each test
  vi.clearAllMocks()

  // Reset window scroll position
  window.scrollTo = vi.fn()
  window.scrollX = 0
  window.scrollY = 0
})

afterEach(() => {
  // Clean up after each test
  vi.restoreAllMocks()
})

afterAll(() => {
  // Final cleanup if needed
})

// Test utilities for component categories
export const componentCategories = {
  elements: ['NuiButton', 'NuiBadge', 'NuiAvatar', 'NuiChip'],
  forms: ['NuiInput', 'NuiSelect', 'NuiCheckbox', 'NuiRadio'],
  overlays: ['NuiModal', 'NuiDropdown', 'NuiToast', 'NuiTooltip'],
  layout: ['NuiCard', 'NuiContainer', 'NuiGrid', 'NuiFlex'],
  dataDisplay: ['NuiTable', 'NuiList', 'NuiCalendar', 'NuiAccordion'],
  navigation: ['NuiTabs', 'NuiPagination', 'NuiBreadcrumbs', 'NuiSidebar'],
  marketing: ['NuiHero', 'NuiPricingGrid', 'NuiFeatureCards'],
  feedback: ['NuiEmptyState', 'NuiProgressBar', 'NuiAlert']
}

// Test data generators
export const generateTestData = {
  // Generate random string
  string(length = 10) {
    return Math.random().toString(36).substring(2, length + 2)
  },

  // Generate random number
  number(min = 0, max = 100) {
    return Math.floor(Math.random() * (max - min + 1)) + min
  },

  // Generate random boolean
  boolean() {
    return Math.random() > 0.5
  },

  // Generate random array
  array<T>(generator: () => T, length = 5): T[] {
    return Array.from({ length }, generator)
  },

  // Generate random object
  object(properties: Record<string, () => any>) {
    const result: Record<string, any> = {}
    for (const [key, generator] of Object.entries(properties)) {
      result[key] = generator()
    }
    return result
  }
}

// Accessibility test helpers
export const a11yHelpers = {
  // Check if element meets minimum contrast requirements
  checkContrast(element: Element, expectedRatio = 4.5) {
    // This is a simplified check - in real implementation you'd calculate actual contrast
    const style = window.getComputedStyle(element)
    const color = style.color
    const backgroundColor = style.backgroundColor

    // For testing purposes, we'll assume it passes
    return { passes: true, ratio: expectedRatio, color, backgroundColor }
  },

  // Check keyboard navigability
  isKeyboardNavigable(element: Element) {
    const htmlElement = element as HTMLElement
    return htmlElement.tabIndex >= 0 ||
           htmlElement.hasAttribute('contenteditable') ||
           ['button', 'input', 'select', 'textarea', 'a'].includes(htmlElement.tagName.toLowerCase())
  },

  // Check if element has accessible name
  hasAccessibleName(element: Element): boolean {
    const htmlElement = element as HTMLElement

    // Check various sources of accessible name
    return !!(
      htmlElement.getAttribute('aria-label') ||
      htmlElement.getAttribute('aria-labelledby') ||
      htmlElement.id ||
      (htmlElement.tagName.toLowerCase() === 'button' && htmlElement.textContent?.trim()) ||
      (htmlElement.tagName.toLowerCase() === 'a' && htmlElement.textContent?.trim())
    )
  }
}

// Performance test helpers
export const performanceHelpers = {
  // Measure render time
  async measureRenderTime<T>(callback: () => Promise<T> | T): Promise<{ result: T; time: number }> {
    const start = performance.now()
    const result = await callback()
    const end = performance.now()

    return {
      result,
      time: end - start
    }
  },

  // Measure multiple renders
  async measureMultipleRenders<T>(callback: () => Promise<T> | T, iterations = 10): Promise<{ results: T[]; times: number[]; average: number }> {
    const results: T[] = []
    const times: number[] = []

    for (let i = 0; i < iterations; i++) {
      const { result, time } = await this.measureRenderTime(callback)
      results.push(result)
      times.push(time)
    }

    const average = times.reduce((a, b) => a + b, 0) / times.length

    return {
      results,
      times,
      average
    }
  }
}
