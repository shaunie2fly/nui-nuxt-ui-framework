# Best Practices & Patterns

This guide provides comprehensive best practices and architectural patterns for building high-quality applications with Nuxt UI Framework.

## Table of Contents

- [Architecture Principles](#architecture-principles)
- [Component Design Patterns](#component-design-patterns)
- [State Management Patterns](#state-management-patterns)
- [Performance Patterns](#performance-patterns)
- [Accessibility Patterns](#accessibility-patterns)
- [Testing Patterns](#testing-patterns)
- [Code Organization](#code-organization)
- [Security Patterns](#security-patterns)
- [Error Handling Patterns](#error-handling-patterns)
- [Internationalization Patterns](#internationalization-patterns)

## Architecture Principles

### SOLID Principles in Vue.js

**Single Responsibility Principle (SRP)**
```typescript
// ❌ Bad: Component handles multiple concerns
<template>
  <div>
    <form @submit="handleSubmit">
      <!-- Form fields -->
    </form>
    <div v-if="loading">Loading...</div>
    <div v-if="error">{{ error }}</div>
  </div>
</template>

<script setup>
const form = ref({})
const loading = ref(false)
const error = ref(null)

const handleSubmit = async () => {
  loading.value = true
  try {
    await submitForm(form.value)
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>

// ✅ Good: Separate concerns
<!-- FormComponent.vue -->
<template>
  <form @submit="$emit('submit', form)">
    <!-- Form fields -->
  </form>
</template>

<!-- LoadingComponent.vue -->
<template>
  <div v-if="loading" class="loading-spinner">Loading...</div>
</template>

<!-- ErrorComponent.vue -->
<template>
  <div v-if="error" class="error-message">{{ error }}</div>
</template>
```

**Open/Closed Principle (OCP)**
```typescript
// ❌ Bad: Need to modify component to add new variants
const buttonVariants = {
  primary: 'bg-blue-500 text-white',
  secondary: 'bg-gray-500 text-white'
}

// ✅ Good: Open for extension, closed for modification
interface ButtonTheme {
  base: string
  variants: Record<string, string>
}

const extendButtonTheme = (baseTheme: ButtonTheme, newVariants: Record<string, string>) => {
  return {
    ...baseTheme,
    variants: {
      ...baseTheme.variants,
      ...newVariants
    }
  }
}
```

### Composition API Best Practices

**Composable Functions**
```typescript
// ✅ Good: Reusable composable
export const useAsyncData = <T>(
  asyncFunction: () => Promise<T>,
  options = { immediate: true }
) => {
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)
  const loading = ref(false)

  const execute = async () => {
    loading.value = true
    error.value = null

    try {
      data.value = await asyncFunction()
    } catch (err) {
      error.value = err as Error
    } finally {
      loading.value = false
    }
  }

  if (options.immediate) {
    execute()
  }

  return { data, error, loading, execute }
}
```

**Dependency Injection**
```typescript
// ✅ Good: Use provide/inject for dependencies
// Parent component
const userApi = new UserApi()
provide('userApi', userApi)

// Child component
const userApi = inject('userApi')
if (!userApi) {
  throw new Error('userApi not provided')
}
```

## Component Design Patterns

### Container/Presentational Pattern

**Presentational Component**
```vue
<!-- components/UserCard.vue -->
<template>
  <div class="user-card">
    <NuiAvatar :src="user.avatar" :name="user.name" />
    <div class="user-info">
      <h3>{{ user.name }}</h3>
      <p>{{ user.email }}</p>
    </div>
    <NuiButton @click="$emit('edit', user.id)">Edit</NuiButton>
  </div>
</template>

<script setup lang="ts">
interface Props {
  user: {
    id: string
    name: string
    email: string
    avatar?: string
  }
}

defineProps<Props>()
defineEmits<{
  edit: [userId: string]
}>()
</script>
```

**Container Component**
```vue
<!-- pages/users/[id].vue -->
<template>
  <div>
    <UserCard
      :user="user"
      :loading="loading"
      :error="error"
      @edit="handleEdit"
    />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { data: user, error, loading } = useAsyncData(
  () => userApi.getUser(route.params.id)
)

const handleEdit = (userId: string) => {
  navigateTo(`/users/${userId}/edit`)
}
</script>
```

### Renderless Components

```vue
<!-- components/RenderlessForm.vue -->
<template>
  <slot
    :form="form"
    :errors="errors"
    :isSubmitting="isSubmitting"
    :submit="submit"
    :reset="reset"
    :updateField="updateField"
  />
</template>

<script setup lang="ts">
const form = ref({})
const errors = ref({})
const isSubmitting = ref(false)

const updateField = (field: string, value: any) => {
  form.value[field] = value
  errors.value[field] = null
}

const validate = () => {
  // Validation logic
  return Object.keys(errors.value).length === 0
}

const submit = async () => {
  if (!validate()) return

  isSubmitting.value = true
  try {
    await $fetch('/api/submit', { method: 'POST', body: form.value })
  } finally {
    isSubmitting.value = false
  }
}

const reset = () => {
  form.value = {}
  errors.value = {}
}
</script>
```

**Usage:**
```vue
<template>
  <RenderlessForm v-slot="{ form, errors, submit, updateField }">
    <form @submit.prevent="submit">
      <NuiInput
        :value="form.email"
        @input="updateField('email', $event.target.value)"
        :error="errors.email"
        placeholder="Email"
      />
      <NuiButton type="submit" :disabled="isSubmitting">
        Submit
      </NuiButton>
    </form>
  </RenderlessForm>
</template>
```

### Higher-Order Components

```typescript
// composables/withLoading.ts
export const withLoading = <T extends (...args: any[]) => any>(
  fn: T,
  loadingRef: Ref<boolean>
) => {
  return async (...args: Parameters<T>): Promise<ReturnType<T>> => {
    loadingRef.value = true
    try {
      return await fn(...args)
    } finally {
      loadingRef.value = false
    }
  }
}

// Usage
const loading = ref(false)
const fetchData = withLoading(async () => {
  return await $fetch('/api/data')
}, loading)
```

## State Management Patterns

### Local State with Composables

```typescript
// composables/useCounter.ts
export const useCounter = (initialValue = 0) => {
  const count = ref(initialValue)
  const doubleCount = computed(() => count.value * 2)

  const increment = () => count.value++
  const decrement = () => count.value--
  const reset = () => count.value = initialValue

  return {
    count,
    doubleCount,
    increment,
    decrement,
    reset
  }
}
```

### Shared State with Pinia

```typescript
// stores/user.ts
export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchUser = async (id: string) => {
    loading.value = true
    error.value = null

    try {
      const response = await $fetch(`/api/users/${id}`)
      user.value = response
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const updateUser = async (userData: Partial<User>) => {
    if (!user.value) return

    loading.value = true
    try {
      const response = await $fetch(`/api/users/${user.value.id}`, {
        method: 'PUT',
        body: userData
      })
      user.value = response
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return {
    user,
    loading,
    error,
    fetchUser,
    updateUser
  }
})
```

### Server State Management

```typescript
// composables/useServerState.ts
export const useServerState = <T>(
  key: string,
  fetchFunction: () => Promise<T>,
  options = {
    refetchInterval: false,
    staleTime: 5 * 60 * 1000 // 5 minutes
  }
) => {
  const { data, error, refresh } = useAsyncData(key, fetchFunction, {
    watch: [key],
    transform: (data) => data,
    ...options
  })

  const isStale = computed(() => {
    if (!data.timestamp) return true
    return Date.now() - data.timestamp > options.staleTime
  })

  // Auto-refresh
  if (options.refetchInterval) {
    const interval = setInterval(refresh, options.refetchInterval)
    onUnmounted(() => clearInterval(interval))
  }

  return {
    data,
    error,
    loading: !data.value && !error.value,
    refresh,
    isStale
  }
}
```

## Performance Patterns

### Lazy Loading

```vue
<!-- Route-based lazy loading -->
{
  path: '/dashboard',
  component: () => import('@/pages/Dashboard.vue')
}

<!-- Component-based lazy loading -->
<template>
  <div>
    <NuiLazyComponent>
      <HeavyChartComponent />
    </NuiLazyComponent>
  </div>
</template>

<!-- Image lazy loading -->
<template>
  <NuiImg
    src="/large-image.jpg"
    loading="lazy"
    placeholder="/placeholder.jpg"
    width="1200"
    height="600"
  />
</template>
```

### Virtual Scrolling

```vue
<!-- components/VirtualList.vue -->
<template>
  <div class="virtual-list-container" ref="containerRef">
    <div class="virtual-list-spacer" :style="{ height: `${totalHeight}px` }">
      <div
        v-for="item in visibleItems"
        :key="item.id"
        class="virtual-list-item"
        :style="{ transform: `translateY(${item.offset}px)` }"
      >
        <slot :item="item" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  items: any[]
  itemHeight: number
}>()

const containerRef = ref<HTMLElement>()
const scrollTop = ref(0)
const containerHeight = ref(0)

const totalHeight = computed(() => props.items.length * props.itemHeight)

const visibleItems = computed(() => {
  const startIndex = Math.floor(scrollTop.value / props.itemHeight)
  const endIndex = Math.min(
    startIndex + Math.ceil(containerHeight.value / props.itemHeight) + 1,
    props.items.length
  )

  return props.items.slice(startIndex, endIndex).map((item, index) => ({
    ...item,
    offset: (startIndex + index) * props.itemHeight
  }))
})

const handleScroll = () => {
  if (containerRef.value) {
    scrollTop.value = containerRef.value.scrollTop
    containerHeight.value = containerRef.value.clientHeight
  }
}

onMounted(() => {
  if (containerRef.value) {
    containerHeight.value = containerRef.value.clientHeight
    containerRef.value.addEventListener('scroll', handleScroll)
  }
})

onUnmounted(() => {
  if (containerRef.value) {
    containerRef.value.removeEventListener('scroll', handleScroll)
  }
})
</script>
```

### Memoization and Computed Properties

```typescript
// ✅ Good: Use computed for derived values
const filteredItems = computed(() => {
  return items.value.filter(item =>
    item.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// ✅ Good: Use memo for expensive computations
const expensiveComputation = useMemo(() => {
  return largeArray.value.reduce((acc, item) => {
    // Complex calculation
    return acc + item.value
  }, 0)
}, [largeArray])

// ✅ Good: Use shallowRef for large objects
const largeObject = shallowRef({})
```

## Accessibility Patterns

### Semantic HTML

```vue
<!-- ✅ Good: Use semantic HTML -->
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/home">Home</a></li>
    <li><a href="/about">About</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>

<!-- ✅ Good: Proper heading hierarchy -->
<h1>Main Title</h1>
<h2>Section Title</h2>
<h3>Subsection Title</h3>

<!-- ✅ Good: Use landmark roles -->
<main>
  <section aria-labelledby="section1-heading">
    <h2 id="section1-heading">Section Title</h2>
    <!-- Content -->
  </section>
</main>
```

### ARIA Attributes

```vue
<!-- ✅ Good: Proper ARIA attributes -->
<template>
  <button
    :aria-label="isPlaying ? 'Pause' : 'Play'"
    :aria-pressed="isPlaying"
    @click="togglePlay"
  >
    <NuiIcon :name="isPlaying ? 'i-lucide-pause' : 'i-lucide-play'" />
  </button>

  <!-- Progress bar -->
  <div
    role="progressbar"
    :aria-valuenow="progress"
    :aria-valuemin="0"
    :aria-valuemax="100"
    :aria-valuetext="`${progress}% complete`"
    class="progress-bar"
  >
    <div class="progress-bar-fill" :style="{ width: `${progress}%` }" />
  </div>
</template>
```

### Keyboard Navigation

```typescript
// ✅ Good: Implement keyboard navigation
const handleKeyDown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault()
      handleClick()
      break
    case 'Escape':
      handleClose()
      break
    case 'ArrowDown':
      event.preventDefault()
      focusNextItem()
      break
    case 'ArrowUp':
      event.preventDefault()
      focusPreviousItem()
      break
  }
}

// ✅ Good: Manage focus
const focusFirstItem = () => {
  const firstItem = itemsRef.value?.[0]
  firstItem?.focus()
}

const focusLastItem = () => {
  const lastItem = itemsRef.value?.[itemsRef.value.length - 1]
  lastItem?.focus()
}
```

## Testing Patterns

### Component Testing

```typescript
// tests/components/Button.test.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import NuiButton from '@/components/elements/NuiButton.vue'

describe('NuiButton', () => {
  it('renders correctly with default props', () => {
    const wrapper = mount(NuiButton, {
      slots: {
        default: 'Click me'
      }
    })

    expect(wrapper.text()).toBe('Click me')
    expect(wrapper.classes()).toContain('nui-button')
  })

  it('emits click event when clicked', async () => {
    const wrapper = mount(NuiButton, {
      slots: {
        default: 'Click me'
      }
    })

    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('applies correct variant classes', () => {
    const wrapper = mount(NuiButton, {
      props: {
        variant: 'primary'
      },
      slots: {
        default: 'Click me'
      }
    })

    expect(wrapper.classes()).toContain('nui-button--primary')
  })

  it('is disabled when disabled prop is true', async () => {
    const wrapper = mount(NuiButton, {
      props: {
        disabled: true
      },
      slots: {
        default: 'Click me'
      }
    })

    expect(wrapper.attributes('disabled')).toBe('')
    expect(wrapper.classes()).toContain('nui-button--disabled')
  })
})
```

### Composable Testing

```typescript
// tests/composables/useCounter.test.ts
import { renderHook } from '@testing-library/vue'
import { describe, it, expect } from 'vitest'
import { useCounter } from '@/composables/useCounter'

describe('useCounter', () => {
  it('initializes with default value', () => {
    const { result } = renderHook(() => useCounter())

    expect(result.count.value).toBe(0)
    expect(result.doubleCount.value).toBe(0)
  })

  it('initializes with custom value', () => {
    const { result } = renderHook(() => useCounter(5))

    expect(result.count.value).toBe(5)
    expect(result.doubleCount.value).toBe(10)
  })

  it('increments count', () => {
    const { result } = renderHook(() => useCounter())

    result.increment()
    expect(result.count.value).toBe(1)
    expect(result.doubleCount.value).toBe(2)
  })

  it('decrements count', () => {
    const { result } = renderHook(() => useCounter(5))

    result.decrement()
    expect(result.count.value).toBe(4)
    expect(result.doubleCount.value).toBe(8)
  })

  it('resets count', () => {
    const { result } = renderHook(() => useCounter(10))

    result.increment()
    result.increment()
    result.reset()

    expect(result.count.value).toBe(10)
    expect(result.doubleCount.value).toBe(20)
  })
})
```

### E2E Testing Patterns

```typescript
// tests/e2e/authentication.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Authentication', () => {
  test('user can login with valid credentials', async ({ page }) => {
    await page.goto('/login')

    // Fill login form
    await page.fill('[data-testid="email"]', 'test@example.com')
    await page.fill('[data-testid="password"]', 'password123')
    await page.click('[data-testid="login-button"]')

    // Verify successful login
    await expect(page).toHaveURL('/dashboard')
    await expect(page.locator('[data-testid="user-menu"]')).toBeVisible()
  })

  test('user cannot login with invalid credentials', async ({ page }) => {
    await page.goto('/login')

    // Fill login form with invalid credentials
    await page.fill('[data-testid="email"]', 'invalid@example.com')
    await page.fill('[data-testid="password"]', 'wrongpassword')
    await page.click('[data-testid="login-button"]')

    // Verify error message
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible()
    await expect(page.locator('[data-testid="error-message"]')).toHaveText(
      'Invalid email or password'
    )
  })
})
```

## Code Organization

### File Structure Patterns

```
src/
├── components/
│   ├── elements/           # Basic UI elements
│   │   ├── NuiButton.vue
│   │   ├── NuiInput.vue
│   │   └── NuiCard.vue
│   ├── forms/              # Form components
│   │   ├── NuiForm.vue
│   │   ├── NuiFormField.vue
│   │   └── NuiSelect.vue
│   ├── layout/             # Layout components
│   │   ├── NuiContainer.vue
│   │   ├── NuiGrid.vue
│   │   └── NuiSidebar.vue
│   ├── overlays/           # Overlay components
│   │   ├── NuiModal.vue
│   │   ├── NuiPopover.vue
│   │   └── NuiDropdown.vue
│   ├── data-display/       # Data display components
│   │   ├── NuiTable.vue
│   │   ├── NuiList.vue
│   │   └── NuiCalendar.vue
│   ├── navigation/         # Navigation components
│   │   ├── NuiTabs.vue
│   │   ├── NuiBreadcrumb.vue
│   │   └── NuiPagination.vue
│   └── feedback/           # Feedback components
│       ├── NuiAlert.vue
│       ├── NuiToast.vue
│       └── NuiSkeleton.vue
├── composables/            # Reusable composables
│   ├── useTheme.ts
│   ├── useDebounce.ts
│   ├── useLocalStorage.ts
│   └── useApi.ts
├── utils/                  # Utility functions
│   ├── format.ts
│   ├── validation.ts
│   ├── date.ts
│   └── string.ts
├── stores/                 # Pinia stores
│   ├── user.ts
│   ├── app.ts
│   └── settings.ts
├── types/                  # TypeScript types
│   ├── index.ts
│   ├── user.ts
│   └── api.ts
├── assets/                 # Static assets
│   ├── css/
│   │   ├── main.css
│   │   └── variables.css
│   ├── images/
│   └── fonts/
└── plugins/                # Vue plugins
    ├── i18n.ts
    └── analytics.ts
```

### Naming Conventions

**Component Names:**
```typescript
// ✅ Good: PascalCase with Nui prefix
NuiButton.vue
NuiInputField.vue
NuiUserProfileCard.vue

// ❌ Bad: Inconsistent naming
button.vue
input_field.vue
userProfileCard.vue
```

**Composable Names:**
```typescript
// ✅ Good: use prefix for composables
useCounter.ts
useLocalStorage.ts
useApi.ts

// ❌ Bad: Inconsistent naming
counter.ts
localStorage.ts
api.ts
```

**Type Names:**
```typescript
// ✅ Good: PascalCase for types, interface suffix
interface UserProps {}
type ButtonVariant = 'primary' | 'secondary'

// ❌ Bad: Inconsistent naming
interface user_props {}
type button_variant = 'primary' | 'secondary'
```

## Security Patterns

### Input Validation

```typescript
// ✅ Good: Comprehensive input validation
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const validatePassword = (password: string): ValidationResult => {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}
```

### XSS Prevention

```typescript
// ✅ Good: Use DOMPurify for sanitization
import DOMPurify from 'dompurify'

const sanitizeHtml = (html: string): string => {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'u', 'strong', 'em'],
    ALLOWED_ATTR: []
  })
}

// ✅ Good: Use text interpolation for user input
<template>
  <div>{{ userComment }}</div>
  <!-- Instead of v-html -->
</template>
```

### CSRF Protection

```typescript
// ✅ Good: CSRF token management
const useCsrfToken = () => {
  const csrfToken = ref<string>('')

  const fetchCsrfToken = async () => {
    const response = await $fetch('/api/csrf-token')
    csrfToken.value = response.token
  }

  const attachCsrfToken = (options: any = {}) => {
    return {
      ...options,
      headers: {
        ...options.headers,
        'X-CSRF-Token': csrfToken.value
      }
    }
  }

  return {
    csrfToken,
    fetchCsrfToken,
    attachCsrfToken
  }
}
```

## Error Handling Patterns

### Global Error Handler

```typescript
// plugins/error-handler.ts
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.config.errorHandler = (error, instance, info) => {
    console.error('Global error handler:', error)
    console.error('Component:', instance)
    console.error('Error Info:', info)

    // Send to error tracking service
    if (process.client) {
      // Send to Sentry, LogRocket, etc.
    }
  }

  // Handle unhandled promise rejections
  if (process.client) {
    window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled promise rejection:', event.reason)
      event.preventDefault()
    })
  }
})
```

### Error Boundaries

```vue
<!-- components/ErrorBoundary.vue -->
<template>
  <div v-if="error" class="error-boundary">
    <div class="error-boundary-content">
      <NuiIcon name="i-lucide-alert-circle" class="error-icon" />
      <h2>Something went wrong</h2>
      <p>{{ error.message }}</p>
      <div v-if="debug" class="error-details">
        <details>
          <summary>Error details</summary>
          <pre>{{ error.stack }}</pre>
        </details>
      </div>
      <NuiButton @click="reset">Try again</NuiButton>
    </div>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
const error = ref<Error | null>(null)
const debug = ref(process.env.NODE_ENV === 'development')

const handleError = (err: Error) => {
  error.value = err
  console.error('Error caught by boundary:', err)
}

const reset = () => {
  error.value = null
}

onErrorCaptured(handleError)
</script>
```

### API Error Handling

```typescript
// composables/useApi.ts
export const useApi = () => {
  const handleApiError = async (error: any) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      await navigateTo('/login')
    } else if (error.response?.status === 403) {
      // Handle forbidden
      showErrorToast('You do not have permission to perform this action')
    } else if (error.response?.status === 404) {
      // Handle not found
      showErrorToast('Resource not found')
    } else if (error.response?.status >= 500) {
      // Handle server errors
      showErrorToast('Server error. Please try again later.')
    } else {
      // Handle other errors
      showErrorToast('An unexpected error occurred')
    }
  }

  const apiFetch = async <T>(
    url: string,
    options: RequestInit = {}
  ): Promise<T> => {
    try {
      const response = await $fetch<T>(url, options)
      return response
    } catch (error) {
      await handleApiError(error)
      throw error
    }
  }

  return {
    apiFetch
  }
}
```

## Internationalization Patterns

### I18n Setup

```typescript
// plugins/i18n.ts
export default defineNuxtPlugin(({ vueApp }) => {
  const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: {
      en: {
        common: {
          save: 'Save',
          cancel: 'Cancel',
          delete: 'Delete',
          edit: 'Edit'
        },
        auth: {
          login: 'Login',
          logout: 'Logout',
          register: 'Register'
        }
      },
      es: {
        common: {
          save: 'Guardar',
          cancel: 'Cancelar',
          delete: 'Eliminar',
          edit: 'Editar'
        },
        auth: {
          login: 'Iniciar sesión',
          logout: 'Cerrar sesión',
          register: 'Registrarse'
        }
      }
    }
  })

  vueApp.use(i18n)
})
```

### Translation Usage

```vue
<!-- components/LoginForm.vue -->
<template>
  <form @submit="handleSubmit">
    <NuiInput
      v-model="email"
      :placeholder="$t('auth.emailPlaceholder')"
      :label="$t('auth.email')"
    />
    <NuiInput
      v-model="password"
      type="password"
      :placeholder="$t('auth.passwordPlaceholder')"
      :label="$t('auth.password')"
    />
    <NuiButton type="submit">
      {{ $t('auth.login') }}
    </NuiButton>
  </form>
</template>

<script setup lang="ts">
const { t } = useI18n()

const email = ref('')
const password = ref('')

const handleSubmit = () => {
  // Form submission logic
}
</script>
```

### Date and Number Formatting

```typescript
// composables/useFormat.ts
export const useFormat = () => {
  const { locale } = useI18n()

  const formatDate = (date: Date, options?: Intl.DateTimeFormatOptions) => {
    return new Intl.DateTimeFormat(locale.value, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      ...options
    }).format(date)
  }

  const formatNumber = (number: number, options?: Intl.NumberFormatOptions) => {
    return new Intl.NumberFormat(locale.value, {
      style: 'decimal',
      ...options
    }).format(number)
  }

  const formatCurrency = (amount: number, currency = 'USD') => {
    return new Intl.NumberFormat(locale.value, {
      style: 'currency',
      currency
    }).format(amount)
  }

  return {
    formatDate,
    formatNumber,
    formatCurrency
  }
}
```

## Conclusion

These best practices and patterns provide a solid foundation for building high-quality applications with Nuxt UI Framework. By following these guidelines, you'll create applications that are:

- **Maintainable**: Well-organized and easy to understand
- **Performant**: Optimized for speed and efficiency
- **Accessible**: Usable by everyone
- **Secure**: Protected against common vulnerabilities
- **Testable**: Reliable with comprehensive test coverage
- **Scalable**: Ready to grow with your needs

Remember that these are guidelines, not strict rules. Adapt them to fit your specific use case and team preferences. The most important thing is to be consistent and document any deviations from these patterns.