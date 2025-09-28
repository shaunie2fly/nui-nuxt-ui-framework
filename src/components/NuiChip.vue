<script setup lang="ts">
import { computed, ref } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface ChipProps extends BaseComponentProps {
  /** Chip label text */
  label: string
  /** Chip variant */
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline'
  /** Chip size */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** Chip shape */
  shape?: 'rounded' | 'pill'
  /** Whether chip is selected */
  selected?: boolean
  /** Whether chip is disabled */
  disabled?: boolean
  /** Whether chip is removable */
  removable?: boolean
  /** Whether chip is clickable */
  clickable?: boolean
  /** Chip avatar/initial */
  avatar?: string
  /** Chip icon */
  icon?: string
  /** Chip color (for custom styling) */
  color?: string
  /** Custom remove button aria label */
  removeButtonAriaLabel?: string
  /** Custom avatar slot */
  avatarSlot?: any
  /** Custom icon slot */
  iconSlot?: any
  /** Custom label slot */
  labelSlot?: any
  /** Custom remove button slot */
  removeSlot?: any
}

const props = withDefaults(defineProps<ChipProps>(), {
  variant: 'default',
  size: 'md',
  shape: 'pill',
  selected: false,
  disabled: false,
  removable: false,
  clickable: true,
  removeButtonAriaLabel: 'Remove chip'
})

const emit = defineEmits<{
  'click': [event: Event]
  'remove': [event: Event]
  'update:selected': [selected: boolean]
}>()

// Reactive state
const isHovered = ref(false)
const isFocused = ref(false)

