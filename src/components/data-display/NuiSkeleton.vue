<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface SkeletonProps extends BaseComponentProps {
  /** Skeleton type */
  type?: 'text' | 'circular' | 'rectangular' | 'rounded' | 'paragraph' | 'avatar' | 'button' | 'card' | 'table' | 'chart'
  /** Animation type */
  animation?: 'pulse' | 'wave' | 'none'
  /** Width of skeleton */
  width?: string | number
  /** Height of skeleton */
  height?: string | number
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /** Number of lines (for paragraph type) */
  lines?: number
  /** Whether to show shimmer effect */
  shimmer?: boolean
  /** Shimmer direction */
  shimmerDirection?: 'left' | 'right' | 'top' | 'bottom'
  /** Background color variant */
  variant?: 'default' | 'light' | 'dark'
  /** Border radius */
  radius?: string | number
  /** Whether skeleton is loading */
  loading?: boolean
  /** Custom loading slot content */
  loadingSlot?: any
  /** Custom content slot (shown when not loading) */
  default?: any
}

const props = withDefaults(defineProps<SkeletonProps>(), {
  type: 'text',
  animation: 'pulse',
  size: 'md',
  lines: 3,
  shimmer: true,
  shimmerDirection: 'right',
  variant: 'default',
  loading: true,
  radius: '4px'
})

const emit = defineEmits<{
  'loading-change': [loading: boolean]
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Default skeleton style',
    'bg-muted'
  ),
  createVariant(
    'light',
    'Light skeleton style',
    'bg-muted/50'
  ),
  createVariant(
    'dark',
    'Dark skeleton style',
    'bg-muted/80'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    xs: { width: '2rem', height: '0.75rem', fontSize: '0.75rem' },
    sm: { width: '4rem', height: '1rem', fontSize: '0.875rem' },
    md: { width: '8rem', height: '1.25rem', fontSize: '1rem' },
    lg: { width: '12rem', height: '1.5rem', fontSize: '1.125rem' },
    xl: { width: '16rem', height: '2rem', fontSize: '1.25rem' }
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed classes
const skeletonClasses = computed(() => {
  const base = classes.value
  const sizeClass = sizeClasses[props.size]

  const typeClasses = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-none',
    rounded: 'rounded-lg',
    paragraph: 'space-y-2',
    avatar: 'rounded-full',
    button: 'rounded-md',
    card: 'rounded-xl',
    table: 'rounded-none',
    chart: 'rounded-lg'
  }

  const animationClasses = {
    pulse: props.loading ? 'animate-pulse' : '',
    wave: props.loading ? 'animate-wave' : '',
    none: ''
  }

  const widthClass = props.width ? `w-[${props.width}]` : sizeClass.width
  const heightClass = props.height ? `h-[${props.height}]` : sizeClass.height
  const radiusClass = props.radius ? `rounded-[${props.radius}]` : ''

  return `${base} ${typeClasses[props.type]} ${animationClasses[props.animation]} ${widthClass} ${heightClass} ${radiusClass}`.trim()
})

const lineClasses = computed(() => {
  const base = 'bg-muted rounded'

  const sizeClasses = {
    xs: 'h-2',
    sm: 'h-2.5',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-5'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const shimmerClasses = computed(() => {
  const base = 'absolute inset-0'

  const directionClasses = {
    left: 'animate-shimmer-left',
    right: 'animate-shimmer-right',
    top: 'animate-shimmer-top',
    bottom: 'animate-shimmer-bottom'
  }

  return `${base} ${directionClasses[props.shimmerDirection]}`.trim()
})

const shimmerGradientClasses = computed(() => {
  const base = 'absolute inset-0 bg-gradient-to-r'

  const gradientClasses = {
    left: 'from-transparent via-background to-transparent',
    right: 'from-transparent via-background to-transparent',
    top: 'from-transparent via-background/50 to-transparent',
    bottom: 'from-transparent via-background/50 to-transparent'
  }

  return `${base} ${gradientClasses[props.shimmerDirection]}`.trim()
})

// Generate paragraph lines
const paragraphLines = computed(() => {
  const lines = []
  for (let i = 0; i < props.lines; i++) {
    // Last line should be shorter
    const width = i === props.lines - 1 ? 'w-3/4' : 'w-full'
    lines.push(width)
  }
  return lines
})

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'status',
  ariaLabel: 'Loading content'
})

// Generate ID if not provided
const skeletonId = computed(() => props.id || generateId('skeleton'))
</script>

<template>
  <div :id="skeletonId" v-bind="$attrs">
    <!-- Loading state -->
    <div v-if="loading" :class="skeletonClasses">
      <!-- Shimmer effect -->
      <div v-if="shimmer" :class="shimmerClasses">
        <div :class="shimmerGradientClasses"></div>
      </div>

      <!-- Different skeleton types -->
      <template v-if="type === 'paragraph'">
        <div
