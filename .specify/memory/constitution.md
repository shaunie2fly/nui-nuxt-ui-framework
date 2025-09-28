<!-- Sync Impact Report -->
<!-- Version change: 1.0.0 → 1.0.0 (initial constitution) -->
<!-- Modified principles: None (initial creation) -->
<!-- Added sections: All sections (initial creation) -->
<!-- Removed sections: None -->
<!-- Templates requiring updates: ✅ All templates reviewed and aligned -->
<!-- Follow-up TODOs: None -->

# Nui Constitution

## Core Principles

### I. Headless-First Architecture
All interactive components MUST be built as thin presentation wrappers around @headlessui/vue primitives. This ensures complete separation of concerns between logic/state management and visual presentation. Components MUST inherit robust accessibility features (focus management, keyboard navigation, ARIA attributes) from Headless UI rather than implementing them manually.

### II. Utility-First Styling Contract
All components MUST expose two primary props for styling: `class` (String) for simple root element overrides, and `ui` (Object) for deep customization of internal elements. The `ui` prop MUST provide a structured object that maps to named parts of the component's template, allowing customization at global, per-component, and variant levels through deep merging with base configurations.

### III. Accessibility as a Core Feature
All components MUST adhere to WCAG 2.1 Level AA standards. Accessibility MUST be treated as a core feature integrated from the ground up, not an afterthought. The specification for each interactive component MUST include a dedicated "Accessibility Implementation" section detailing ARIA roles, states, and properties automatically managed by underlying headless primitives.

### IV. API Consistency and Naming Conventions
Component naming MUST use PascalCase prefixed with "Nui" (e.g., NuiButton.vue, NuiModal.vue). Prop naming MUST use camelCase (e.g., modelValue, isDisabled, leadingIcon). Two-way binding MUST use the standard Vue 3 convention with modelValue prop and @update:modelValue event. Custom event names MUST be emitted in kebab-case.

### V. Design Tokens and Theme System
All colors, spacing, radii, typography, shadows, and animations MUST be defined as CSS variables using @theme in assets/css/main.css. Components MUST consume these tokens (e.g., var(--color-primary), var(--radius-md)) rather than hardcoding values. Dark mode MUST be supported via [data-theme="dark"] selector with appropriate token overrides.

## Development Standards

### Component Development Workflow
All component development MUST follow Test-Driven Development (TDD) principles: tests MUST be written → User approved → Tests MUST fail → Then implementation MUST follow red-green-refactor cycle. Components MUST be independently testable, self-contained, and serve a clear, well-documented purpose.

### Integration Testing Requirements
Integration testing MUST focus on: New library contract tests, Contract changes, Inter-service communication, and Shared schemas. All complex interactions between components MUST have corresponding integration tests to validate behavior across the system.

### Performance and Optimization
All components MUST prioritize performance with targets of <200ms p95 response times and <100MB memory usage. Components MUST implement lazy loading, code splitting, and efficient rendering patterns. Bundle size MUST be kept minimal through tree-shaking and careful dependency management.

## Governance

### Amendment Procedure
This constitution supersedes all other development practices. Amendments MUST be documented with clear rationale, approved through team consensus, and include a migration plan for existing code. All amendments MUST increment the constitution version according to semantic versioning rules.

### Compliance Review
All pull requests and code reviews MUST verify compliance with constitutional principles. Complexity MUST be justified and documented when deviations are necessary. Use agents.md for runtime development guidance and reference implementation patterns.

### Versioning Policy
Constitution versions follow semantic versioning:
- MAJOR: Backward incompatible governance/principle removals or redefinitions
- MINOR: New principle/section added or materially expanded guidance
- PATCH: Clarifications, wording, typo fixes, non-semantic refinements

**Version**: 1.0.0 | **Ratified**: 2025-09-26 | **Last Amended**: 2025-09-26