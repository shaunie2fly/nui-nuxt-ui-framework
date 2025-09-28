import { describe, it, expect } from 'vitest'

describe('Component Library Integration', () => {
  describe('Component Exports', () => {
    it('should export NuiButton component', async () => {
      const { default: NuiButton } = await import('@/components/elements/NuiButton.vue')
      expect(NuiButton).toBeDefined()
    })

    it('should export NuiInput component', async () => {
      const { default: NuiInput } = await import('@/components/forms/NuiInput.vue')
      expect(NuiInput).toBeDefined()
    })

    it('should export NuiCard component', async () => {
      const { default: NuiCard } = await import('@/components/layout/NuiCard.vue')
      expect(NuiCard).toBeDefined()
    })
  })

  describe('Composable Exports', () => {
    it('should export useTheme composable', async () => {
      const { useTheme } = await import('@/composables/useTheme')
      expect(useTheme).toBeDefined()
      expect(typeof useTheme).toBe('function')
    })

    it('should export useComponentVariants composable', async () => {
      const { useComponentVariants } = await import('@/composables/useComponentVariants')
      expect(useComponentVariants).toBeDefined()
      expect(typeof useComponentVariants).toBe('function')
    })

    it('should export useAccessibility composable', async () => {
      const { useAccessibility } = await import('@/composables/useAccessibility')
      expect(useAccessibility).toBeDefined()
      expect(typeof useAccessibility).toBe('function')
    })

    it('should export useNui composable', async () => {
      const { useNui } = await import('@/composables/useNui')
      expect(useNui).toBeDefined()
      expect(typeof useNui).toBe('function')
    })
  })

  describe('Type Exports', () => {
    it('should export component types', async () => {
      const types = await import('@/types')
      expect(types).toBeDefined()

      // Check for key type exports
      expect(types.ComponentProps).toBeDefined()
      expect(types.UiConfig).toBeDefined()
      expect(types.ThemeConfig).toBeDefined()
      expect(types.Size).toBeDefined()
      expect(types.ColorVariant).toBeDefined()
    })
  })

  describe('Category Index Exports', () => {
    it('should export elements category components', async () => {
      const elements = await import('@/components/elements')
      expect(elements).toBeDefined()
    })

    it('should export forms category components', async () => {
      const forms = await import('@/components/forms')
      expect(forms).toBeDefined()
    })

    it('should export layout category components', async () => {
      const layout = await import('@/components/layout')
      expect(layout).toBeDefined()
    })

    it('should export composables', async () => {
      const composables = await import('@/composables')
      expect(composables).toBeDefined()
    })
  })

  describe('Main Library Entry', () => {
    it('should export from main index file', async () => {
      const main = await import('@/index')
      expect(main).toBeDefined()

      // Check that components are exported
      expect(Object.keys(main)).toContain('default') // Vue plugin

      // Should export major categories
      const exportKeys = Object.keys(main)
      expect(exportKeys.length).toBeGreaterThan(0)
    })
  })

  describe('Component Categories', () => {
    it('should have consistent component structure', async () => {
      const components = [
        { name: 'NuiButton', path: '@/components/elements/NuiButton.vue' },
        { name: 'NuiInput', path: '@/components/forms/NuiInput.vue' },
        { name: 'NuiCard', path: '@/components/layout/NuiCard.vue' }
      ]

      for (const { name, path } of components) {
        const { default: Component } = await import(path)

        // Check that component has proper Vue structure
        expect(Component.name).toBe(name)
        expect(typeof Component.setup).toBe('function')
        expect(typeof Component.props).toBe('object')
      }
    })
  })

  describe('CSS Import', () => {
    it('should import main CSS file without errors', async () => {
      // This test ensures the CSS file can be imported without syntax errors
      expect(() => {
        require('@/assets/css/main.css')
      }).not.toThrow()
    })
  })
})
