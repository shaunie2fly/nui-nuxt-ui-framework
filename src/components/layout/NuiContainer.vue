<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant } from '@/composables/useComponentVariants'
import type { BaseComponentProps } from '@/types'

export interface ContainerProps extends BaseComponentProps {
  /** HTML tag to render */
  tag?: string
  /** Container size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full' | 'screen'
  /** Whether container is centered */
  center?: boolean
  /** Maximum width for responsive behavior */
  maxWidth?: string
  /** Whether container takes full height */
  fullHeight?: boolean
  /** Whether container has padding */
  padded?: boolean
  /** Custom padding values */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  /** Whether container is fluid (no max width) */
  fluid?: boolean
}

const props = withDefaults(defineProps<ContainerProps>(), {
  tag: 'div',
  size: 'lg',
  center: true,
  fullHeight: false,
  padded: true,
  padding: 'md',
  fluid: false
})

// Component variants
const variants = [
  createVariant(
    'default',
    'Default container with max-width and centering',
    'relative mx-auto'
  ),
  createVariant(
    'fluid',
    'Fluid container that takes full width',
    'relative w-full'
  ),
  createVariant(
    'constrained',
    'Constrained container without centering',
    'relative'
  )
]

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed classes
const containerClasses = computed(() => {
  const base = classes.value
  const customClasses = props.class || ''

  // Size classes
  const sizeClasses = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    '6xl': 'max-w-6xl',
    '7xl': 'max-w-7xl',
    full: 'max-w-full',
    screen: 'max-w-screen-xl'
  }

  // Padding classes
  const paddingClasses = {
    none: '',
    sm: 'px-4 sm:px-6',
    md: 'px-4 sm:px-6 lg:px-8',
    lg: 'px-6 sm:px-8 lg:px-12',
    xl: 'px-8 sm:px-12 lg:px-16'
  }

  // Centering
  const centerClass = props.center && !props.fluid ? 'mx-auto' : ''

  // Height
  const heightClass = props.fullHeight ? 'min-h-full' : ''

  // Fluid override
  const fluidClass = props.fluid ? 'max-w-full' : sizeClasses[props.size] || sizeClasses.lg

  // Padding
  const paddingClass = props.padded ? paddingClasses[props.padding] || paddingClasses.md : ''

  // Custom max width
  const customMaxWidth = props.maxWidth ? `max-w-[${props.maxWidth}]` : ''

  return [
    base,
    centerClass,
    heightClass,
    fluidClass,
    paddingClass,
    customMaxWidth,
    customClasses
  ].filter(Boolean).join(' ').trim()
})
</script>

<template>
  <component
    :is="tag"
    :class="containerClasses"
    v-bind="$attrs"
  >
    <slot />
  </component>
</template>

<style scoped>
/* Print styles */
@media print {
  .relative {
    position: static !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .relative {
    border: 1px solid transparent;
  }
}

/* RTL support */
[dir="rtl"] .mx-auto {
  margin-right: auto;
  margin-left: auto;
}

/* Focus visible for better accessibility */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
</style>
