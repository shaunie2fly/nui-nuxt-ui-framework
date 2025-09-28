# Video Tutorial Exercise Files

This directory contains exercise files and challenges for viewers to practice what they've learned in the video tutorials.

## Getting Started Tutorial Exercises

### Exercise 1: Basic Component Usage
**Difficulty:** Beginner
**Concepts:** Basic components, props, variants

**Challenge:** Create a simple contact form using Nuxt UI Framework components:
- Use NuiCard for the form container
- Add NuiInput fields for name, email, and message
- Include NuiButton for submission
- Add proper labels and placeholders

**Starting Point:**
```vue
<template>
  <div class="min-h-screen bg-background">
    <NuiContainer class="py-12">
      <!-- Your code here -->
    </NuiContainer>
  </div>
</template>

<script setup>
// Add your script logic here
</script>
```

**Solution:** [Link to solution]

---

### Exercise 2: Theme Customization
**Difficulty:** Beginner
**Concepts:** Theme switching, CSS custom properties

**Challenge:** Add theme switching functionality to a simple page:
- Create a theme toggle button
- Implement light/dark theme switching
- Persist theme choice in localStorage
- Show current theme state

**Starting Point:**
```vue
<template>
  <div class="min-h-screen bg-background">
    <NuiHeader class="border-b">
      <template #right>
        <!-- Add theme toggle here -->
      </template>
    </NuiHeader>

    <NuiContainer class="py-12">
      <NuiCard>
        <template #header>
          <h1>Theme Demo</h1>
        </template>
        <p>Current theme: {{ currentTheme }}</p>
      </NuiCard>
    </NuiContainer>
  </div>
</template>

<script setup>
const currentTheme = ref('light')

// Add theme switching logic here
</script>
```

**Solution:** [Link to solution]

---

## Advanced Theming Tutorial Exercises

### Exercise 3: Custom Design Tokens
**Difficulty:** Intermediate
**Concepts:** CSS custom properties, design tokens, theme configuration

**Challenge:** Create a custom theme with brand colors:
- Define custom color tokens for a brand
- Create primary, secondary, and accent color scales
- Override component styles using the `ui` prop
- Test theme in both light and dark modes

**Starting Point:**
```css
/* assets/css/custom-theme.css */
@import url('@nuxt/ui-framework/assets/css/main.css');

:root {
  /* Define your custom color tokens here */
  --color-primary: ???;
  --color-secondary: ???;
  --color-accent: ???;
}

/* Add your component overrides here */
```

**Solution:** [Link to solution]

---

### Exercise 4: Component Styling
**Difficulty:** Intermediate
**Concepts:** Component variants, custom classes, styling strategies

**Challenge:** Create styled component variants:
- Build a custom button variant called "brand"
- Create a card component with custom header styling
- Add hover effects and transitions
- Ensure accessibility with proper contrast

**Starting Point:**
```vue
<template>
  <div>
    <!-- Create custom brand button -->
    <NuiButton variant="brand">
      Brand Button
    </NuiButton>

    <!-- Create custom card -->
    <NuiCard class="custom-card">
      <template #header>
        Custom Header
      </template>
      Custom content
    </NuiCard>
  </div>
</template>

<style>
/* Add your custom styles here */
</style>
```

**Solution:** [Link to solution]

---

## Performance Tutorial Exercises

### Exercise 5: Lazy Loading Implementation
**Difficulty:** Advanced
**Concepts:** Code splitting, lazy loading, performance optimization

**Challenge:** Implement lazy loading for heavy components:
- Create a heavy data visualization component
- Implement lazy loading using defineAsyncComponent
- Add loading and error states
- Measure performance improvements

**Starting Point:**
```vue
<template>
  <div>
    <!-- Heavy component should be loaded lazily -->
    <HeavyComponent />

    <NuiButton @click="showHeavy = true">
      Load Heavy Component
    </NuiButton>
  </div>
</template>

<script setup>
// Heavy component implementation
const HeavyComponent = defineComponent({
  template: '<div>Heavy content here...</div>'
})

// Implement lazy loading
</script>
```

**Solution:** [Link to solution]

---

### Exercise 6: Virtual Scrolling
**Difficulty:** Advanced
**Concepts:** Virtual scrolling, large datasets, performance

**Challenge:** Implement virtual scrolling for large lists:
- Create a virtual list component
- Generate 10,000+ items
- Implement smooth scrolling with proper item sizing
- Add search and filtering functionality

**Starting Point:**
```vue
<template>
  <div>
    <!-- Virtual scrolling implementation here -->
    <div class="virtual-list" style="height: 400px;">
      <!-- Items will be rendered here -->
    </div>
  </div>
</template>

<script setup>
// Generate large dataset
const items = Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  name: `Item ${i}`,
  description: `Description for item ${i}`
}))

// Implement virtual scrolling logic
</script>
```

**Solution:** [Link to solution]

---

## Complete Application Tutorial Exercises

### Exercise 7: Dashboard Application
**Difficulty:** Intermediate
**Concepts:** Complete application architecture, multiple components

**Challenge:** Build a complete dashboard application:
- Create responsive layout with header and navigation
- Add multiple sections (stats, charts, recent activity)
- Implement data fetching and state management
- Add user authentication simulation

**Requirements:**
- Use NuiLayout for responsive design
- Include at least 5 different component types
- Add theme switching functionality
- Implement loading states for async operations

**Starting Point:**
```bash
# Create new project
npx nuxi@latest init my-dashboard
cd my-dashboard
npm install @nuxt/ui-framework
```

