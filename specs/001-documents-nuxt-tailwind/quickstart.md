# Quick Start Guide: Nuxt UI Framework (Nui)

## Installation

### Prerequisites
- Node.js 18+
- Nuxt 3 project

### 1. Install the Framework
```bash
npm install @nuxt/ui-framework @headlessui/vue @iconify-json/lucide
```

### 2. Configure Nuxt
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  modules: ['@nuxt/ui-framework'],
  uiFramework: {
    // Global configuration (optional)
    theme: 'light', // or 'dark'
    tokens: {
      // Custom design tokens
    }
  }
})
```

### 3. Setup CSS
```css
// assets/css/main.css
@import "tailwindcss";

@source "~/components/**/*";
@source "~/pages/**/*";
@source "~/layouts/**/*";

/* Design tokens will be auto-generated */
@theme {
  /* Your custom tokens here */
}
```

## Basic Usage

### Using Components
```vue
<template>
  <div>
    <!-- Basic button with variant -->
    <NuiButton variant="primary" @click="handleClick">
      Click me
    </NuiButton>

    <!-- Form with validation -->
    <NuiInput
      v-model="email"
      label="Email address"
      placeholder="Enter your email"
      :error="emailError"
      help-text="We'll never share your email"
    />

    <!-- Modal dialog -->
    <NuiModal
      v-model:open="showModal"
      title="Confirm Action"
      @confirm="handleConfirm"
    >
      Are you sure you want to proceed?
    </NuiModal>
  </div>
</template>

<script setup lang="ts">
const email = ref('')
const emailError = computed(() => {
  return email.value && !email.value.includes('@')
    ? 'Please enter a valid email'
    : ''
})

const showModal = ref(false)

const handleClick = () => {
  showModal.value = true
}

const handleConfirm = () => {
  // Handle confirmation
  showModal.value = false
}
</script>
```

## Component Customization

### Simple Customization (class prop)
```vue
<template>
  <!-- Add margin and custom background -->
  <NuiButton class="m-4 bg-purple-600 hover:bg-purple-700">
    Custom Button
  </NuiButton>
</template>
```

### Deep Customization (ui prop)
```vue
<template>
  <NuiButton
    :ui="{
      wrapper: 'rounded-full px-6 py-3',
      content: 'text-lg font-bold tracking-wide',
      icon: 'w-6 h-6 mr-3'
    }"
  >
    <template #icon>
      <span class="i-lucide-rocket" />
    </template>
    Launch App
  </NuiButton>
</template>
```

### Global Customization
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  uiFramework: {
    globalUiConfig: {
      NuiButton: {
        wrapper: 'rounded-lg',
        content: 'font-medium',
        sizes: {
          sm: { wrapper: 'px-3 py-1.5 text-sm' },
          lg: { wrapper: 'px-6 py-3 text-lg' }
        }
      }
    }
  }
})
```

## Theme System

### Switching Themes
```vue
<template>
  <div>
    <NuiButton @click="toggleTheme">
      Toggle Theme
    </NuiButton>
  </div>
</template>

<script setup lang="ts">
const { theme, toggle } = useTheme()

// or manually
const currentTheme = ref('light')

const toggleTheme = () => {
  currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', currentTheme.value)
}
</script>
```

### Custom Themes
```css
/* assets/css/main.css */
@theme {
  /* Light theme (default) */
  --color-background: white;
  --color-foreground: oklch(18% 0.02 260);
  --color-primary: oklch(61% 0.15 260);

  /* Dark theme */
  [data-theme="dark"] {
    --color-background: oklch(14% 0.02 260);
    --color-foreground: oklch(98% 0.01 260);
    --color-primary: oklch(72% 0.13 260);
  }
}
```

## Common Patterns

