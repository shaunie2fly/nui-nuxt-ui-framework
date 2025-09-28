<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { InteractiveComponentProps } from '@/types'

export interface ButtonProps extends InteractiveComponentProps {
  /** HTML tag to render */
  tag?: 'button' | 'a' | 'router-link'
  /** Button variant */
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  /** Button size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /** Button type */
  type?: 'button' | 'submit' | 'reset'
  /** Whether button is full width */
  fullWidth?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
  tag: 'button',
  variant: 'default',
  size: 'md',
  type: 'button',
  fullWidth: false
})

const emit = defineEmits<{
  click: [event: Event]
  keydown: [event: KeyboardEvent]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Primary button action',
    'bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80'
  ),
  createVariant(
    'destructive',
    'Destructive button action',
    'bg-destructive text-destructive-foreground hover:bg-destructive/90 active:bg-destructive/80'
  ),
  createVariant(
    'outline',
    'Outlined button style',
    'border border-input bg-background hover:bg-accent hover:text-accent-foreground'
  ),
  createVariant(
    'secondary',
    'Secondary button style',
    'bg-secondary text-secondary-foreground hover:bg-secondary/80'
  ),
  createVariant(
    'ghost',
    'Ghost button style',
    'hover:bg-accent hover:text-accent-foreground'
  ),
  createVariant(
    'link',
    'Link button style',
    'text-primary underline-offset-4 hover:underline'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    xs: 'h-7 px-2 text-xs',
    sm: 'h-8 px-3 text-sm',
    md: 'h-9 px-4 py-2',
    lg: 'h-10 px-6 text-base',
    xl: 'h-11 px-8 text-lg'
  }
)

// Use component variants composable
const { classes, getElementClasses, isVariantActive } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default',
  defaultSize: 'md',
  sizeClasses
})

// Apply fullWidth class
const computedClasses = computed(() => {
  return [
    classes.value,
    props.fullWidth ? 'w-full' : ''
  ].filter(Boolean).join(' ')
})

// Accessibility
const {
  ariaAttributes,
  handleKeyDown,
  generateId
} = useAccessibility({
  role: 'button',
  ariaLabel: props.ariaLabel,
  tabIndex: props.tabIndex,
  enableKeyboardNavigation: true,
  keyboardHandlers: {
    Enter: (event: KeyboardEvent) => {
      if (!props.disabled && !props.loading) {
        handleClick(event)
      }
    },
    ' ': (event: KeyboardEvent) => {
      if (!props.disabled && !props.loading) {
        handleClick(event)
      }
    }
  }
})

// Event handlers
const handleClick = (event: Event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}

const handleKeyDownCustom = (event: KeyboardEvent) => {
  emit('keydown', event)
}

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}

// Generate ID if not provided
const buttonId = computed(() => props.id || generateId('button'))
</script>

<template>
  <component
    :is="tag"
    :class="classes"
    :disabled="disabled || loading"
    :aria-disabled="disabled || loading"
    :aria-label="ariaLabel"
    :tabindex="tabIndex"
    @click="handleClick"
    @keydown="handleKeyDown"
  >
    <!-- Loading state spinner -->
    <span v-if="loading" class="mr-2">
      <slot name="loading">
        <svg
          class="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      </slot>
    </span>

    <!-- Icon slot -->
    <span v-if="$slots.icon && !loading" :class="getElementClasses('icon')">
      <slot name="icon" />
    </span>

    <!-- Default content -->
    <span :class="getElementClasses('content')">
      <slot />
    </span>
  </component>
</template>

<style scoped>
/* Ensure proper button reset */
button {
  font-family: inherit;
  font-feature-settings: inherit;
  font-variation-settings: inherit;
  font-size: 100%;
  font-weight: inherit;
  line-height: inherit;
  color: inherit;
  margin: 0;
  padding: 0;
}

/* Remove default button styles in WebKit */
button::-moz-focus-inner {
  border: 0;
  padding: 0;
}
</style>
