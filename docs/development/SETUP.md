# Development Setup Guide

This guide will help you set up your development environment for contributing to Nuxt UI Framework.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.0 or higher
- **npm**: Version 8.0 or higher
- **Git**: Latest version
- **VS Code**: Recommended IDE with extensions

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/nuxt/ui-framework.git
cd ui-framework
```

### 2. Install Dependencies

```bash
npm install --legacy-peer-deps
```

**Note**: We use `--legacy-peer-deps` to handle any peer dependency conflicts during development.

### 3. Start Development Server

```bash
npm run dev
```

This will:
- Start the development playground at `http://localhost:3000`
- Enable hot module replacement (HMR)
- Watch for file changes

### 4. Verify Setup

Open `http://localhost:3000` in your browser. You should see the Nuxt UI Framework playground with all components working.

## Development Tools

### Recommended VS Code Extensions

Install these extensions for the best development experience:

```bash
code --install-extension ms-vscode.vscode-typescript-next
code --install-extension ms-vscode.vscode-json
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
code --install-extension bradlc.vscode-tailwindcss
code --install-extension vue.volar
code --install-extension ms-vscode.vscode-vue-next
```

### VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "typescript.preferences.preferTypeOnlyAutoImports": true,
  "typescript.suggest.autoImports": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true,
    "source.fixAll.stylelint": true
  },
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[vue]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "tailwindCSS.classAttributes": ["class", "className", "ngClass"],
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
```

## Available Scripts

### Development

```bash
npm run dev          # Start development server
npm run build         # Build for production
npm run build:lib     # Build library distribution
npm run preview       # Preview production build
```

### Testing

```bash
npm test              # Run all tests
npm run test:unit     # Run unit tests only
npm run test:integration # Run integration tests
npm run test:e2e       # Run end-to-end tests
npm run test:accessibility # Run accessibility tests
npm run test:coverage # Run tests with coverage report
```

### Code Quality

```bash
npm run lint          # Run ESLint
npm run lint:style    # Run Stylelint
npm run type-check    # Run TypeScript type checking
```

### Documentation

```bash
npm run storybook     # Start Storybook dev server
npm run build-storybook # Build Storybook
```

## Project Structure Overview

```
src/
├── components/           # Component library
│   ├── elements/        # Basic UI elements (Button, Badge, Avatar)
│   ├── forms/          # Form components (Input, Select, Checkbox)
│   ├── layout/         # Layout components (Card, Container, Divider)
│   ├── overlay/        # Overlay components (Modal, Slideover, Popover)
│   ├── data-display/   # Data display components (Table, Stats, Calendar)
│   ├── navigation/     # Navigation components (Tabs, Breadcrumbs, Pagination)
│   ├── marketing/      # Marketing components (Hero, Pricing, Features)
│   └── feedback/       # Feedback components (Alert, Progress, Skeleton)
├── composables/        # Reusable composables
│   ├── useTheme.ts    # Theme management
│   ├── useComponentVariants.ts # Component variant system
│   └── useAccessibility.ts # Accessibility utilities
├── utils/             # Utility functions
│   ├── performance.ts  # Performance monitoring
│   └── optimization.ts # Optimization utilities
├── assets/            # Static assets
│   └── css/           # Global styles and design tokens
└── index.ts          # Main library entry point
```

## Creating Your First Component

### 1. Create Component File

```bash
# For a new button variant
touch src/components/elements/NuiSpecialButton.vue
```

### 2. Write Tests First

```typescript
// tests/unit/components/NuiSpecialButton.test.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import NuiSpecialButton from '@/components/elements/NuiSpecialButton.vue'

describe('NuiSpecialButton', () => {
  it('renders correctly', () => {
    const wrapper = mount(NuiSpecialButton, {
      slots: {
        default: 'Special Button'
      }
    })

    expect(wrapper.text()).toBe('Special Button')
  })
})
```

### 3. Implement Component

```vue
<!-- src/components/elements/NuiSpecialButton.vue -->
<template>
  <button
    :class="buttonClasses"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary'
  disabled?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClasses = computed(() => [
  'nui-special-button',
  `nui-special-button--${props.variant}`,
  props.class
])

const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

<style scoped>
.nui-special-button {
  /* Your styles here */
}
</style>
```

### 4. Add to Exports

```typescript
// src/components/elements/index.ts
export { default as NuiSpecialButton } from './NuiSpecialButton.vue'
```

### 5. Test Your Component

```bash
npm run test:unit
npm run dev
```

Visit `http://localhost:3000` and test your component.

## Debugging

### Vue DevTools

1. Install Vue DevTools browser extension
2. Open DevTools in your browser
3. Navigate to Vue panel
4. Inspect component state and props

### Performance Debugging

```typescript
// In your component
import { startMeasure } from '@/utils/performance'

const endMeasure = startMeasure('my-component-render')

// Component logic here
endMeasure()
```

Check performance dashboard:
1. Open playground
2. Click "Performance" button in header
3. View metrics and optimization suggestions

### Common Issues

**TypeScript Errors:**
```bash
npm run type-check
```

**Style Issues:**
```bash
npm run lint:style
```

**Build Errors:**
```bash
npm run build:lib
```

## Contributing Workflow

### 1. Fork and Clone

```bash
# Fork on GitHub first
git clone https://github.com/YOUR_USERNAME/ui-framework.git
cd ui-framework
```

### 2. Create Feature Branch

```bash
git checkout -b feature/your-amazing-feature
```

### 3. Make Changes

- Follow coding standards
- Write tests
- Update documentation
- Test thoroughly

### 4. Commit Changes

```bash
git add .
git commit -m "feat: add amazing new feature"
```

### 5. Push and Create PR

```bash
git push origin feature/your-amazing-feature
```

Create pull request on GitHub with:
- Clear title and description
- Links to relevant issues
- Test results
- Screenshots if applicable

## Testing Your Changes

### Unit Tests

```bash
npm run test:unit -- NuiSpecialButton
```

### Integration Tests

```bash
npm run test:integration
```

### Visual Testing

```bash
npm run storybook
```

Visit `http://localhost:6006` to test visually.

### E2E Testing

```bash
npm run test:e2e
```

### Accessibility Testing

```bash
npm run test:accessibility
```

## Getting Help

### Documentation

- [Component Documentation](../components/README.md)
- [API Reference](../api/README.md)
- [Contribution Guidelines](../../CONTRIBUTING.md)

### Community

- [Discord Server](https://discord.gg/nuxt)
- [GitHub Discussions](https://github.com/nuxt/ui-framework/discussions)
- [GitHub Issues](https://github.com/nuxt/ui-framework/issues)

### Troubleshooting

Check the [troubleshooting guide](TROUBLESHOOTING.md) for common issues and solutions.

## Next Steps

- Read [Component Development Guide](COMPONENT_DEVELOPMENT.md)
- Learn about [Testing Strategy](TESTING.md)
- Understand [Design System](DESIGN_TOKENS.md)
- Explore [Performance Optimization](PERFORMANCE.md)

Happy coding! 🚀