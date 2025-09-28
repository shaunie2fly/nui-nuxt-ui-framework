<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface CardProps extends BaseComponentProps {
  /** HTML tag to render */
  tag?: 'div' | 'article' | 'section' | 'aside'
  /** Card variant */
  variant?: 'default' | 'outlined' | 'elevated' | 'filled'
  /** Card size */
  size?: 'sm' | 'md' | 'lg'
  /** Card elevation/depth */
  elevation?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  /** Whether card is hoverable */
  hoverable?: boolean
  /** Whether card is clickable */
  clickable?: boolean
  /** Whether card is disabled */
  disabled?: boolean
  /** Card border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<CardProps>(), {
  tag: 'div',
  variant: 'default',
  size: 'md',
  elevation: 'sm',
  hoverable: false,
  clickable: false,
  disabled: false,
  radius: 'md'
})

const emit = defineEmits<{
  click: [event: Event]
  keydown: [event: KeyboardEvent]
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Default card style',
    'bg-card text-card-foreground border border-border'
  ),
  createVariant(
    'outlined',
    'Outlined card style',
    'bg-background text-foreground border-2 border-border'
  ),
  createVariant(
    'elevated',
    'Elevated card style',
    'bg-card text-card-foreground border-0 shadow-lg'
  ),
  createVariant(
    'filled',
    'Filled card style',
    'bg-muted text-muted-foreground border-0'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    sm: 'p-4 space-y-3',
    md: 'p-6 space-y-4',
    lg: 'p-8 space-y-6'
  }
)

// Elevation classes
const elevationClasses = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl'
}

// Border radius classes
const radiusClasses = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  xl: 'rounded-2xl'
}

// Use component variants composable
const { classes, getElementClasses, currentVariant } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default',
  defaultSize: 'md',
  sizeClasses
})

// Computed classes
const computedClasses = computed(() => {
  const base = classes.value
  const elevation = elevationClasses[props.elevation]
  const radius = radiusClasses[props.radius]
  const hoverable = props.hoverable ? 'hover:shadow-lg transition-shadow duration-200' : ''
  const clickable = props.clickable ? 'cursor-pointer transition-all duration-200 hover:scale-[1.02]' : ''
  const disabled = props.disabled ? 'opacity-50 pointer-events-none' : ''

  return [base, elevation, radius, hoverable, clickable, disabled]
    .filter(Boolean)
    .join(' ')
    .trim()
})

const headerClasses = computed(() => {
  const sizeMap = {
    sm: 'mb-3',
    md: 'mb-4',
    lg: 'mb-6'
  }
  return `${sizeMap[props.size]} flex items-center justify-between`
})

const contentClasses = computed(() => {
  return 'flex-1'
})

const footerClasses = computed(() => {
  const sizeMap = {
    sm: 'mt-3',
    md: 'mt-4',
    lg: 'mt-6'
  }
  return `${sizeMap[props.size]} flex items-center justify-between`
})

// Accessibility
const { generateId, handleKeyDown } = useAccessibility({
  role: props.clickable ? 'button' : undefined,
  enableKeyboardNavigation: props.clickable,
  keyboardHandlers: {
    Enter: (event: KeyboardEvent) => {
      if (props.clickable && !props.disabled) {
        handleClick(event)
      }
    },
    ' ': (event: KeyboardEvent) => {
      if (props.clickable && !props.disabled) {
        handleClick(event)
      }
    }
  }
})

// Event handlers
const handleClick = (event: Event) => {
  if (props.clickable && !props.disabled) {
    emit('click', event)
  }
}

// Generate ID if not provided
const cardId = computed(() => props.id || generateId('card'))
</script>

<template>
  <component
    :is="tag"
    :id="id"
    :class="classes"
    :role="clickable ? 'button' : undefined"
    :tabindex="clickable ? 0 : undefined"
    :aria-disabled="disabled"
    @click="handleClick"
    @keydown="handleKeyDown"
  >
    <!-- Header slot -->
    <div v-if="$slots.header" :class="headerClasses">
      <slot name="header" />
    </div>

    <!-- Default content slot -->
    <div :class="contentClasses">
      <slot />
    </div>

    <!-- Footer slot -->
    <div v-if="$slots.footer" :class="footerClasses">
      <slot name="footer" />
    </div>
  </component>
</template>

<style scoped>
/* Remove default margins for semantic elements */
article, section, aside {
  margin: 0;
}

/* Ensure proper button-like behavior when clickable */
[role="button"] {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  text-align: inherit;
  font: inherit;
  color: inherit;
}
</style>