### Form with Validation
```vue
<template>
  <form @submit.prevent="handleSubmit">
    <NuiInput
      v-model="form.name"
      label="Full Name"
      placeholder="John Doe"
      :error="errors.name"
      required
    />

    <NuiSelect
      v-model="form.role"
      label="Role"
      :options="roleOptions"
      :error="errors.role"
    />

    <NuiCheckbox
      v-model="form.terms"
      label="I agree to the terms and conditions"
      :error="errors.terms"
    />

    <NuiButton type="submit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Submitting...' : 'Submit' }}
    </NuiButton>
  </form>
</template>

<script setup lang="ts">
const form = ref({
  name: '',
  role: '',
  terms: false
})

const errors = ref({
  name: '',
  role: '',
  terms: ''
})

const isSubmitting = ref(false)

const validate = () => {
  errors.value = {
    name: form.value.name ? '' : 'Name is required',
    role: form.value.role ? '' : 'Please select a role',
    terms: form.value.terms ? '' : 'You must accept the terms'
  }

  return Object.values(errors.value).every(error => !error)
}

const handleSubmit = async () => {
  if (!validate()) return

  isSubmitting.value = true
  try {
    await submitForm(form.value)
    // Handle success
  } catch (error) {
    // Handle error
  } finally {
    isSubmitting.value = false
  }
}
</script>
```

### Layout with Navigation
```vue
<template>
  <NuiSidebarLayout>
    <template #sidebar>
      <nav class="space-y-2">
        <NuiButton variant="ghost" class="w-full justify-start">
          <span class="i-lucide-home mr-2" />
          Dashboard
        </NuiButton>
        <NuiButton variant="ghost" class="w-full justify-start">
          <span class="i-lucide-users mr-2" />
          Users
        </NuiButton>
        <NuiButton variant="ghost" class="w-full justify-start">
          <span class="i-lucide-settings mr-2" />
          Settings
        </NuiButton>
      </nav>
    </template>

    <template #header>
      <NuiPageHeader title="Dashboard" subtitle="Welcome to your dashboard">
        <template #actions>
          <NuiButton variant="outline" size="sm">
            <span class="i-lucide-plus mr-1" />
            New Item
          </NuiButton>
        </template>
      </NuiPageHeader>
    </template>

    <div>
      <!-- Main content -->
      <NuiCard class="p-6">
        <h2 class="text-lg font-semibold mb-4">Recent Activity</h2>
        <!-- Content here -->
      </NuiCard>
    </div>
  </NuiSidebarLayout>
</template>
```

### Data Display with Table
```vue
<template>
  <NuiCard>
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold">Users</h3>
      <NuiButton size="sm">
        Add User
      </NuiButton>
    </div>

    <NuiTable :data="users" :columns="columns">
      <template #actions="{ row }">
        <NuiButton variant="ghost" size="sm" @click="editUser(row)">
          <span class="i-lucide-edit" />
        </NuiButton>
        <NuiButton variant="ghost" size="sm" @click="deleteUser(row)">
          <span class="i-lucide-trash-2" />
        </NuiButton>
      </template>
    </NuiTable>
  </NuiCard>
</template>

<script setup lang="ts">
const users = ref([
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' }
])

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' }
]

const editUser = (user) => {
  // Edit user logic
}

const deleteUser = (user) => {
  // Delete user logic
}
</script>
```

## Testing

### Component Testing
```typescript
// tests/components/NuiButton.spec.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import NuiButton from '@/components/NuiButton.vue'

describe('NuiButton', () => {
  it('renders correctly', () => {
    const wrapper = mount(NuiButton, {
      slots: {
        default: 'Click me'
      }
    })

    expect(wrapper.text()).toContain('Click me')
    expect(wrapper.classes()).toContain('inline-flex')
  })

  it('emits click event', async () => {
    const wrapper = mount(NuiButton)

    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('applies variant classes', () => {
    const wrapper = mount(NuiButton, {
      props: { variant: 'primary' }
    })

    expect(wrapper.classes()).toContain('bg-blue-600')
  })
})
```

## Accessibility Testing

Ensure all components pass accessibility checks:

```bash
npm run test:accessibility
```

## Performance Testing

```bash
npm run test:performance
```

## Next Steps

1. **Explore Components**: Browse the [Component Documentation](./components/) for detailed API reference
2. **Customize Theme**: Learn about [Theme Configuration](./guides/theme.md)
3. **Build Forms**: See [Form Handling Guide](./guides/forms.md)
4. **Contribute**: Read the [Contributing Guide](./contributing.md)

## Support

- **Documentation**: [docs.nui-framework.com](https://docs.nui-framework.com)
- **Issues**: [GitHub Issues](https://github.com/your-org/nui-framework/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/nui-framework/discussions)