# Component Design Patterns

This guide explores advanced component design patterns for building reusable, maintainable, and scalable components with Nuxt UI Framework.

## Table of Contents

- [Compound Components](#compound-components)
- [Renderless Components](#renderless-components)
- [Controlled vs Uncontrolled Components](#controlled-vs-uncontrolled-components)
- [Higher-Order Components](#higher-order-components)
- [Provider Pattern](#provider-pattern)
- [Component Composition](#component-composition)
- [Render Props](#render-props)
- [Slot Patterns](#slot-patterns)
- [Theme Composition](#theme-composition)
- [Component Variants](#component-variants)

## Compound Components

Compound components allow you to create a group of related components that share state and work together seamlessly.

### Implementation

```vue
<!-- components/NuiAccordion.vue -->
<template>
  <div class="accordion">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { provide, ref } from 'vue'

const openItems = ref(new Set<string>())

const toggleItem = (itemId: string) => {
  if (openItems.value.has(itemId)) {
    openItems.value.delete(itemId)
  } else {
    openItems.value.add(itemId)
  }
}

const isItemOpen = (itemId: string) => {
  return openItems.value.has(itemId)
}

provide('accordion', {
  toggleItem,
  isItemOpen
})
</script>
```

```vue
<!-- components/NuiAccordionItem.vue -->
<template>
  <div class="accordion-item">
    <button
      class="accordion-trigger"
      @click="toggle"
      :aria-expanded="isOpen"
      :aria-controls="`accordion-content-${itemId}`"
    >
      <slot name="trigger" />
      <NuiIcon
        :name="isOpen ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
        class="accordion-icon"
      />
    </button>
    <div
      v-show="isOpen"
      :id="`accordion-content-${itemId}`"
      class="accordion-content"
    >
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue'

interface Props {
  itemId: string
}

const props = defineProps<Props>()

const accordion = inject('accordion')

const isOpen = computed(() => accordion?.isItemOpen(props.itemId) || false)

const toggle = () => {
  accordion?.toggleItem(props.itemId)
}
</script>
```

### Usage

```vue
<template>
  <NuiAccordion>
    <NuiAccordionItem item-id="item1">
      <template #trigger>
        <h3>Section 1</h3>
      </template>
      <p>Content for section 1</p>
    </NuiAccordionItem>

    <NuiAccordionItem item-id="item2">
      <template #trigger>
        <h3>Section 2</h3>
      </template>
      <p>Content for section 2</p>
    </NuiAccordionItem>
  </NuiAccordion>
</template>
```

## Renderless Components

Renderless components focus on logic and behavior, leaving presentation entirely to the consumer.

### Implementation

```vue
<!-- components/NuiForm.vue -->
<template>
  <slot
    :form="form"
    :errors="errors"
    :isSubmitting="isSubmitting"
    :submit="submit"
    :reset="reset"
    :validate="validate"
    :updateField="updateField"
    :setFieldError="setFieldError"
    :clearFieldError="clearFieldError"
  />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface FormField {
  value: any
  touched: boolean
  dirty: boolean
}

interface Props {
  initialValues: Record<string, any>
  validationRules?: Record<string, (value: any) => string | null>
  onSubmit: (values: Record<string, any>) => Promise<void> | void
}

const props = defineProps<Props>()

const emit = defineEmits<{
  success: [values: Record<string, any>]
  error: [error: Error]
}>()

const form = ref<Record<string, FormField>>(
  Object.keys(props.initialValues).reduce((acc, key) => {
    acc[key] = {
      value: props.initialValues[key],
      touched: false,
      dirty: false
    }
    return acc
  }, {} as Record<string, FormField>)
)

const errors = ref<Record<string, string>>({})
const isSubmitting = ref(false)

const updateField = (fieldName: string, value: any) => {
  if (form.value[fieldName]) {
    form.value[fieldName].value = value
    form.value[fieldName].dirty = true
    clearFieldError(fieldName)
  }
}

const setFieldError = (fieldName: string, error: string) => {
  errors.value[fieldName] = error
}

const clearFieldError = (fieldName: string) => {
  delete errors.value[fieldName]
}

const validateField = (fieldName: string): string | null => {
  if (!props.validationRules?.[fieldName]) return null

  const error = props.validationRules[fieldName](form.value[fieldName].value)
  return error
}

const validate = (): boolean => {
  let isValid = true

  Object.keys(props.validationRules || {}).forEach(fieldName => {
    const error = validateField(fieldName)
    if (error) {
      setFieldError(fieldName, error)
      isValid = false
    }
  })

  return isValid
}

const submit = async () => {
  // Mark all fields as touched
  Object.keys(form.value).forEach(fieldName => {
    form.value[fieldName].touched = true
  })

  if (!validate()) return

  isSubmitting.value = true

  try {
    const values = Object.keys(form.value).reduce((acc, fieldName) => {
      acc[fieldName] = form.value[fieldName].value
      return acc
    }, {} as Record<string, any>)

    await props.onSubmit(values)
    emit('success', values)
  } catch (error) {
    emit('error', error as Error)
  } finally {
    isSubmitting.value = false
  }
}

const reset = () => {
  Object.keys(props.initialValues).forEach(fieldName => {
    form.value[fieldName] = {
      value: props.initialValues[fieldName],
      touched: false,
      dirty: false
    }
  })
  errors.value = {}
}
</script>
```

### Usage

```vue
<template>
  <NuiForm
    :initial-values="initialValues"
    :validation-rules="validationRules"
    :on-submit="handleSubmit"
    v-slot="{
      form,
      errors,
      isSubmitting,
      submit,
      updateField,
      setFieldError
    }"
  >
    <form @submit.prevent="submit">
      <NuiInput
        :value="form.email.value"
        @input="updateField('email', $event.target.value)"
        :error="errors.email"
        label="Email"
        placeholder="Enter your email"
      />

      <NuiInput
        :value="form.password.value"
        @input="updateField('password', $event.target.value)"
        :error="errors.password"
        type="password"
        label="Password"
        placeholder="Enter your password"
      />

      <NuiButton type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Submitting...' : 'Login' }}
      </NuiButton>
    </form>
  </NuiForm>
</template>

<script setup lang="ts">
const initialValues = {
  email: '',
  password: ''
}

const validationRules = {
  email: (value: string) => {
    if (!value) return 'Email is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Please enter a valid email address'
    }
    return null
  },
  password: (value: string) => {
    if (!value) return 'Password is required'
    if (value.length < 8) return 'Password must be at least 8 characters'
    return null
  }
}

const handleSubmit = async (values: typeof initialValues) => {
  // Handle form submission
  console.log('Form submitted:', values)
}
</script>
```

## Controlled vs Uncontrolled Components

### Controlled Components

```vue
<!-- components/NuiControlledInput.vue -->
<template>
  <div class="form-field">
    <label :for="inputId" class="form-label">{{ label }}</label>
    <input
      :id="inputId"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :class="inputClasses"
      v-bind="$attrs"
    />
    <span v-if="error" class="form-error">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue: string | number
  label?: string
  error?: string
  inputId?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  error: '',
  inputId: () => `input-${Math.random().toString(36).substr(2, 9)}`
})

defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const inputClasses = computed(() => [
  'form-input',
  { 'form-input--error': props.error }
])
</script>
```

### Uncontrolled Components

```vue
<!-- components/NuiUncontrolledInput.vue -->
<template>
  <div class="form-field">
    <label :for="inputId" class="form-label">{{ label }}</label>
    <input
      :id="inputId"
      ref="inputRef"
      :value="defaultValue"
      :class="inputClasses"
      v-bind="$attrs"
    />
    <span v-if="error" class="form-error">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Props {
  defaultValue?: string | number
  label?: string
  error?: string
  inputId?: string
}

const props = withDefaults(defineProps<Props>(), {
  defaultValue: '',
  label: '',
  error: '',
  inputId: () => `input-${Math.random().toString(36).substr(2, 9)}`
})

const inputRef = ref<HTMLInputElement>()

const getValue = () => inputRef.value?.value

const setValue = (value: string | number) => {
  if (inputRef.value) {
    inputRef.value = value.toString()
  }
}

const focus = () => {
  inputRef.value?.focus()
}

const blur = () => {
  inputRef.value?.blur()
}

defineExpose({
  getValue,
  setValue,
  focus,
  blur
})

const inputClasses = computed(() => [
  'form-input',
  { 'form-input--error': props.error }
])
</script>
```

## Higher-Order Components

### Implementation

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

// composables/withErrorHandling.ts
export const withErrorHandling = <T extends (...args: any[]) => any>(
  fn: T,
  errorRef: Ref<Error | null>
) => {
  return async (...args: Parameters<T>): Promise<ReturnType<T>> => {
    try {
      return await fn(...args)
    } catch (error) {
      errorRef.value = error as Error
      throw error
    }
  }
}

// composables/withDebounce.ts
export const withDebounce = <T extends (...args: any[]) => any>(
  fn: T,
  delay: number
) => {
  let timeoutId: NodeJS.Timeout

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}
```

### Usage

```vue
<template>
  <div>
    <NuiInput
      :value="searchQuery"
      @input="handleSearch"
      placeholder="Search..."
    />
    <div v-if="loading">Searching...</div>
    <div v-if="error" class="error">{{ error.message }}</div>
    <ul v-if="results.length > 0">
      <li v-for="result in results" :key="result.id">
        {{ result.name }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const searchQuery = ref('')
const loading = ref(false)
const error = ref<Error | null>(null)
const results = ref([])

const performSearch = withErrorHandling(
  withLoading(async (query: string) => {
    const response = await $fetch(`/api/search?q=${encodeURIComponent(query)}`)
    results.value = response.results
  }, loading),
  error
)

const debouncedSearch = withDebounce(performSearch, 300)

const handleSearch = (event: Event) => {
  const query = (event.target as HTMLInputElement).value
  searchQuery.value = query
  debouncedSearch(query)
}
</script>
```

## Provider Pattern

### Implementation

```vue
<!-- components/NuiThemeProvider.vue -->
<template>
  <div :class="themeClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { provide, computed } from 'vue'

interface Props {
  theme: 'light' | 'dark' | 'system'
  variant?: 'default' | 'compact' | 'spacious'
  rounded?: 'none' | 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  theme: 'system',
  variant: 'default',
  rounded: 'md'
})

const themeClasses = computed(() => [
  `theme-${props.theme}`,
  `theme-${props.variant}`,
  `theme-rounded-${props.rounded}`
])

const themeConfig = computed(() => ({
  theme: props.theme,
  variant: props.variant,
  rounded: props.rounded,
  colors: {
    primary: getThemeColors(props.theme),
    secondary: getThemeColors(props.theme, 'secondary'),
    background: getThemeColors(props.theme, 'background')
  }
}))

provide('theme', themeConfig)
provide('updateTheme', (newTheme: Partial<Props>) => {
  // Update theme logic
})

function getThemeColors(theme: string, type = 'primary') {
  // Return theme colors based on theme and type
  return {}
}
</script>
```

### Usage

```vue
<template>
  <NuiThemeProvider theme="dark" variant="compact" rounded="lg">
    <NuiCard>
      <NuiButton variant="primary">Click me</NuiButton>
    </NuiCard>
  </NuiThemeProvider>
</template>
```

## Component Composition

### Implementation

```vue
<!-- components/NuiCard.vue -->
<template>
  <div :class="cardClasses">
    <div v-if="$slots.header" class="card-header">
      <slot name="header" />
    </div>
    <div v-if="$slots.default" class="card-content">
      <slot />
    </div>
    <div v-if="$slots.footer" class="card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'default' | 'outlined' | 'elevated'
  size?: 'sm' | 'md' | 'lg'
  rounded?: 'none' | 'sm' | 'md' | 'lg'
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md',
  rounded: 'md'
})

const cardClasses = computed(() => [
  'card',
  `card--${props.variant}`,
  `card--${props.size}`,
  `card--rounded-${props.rounded}`,
  props.class
])
</script>
```

### Usage

```vue
<template>
  <NuiCard variant="elevated" size="lg">
    <template #header>
      <h3>Card Title</h3>
    </template>

    <p>Card content goes here</p>

    <template #footer>
      <NuiButton variant="outline">Action</NuiButton>
    </template>
  </NuiCard>
</template>
```

## Render Props

### Implementation

```vue
<!-- components/NuiVirtualList.vue -->
<template>
  <div class="virtual-list" ref="containerRef" @scroll="handleScroll">
    <div class="virtual-list-spacer" :style="{ height: `${totalHeight}px` }">
      <div
        v-for="item in visibleItems"
        :key="item.key"
        class="virtual-list-item"
        :style="{ transform: `translateY(${item.offset}px)` }"
      >
        <slot :item="item.data" :index="item.index" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Props {
  items: any[]
  itemHeight: number
  overscan?: number
}

const props = withDefaults(defineProps<Props>(), {
  overscan: 5
})

const containerRef = ref<HTMLElement>()
const scrollTop = ref(0)
const containerHeight = ref(0)

const totalHeight = computed(() => props.items.length * props.itemHeight)

const visibleItems = computed(() => {
  const startIndex = Math.floor(scrollTop.value / props.itemHeight)
  const endIndex = Math.min(
    startIndex + Math.ceil(containerHeight.value / props.itemHeight) + props.overscan,
    props.items.length
  )

  return Array.from({ length: endIndex - startIndex }, (_, index) => ({
    key: `${startIndex + index}`,
    data: props.items[startIndex + index],
    index: startIndex + index,
    offset: (startIndex + index) * props.itemHeight
  }))
})

const handleScroll = () => {
  if (containerRef.value) {
    scrollTop.value = containerRef.value.scrollTop
  }
}

onMounted(() => {
  if (containerRef.value) {
    containerHeight.value = containerRef.value.clientHeight
    containerRef.value.addEventListener('scroll', handleScroll, { passive: true })
  }
})

onUnmounted(() => {
  if (containerRef.value) {
    containerRef.value.removeEventListener('scroll', handleScroll)
  }
})
</script>
```

### Usage

```vue
<template>
  <NuiVirtualList :items="largeList" :item-height="50">
    <template #default="{ item, index }">
      <div class="list-item">
        <span>{{ index + 1 }}. {{ item.name }}</span>
        <span>{{ item.value }}</span>
      </div>
    </template>
  </NuiVirtualList>
</template>
```

## Slot Patterns

### Named Slots

```vue
<!-- components/NuiModal.vue -->
<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal" @click.stop>
      <div class="modal-header">
        <slot name="header">
          <h3>Modal Title</h3>
        </slot>
        <button class="modal-close" @click="$emit('close')">
          <NuiIcon name="i-lucide-x" />
        </button>
      </div>
      <div class="modal-body">
        <slot />
      </div>
      <div class="modal-footer">
        <slot name="footer">
          <NuiButton @click="$emit('close')">Close</NuiButton>
        </slot>
      </div>
    </div>
  </div>
</template>
```

### Scoped Slots

```vue
<!-- components/NuiTable.vue -->
<template>
  <div class="table-container">
    <table class="table">
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key">
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in data" :key="row.id">
          <td v-for="column in columns" :key="column.key">
            <slot
              :name="`column-${column.key}`"
              :row="row"
              :column="column"
              :value="row[column.key]"
            >
              {{ row[column.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
interface Column {
  key: string
  label: string
}

interface Props {
  columns: Column[]
  data: any[]
}

defineProps<Props>()
</script>
```

### Dynamic Slots

```vue
<!-- components/NuiTabs.vue -->
<template>
  <div class="tabs">
    <div class="tab-list">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-button"
        :class="{ active: activeTab === tab.value }"
        @click="activeTab = tab.value"
      >
        <slot :name="`tab-${tab.value}`" :tab="tab">
          {{ tab.label }}
        </slot>
      </button>
    </div>
    <div class="tab-content">
      <slot :name="`panel-${activeTab}`" :tab="tabs.find(t => t.value === activeTab)">
        <!-- Default content -->
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Tab {
  label: string
  value: string
}

interface Props {
  tabs: Tab[]
  modelValue?: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const activeTab = ref(props.modelValue || props.tabs[0]?.value)

watch(activeTab, (newValue) => {
  emit('update:modelValue', newValue)
})
</script>
```

## Theme Composition

### Implementation

```typescript
// utils/theme.ts
export interface ThemeConfig {
  colors: {
    primary: Record<string, string>
    secondary: Record<string, string>
    background: Record<string, string>
    text: Record<string, string>
  }
  spacing: Record<string, string>
  borderRadius: Record<string, string>
  typography: {
    fontFamily: Record<string, string[]>
    fontSize: Record<string, string>
    fontWeight: Record<string, string>
  }
}

export const createTheme = (base: ThemeConfig, overrides: Partial<ThemeConfig>): ThemeConfig => {
  return deepMerge(base, overrides)
}

export const useTheme = () => {
  const currentTheme = ref<ThemeConfig>(defaultTheme)
  const customTheme = ref<Partial<ThemeConfig>>({})

  const theme = computed(() => {
    return createTheme(currentTheme.value, customTheme.value)
  })

  const setTheme = (newTheme: ThemeConfig) => {
    currentTheme.value = newTheme
  }

  const extendTheme = (extensions: Partial<ThemeConfig>) => {
    customTheme.value = deepMerge(customTheme.value, extensions)
  }

  const resetTheme = () => {
    customTheme.value = {}
  }

  return {
    theme,
    setTheme,
    extendTheme,
    resetTheme
  }
}
```

### Usage

```vue
<template>
  <div :style="themeStyles">
    <NuiButton :ui="buttonStyles">Themed Button</NuiButton>
  </div>
</template>

<script setup lang="ts">
const { theme, extendTheme } = useTheme()

// Extend theme with custom colors
extendTheme({
  colors: {
    primary: {
      500: '#6366f1'
    }
  }
})

const themeStyles = computed(() => ({
  '--color-primary-500': theme.value.colors.primary['500']
}))

const buttonStyles = computed(() => ({
  base: 'px-4 py-2 rounded-md',
  background: 'bg-primary-500',
  text: 'text-white',
  hover: 'hover:bg-primary-600'
}))
</script>
```

## Component Variants

### Implementation

```typescript
// utils/componentVariants.ts
export interface VariantConfig<T = string> {
  base: string
  variants: Record<string, Record<string, T>>
  defaultVariants?: Record<string, T>
  compoundVariants?: Array<{
    variants: Record<string, T>
    class: string
  }>
}

export const cva = <T extends string = string>(
  base: string,
  config: VariantConfig<T>
) => {
  return (props: Record<string, T> = {}) => {
    const { variants, defaultVariants, compoundVariants } = config

    // Apply base classes
    let classes = base

    // Apply variant classes
    Object.entries(variants).forEach(([variantKey, variantValues]) => {
      const variantValue = props[variantKey] || defaultVariants?.[variantKey]
      if (variantValue && variantValues[variantValue]) {
        classes += ` ${variantValues[variantValue]}`
      }
    })

    // Apply compound variants
    compoundVariants?.forEach(compoundVariant => {
      const matches = Object.entries(compoundVariant.variants).every(
        ([key, value]) => props[key] === value
      )
      if (matches) {
        classes += ` ${compoundVariant.class}`
      }
    })

    return classes.trim()
  }
}
```

### Usage

```typescript
// components/NuiButton.vue
import { cva } from '@/utils/componentVariants'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
        destructive: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
        outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-primary-500',
        secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500',
        ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
        link: 'text-primary-600 underline-offset-4 hover:underline focus:ring-primary-500'
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 px-3',
        lg: 'h-11 px-8',
        icon: 'h-10 w-10'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    },
    compoundVariants: [
      {
        variants: {
          variant: 'default',
          size: 'sm'
        },
        class: 'text-sm'
      }
    ]
  }
)

interface Props {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'default'
})

const buttonClasses = computed(() =>
  buttonVariants({
    variant: props.variant,
    size: props.size,
    class: props.class
  })
)
```

## Best Practices

### 1. Single Responsibility
Each component should have a single, well-defined responsibility.

### 2. Props Design
- Use clear, descriptive prop names
- Provide sensible defaults
- Use TypeScript interfaces for type safety

### 3. Event Design
- Use clear, descriptive event names
- Follow Vue's event naming conventions
- Provide proper payload types

### 4. Slot Design
- Use named slots for different sections
- Provide default content when appropriate
- Use scoped slots for data passing

### 5. Performance
- Use `v-once` for static content
- Use `v-memo` for conditional rendering
- Implement proper cleanup in `onUnmounted`

### 6. Accessibility
- Use semantic HTML elements
- Provide proper ARIA attributes
- Ensure keyboard navigation

### 7. Testing
- Test component rendering
- Test user interactions
- Test edge cases

### 8. Documentation
- Provide clear prop descriptions
- Include usage examples
- Document slot interfaces

These patterns provide a solid foundation for building reusable, maintainable, and scalable components with Nuxt UI Framework. Choose the patterns that best fit your specific use case and team preferences.