**Solution:** [Link to solution]

---

### Exercise 8: Form Validation System
**Difficulty:** Advanced
**Concepts:** Form validation, error handling, user experience

**Challenge:** Create a comprehensive form validation system:
- Build multi-step registration form
- Implement real-time validation
- Add custom validation rules
- Show error messages and success states

**Requirements:**
- At least 3 form steps
- Email, password, and profile validation
- Visual feedback for all states
- Form submission simulation

**Starting Point:**
```vue
<template>
  <div>
    <!-- Multi-step form implementation -->
    <div v-if="currentStep === 1">
      <!-- Step 1: Basic Info -->
    </div>
    <div v-else-if="currentStep === 2">
      <!-- Step 2: Account Details -->
    </div>
    <div v-else-if="currentStep === 3">
      <!-- Step 3: Profile -->
    </div>
  </div>
</template>

<script setup>
const currentStep = ref(1)
const formData = ref({
  // Form data structure
})

// Implement validation logic
</script>
```

**Solution:** [Link to solution]

---

## Testing Tutorial Exercises

### Exercise 9: Component Testing
**Difficulty:** Intermediate
**Concepts:** Unit testing, component testing, mocking

**Challenge:** Write comprehensive tests for a component:
- Test rendering with different props
- Test user interactions (clicks, inputs)
- Test error states and edge cases
- Mock external dependencies

**Component to Test:**
```vue
<!-- components/TestComponent.vue -->
<template>
  <div>
    <NuiInput
      v-model="inputValue"
      :label="label"
      :error="errorMessage"
      @input="handleInput"
    />
    <NuiButton @click="handleSubmit">
      Submit
    </NuiButton>
  </div>
</template>

<script setup>
const props = defineProps<{
  label: string
}>()

const emit = defineEmits<{
  submit: [value: string]
}>()

const inputValue = ref('')
const errorMessage = ref('')

const handleInput = (value: string) => {
  if (value.length < 3) {
    errorMessage.value = 'Too short'
  } else {
    errorMessage.value = ''
  }
}

const handleSubmit = () => {
  if (inputValue.value.length >= 3) {
    emit('submit', inputValue.value)
  }
}
</script>
```

**Test File Structure:**
```typescript
// tests/unit/components/TestComponent.test.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import TestComponent from '@/components/TestComponent.vue'

// Write your tests here
```

**Solution:** [Link to solution]

---

### Exercise 10: E2E Testing
**Difficulty:** Advanced
**Concepts:** End-to-end testing, user flows, integration testing

**Challenge:** Create E2E tests for a complete user flow:
- Test user registration process
- Test login and authentication
- Test data CRUD operations
- Test error scenarios

**Test Scenario:**
1. User navigates to registration page
2. Fills out registration form
3. Submits and redirects to dashboard
4. Logs out and logs back in
5. Updates profile information

**Test File Structure:**
```typescript
// tests/e2e/auth.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Authentication Flow', () => {
  test('user can register and login', async ({ page }) => {
    // Write your E2E test here
  })
})
```

**Solution:** [Link to solution]

---

## Exercise Guidelines

### Getting Started
1. **Fork the repository** with exercise files
2. **Complete the exercises** in order of difficulty
3. **Test your solutions** thoroughly
4. **Compare with provided solutions** to learn best practices
5. **Experiment with variations** to deepen understanding

### Tips for Success
- **Start with simple exercises** and work your way up
- **Read the documentation** before attempting exercises
- **Use browser dev tools** to debug and understand behavior
- **Test in multiple browsers** for compatibility
- **Focus on accessibility** and user experience
- **Ask questions** in the community if you get stuck

### Community Support
- **Discord Server:** Join for real-time help
- **GitHub Discussions:** Ask questions and share solutions
- **GitHub Issues:** Report bugs in exercise files
- **YouTube Comments:** Leave feedback on tutorial videos

### Contributing
- **Suggest new exercises** that would be helpful
- **Improve existing exercises** with better explanations
- **Fix bugs** in exercise files or solutions
- **Add translations** for exercise descriptions
- **Create video solutions** for complex exercises

## Exercise File Structure

```
exercises/
├── getting-started/
│   ├── 01-basic-components/
│   │   ├── exercise.vue
│   │   ├── solution.vue
│   │   └── README.md
│   └── 02-theme-switching/
│       ├── exercise.vue
│       ├── solution.vue
│       └── README.md
├── advanced-theming/
│   ├── 03-design-tokens/
│   │   ├── exercise.css
│   │   ├── solution.css
│   │   └── README.md
│   └── 04-component-styling/
│       ├── exercise.vue
│       ├── solution.vue
│       └── README.md
├── performance/
│   ├── 05-lazy-loading/
│   │   ├── exercise.vue
│   │   ├── solution.vue
│   │   └── README.md
│   └── 06-virtual-scrolling/
│       ├── exercise.vue
│       ├── solution.vue
│       └── README.md
├── complete-app/
│   ├── 07-dashboard/
│   │   ├── exercise/
│   │   ├── solution/
│   │   └── README.md
│   └── 08-form-validation/
│       ├── exercise/
│       ├── solution/
│       └── README.md
└── testing/
    ├── 09-component-testing/
    │   ├── exercise/
    │   ├── solution/
    │   └── README.md
    └── 10-e2e-testing/
        ├── exercise/
        ├── solution/
        └── README.md
```

These exercise files provide hands-on practice opportunities for viewers to apply what they've learned in the video tutorials and build real skills with Nuxt UI Framework.