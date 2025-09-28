import type { ComponentMountingOptions } from '@vue/test-utils'
import { mount, VueWrapper } from '@vue/test-utils'
import { nextTick, ref, computed } from 'vue'

// Test utility functions
export function createComponent(component: any, options: ComponentMountingOptions<any> = {}) {
  const defaultOptions: ComponentMountingOptions<any> = {
    global: {
      stubs: {
        transition: true,
        'transition-group': true,
        ClientOnly: true,
        NuxtLink: true,
        'nui-icon': true,
        'nui-tooltip': true,
        'nui-popover': true
      },
      mocks: {
        $nui: {
          theme: 'light',
          variant: 'default'
        }
      },
      provide: {
        themeSymbol: mockUseTheme(),
        accessibilitySymbol: mockUseAccessibility()
      },
      ...options.global
    },
    attachTo: document.body,
    ...options
  }

  return mount(component, defaultOptions)
}

export function waitFor(condition: () => boolean, timeout = 1000): Promise<void> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now()

    const check = () => {
      if (condition()) {
        resolve()
      } else if (Date.now() - startTime > timeout) {
        reject(new Error(`Condition not met within ${timeout}ms`))
      } else {
        setTimeout(check, 10)
      }
    }

    check()
  })
}

export function fireEvent(wrapper: VueWrapper, event: string, options = {}) {
  return wrapper.trigger(event, options)
}

export function findComponentByTestId(wrapper: VueWrapper, testId: string) {
  return wrapper.find(`[data-testid="${testId}"]`)
}

export function findComponentsByTestId(wrapper: VueWrapper, testId: string) {
  return wrapper.findAll(`[data-testid="${testId}"]`)
}

// Accessibility test utilities
export function checkAccessibility(wrapper: VueWrapper) {
  const element = wrapper.element

  // Check for required ARIA attributes
  const interactiveElements = element.querySelectorAll('button, input, select, textarea, a, [tabindex]')

  interactiveElements.forEach(element => {
    const tagName = element.tagName.toLowerCase()

    // Check for required attributes based on element type
    switch (tagName) {
    case 'button':
      if (!element.hasAttribute('aria-label') && !element.textContent.trim()) {
        console.warn('Button missing accessible name:', element)
      }
      break
    case 'input':
      if (element.type !== 'hidden' && !element.hasAttribute('aria-label') && !element.id) {
        console.warn('Input missing accessible name:', element)
      }
      break
    case 'a':
      if (!element.hasAttribute('aria-label') && !element.textContent.trim()) {
        console.warn('Link missing accessible name:', element)
      }
      break
    }
  })

  // Check for proper heading hierarchy
  const headings = element.querySelectorAll('h1, h2, h3, h4, h5, h6')
  let lastLevel = 0

  headings.forEach(heading => {
    const level = parseInt(heading.tagName.charAt(1))
    if (level <= lastLevel && level > 1) {
      console.warn('Heading hierarchy violation:', heading)
    }
    lastLevel = level
  })

  return true
}

// Form test utilities
export function fillForm(wrapper: VueWrapper, data: Record<string, any>) {
  Object.entries(data).forEach(([key, value]) => {
    const input = wrapper.find(`[name="${key}"], [data-testid="${key}"], #${key}`)
    if (input.exists()) {
      input.setValue(value)
    }
  })
}

export function getFormData(wrapper: VueWrapper, formSelector = 'form') {
  const form = wrapper.find(formSelector)
  if (!form.exists()) {
    return {}
  }

  const formData = new FormData(form.element as HTMLFormElement)
  const data: Record<string, any> = {}

  for (const [key, value] of formData.entries()) {
    data[key] = value
  }

  return data
}

// Animation test utilities
export async function waitForAnimation(wrapper: VueWrapper, animationClass = 'animate-pulse') {
  await wrapper.vm.$nextTick()
  await new Promise(resolve => setTimeout(resolve, 100))

  const element = wrapper.find(`.${animationClass}`)
  if (element.exists()) {
    await waitFor(() => !element.classes().includes(animationClass))
  }
}

