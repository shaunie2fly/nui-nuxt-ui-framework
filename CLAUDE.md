# Nuxt UI Framework (Nui) Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-09-26

## Active Technologies
- **Vue 3** with Composition API and `<script setup>` syntax
- **TypeScript** with strict mode and comprehensive type safety
- **Tailwind CSS v4.1** with @theme directive and design tokens
- **Vite** for building and development
- **@headlessui/vue** for headless component primitives
- **@iconify-json/lucide** for icon system
- **@vueuse/core** for utility functions
- **Vitest** + Vue Test Utils for unit testing
- **Playwright** for E2E testing
- **Storybook** for component documentation

## Project Structure
```
src/
├── components/
│   ├── elements/        # Basic UI elements (Button, Badge, Avatar, etc.)
│   ├── forms/          # Form components (Input, Select, Checkbox, etc.)
│   ├── overlays/       # Overlay components (Modal, Dropdown, Toast, etc.)
│   ├── layout/         # Layout components (Card, Container, Grid, etc.)
│   ├── data-display/   # Data display components (Table, List, Calendar, etc.)
│   └── navigation/     # Navigation components (Tabs, Pagination, Breadcrumbs, etc.)
├── composables/        # Reusable composables (useTheme, useComponentVariants, etc.)
├── assets/
│   └── css/           # Global styles and design tokens
├── types/             # TypeScript type definitions
└── index.ts          # Main library entry point
tests/
├── unit/             # Unit tests for individual components
├── integration/      # Integration tests for component interactions
└── e2e/             # End-to-end tests
docs/                # Component documentation
```

## Commands
```bash
# Development
npm run dev              # Start development server
npm run build           # Build the library
npm run build:lib       # Build in library mode
npm run preview         # Preview build

# Testing
npm run test            # Run all tests
npm run test:unit       # Run unit tests only
npm run test:integration # Run integration tests only
npm run test:e2e        # Run E2E tests
npm run test:accessibility # Run accessibility tests

# Code Quality
npm run lint            # Run ESLint
npm run lint:style      # Run Stylelint
npm run type-check      # Run TypeScript type checking

# Documentation
npm run storybook       # Start Storybook dev server
npm run build-storybook # Build Storybook
```

## Code Style & Architecture

### Component Guidelines
- Use **headless-first architecture** - wrap @headlessui/vue primitives
- Follow **WCAG 2.1 AA** accessibility standards
- Use **PascalCase** naming with "Nui" prefix (NuiButton, NuiInput)
- Implement **two-layer styling API**: `class` prop for simple overrides, `ui` prop for deep customization
- Support **light/dark themes** with automatic switching
- Use **Composition API** with `<script setup>` syntax
- Provide **comprehensive TypeScript types**

### Props Pattern
```typescript
interface ComponentProps {
  class?: string           // Simple class overrides
  ui?: UiConfig           // Deep styling configuration
  disabled?: boolean      // Standard disabled state
  variant?: string        // Component variant
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'  // Size variants
}
```

### Testing Strategy
- **TDD approach**: Write tests before implementation
- **Unit tests**: Test individual component functionality
- **Integration tests**: Test component interactions
- **E2E tests**: Test real user scenarios
- **Accessibility tests**: Ensure WCAG compliance

### Styling Approach
- **Design tokens** defined with Tailwind CSS v4 @theme directive
- **CSS variables** for dynamic theming
- **Utility-first** classes with component-specific variants
- **Responsive** and **mobile-first** design
- **Dark mode** support via data-theme attribute

## Recent Changes
- ✅ **Phase 3.1 Complete**: Setup and infrastructure (project structure, build system, testing, types)
- ✅ **Core Components Implemented**: NuiButton, NuiInput, NuiCard with full variant support
- ✅ **Composables System**: useTheme, useComponentVariants, useAccessibility, useNui
- ✅ **Design Token System**: Comprehensive Tailwind CSS v4 theming with light/dark support
- ✅ **Testing Infrastructure**: Vitest + Vue Test Utils + Playwright configuration
- ✅ **Type Safety**: Strict TypeScript with comprehensive component types
- ✅ **Accessibility**: ARIA attributes, keyboard navigation, screen reader support
- ✅ **Variant System**: Flexible styling with class and ui props
- ✅ **Library Exports**: Proper ES modules and CommonJS builds

<!-- MANUAL ADDITIONS START -->
## Development Workflow

1. **Setup**: Clone repository and install dependencies with `npm install --legacy-peer-deps`
2. **Development**: Use `npm run dev` to start development server
3. **Testing**: Run `npm run test` to execute all tests
4. **Building**: Use `npm run build:lib` to create distribution builds
5. **Documentation**: Start Storybook with `npm run storybook`

### Component Creation
1. Create unit test in `tests/unit/ComponentName.test.ts`
2. Run test to see it fail (TDD)
3. Implement component in `src/components/category/ComponentName.vue`
4. Add component to category index file
5. Run tests to ensure they pass
6. Add integration tests as needed

### Design Token Updates
1. Edit `src/assets/css/main.css` to modify design tokens
2. Use @theme directive for CSS custom properties
3. Test light/dark theme switching
4. Verify contrast ratios meet WCAG standards

### Accessibility Testing
1. Run `npm run test:accessibility`
2. Test keyboard navigation
3. Verify screen reader compatibility
4. Check color contrast ratios
<!-- MANUAL ADDITIONS END -->

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->