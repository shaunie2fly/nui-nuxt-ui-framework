/**
 * Component Test Factory
 *
 * Provides standardized test creation utilities for different component types.
 * This ensures consistent testing patterns across all NUI components.
 */

import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import type { ComponentMountingOptions, VueWrapper } from '@vue/test-utils'
import { createComponent } from './index'

export interface ComponentTestSuite<T = any> {
  componentName: string
  component: T
  defaultProps?: Record<string, any>
  testCases: TestCase[]
}

export interface TestCase {
  name: string
  test: (wrapper: VueWrapper<T>) => Promise<void> | void
  props?: Record<string, any>
  slots?: Record<string, string>
}

export interface ComponentVariant {
  name: string
  props: Record<string, any>
  expectedClasses?: string[]
}

export interface ComponentSize {
  name: string
  props: Record<string, any>
  expectedClasses?: string[]
}

/**
 * Standard test cases for all components
 */
export const standardTestCases = {
  rendering: {
    name: 'should render component correctly',
    test: (wrapper: VueWrapper) => {
      expect(wrapper.exists()).toBe(true)
    }
  },

  defaultProps: {
    name: 'should apply default props correctly',
    test: (wrapper: VueWrapper, defaultProps: Record<string, any>) => {
      Object.entries(defaultProps).forEach(([key, value]) => {
        expect(wrapper.props(key)).toBe(value)
      })
    }
  },

  slots: {
    name: 'should render slot content correctly',
    props: {},
    test: (wrapper: VueWrapper) => {
      const slotContent = 'Test Slot Content'
      wrapper = wrapper.setProps({ default: slotContent })
      expect(wrapper.html()).toContain(slotContent)
    }
  },

  classProp: {
    name: 'should apply custom classes via class prop',
    props: { class: 'custom-test-class' },
    test: (wrapper: VueWrapper) => {
      expect(wrapper.classes()).toContain('custom-test-class')
    }
  },

  disabled: {
    name: 'should handle disabled state',
    props: { disabled: true },
    test: (wrapper: VueWrapper) => {
      expect(wrapper.props('disabled')).toBe(true)
      const element = wrapper.find('[disabled], .disabled, [aria-disabled="true"]')
      expect(element.exists()).toBe(true)
    }
  }
}

/**
 * Create standard component test suite
 */
export function createComponentTestSuite<T>(config: ComponentTestSuite<T>) {
  describe(config.componentName, () => {
    let wrapper: VueWrapper<T>

    beforeEach(() => {
      wrapper = createComponent(config.component, {
        props: config.defaultProps || {}
      })
    })

    afterEach(() => {
      wrapper.unmount()
    })

    // Standard test cases
    config.testCases.forEach(testCase => {
      it(testCase.name, async () => {
        // Update props if provided
        if (testCase.props) {
          await wrapper.setProps(testCase.props)
        }

        // Update slots if provided
        if (testCase.slots) {
          wrapper = createComponent(config.component, {
            props: { ...config.defaultProps, ...testCase.props },
            slots: testCase.slots
          })
        }

        await testCase.test(wrapper)
      })
    })
  })
}

/**
 * Test component variants
 */
export function testVariants<T>(
  componentName: string,
  component: T,
  variants: ComponentVariant[],
  defaultProps: Record<string, any> = {}
) {
  describe(`${componentName} Variants`, () => {
    let wrapper: VueWrapper<T>

    beforeEach(() => {
      wrapper = createComponent(component, {
        props: defaultProps
      })
    })

    afterEach(() => {
      wrapper.unmount()
    })

    variants.forEach(variant => {
      it(`should render ${variant.name} variant correctly`, async () => {
        await wrapper.setProps(variant.props)

        // Check props were applied
        Object.entries(variant.props).forEach(([key, value]) => {
          expect(wrapper.props(key)).toBe(value)
        })

        // Check expected classes if provided
        if (variant.expectedClasses) {
          variant.expectedClasses.forEach(cls => {
            expect(wrapper.classes()).toContain(cls)
          })
        }
      })
    })
  })
}

/**
 * Test component sizes
 */
export function testSizes<T>(
  componentName: string,
  component: T,
  sizes: ComponentSize[],
  defaultProps: Record<string, any> = {}
) {
  describe(`${componentName} Sizes`, () => {
    let wrapper: VueWrapper<T>

    beforeEach(() => {
      wrapper = createComponent(component, {
        props: defaultProps
      })
    })

    afterEach(() => {
      wrapper.unmount()
    })

    sizes.forEach(size => {
      it(`should render ${size.name} size correctly`, async () => {
        await wrapper.setProps(size.props)

        // Check props were applied
        Object.entries(size.props).forEach(([key, value]) => {
          expect(wrapper.props(key)).toBe(value)
        })

        // Check expected classes if provided
        if (size.expectedClasses) {
          size.expectedClasses.forEach(cls => {
            expect(wrapper.classes()).toContain(cls)
          })
        }
      })
    })
  })
}