// Mock utilities
export function createMockProps(props: Record<string, any>) {
  return Object.fromEntries(
    Object.entries(props).map(([key, value]) => [key, value])
  )
}

export function createMockEmit() {
  const emit = vi.fn()
  return {
    emit,
    hasEmitted: (event: string) => emit.mock.calls.some(call => call[0] === event),
    emittedCount: (event: string) => emit.mock.calls.filter(call => call[0] === event).length,
    getEmitted: (event: string) => emit.mock.calls.filter(call => call[0] === event).map(call => call[1])
  }
}

// Mock composable for theme testing
export const mockUseTheme = (theme = 'light') => ({
  theme: ref(theme),
  toggleTheme: vi.fn(),
  setTheme: vi.fn(),
  isDark: computed(() => theme === 'dark')
})

// Mock composable for component variants testing
export const mockUseComponentVariants = (mockClasses = 'mock-classes') => ({
  classes: ref(mockClasses),
  variantClasses: computed(() => mockClasses),
  sizeClasses: computed(() => mockClasses),
  stateClasses: computed(() => mockClasses)
})

// Mock composable for accessibility testing
export const mockUseAccessibility = (options = {}) => ({
  ariaAttributes: ref({
    'aria-label': options.ariaLabel || 'mock-label',
    'aria-describedby': options.ariaDescribedBy || 'mock-description',
    ...options
  }),
  generateId: vi.fn((prefix = 'mock') => `${prefix}-${Math.random().toString(36).substr(2, 9)}`),
  announceToScreenReader: vi.fn(),
  trapFocus: vi.fn(),
  releaseFocus: vi.fn()
})

// Standard mount wrapper for component testing
export const mountComponent = <T>(
  component: T,
  options: ComponentMountingOptions<T> = {}
): VueWrapper<T> => {
  return createComponent(component, options)
}

// Wait for Vue's next tick and async updates
export const waitForUpdate = async (): Promise<void> => {
  await nextTick()
}

// Simulate user interactions
export const userInteractions = {
  /**
   * Click an element and wait for updates
   */
  async click(element: VueWrapper | Element, options = {}) {
    const wrapper = element instanceof VueWrapper ? element : { element }
    await wrapper.element.click()
    await waitForUpdate()
  },

  /**
   * Type text into an input and wait for updates
   */
  async type(input: VueWrapper<Element>, text: string, options = {}) {
    await input.setValue(text)
    await waitForUpdate()
  },

  /**
   * Focus an element and wait for updates
   */
  async focus(element: VueWrapper | Element) {
    const wrapper = element instanceof VueWrapper ? element : { element }
    await wrapper.element.focus()
    await waitForUpdate()
  },

  /**
   * Blur an element and wait for updates
   */
  async blur(element: VueWrapper | Element) {
    const wrapper = element instanceof VueWrapper ? element : { element }
    await wrapper.element.blur()
    await waitForUpdate()
  },

  /**
   * Hover over an element and wait for updates
   */
  async hover(element: VueWrapper | Element) {
    const wrapper = element instanceof VueWrapper ? element : { element }
    await wrapper.trigger('mouseenter')
    await waitForUpdate()
  },

  /**
   * Move mouse away from an element and wait for updates
   */
  async unhover(element: VueWrapper | Element) {
    const wrapper = element instanceof VueWrapper ? element : { element }
    await wrapper.trigger('mouseleave')
    await waitForUpdate()
  }
}

// Testing utilities for component variants
export const variantTestUtils = {
  /**
   * Test all variants of a component
   */
  async testVariants<T>(
    wrapper: VueWrapper<T>,
    variants: string[],
    variantProp: string = 'variant',
    classSelector: string = '.variant-class'
  ) {
    for (const variant of variants) {
      await wrapper.setProps({ [variantProp]: variant })
      expect(wrapper.props(variantProp)).toBe(variant)
      // Add more specific variant testing as needed
    }
  },

  /**
   * Test all sizes of a component
   */
  async testSizes<T>(
    wrapper: VueWrapper<T>,
    sizes: string[],
    sizeProp: string = 'size',
    classSelector: string = '.size-class'
  ) {
    for (const size of sizes) {
      await wrapper.setProps({ [sizeProp]: size })
      expect(wrapper.props(sizeProp)).toBe(size)
      // Add more specific size testing as needed
    }
  }
}

