# Nui - Nuxt UI Framework Development Guidelines

Auto-generated from project specifications. Last updated: 2025-09-26

## Active Technologies
- **Framework**: Nuxt 3
- **UI Library**: Vue 3 (Composition API with `<script setup>`)
- **Styling**: Tailwind CSS v4.1
- **Headless Primitives**: @headlessui/vue
- **Build Tool**: Vite (via Nuxt)
- **Icons**: @iconify-json/lucide (or similar)

## Project Structure
```
/
├── assets/
│   └── css/
│       └── main.css      # Tailwind directives, @theme definitions
├── components/
│   ├── NuiButton.vue     # From Elements category
│   ├── NuiInput.vue      # From Forms category
│   ├── NuiModal.vue      # From Overlays category
│   ├── NuiCard.vue       # From Layout category
│   ├── NuiTable.vue      # From Data Display category
│   ├── NuiTabs.vue       # From Navigation category
│   └── ...               # etc. for all Nui components
├── composables/
│   └── useTheme.ts       # Dark mode switcher
└── nuxt.config.ts        # Nuxt configuration
```

## Commands
- **Install Dependencies**: `npm install`
- **Run Development Server**: `npm run dev`
- **Build for Production**: `npm run build`
- **Static Site Generation**: `npm run generate`

## Code Style

### General Principles
- **Headless-First**: All interactive components **must** be thin presentation wrappers around `@headlessui/vue` primitives.
- **Design Tokens First**: All colors, spacing, radii, etc., are defined with `@theme` in `assets/css/main.css` and consumed as CSS variables (e.g., `var(--color-primary)`).
- **Accessibility by Default**: Adherence to WCAG 2.1 AA is mandatory. Leverage Headless UI's built-in accessibility and ensure all custom components are fully keyboard navigable and screen-reader friendly.
- **Dark Mode is a First-Class Citizen**: All components must be styled to support dark mode via the `[data-theme="dark"]` selector.

### Vue (`<script setup>`)
- **Component Naming**: Component files and registered names must use PascalCase, prefixed with `Nui` (e.g., `NuiButton.vue`).
- **Prop Naming**: All props must use `camelCase` (e.g., `isDisabled`, `leadingIcon`).
- **Two-Way Binding**: Use `v-model` via a `modelValue` prop and an `@update:modelValue` event.
- **Event Naming**: Custom events must be `kebab-case` (e.g., `@close`, `@submit`).

### Tailwind CSS
- **Utility-First**: Prefer applying utility classes directly in the template. Use `@apply` only for unavoidable cases.
- **Class Ordering**: Logically order classes: layout → box model → typography → visuals → state (`hover:`, `focus:`) → responsive (`md:`).
- **Focus State**: All interactive elements must have a consistent, visible focus ring: `focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2`.

### Component API
- **`class` (String)**: For appending classes to the component's root element for simple overrides.
- **`ui` (Object)**: For deep customization of a component's internal elements. This object is merged with a base configuration.
- **`variant` / `size`**: Props that map to predefined sets of classes in the base configuration.

## Key Feature Specifications
- **Feature**: Headless-First Architecture Mandate. **Details**: All interactive components (modals, dropdowns, etc.) will be built upon `@headlessui/vue` primitives. This separates logic from presentation and guarantees a high level of accessibility and robustness.
- **Feature**: Deep Customization API. **Details**: Components will expose a `ui` prop, a structured object that allows developers to override the default Tailwind CSS classes for every internal part of a component, enabling deep and predictable customization without breaking changes.
- **Feature**: Standardized Component Catalogue. **Details**: A comprehensive list of `Nui` components has been formally specified, covering Elements, Forms, Overlays, Layout, Data Display, and Navigation. This serves as the implementation roadmap.

## Proposed Additional Components

The following components have been identified as high-value additions to elevate the Nui framework and should be prioritized on the development roadmap.

-   **NuiSkeleton (Priority: Medium)**: Essential for modern UX to provide visual placeholders for loading content, improving perceived performance and preventing layout shifts.
-   **NuiStepper (Priority: Low)**: Crucial for guiding users through ordered, multi-step processes like checkouts or onboarding flows.
-   **NuiKbd (Priority: Low)**: A utility component to stylistically display keyboard shortcuts, improving usability for power users.
-   **NuiTimeline (Priority: Low)**: Ideal for displaying a series of events in chronological order, such as activity feeds or version histories.

## Infrastructure Gaps and Opportunities

The following are areas for foundational improvement to enhance the development experience and capabilities of the Nui framework.

-   **Global UI Configuration**: Implement a mechanism for global styling overrides. The `ui` prop architecture requires a central framework configuration file where users can define global defaults for all component parts.
-   **Toast Notification System**: The `NuiToast` component requires a global provider for managing state and orchestrating the display of notifications across the application.
-   **Icon System Integration**: Formalize the integration of an icon library like Lucide using `unplugin-icons`. This will enable a consistent and efficient `i-lucide-*` utility-class-based approach for using icons.
-   **Component Storybook**: Set up Storybook to create an interactive documentation site for all Nui components. This is critical for visualizing variants, testing components in isolation, and providing clear usage examples.
-   **Nuxt Layer Distribution**: Package the entire Nui framework as a distributable Nuxt layer. This would allow for easy reuse and version management across multiple projects.

## Example Project Repository

An example repository should be created to serve as a practical, best-practice reference for consuming the Nui framework. It should be a standalone Nuxt 3 application.

**Repository Structure:**

```
/nui-example-app
├── /pages
│   ├── /settings
│   │   └── index.vue       # Example: Two-column form layout
│   ├── /users
│   │   ├── index.vue       # Example: List page with Table and Pagination
│   │   └── [id].vue        # Example: Detail page
│   ├── /login.vue          # Example: Centered auth form
│   └── /calendar.vue       # Example: Calendar view with events
├── /components
│   └── ...                 # Any app-specific components
├── nuxt.config.ts          # Configured to use the Nui framework
└── package.json
```

**Key Features to Demonstrate:**

-   **Layouts**: Use of `AppShellSidebar` for the main application interface.
-   **Pages**: Include examples for a **Settings** page (using `FormLayout`), a **List** page (using `NuiTable`, `TableToolbar`, and `TablePagination`), and an **Authentication** page (using `SignInForm`).
-   **Dark Mode**: A working theme-switcher to demonstrate light/dark mode support.
-   **Global Customization**: An example of overriding a component's base styles globally via the proposed `ui` configuration file.
-   **Responsive Design**: All example pages must be fully responsive, demonstrating patterns for mobile and desktop.

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
