<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants } from '@/composables/useComponentVariants'
import type { BaseComponentProps } from '@/types'

export interface SkeletonProps extends BaseComponentProps {
  /** Skeleton variant */
  variant?: 'text' | 'circular' | 'rectangular' | 'button' | 'avatar' | 'card' | 'input'
  /** Skeleton size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /** Custom width */
  width?: number | string
  /** Custom height */
  height?: number | string
  /** Whether to show animation */
  animated?: boolean
  /** Animation type */
  animation?: 'pulse' | 'wave' | 'none'
  /** Display type */
  display?: 'inline' | 'inline-block' | 'block'
  /** Accessible label for screen readers */
  ariaLabel?: string
}

const props = withDefaults(defineProps<SkeletonProps>(), {
  variant: 'rectangular',
  size: 'md',
  animated: true,
  animation: 'pulse',
  display: 'inline-block'
})

// Size classes
const sizeClasses = {
  xs: 'h-2',
  sm: 'h-3',
  md: 'h-4',
  lg: 'h-6',
  xl: 'h-8'
}

// Variant classes
const variantClasses = {
  text: 'w-full',
  circular: 'rounded-full aspect-square',
  rectangular: 'rounded-md',
  button: 'h-10 w-20 rounded-md',
  avatar: 'h-10 w-10 rounded-full',
  card: 'w-full h-32 rounded-lg',
  input: 'h-10 w-full rounded-md'
}

// Display classes
const displayClasses = {
  inline: 'inline',
  'inline-block': 'inline-block',
  block: 'block'
}

// Animation classes
const animationClasses = {
  pulse: 'animate-pulse',
  wave: 'animate-wave',
  none: ''
}

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants: [],
  defaultVariant: 'default',
  defaultSize: 'md',
  sizeClasses: []
})

// Computed classes
const computedClasses = computed(() => {
  const base = 'bg-muted overflow-hidden'
  const size = sizeClasses[props.size]
  const variant = variantClasses[props.variant]
  const display = displayClasses[props.display]
  const animation = props.animated ? animationClasses[props.animation] : ''
  const custom = props.class || ''

  return [base, size, variant, display, animation, custom].filter(Boolean).join(' ').trim()
})

// Computed styles
const computedStyles = computed(() => {
  const styles: Record<string, string> = {}

  // Handle width
  if (props.width !== undefined) {
    const widthValue = typeof props.width === 'number' ? `${Math.abs(props.width)}px` : props.width
    styles.width = widthValue
  }

  // Handle height
  if (props.height !== undefined) {
    const heightValue = typeof props.height === 'number' ? `${Math.abs(props.height)}px` : props.height
    styles.height = heightValue
  }

  return styles
})

// Accessible label
const ariaLabel = computed(() => {
  return props.ariaLabel || 'Loading content...'
})
</script>

<template>
  <div
    :id="id"
    :class="classes"
    :style="computedStyles"
    role="status"
    aria-busy="true"
    :aria-label="ariaLabel"
  />
</template>

<style scoped>
/* Custom wave animation */
@keyframes wave {
  0% {
    transform: translateX(-100%);
  }
  50% {
    /* Adding a subtle opacity variation */
    opacity: 0.8;
  }
  100% {
    transform: translateX(100%);
  }
}

.animate-wave {
  position: relative;
  overflow: hidden;
}

.animate-wave::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    90deg,
    transparent,
    hsl(var(--muted-foreground) / 0.2),
    transparent
  );
  animation: wave 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

/* Smooth transitions for when skeleton is replaced with content */
.nui-skeleton {
  transition: opacity 0.3s ease-in-out;
}

/* Focus styles for accessibility */
.nui-skeleton:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Dark mode adjustments */
@media (prefers-color-scheme: dark) {
  .animate-wave::after {
    background: linear-gradient(
      90deg,
      transparent,
      hsl(var(--muted-foreground) / 0.3),
      transparent
    );
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .nui-skeleton {
    background-color: hsl(var(--border));
    border: 1px solid hsl(var(--foreground));
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .animate-pulse,
  .animate-wave {
    animation: none;
    opacity: 0.7;
  }
}

/* Print styles */
@media print {
  .nui-skeleton {
    background-color: hsl(var(--border)) !important;
    animation: none !important;
  }
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .nui-skeleton[data-variant="card"] {
    height: 6rem;
  }

  .nui-skeleton[data-variant="button"] {
    width: 4rem;
  }
}

/* Custom CSS variable support for theming */
.nui-skeleton {
  --skeleton-bg: hsl(var(--muted));
  --skeleton-opacity: 0.7;
  background-color: color-mix(in srgb, var(--skeleton-bg) var(--skeleton-opacity), transparent);
}
</style>
