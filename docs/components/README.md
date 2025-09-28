# Component Documentation

Welcome to the Nuxt UI Framework component documentation. Here you'll find detailed information about each component, including props, slots, examples, and best practices.

## Component Categories

### Elements
Basic building blocks for your UI.

- [NuiButton](./elements/NuiButton.md) - Clickable buttons with variants and states
- [NuiBadge](./elements/NuiBadge.md) - Small status indicators and labels
- [NuiAvatar](./elements/NuiAvatar.md) - User profile images with fallbacks

### Forms
Form controls for user input and data collection.

- [NuiInput](./forms/NuiInput.md) - Text input fields with validation
- [NuiTextarea](./forms/NuiTextarea.md) - Multi-line text input
- [NuiSelect](./forms/NuiSelect.md) - Dropdown selection control
- [NuiCheckbox](./forms/NuiCheckbox.md) - Checkbox input with states
- [NuiToggle](./forms/NuiToggle.md) - On/off switch control
- [NuiRadioGroup](./forms/NuiRadioGroup.md) - Radio button groups
- [NuiDropdown](./forms/NuiDropdown.md) - Dropdown menu control

### Layout
Structural components for organizing your UI.

- [NuiCard](./layout/NuiCard.md) - Content containers with header, body, and footer
- [NuiContainer](./layout/NuiContainer.md) - Responsive layout containers
- [NuiDivider](./layout/NuiDivider.md) - Visual separation lines
- [NuiStackedLayout](./layout/NuiStackedLayout.md) - Stacked app layout
- [NuiSidebarLayout](./layout/NuiSidebarLayout.md) - Sidebar-based layouts

### Overlay
Components that display content over other content.

- [NuiModal](./overlay/NuiModal.md) - Modal dialogs and popups
- [NuiSlideover](./overlay/NuiSlideover.md) - Slide-out panels
- [NuiPopover](./overlay/NuiPopover.md) - Popover tooltips and menus

### Data Display
Components for displaying data and information.

- [NuiTable](./data-display/NuiTable.md) - Data tables with sorting and filtering
- [NuiDescriptionList](./data-display/NuiDescriptionList.md) - Key-value pair displays
- [NuiStats](./data-display/NuiStats.md) - Metric displays with trends
- [NuiCalendar](./data-display/NuiCalendar.md) - Calendar component
- [NuiTimeline](./data-display/NuiTimeline.md) - Timeline display of events

### Navigation
Navigation components for moving through your application.

- [NuiTabs](./navigation/NuiTabs.md) - Tabbed navigation
- [NuiBreadcrumbs](./navigation/NuiBreadcrumbs.md) - Breadcrumb navigation
- [NuiPagination](./navigation/NuiPagination.md) - Pagination controls
- [NuiStepper](./navigation/NuiStepper.md) - Step-by-step navigation
- [NuiNav](./navigation/NuiNav.md) - Navigation menu

### Marketing
Components specifically for marketing and landing pages.

- [NuiHero](./marketing/NuiHero.md) - Hero sections with CTAs
- [NuiFeatureCards](./marketing/NuiFeatureCards.md) - Feature showcase cards
- [NuiPricingGrid](./marketing/NuiPricingGrid.md) - Pricing tier displays

### Feedback
Components for providing feedback and status information.

- [NuiAlert](./feedback/NuiAlert.md) - Alert notifications
- [NuiEmptyState](./feedback/NuiEmptyState.md) - Empty state displays
- [NuiProgressBar](./feedback/NuiProgressBar.md) - Progress indicators
- [NuiSkeleton](./feedback/NuiSkeleton.md) - Loading placeholders
- [NuiChip](./feedback/NuiChip.md) - Tag and category labels

## Getting Started

### Installation

```bash
npm install @nuxt/ui-framework
```

### Basic Usage

```vue
<template>
  <div>
    <NuiButton variant="primary" size="lg">
      Click me!
    </NuiButton>

    <NuiCard class="mt-4">
      <template #header>
        <h3>Card Title</h3>
      </template>
      <p>Card content goes here.</p>
    </NuiCard>
  </div>
</template>
```

### Configuration

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxt/ui-framework'],
  uiFramework: {
    theme: 'auto', // 'light', 'dark', or 'auto'
    css: true,
    components: true,
    accessibility: {
      ariaLabels: true,
      keyboardNav: true,
      reducedMotion: true
    }
  }
})
```

## Styling

### Using the `class` Prop

All components accept a `class` prop for simple style overrides:

```vue
<NuiButton class="px-8 py-4 text-lg">
  Custom styled button
</NuiButton>
```

### Using the `ui` Prop

For deep customization, use the `ui` prop:

```vue
<NuiButton :ui="{
  base: 'font-bold',
  variants: {
    primary: {
      base: 'bg-gradient-to-r from-blue-500 to-purple-600'
    }
  }
}">
  Custom styled button
</NuiButton>
```

## Accessibility

All components are built with accessibility in mind:

- **ARIA attributes** are automatically included
- **Keyboard navigation** is supported for interactive components
- **Screen reader** compatibility is tested
- **Focus management** is properly handled

## TypeScript Support

The framework provides full TypeScript support:

```typescript
import type { ButtonProps } from '@nuxt/ui-framework'

const buttonProps: ButtonProps = {
  variant: 'primary',
  size: 'lg',
  disabled: false
}
```

## Performance

- **Tree-shaking**: Only import the components you use
- **Lazy loading**: Components are loaded on demand
- **Optimized builds**: Production builds are optimized for size and speed

## Contributing

We welcome contributions! Please see our [contribution guidelines](../CONTRIBUTING.md) for more information.

## Support

- [Documentation](https://ui.nuxt.com)
- [Community](https://discord.gg/nuxt)
- [Issues](https://github.com/nuxt/ui-framework/issues)