// Event emission testing utilities
export const eventTestUtils = {
  /**
   * Wait for specific event to be emitted
   */
  async waitForEvent<T>(
    wrapper: VueWrapper<T>,
    eventName: string,
    timeout = 1000
  ): Promise<any[]> {
    return new Promise((resolve, reject) => {
      const startTime = Date.now()

      const checkEvent = () => {
        const events = wrapper.emitted(eventName)
        if (events && events.length > 0) {
          resolve(events[events.length - 1])
          return
        }

        if (Date.now() - startTime > timeout) {
          reject(new Error(`Event "${eventName}" not emitted within ${timeout}ms`))
          return
        }

        setTimeout(checkEvent, 10)
      }

      checkEvent()
    })
  },

  /**
   * Verify event was emitted with specific payload
   */
  expectEventWithPayload<T>(
    wrapper: VueWrapper<T>,
    eventName: string,
    expectedPayload: any
  ) {
    const events = wrapper.emitted(eventName)
    expect(events).toBeTruthy()
    expect(events).toHaveLength(1)
    expect(events[0][0]).toEqual(expectedPayload)
  }
}

// Enhanced form component testing utilities
export const formTestUtils = {
  /**
   * Test v-model binding
   */
  async testVModel<T>(
    wrapper: VueWrapper<T>,
    inputSelector: string,
    testValue: string,
    modelValueProp: string = 'modelValue'
  ) {
    const input = wrapper.find(inputSelector)
    await input.setValue(testValue)

    const events = wrapper.emitted(`update:${modelValueProp}`)
    expect(events).toBeTruthy()
    expect(events[0][0]).toBe(testValue)
  },

  /**
   * Test validation states
   */
  async testValidationState<T>(
    wrapper: VueWrapper<T>,
    elementSelector: string,
    validationStates: { prop: string; value: any; expectedClass: string }[]
  ) {
    for (const state of validationStates) {
      await wrapper.setProps({ [state.prop]: state.value })
      const element = wrapper.find(elementSelector)
      expect(element.classes()).toContain(state.expectedClass)
    }
  }
}

// Mock intersection observer for testing components that depend on visibility
export const mockIntersectionObserver = () => {
  const mockObserver = {
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn()
  }

  global.IntersectionObserver = vi.fn().mockImplementation(() => mockObserver)
  return mockObserver
}

// Mock resize observer for testing responsive components
export const mockResizeObserver = () => {
  const mockObserver = {
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn()
  }

  global.ResizeObserver = vi.fn().mockImplementation(() => mockObserver)
  return mockObserver
}

// Create standardized test data for components
export const testData = {
  strings: {
    short: 'Test',
    medium: 'Test String',
    long: 'This is a longer test string for testing text handling',
    veryLong: 'This is a very long test string that should be used for testing truncation, wrapping, and other text-related features in components'
  },
  numbers: {
    small: 1,
    medium: 42,
    large: 1000,
    zero: 0,
    negative: -1
  },
  arrays: {
    empty: [],
    small: ['item1', 'item2', 'item3'],
    large: Array.from({ length: 100 }, (_, i) => `item${i + 1}`)
  },
  objects: {
    empty: {},
    simple: { id: 1, name: 'Test' },
    complex: {
      id: 1,
      name: 'Test Object',
      nested: {
        value: 'nested value',
        array: [1, 2, 3]
      }
    }
  }
}

// Note: Vitest utilities are not re-exported here to avoid import issues
// Use them directly in test files: import { describe, it, expect, vi } from 'vitest'
