<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface ActionButton {
  /** Button text */
  text: string
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'ghost'
  /** Whether button is disabled */
  disabled?: boolean
  /** Button click handler */
  onClick?: (event: Event) => void
  /** Custom button slot */
  slot?: any
}

export interface EmptyStateProps extends BaseComponentProps {
  /** Empty state title */
  title: string
  /** Empty state description */
  description?: string
  /** Empty state icon */
  icon?: string
  /** Empty state image */
  image?: string
  /** Action buttons */
  actions?: ActionButton[]
  /** Empty state variant */
  variant?: 'default' | 'minimal' | 'illustrated' | 'search'
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
  /** Layout orientation */
  orientation?: 'vertical' | 'horizontal'
  /** Whether to show icon */
  showIcon?: boolean
  /** Whether to show image */
  showImage?: boolean
  /** Whether to show actions */
  showActions?: boolean
  /** Whether component is centered */
  centered?: boolean
  /** Custom content slot */
  contentSlot?: any
  /** Custom icon slot */
  iconSlot?: any
  /** Custom image slot */
  imageSlot?: any
  /** Custom actions slot */
  actionsSlot?: any
}

const props = withDefaults(defineProps<EmptyStateProps>(), {
  variant: 'default',
  size: 'md',
  orientation: 'vertical',
  showIcon: true,
  showImage: true,
  showActions: true,
  centered: true
})