// Component variants
const variants = [
  createVariant(
    'default',
    'Default chip style',
    'bg-muted text-muted-foreground hover:bg-muted/80'
  ),
  createVariant(
    'primary',
    'Primary chip style',
    'bg-primary text-primary-foreground hover:bg-primary/90'
  ),
  createVariant(
    'secondary',
    'Secondary chip style',
    'bg-secondary text-secondary-foreground hover:bg-secondary/80'
  ),
  createVariant(
    'success',
    'Success chip style',
    'bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900 dark:text-green-200 dark:hover:bg-green-800'
  ),
  createVariant(
    'warning',
    'Warning chip style',
    'bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:hover:bg-yellow-800'
  ),
  createVariant(
    'error',
    'Error chip style',
    'bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900 dark:text-red-200 dark:hover:bg-red-800'
  ),
  createVariant(
    'outline',
    'Outline chip style',
    'border border-border bg-background text-foreground hover:bg-muted'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    xs: 'text-xs px-2 py-1',
    sm: 'text-sm px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-5 py-2.5'
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed properties
const chipClasses = computed(() => {
  const base = 'inline-flex items-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'
  const variantClass = classes.value
  const sizeClass = sizeClasses[props.size]
  const shapeClasses = {
    rounded: 'rounded-md',
    pill: 'rounded-full'
  }
  const stateClasses = props.selected ? 'ring-2 ring-primary ring-offset-2' : ''
  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : props.clickable ? 'cursor-pointer' : ''
  const hoverClass = props.clickable && !props.disabled ? 'hover:scale-105' : ''

  return `${base} ${variantClass} ${sizeClass} ${shapeClasses[props.shape]} ${stateClasses} ${disabledClass} ${hoverClass}`.trim()
})

const avatarClasses = computed(() => {
  const base = 'flex-shrink-0 font-medium text-white'

  const sizeClasses = {
    xs: 'w-4 h-4 text-xs',
    sm: 'w-5 h-5 text-sm',
    md: 'w-6 h-6 text-sm',
    lg: 'w-7 h-7 text-base'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const iconClasses = computed(() => {
  const base = 'flex-shrink-0'

  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const labelClasses = computed(() => {
  const base = 'truncate'

  return base
})

const removeButtonClasses = computed(() => {
  const base = 'flex-shrink-0 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'

  const sizeClasses = {
    xs: 'p-0.5',
    sm: 'p-0.5',
    md: 'p-1',
    lg: 'p-1'
  }

  const iconSizeClasses = {
    xs: 'w-2 h-2',
    sm: 'w-3 h-3',
    md: 'w-3 h-3',
    lg: 'w-4 h-4'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const removeIconClasses = computed(() => {
  const base = 'text-current opacity-70 hover:opacity-100'

  const sizeClasses = {
    xs: 'w-2 h-2',
    sm: 'w-3 h-3',
    md: 'w-3 h-3',
    lg: 'w-4 h-4'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

// Helper methods
const getAvatarText = (text: string) => {
  return text
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')
}

const getAvatarColor = (text: string) => {
  const colors = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-teal-500'
  ]

  const index = text.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return colors[index % colors.length]
}

const hasAvatar = () => {
  return props.avatar && props.avatar.length > 0
}

const hasIcon = () => {
  return props.icon && props.icon.length > 0
}

// Event handlers
const handleClick = (event: Event) => {
  if (props.disabled || !props.clickable) return

  emit('click', event)
  emit('update:selected', !props.selected)
}

const handleRemove = (event: Event) => {
  event.stopPropagation()

  if (props.disabled) return

  emit('remove', event)
}

const handleMouseEnter = () => {
  isHovered.value = true
}

const handleMouseLeave = () => {
  isHovered.value = false
}

const handleFocus = () => {
  isFocused.value = true
}

const handleBlur = () => {
  isFocused.value = false
}

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'button'
})

// Generate ID if not provided
const chipId = computed(() => props.id || generateId('chip'))

// Computed accessibility attributes
const accessibilityAttributes = computed(() => ({
  ...ariaAttributes.value,
  'aria-pressed': props.clickable ? props.selected : undefined,
  'aria-disabled': props.disabled,
  tabindex: props.clickable && !props.disabled ? 0 : -1
}))
</script>

<template>
  <div
    :id="chipId"
    :class="chipClasses"
    v-bind="{ ...$attrs, ...accessibilityAttributes }"
    :style="color ? { backgroundColor: color, color: 'white' } : undefined"
    @click="handleClick"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @focus="handleFocus"
    @blur="handleBlur"
    @keydown.enter="handleClick"
    @keydown.space="handleClick"
  >
    <!-- Avatar -->
    <div v-if="hasAvatar()" :class="avatarClasses" :style="!color ? { backgroundColor: getAvatarColor(avatar) } : undefined">
      <slot name="avatar">
        {{ getAvatarText(avatar) }}
      </slot>
    </div>

    <!-- Icon -->
    <span v-else-if="hasIcon()" :class="iconClasses">
      <slot name="icon">
        {{ icon }}
      </slot>
    </span>

    <!-- Label -->
    <span :class="labelClasses">
      <slot name="label">
        {{ label }}
      </slot>
    </span>

    <!-- Remove button -->
    <button
      v-if="removable"
      :class="removeButtonClasses"
      :aria-label="removeButtonAriaLabel"
      @click="handleRemove"
      @focus="handleFocus"
      @blur="handleBlur"
    >
      <slot name="remove">
        <svg
:class="removeIconClasses"
fill="none"
stroke="currentColor"
viewBox="0 0 24 24">
          <path
stroke-linecap="round"
stroke-linejoin="round"
stroke-width="2"
d="M6 18L18 6M6 6l12 12" />
        </svg>
      </slot>
    </button>
  </div>
</template>

<style scoped>
/* Focus styles */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Print styles */
@media print {
  .bg-muted {
    background-color: currentColor !important;
    opacity: 0.1;
  }

  .bg-primary,
  .bg-secondary,
  .bg-green-100,
  .bg-yellow-100,
  .bg-red-100 {
    background-color: currentColor !important;
    opacity: 0.2;
  }

  .border-border {
    border-color: currentColor !important;
    opacity: 0.3;
  }

  .text-muted-foreground,
  .text-primary-foreground,
  .text-secondary-foreground,
  .text-green-800,
  .text-yellow-800,
  .text-red-800 {
    color: currentColor !important;
    opacity: 0.8;
  }

  .transition-all {
    transition: none !important;
  }

  .hover\:scale-105 {
    transform: none !important;
  }

  .cursor-pointer {
    cursor: default !important;
  }

  .ring-2 {
    box-shadow: none !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .bg-muted {
    background-color: hsl(var(--muted) / 0.5) !important;
    border: 1px solid currentColor;
  }

  .border-border {
    border-color: currentColor !important;
    opacity: 1;
  }

  .text-muted-foreground {
    color: hsl(var(--foreground)) !important;
    opacity: 0.9;
  }

  .hover\:bg-muted\/80:hover {
    background-color: hsl(var(--muted) / 0.8) !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }

  .hover\:scale-105 {
    transform: none !important;
  }
}

/* RTL support */
[dir="rtl"] .space-x-2 > * + * {
  margin-left: 0;
  margin-right: 0.5rem;
}

[dir="rtl"] .gap-2 {
  gap: 0.5rem;
}

[dir="rtl"] .text-left {
  text-align: right;
}

[dir="rtl"] .text-right {
  text-align: left;
}

[dir="rtl"] .items-start {
  align-items: flex-end;
}

[dir="rtl"] .items-end {
  align-items: flex-start;
}

[dir="rtl"] .justify-start {
  justify-content: flex-end;
}

[dir="rtl"] .justify-end {
  justify-content: flex-start;
}
</style>
