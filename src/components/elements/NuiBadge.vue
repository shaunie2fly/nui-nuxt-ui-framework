<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import type { BaseComponentProps } from '@/types'

export interface BadgeProps extends BaseComponentProps {
  /** HTML tag to render */
  tag?: 'span' | 'div' | 'a'
  /** Badge variant */
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost'
  /** Badge size */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** Accessible label for screen readers */
  ariaLabel?: string
}

const props = withDefaults(defineProps<BadgeProps>(), {
  tag: 'span',
  variant: 'default',
  size: 'md'
})

// Component variants
const variants = [
  createVariant(
    'default',
    'Default badge style',
    'bg-primary text-primary-foreground hover:bg-primary/90'
  ),
  createVariant(
    'secondary',
    'Secondary badge style',
    'bg-secondary text-secondary-foreground hover:bg-secondary/80'
  ),
  createVariant(
    'destructive',
    'Destructive badge style',
    'bg-destructive text-destructive-foreground hover:bg-destructive/90'
  ),
  createVariant(
    'outline',
    'Outlined badge style',
    'border border-border text-foreground bg-background hover:bg-muted'
  ),
  createVariant(
    'ghost',
    'Ghost badge style',
    'text-foreground hover:bg-muted hover:text-foreground'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  'inline-flex items-center rounded-full border px-2.5 py-1 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    xs: 'px-1.5 py-0.5 text-xs',
    sm: 'px-2 py-1 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1 text-sm'
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default',
  defaultSize: 'md',
  sizeClasses
})
</script>

<template>
  <component
    :is="tag"
    :id="id"
    :class="classes"
    :aria-label="ariaLabel"
  >
    <slot />
  </component>
</template>

<style scoped>
/* Additional styles for badge appearance */
.nui-badge {
  font-weight: 500;
  letter-spacing: 0.025em;
}

/* Ensure proper focus styles */
.nui-badge:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Remove default link styles when badge is a link */
.nui-badge[href] {
  text-decoration: none;
}

.nui-badge[href]:hover {
  text-decoration: none;
}
</style>