const emit = defineEmits<{
  'action-click': [button: ActionButton, event: Event]
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Standard empty state with icon and text',
    ''
  ),
  createVariant(
    'minimal',
    'Minimal empty state with just text',
    ''
  ),
  createVariant(
    'illustrated',
    'Empty state with illustration image',
    ''
  ),
  createVariant(
    'search',
    'Search results empty state',
    ''
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    sm: 'text-sm space-y-4',
    md: 'text-base space-y-6',
    lg: 'text-lg space-y-8'
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed properties
const containerClasses = computed(() => {
  const base = 'w-full'
  const variantClass = classes.value
  const sizeClass = sizeClasses[props.size]
  const centeredClass = props.centered ? 'flex items-center justify-center min-h-[200px]' : ''

  return `${base} ${variantClass} ${sizeClass} ${centeredClass}`.trim()
})

const contentClasses = computed(() => {
  const base = 'text-center max-w-md mx-auto'
  const orientationClasses = {
    vertical: 'flex flex-col',
    horizontal: 'flex flex-row items-center space-x-6'
  }

  return `${base} ${orientationClasses[props.orientation]}`.trim()
})

const iconContainerClasses = computed(() => {
  const base = 'flex-shrink-0'

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const iconClasses = computed(() => {
  const base = 'w-full h-full text-muted-foreground'

  return base
})

const imageContainerClasses = computed(() => {
  const base = 'flex-shrink-0'

  const sizeClasses = {
    sm: 'w-20 h-20',
    md: 'w-32 h-32',
    lg: 'w-48 h-48'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const imageClasses = computed(() => {
  const base = 'w-full h-full object-contain'

  return base
})

const textContainerClasses = computed(() => {
  const base = 'flex-1 min-w-0'

  return base
})

const titleClasses = computed(() => {
  const base = 'text-lg font-semibold text-foreground mb-2'

  const sizeClasses = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const descriptionClasses = computed(() => {
  const base = 'text-muted-foreground'

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const actionsContainerClasses = computed(() => {
  const base = 'mt-6 flex flex-col sm:flex-row gap-3 justify-center items-center'

  return base
})

const actionButtonClasses = computed((button: ActionButton) => {
  const base = 'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'

  const variantClasses = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary',
    secondary: 'border border-border bg-background text-foreground hover:bg-muted focus:ring-primary',
    ghost: 'text-muted-foreground hover:text-foreground hover:bg-muted focus:ring-primary'
  }

  const disabledClass = button.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'

  return `${base} ${variantClasses[button.variant || 'secondary']} ${disabledClass}`.trim()
})

// Event handlers
const handleActionClick = (button: ActionButton, event: Event) => {
  if (button.disabled) return

  emit('action-click', button, event)

  if (button.onClick) {
    button.onClick(event)
  }
}

// Helper methods
const hasIcon = () => {
  return props.icon && props.showIcon
}

const hasImage = () => {
  return props.image && props.showImage
}

const hasActions = () => {
  return props.actions && props.actions.length > 0 && props.showActions
}

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'status'
})

// Generate ID if not provided
const emptyStateId = computed(() => props.id || generateId('empty-state'))
</script>

<template>
  <div :id="emptyStateId" :class="containerClasses" v-bind="{ ...$attrs, ...ariaAttributes }">
    <slot name="content">
      <div :class="contentClasses">
        <!-- Icon or Image -->
        <div v-if="hasIcon() || hasImage()">
          <!-- Icon container -->
          <div v-if="hasIcon()" :class="iconContainerClasses">
            <slot name="icon">
              <span :class="iconClasses">{{ icon }}</span>
            </slot>
          </div>

          <!-- Image container -->
          <div v-else-if="hasImage()" :class="imageContainerClasses">
            <slot name="image">
              <img :src="image" :alt="title" :class="imageClasses" />
            </slot>
          </div>
        </div>

        <!-- Text content -->
        <div :class="textContainerClasses">
          <!-- Title -->
          <h3 :class="titleClasses">
            <slot name="title">{{ title }}</slot>
          </h3>

          <!-- Description -->
          <p v-if="description" :class="descriptionClasses">
            <slot name="description">{{ description }}</slot>
          </p>

          <!-- Actions -->
          <div v-if="hasActions()" :class="actionsContainerClasses">
            <slot name="actions">
              <button
                v-for="(action, index) in actions"
                :key="index"
                :class="actionButtonClasses(action)"
                :disabled="action.disabled"
                @click="handleActionClick(action, $event)"
              >
                <slot name="action" :action="action" :index="index">
                  {{ action.text }}
                </slot>
              </button>
            </slot>
          </div>
        </div>
      </div>
    </slot>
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
  .text-muted-foreground {
    color: currentColor !important;
    opacity: 0.6;
  }

  .bg-primary {
    background-color: currentColor !important;
    opacity: 0.1;
  }

  .bg-muted {
    background-color: currentColor !important;
    opacity: 0.05;
  }

  .border-border {
    border-color: currentColor !important;
    opacity: 0.3;
  }

  .transition-all {
    transition: none !important;
  }

  .cursor-pointer {
    cursor: default !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .text-muted-foreground {
    color: hsl(var(--foreground)) !important;
    opacity: 0.8;
  }

  .bg-muted {
    background-color: hsl(var(--muted) / 0.5) !important;
    border: 1px solid currentColor;
  }

  .border-border {
    border-color: currentColor !important;
    opacity: 1;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }
}

/* RTL support */
[dir="rtl"] .space-x-6 > * + * {
  margin-left: 0;
  margin-right: 1.5rem;
}

[dir="rtl"] .space-y-4 > * + * {
  margin-top: 0;
  margin-bottom: 1rem;
}

[dir="rtl"] .space-y-6 > * + * {
  margin-top: 0;
  margin-bottom: 1.5rem;
}

[dir="rtl"] .space-y-8 > * + * {
  margin-top: 0;
  margin-bottom: 2rem;
}

[dir="rtl"] .flex-row {
  flex-direction: row-reverse;
}

[dir="rtl"] .text-left {
  text-align: right;
}

[dir="rtl"] .text-right {
  text-align: left;
}

[dir="rtl"] .justify-start {
  justify-content: flex-end;
}

[dir="rtl"] .justify-end {
  justify-content: flex-start;
}

[dir="rtl"] .items-start {
  align-items: flex-end;
}

[dir="rtl"] .items-end {
  align-items: flex-start;
}
</style>
