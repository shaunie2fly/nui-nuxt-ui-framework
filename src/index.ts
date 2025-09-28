// Main library entry point with optimized tree-shaking
export { default as NuiButton } from './components/elements/NuiButton.vue'
export { default as NuiBadge } from './components/elements/NuiBadge.vue'
export { default as NuiAvatar } from './components/elements/NuiAvatar.vue'

export { default as NuiInput } from './components/forms/NuiInput.vue'
export { default as NuiTextarea } from './components/forms/NuiTextarea.vue'
export { default as NuiSelect } from './components/forms/NuiSelect.vue'
export { default as NuiCheckbox } from './components/forms/NuiCheckbox.vue'
export { default as NuiRadioGroup } from './components/forms/NuiRadioGroup.vue'
export { default as NuiToggle } from './components/forms/NuiToggle.vue'
export { default as NuiDropdown } from './components/forms/NuiDropdown.vue'

export { default as NuiCard } from './components/layout/NuiCard.vue'
export { default as NuiContainer } from './components/layout/NuiContainer.vue'
export { default as NuiDivider } from './components/layout/NuiDivider.vue'
export { default as NuiStackedLayout } from './components/layout/NuiStackedLayout.vue'
export { default as NuiSidebarLayout } from './components/layout/NuiSidebarLayout.vue'

export { default as NuiModal } from './components/overlay/NuiModal.vue'
export { default as NuiDropdownMenu } from './components/forms/NuiDropdown.vue'
export { default as NuiPopover } from './components/overlay/NuiPopover.vue'
export { default as NuiSlideover } from './components/overlay/NuiSlideover.vue'

export { default as NuiAlert } from './components/feedback/NuiAlert.vue'
export { default as NuiSkeleton } from './components/feedback/NuiSkeleton.vue'
export { default as NuiEmptyState } from './components/feedback/NuiEmptyState.vue'
export { default as NuiProgressBar } from './components/feedback/NuiProgressBar.vue'

export { default as NuiTable } from './components/data-display/NuiTable.vue'
export { default as NuiDescriptionList } from './components/data-display/NuiDescriptionList.vue'
export { default as NuiStats } from './components/data-display/NuiStats.vue'
export { default as NuiCalendar } from './components/data-display/NuiCalendar.vue'
export { default as NuiTimeline } from './components/data-display/NuiTimeline.vue'

export { default as NuiTabs } from './components/navigation/NuiTabs.vue'
export { default as NuiBreadcrumbs } from './components/navigation/NuiBreadcrumbs.vue'
export { default as NuiPagination } from './components/navigation/NuiPagination.vue'
export { default as NuiStepper } from './components/navigation/NuiStepper.vue'
export { default as NuiNav } from './components/navigation/NuiNav.vue'

export { default as NuiChip } from './components/NuiChip.vue'
export { default as NuiHero } from './components/marketing/NuiHero.vue'
export { default as NuiFeatureCards } from './components/marketing/NuiFeatureCards.vue'
export { default as NuiPricingGrid } from './components/marketing/NuiPricingGrid.vue'

// Composables with explicit tree-shaking support
export { useTheme } from './composables/useTheme'
export { useComponentVariants } from './composables/useComponentVariants'
export { useAccessibility } from './composables/useAccessibility'
export { useNui } from './composables/useNui'

// Utilities
export { createVariant, createSizeClasses } from './composables/useComponentVariants'

// CSS (with proper tree-shaking)
import './assets/css/main.css'

// Type exports
export type { ComponentProps, UiConfig, Variant } from './types/component'

// Vue plugin for easy installation
import type { App } from 'vue'

// Lazy-loaded components for tree-shaking
const components = {
  NuiButton: () => import('./components/elements/NuiButton.vue'),
  NuiBadge: () => import('./components/elements/NuiBadge.vue'),
  NuiAvatar: () => import('./components/elements/NuiAvatar.vue'),
  NuiInput: () => import('./components/forms/NuiInput.vue'),
  NuiTextarea: () => import('./components/forms/NuiTextarea.vue'),
  NuiSelect: () => import('./components/forms/NuiSelect.vue'),
  NuiCheckbox: () => import('./components/forms/NuiCheckbox.vue'),
  NuiRadioGroup: () => import('./components/forms/NuiRadioGroup.vue'),
  NuiToggle: () => import('./components/forms/NuiToggle.vue'),
  NuiDropdown: () => import('./components/forms/NuiDropdown.vue'),
  NuiCard: () => import('./components/layout/NuiCard.vue'),
  NuiContainer: () => import('./components/layout/NuiContainer.vue'),
  NuiDivider: () => import('./components/layout/NuiDivider.vue'),
  NuiStackedLayout: () => import('./components/layout/NuiStackedLayout.vue'),
  NuiSidebarLayout: () => import('./components/layout/NuiSidebarLayout.vue'),
  NuiModal: () => import('./components/overlay/NuiModal.vue'),
  NuiPopover: () => import('./components/overlay/NuiPopover.vue'),
  NuiSlideover: () => import('./components/overlay/NuiSlideover.vue'),
  NuiAlert: () => import('./components/feedback/NuiAlert.vue'),
  NuiSkeleton: () => import('./components/feedback/NuiSkeleton.vue'),
  NuiEmptyState: () => import('./components/feedback/NuiEmptyState.vue'),
  NuiProgressBar: () => import('./components/feedback/NuiProgressBar.vue'),
  NuiTable: () => import('./components/data-display/NuiTable.vue'),
  NuiDescriptionList: () => import('./components/data-display/NuiDescriptionList.vue'),
  NuiStats: () => import('./components/data-display/NuiStats.vue'),
  NuiCalendar: () => import('./components/data-display/NuiCalendar.vue'),
  NuiTimeline: () => import('./components/data-display/NuiTimeline.vue'),
  NuiTabs: () => import('./components/navigation/NuiTabs.vue'),
  NuiBreadcrumbs: () => import('./components/navigation/NuiBreadcrumbs.vue'),
  NuiPagination: () => import('./components/navigation/NuiPagination.vue'),
  NuiStepper: () => import('./components/navigation/NuiStepper.vue'),
  NuiNav: () => import('./components/navigation/NuiNav.vue'),
  NuiChip: () => import('./components/NuiChip.vue'),
  NuiHero: () => import('./components/marketing/NuiHero.vue'),
  NuiFeatureCards: () => import('./components/marketing/NuiFeatureCards.vue'),
  NuiPricingGrid: () => import('./components/marketing/NuiPricingGrid.vue')
}

export default {
  install(app: App) {
    // Register all components globally
    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })

    // Provide global utilities
    app.config.globalProperties.$nui = {
      version: '1.0.0',
      theme: 'auto',
      setTheme: (theme: string) => {
        console.warn('setTheme is available in Nuxt environments only')
      }
    }
  }
}