v-for="(width, index) in paragraphLines"
:key="index"
:class="lineClasses"
:style="{ width }"></div>
      </template>

      <template v-else-if="type === 'table'">
        <div class="space-y-2">
          <!-- Table header -->
          <div class="flex gap-2">
            <div v-for="i in 4" :key="i" class="flex-1">
              <div :class="lineClasses"></div>
            </div>
          </div>
          <!-- Table rows -->
          <div v-for="i in 3" :key="i" class="flex gap-2">
            <div v-for="j in 4" :key="j" class="flex-1">
              <div :class="lineClasses" :style="{ height: '2.5rem' }"></div>
            </div>
          </div>
        </div>
      </template>

      <template v-else-if="type === 'chart'">
        <div class="flex items-end justify-between h-32">
          <div v-for="i in 8" :key="i" class="flex-1 mx-0.5">
            <div :class="lineClasses" :style="{ height: `${Math.random() * 80 + 20}%` }"></div>
          </div>
        </div>
      </template>

      <template v-else-if="type === 'card'">
        <div class="space-y-3">
          <!-- Card header -->
          <div :class="lineClasses" :style="{ width: '60%', height: '1.5rem' }"></div>
          <!-- Card content -->
          <div
v-for="i in 3"
:key="i"
:class="lineClasses"
:style="{ width: i === 3 ? '80%' : '100%' }"></div>
        </div>
      </template>

      <!-- Default skeleton shape -->
      <template v-else>
        <!-- Slot for custom loading content -->
        <slot name="loading">
          <div class="w-full h-full"></div>
        </slot>
      </template>
    </div>

    <!-- Content when not loading -->
    <div v-else>
      <slot>
        <!-- Default content slot -->
      </slot>
    </div>
  </div>
</template>

<style scoped>
/* Pulse animation */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Wave animation */
@keyframes wave {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.animate-wave {
  position: relative;
  overflow: hidden;
}

/* Shimmer animations */
@keyframes shimmer-left {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

@keyframes shimmer-right {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}

@keyframes shimmer-top {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(100%);
  }
}

@keyframes shimmer-bottom {
  0% {
    transform: translateY(100%);
  }
  100% {
    transform: translateY(-100%);
  }
}

.animate-shimmer-left,
.animate-shimmer-right,
.animate-shimmer-top,
.animate-shimmer-bottom {
  animation-duration: 1.5s;
  animation-iteration-count: infinite;
  animation-timing-function: ease-in-out;
}

.animate-shimmer-left {
  animation-name: shimmer-left;
}

.animate-shimmer-right {
  animation-name: shimmer-right;
}

.animate-shimmer-top {
  animation-name: shimmer-top;
}

.animate-shimmer-bottom {
  animation-name: shimmer-bottom;
}

/* Loading overlay for complex components */
.skeleton-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(2px);
  z-index: 10;
}

.dark .skeleton-overlay {
  background: rgba(0, 0, 0, 0.8);
}

/* Print styles */
@media print {
  .animate-pulse,
  .animate-wave,
  .animate-shimmer-left,
  .animate-shimmer-right,
  .animate-shimmer-top,
  .animate-shimmer-bottom {
    animation: none !important;
  }

  .bg-muted {
    background-color: hsl(var(--muted) / 0.3) !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .bg-muted {
    background-color: hsl(var(--border)) !important;
    border: 2px solid currentColor !important;
  }

  .bg-muted\/50 {
    background-color: hsl(var(--border) / 0.5) !important;
  }

  .bg-muted\/80 {
    background-color: hsl(var(--border) / 0.8) !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .animate-pulse,
  .animate-wave,
  .animate-shimmer-left,
  .animate-shimmer-right,
  .animate-shimmer-top,
  .animate-shimmer-bottom {
    animation: none !important;
  }

  .transition-colors {
    transition: none !important;
  }
}

/* RTL support */
[dir="rtl"] .flex {
  flex-direction: row-reverse;
}

[dir="rtl"] .flex-row {
  flex-direction: row-reverse;
}

[dir="rtl"] .gap-2,
[dir="rtl"] .gap-3,
[dir="rtl"] .gap-4 {
  gap: inherit;
}

[dir="rtl"] .mr-0\.5 {
  margin-right: 0;
  margin-left: 0.125rem;
}

[dir="rtl"] .ml-0\.5 {
  margin-left: 0;
  margin-right: 0.125rem;
}

/* Accessibility improvements */
.skeleton-container {
  position: relative;
  overflow: hidden;
}

.skeleton-content {
  visibility: hidden;
}

.skeleton-content.loaded {
  visibility: visible;
}

/* Focus states for interactive skeletons */
.skeleton-interactive {
  cursor: wait;
}

.skeleton-interactive:focus {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Loading state transitions */
.skeleton-enter-active,
.skeleton-leave-active {
  transition: opacity 0.3s ease-in-out;
}

.skeleton-enter-from,
.skeleton-leave-to {
  opacity: 0;
}
</style>
