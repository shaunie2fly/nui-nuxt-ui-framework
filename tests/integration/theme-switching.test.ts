import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { useTheme } from '@/composables/useTheme'
import NuiCard from '@/components/layout/NuiCard.vue'
import NuiButton from '@/components/elements/NuiButton.vue'

describe('Theme Switching Integration', () => {
  it('updates theme across all components', async () => {
    const wrapper = mount({
      template: `
        <div :data-theme="theme">
          <NuiCard>
            <template #default>
              <NuiButton @click="toggleTheme">Toggle Theme</NuiButton>
            </template>
          </NuiCard>
        </div>
      `,
      components: { NuiCard, NuiButton },
      setup() {
        const { theme, toggleTheme } = useTheme()
        return { theme, toggleTheme }
      }
    })

    // Check initial theme
    expect(wrapper.find('[data-theme]').attributes('data-theme')).toBe('light')

    // Check component styling for light theme
    const card = wrapper.find('.nui-card')
    expect(card.classes()).toContain('bg-card')

    // Toggle theme
    const button = wrapper.find('button')
    await button.trigger('click')

    // Check theme change
    expect(wrapper.find('[data-theme]').attributes('data-theme')).toBe('dark')

    // Check component styling for dark theme
    expect(card.classes()).toContain('bg-card')
  })

  it('persists theme preference', async () => {
    const mockLocalStorage = {
      getItem: vi.fn(() => null),
      setItem: vi.fn()
    }
    Object.defineProperty(window, 'localStorage', { value: mockLocalStorage })

    const wrapper = mount({
      template: `
        <div>
          <NuiButton @click="toggleTheme">Toggle Theme</NuiButton>
        </div>
      `,
      components: { NuiButton },
      setup() {
        const { theme, toggleTheme } = useTheme()
        return { theme, toggleTheme }
      }
    })

    // Toggle theme
    const button = wrapper.find('button')
    await button.trigger('click')

    // Check localStorage was updated
    expect(mockLocalStorage.setItem).toHaveBeenCalledWith('nui-theme', 'dark')
  })
})
