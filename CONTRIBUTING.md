# Contributing to Nuxt UI Framework

Thank you for your interest in contributing to Nuxt UI Framework! This document provides guidelines and instructions for contributors.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Coding Standards](#coding-standards)
- [Component Development](#component-development)
- [Testing](#testing)
- [Documentation](#documentation)
- [Submitting Changes](#submitting-changes)
- [Reporting Issues](#reporting-issues)

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm 8.0 or higher
- Git
- VS Code (recommended)

### Clone the Repository

```bash
git clone https://github.com/nuxt/ui-framework.git
cd ui-framework
```

### Install Dependencies

```bash
npm install --legacy-peer-deps
```

## Development Setup

### Development Server

Start the development server with hot reload:

```bash
npm run dev
```

This will start the playground application at `http://localhost:3000`.

### Build the Library

Build the library for distribution:

```bash
npm run build:lib
```

### Run Tests

Run all tests:

```bash
npm test
```

Run specific test types:

```bash
npm run test:unit      # Unit tests only
npm run test:integration # Integration tests only
npm run test:e2e        # End-to-end tests
npm run test:accessibility # Accessibility tests
```

### Code Quality

Run linting and type checking:

```bash
npm run lint          # ESLint
npm run lint:style    # Stylelint
npm run type-check    # TypeScript
```

## Project Structure

```
nui-nuxt-ui-framework/
├── src/                      # Source code
│   ├── components/           # Component library
│   │   ├── elements/        # Basic UI elements
│   │   ├── forms/          # Form components
│   │   ├── layout/         # Layout components
│   │   ├── overlay/        # Overlay components
│   │   ├── data-display/   # Data display components
│   │   ├── navigation/     # Navigation components
│   │   ├── marketing/      # Marketing components
│   │   └── feedback/       # Feedback components
│   ├── composables/        # Vue composables
│   ├── utils/             # Utility functions
│   ├── assets/            # Static assets
│   └── index.ts          # Main library entry point
├── tests/                  # Test files
│   ├── unit/             # Unit tests
│   ├── integration/      # Integration tests
│   ├── e2e/              # End-to-end tests
│   └── accessibility/     # Accessibility tests
├── docs/                  # Documentation
│   ├── components/       # Component documentation
│   ├── api/              # API reference
│   └── guides/           # User guides
├── playground/             # Development playground
│   ├── components/       # Showcase components
│   ├── examples/         # Usage examples
│   └── demos/            # Interactive demos
├── .storybook/            # Storybook configuration
├── scripts/               # Build and utility scripts
└── types/                # TypeScript definitions
```

## Coding Standards

### General Guidelines

- Follow the [Vue Style Guide](https://vuejs.org/style-guide/)
- Use TypeScript with strict mode
- Follow ESLint configuration
- Use Prettier for code formatting
- Write clear, concise commit messages

### Component Development

#### File Structure

Each component should have:
- `ComponentName.vue` - Main component file
- `ComponentName.stories.ts` - Storybook stories
- `ComponentName.test.ts` - Unit tests
- `ComponentName.md` - Documentation (in docs/components/)

#### Component Template

```vue
<template>
  <!-- Component template -->
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

// Props interface
interface Props {
  // Define props here
}

// Emits interface
interface Emits {
  // Define emits here
}

// Define props and emits
const props = defineProps<Props>()
const emit = defineEmits<Emits>()
</script>

<style scoped>
/* Component styles */
</style>
```

#### Naming Conventions

- **Components**: PascalCase with "Nui" prefix (e.g., `NuiButton`)
- **Props**: camelCase
- **Events**: kebab-case
- **CSS Classes**: kebab-case
- **Files**: PascalCase for components, kebab-case for utilities

### TypeScript Guidelines

- Use strict TypeScript mode
- Define interfaces for all props and complex data structures
- Use proper type annotations
- Leverage Vue's built-in types

### Styling Guidelines

- Use Tailwind CSS classes
- Follow the design token system
- Use CSS variables for dynamic values
- Keep component styles scoped when possible

## Component Development

### Creating a New Component

1. **Create the component file**
   ```bash
   # For a new element component
   touch src/components/elements/NuiNewComponent.vue
   ```

2. **Write tests first (TDD)**
   ```bash
   touch tests/unit/components/NuiNewComponent.test.ts
   ```

3. **Implement the component**
   - Follow the component template structure
   - Include proper TypeScript interfaces
   - Add accessibility attributes
   - Include proper error handling

4. **Add Storybook stories**
   ```bash
   touch src/components/elements/NuiNewComponent.stories.ts
   ```

5. **Write documentation**
   ```bash
   touch docs/components/elements/NuiNewComponent.md
   ```

6. **Update exports**
   - Add to category index file
   - Update main library exports if needed

### Component Requirements

All components must:

- **Be accessible**: Follow WCAG 2.1 AA guidelines
- **Be responsive**: Work on all screen sizes
- **Be keyboard navigable**: Support proper focus management
- **Have proper types**: Include TypeScript definitions
- **Be well-tested**: Have comprehensive test coverage
- **Be documented**: Have clear usage examples
- **Follow theming**: Use the design token system

### Component Props Pattern

```typescript
interface ComponentProps {
  class?: string           // Simple class overrides
  ui?: UiConfig           // Deep styling configuration
  disabled?: boolean      // Standard disabled state
  variant?: string        // Component variant
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'  // Size variants
}
```

## Testing

### Testing Philosophy

- **Test-Driven Development (TDD)**: Write tests before implementation
- **Comprehensive Coverage**: Test all props, events, and edge cases
- **Accessibility Testing**: Ensure WCAG compliance
- **Integration Testing**: Test component interactions

### Test Structure

```typescript
// tests/unit/components/NuiButton.test.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach } from 'vitest'
import NuiButton from '@/components/elements/NuiButton.vue'

describe('NuiButton', () => {
  let wrapper: any

  beforeEach(() => {
    wrapper = mount(NuiButton, {
      props: {
        variant: 'primary',
        size: 'md'
      },
      slots: {
        default: 'Click me'
      }
    })
  })

  it('renders correctly', () => {
    expect(wrapper.exists()).toBe(true)
    expect(wrapper.text()).toContain('Click me')
  })

  it('emits click event when clicked', async () => {
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('applies correct variant classes', () => {
    expect(wrapper.classes()).toContain('nui-button--primary')
  })
})
```

### Accessibility Testing

```typescript
// tests/accessibility/NuiButton.accessibility.test.ts
import { render, screen } from '@testing-library/vue'
import { axe, toHaveNoViolations } from 'jest-axe'
import NuiButton from '@/components/elements/NuiButton.vue'

expect.extend(toHaveNoViolations)

describe('NuiButton Accessibility', () => {
  it('should not have accessibility violations', async () => {
    const { container } = render(NuiButton, {
      props: {
        variant: 'primary'
      },
      slots: {
        default: 'Accessible Button'
      }
    })

    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('should have proper ARIA attributes when disabled', () => {
    render(NuiButton, {
      props: {
        disabled: true
      },
      slots: {
        default: 'Disabled Button'
      }
    })

    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('aria-disabled', 'true')
  })
})
```

## Documentation

### Component Documentation

Each component must have comprehensive documentation including:

- **Description**: What the component does
- **Props Table**: All available props with types and descriptions
- **Events Table**: All events with payloads
- **Slots Table**: Available slots and their purposes
- **Examples**: Multiple usage examples
- **Accessibility Notes**: Any accessibility considerations
- **Best Practices**: Usage recommendations

### Documentation Template

```markdown
# NuiComponentName

Brief description of what this component does and when to use it.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `propName` | `string` | `undefined` | Description of the prop |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `eventName` | `type` | Description of the event |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Main content slot |

## Examples

### Basic Usage

```vue
<template>
  <NuiComponentName>
    Content here
  </NuiComponentName>
</template>
```

## Accessibility

- **ARIA attributes**: List relevant ARIA attributes
- **Keyboard navigation**: Describe keyboard interactions
```

### Storybook Stories

Create comprehensive stories for each component:

```typescript
// .storybook/stories/NuiComponentName.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3'
import NuiComponentName from '@/components/elements/NuiComponentName.vue'

const meta: Meta<typeof NuiComponentName> = {
  title: 'Elements/NuiComponentName',
  component: NuiComponentName,
  tags: ['autodocs'],
  argTypes: {
    // Define argTypes here
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    // Default args here
  }
}

export const Variants: Story = {
  render: () => ({
    components: { NuiComponentName },
    template: `
      <div class="flex gap-2">
        <NuiComponentName variant="primary">Primary</NuiComponentName>
        <NuiComponentName variant="secondary">Secondary</NuiComponentName>
      </div>
    `
  })
}
```

## Submitting Changes

### Git Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow coding standards
   - Write tests
   - Update documentation
   - Ensure all tests pass

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new component with detailed description"
   ```

4. **Push your branch**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request**
   - Provide a clear title and description
   - Link to any relevant issues
   - Include screenshots if applicable

### Commit Message Convention

Use [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

**Types:**
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to the build process or auxiliary tools

**Examples:**
```
feat(button): add loading state
fix(input): correct validation error handling
docs(card): update usage examples
perf: optimize component rendering
```

### Pull Request Guidelines

- **Title**: Clear and descriptive
- **Description**: Detailed explanation of changes
- **Testing**: Confirm all tests pass
- **Documentation**: Update relevant documentation
- **Breaking Changes**: Clearly mark and explain breaking changes
- **Reviews**: Respond to review comments promptly

## Reporting Issues

### Bug Reports

When reporting bugs, please include:

1. **Environment**: Node version, OS, browser
2. **Reproduction**: Steps to reproduce the issue
3. **Expected behavior**: What should happen
4. **Actual behavior**: What actually happens
5. **Code examples**: Minimal reproduction case

### Feature Requests

When requesting features, please include:

1. **Use case**: Describe the problem you're trying to solve
2. **Proposed solution**: How you envision the feature working
3. **Alternatives**: Any alternative solutions you've considered
4. **Impact**: How this would benefit users

### Issue Template

```markdown
## Environment
- Node.js version: [e.g. 18.0.0]
- OS: [e.g. macOS 12.0]
- Browser: [e.g. Chrome 96.0]
- Nuxt UI Framework version: [e.g. 1.0.0]

## Description
[Clear description of the issue]

## Steps to Reproduce
1. [First step]
2. [Second step]
3. [See error]

## Expected Behavior
[What you expected to happen]

## Actual Behavior
[What actually happened]

## Code Example
```vue
<!-- Your code here -->
```

## Additional Context
[Any other context or screenshots]
```

## Getting Help

- **Documentation**: Check the [official documentation](https://ui.nuxt.com)
- **Discord**: Join our [Discord community](https://discord.gg/nuxt)
- **GitHub Issues**: Search existing issues or create a new one
- **Discussions**: Participate in [GitHub Discussions](https://github.com/nuxt/ui-framework/discussions)

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) to ensure a welcoming and inclusive environment for all contributors.

Thank you for contributing to Nuxt UI Framework! 🎉