/**
 * Test component accessibility
 */
export function testAccessibility<T>(
  componentName: string,
  component: T,
  testCases: Array<{
    name: string
    props?: Record<string, any>
    test: (wrapper: VueWrapper<T>) => Promise<void> | void
  }>
) {
  describe(`${componentName} Accessibility`, () => {
    let wrapper: VueWrapper<T>

    beforeEach(() => {
      wrapper = createComponent(component)
    })

    afterEach(() => {
      wrapper.unmount()
    })

    testCases.forEach(testCase => {
      it(testCase.name, async () => {
        if (testCase.props) {
          await wrapper.setProps(testCase.props)
        }
        await testCase.test(wrapper)
      })
    })
  })
}

/**
 * Test component events
 */
export function testEvents<T>(
  componentName: string,
  component: T,
  events: Array<{
    name: string
    eventName: string
    trigger: (wrapper: VueWrapper<T>) => Promise<void> | void
    expectedPayload?: any
  }>
) {
  describe(`${componentName} Events`, () => {
    let wrapper: VueWrapper<T>

    beforeEach(() => {
      wrapper = createComponent(component)
    })

    afterEach(() => {
      wrapper.unmount()
    })

    events.forEach(eventTest => {
      it(`should emit ${eventTest.eventName} on ${eventTest.name}`, async () => {
        await eventTest.trigger(wrapper)

        const emittedEvents = wrapper.emitted(eventTest.eventName)
        expect(emittedEvents).toBeTruthy()

        if (eventTest.expectedPayload !== undefined) {
          expect(emittedEvents[0][0]).toEqual(eventTest.expectedPayload)
        }
      })
    })
  })
}

/**
 * Test component interactions
 */
export function testInteractions<T>(
  componentName: string,
  component: T,
  interactions: Array<{
    name: string
    props?: Record<string, any>
    interaction: (wrapper: VueWrapper<T>) => Promise<void> | void
    expectedState?: Record<string, any>
  }>
) {
  describe(`${componentName} Interactions`, () => {
    let wrapper: VueWrapper<T>

    beforeEach(() => {
      wrapper = createComponent(component)
    })

    afterEach(() => {
      wrapper.unmount()
    })

    interactions.forEach(interaction => {
      it(`should handle ${interaction.name} interaction`, async () => {
        if (interaction.props) {
          await wrapper.setProps(interaction.props)
        }

        await interaction.interaction(wrapper)

        if (interaction.expectedState) {
          Object.entries(interaction.expectedState).forEach(([key, value]) => {
            // Check props, data, or computed properties
            expect((wrapper.vm as any)[key]).toBe(value)
          })
        }
      })
    })
  })
}

/**
 * Create comprehensive test suite for a component
 */
export function createComprehensiveTestSuite<T>(config: {
  componentName: string
  component: T
  defaultProps?: Record<string, any>
  variants?: ComponentVariant[]
  sizes?: ComponentSize[]
  accessibilityTests?: Array<{
    name: string
    props?: Record<string, any>
    test: (wrapper: VueWrapper<T>) => Promise<void> | void
  }>
  eventTests?: Array<{
    name: string
    eventName: string
    trigger: (wrapper: VueWrapper<T>) => Promise<void> | void
    expectedPayload?: any
  }>
  interactionTests?: Array<{
    name: string
    props?: Record<string, any>
    interaction: (wrapper: VueWrapper<T>) => Promise<void> | void
    expectedState?: Record<string, any>
  }>
  customTests?: TestCase[]
}) {
  describe(config.componentName, () => {
    // Basic component tests
    createComponentTestSuite({
      componentName: config.componentName,
      component: config.component,
      defaultProps: config.defaultProps,
      testCases: [
        standardTestCases.rendering,
        standardTestCases.defaultProps,
        standardTestCases.slots,
        standardTestCases.classProp,
        standardTestCases.disabled,
        ...(config.customTests || [])
      ]
    })

    // Variant tests
    if (config.variants) {
      testVariants(
        config.componentName,
        config.component,
        config.variants,
        config.defaultProps
      )
    }

    // Size tests
    if (config.sizes) {
      testSizes(
        config.componentName,
        config.component,
        config.sizes,
        config.defaultProps
      )
    }

    // Accessibility tests
    if (config.accessibilityTests) {
      testAccessibility(
        config.componentName,
        config.component,
        config.accessibilityTests
      )
    }

    // Event tests
    if (config.eventTests) {
      testEvents(
        config.componentName,
        config.component,
        config.eventTests
      )
    }

    // Interaction tests
    if (config.interactionTests) {
      testInteractions(
        config.componentName,
        config.component,
        config.interactionTests
      )
    }
  })
}
