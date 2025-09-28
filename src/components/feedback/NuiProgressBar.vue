<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface ProgressBarProps extends BaseComponentProps {
  /** Current progress value (0-100) */
  value?: number
  /** Whether progress is indeterminate */
  indeterminate?: boolean
  /** Progress bar variant */
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** Progress bar shape */
  shape?: 'rounded' | 'square'
  /** Whether to show label */
  showLabel?: boolean
  /** Whether to show percentage */
  showPercentage?: boolean
  /** Whether to animate progress */
  animated?: boolean
  /** Whether progress is striped */
  striped?: boolean
  /** Progress bar orientation */
  orientation?: 'horizontal' | 'vertical'
  /** Custom label text */
  label?: string
  /** Whether to use transitions */
  transition?: boolean
  /** Animation duration in milliseconds */
  animationDuration?: number
  /** Whether progress is reversed */
  reversed?: boolean
  /** Custom progress slot */
  progressSlot?: any
  /** Custom label slot */
  labelSlot?: any
}

const props = withDefaults(defineProps<ProgressBarProps>(), {
  value: 0,
  indeterminate: false,
  variant: 'default',
  size: 'md',
  shape: 'rounded',
  showLabel: true,
  showPercentage: true,
  animated: true,
  striped: false,
  orientation: 'horizontal',
  transition: true,
  animationDuration: 300,
  reversed: false
})

const emit = defineEmits<{
  'update:value': [value: number]
  'complete': []
  'change': [value: number]
}>()

// Reactive state
const internalValue = ref(props.value)
const isComplete = ref(false)
const animationFrame = ref<number | null>(null)

// Component variants
const variants = [
  createVariant(
    'default',
    'Default progress bar style',
    ''
  ),
  createVariant(
    'success',
    'Success progress bar style',
    ''
  ),
  createVariant(
    'warning',
    'Warning progress bar style',
    ''
  ),
  createVariant(
    'error',
    'Error progress bar style',
    ''
  ),
  createVariant(
    'info',
    'Info progress bar style',
    ''
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    xs: { container: 'h-1', bar: 'h-1' },
    sm: { container: 'h-2', bar: 'h-2' },
    md: { container: 'h-3', bar: 'h-3' },
    lg: { container: 'h-4', bar: 'h-4' }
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
  const base = 'relative overflow-hidden bg-muted'
  const sizeClass = props.orientation === 'horizontal' ? sizeClasses[props.size].container : 'w-full'
  const shapeClasses = {
    rounded: 'rounded-full',
    square: 'rounded-none'
  }
  const orientationClasses = {
    horizontal: 'w-full',
    vertical: 'h-full w-3'
  }

  return `${base} ${sizeClass} ${shapeClasses[props.shape]} ${orientationClasses[props.orientation]} ${classes.value}`.trim()
})

const progressClasses = computed(() => {
  const base = 'absolute top-0 left-0 h-full transition-all duration-300 ease-out'

  const variantClasses = {
    default: 'bg-primary',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
    info: 'bg-blue-500'
  }

  const animationClasses = props.animated && !props.indeterminate ? 'animate-pulse' : ''
  const stripeClasses = props.striped ? 'bg-stripes' : ''
  const transitionClass = props.transition ? 'transition-all' : ''

  // Calculate width/height based on orientation
  const dimension = props.orientation === 'horizontal'
    ? `width: ${internalValue.value}%`
    : `height: ${internalValue.value}%`

  // Handle indeterminate state
  if (props.indeterminate) {
    return `${base} ${variantClasses[props.variant]} ${animationClasses} ${stripeClasses} ${transitionClass} animate-indeterminate`.trim()
  }

  // Handle reversed direction
  const reversedClass = props.reversed ? 'right-0 left-auto' : ''

  return `${base} ${variantClasses[props.variant]} ${animationClasses} ${stripeClasses} ${transitionClass} ${reversedClass}`.trim()
})

const labelContainerClasses = computed(() => {
  const base = 'flex items-center justify-between text-sm text-muted-foreground'
  const orientationClasses = {
    horizontal: 'mt-2',
    vertical: 'mb-2'
  }

  return `${base} ${orientationClasses[props.orientation]}`.trim()
})

const percentageClasses = computed(() => {
  const base = 'font-medium text-foreground'

  return base
})

// Helper methods
const clampValue = (value: number) => {
  return Math.max(0, Math.min(100, value))
}

const updateValue = (newValue: number) => {
  const clampedValue = clampValue(newValue)

  if (clampedValue !== internalValue.value) {
    internalValue.value = clampedValue
    emit('update:value', clampedValue)
    emit('change', clampedValue)

    // Check if progress is complete
    if (clampedValue >= 100 && !isComplete.value) {
      isComplete.value = true
      emit('complete')
    } else if (clampedValue < 100) {
      isComplete.value = false
    }
  }
}

const animateToValue = (targetValue: number) => {
  if (animationFrame.value) {
    cancelAnimationFrame(animationFrame.value)
  }

  const startValue = internalValue.value
  const startTime = performance.now()
  const duration = props.animationDuration

  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)

    // Easing function (ease-out)
    const easeProgress = 1 - Math.pow(1 - progress, 3)
    const currentValue = startValue + (targetValue - startValue) * easeProgress

    updateValue(currentValue)

    if (progress < 1) {
      animationFrame.value = requestAnimationFrame(animate)
    }
  }

  animationFrame.value = requestAnimationFrame(animate)
}

// Watch for external value changes
watch(() => props.value, (newValue) => {
  const clampedValue = clampValue(newValue)

  if (props.animated && props.transition) {
    animateToValue(clampedValue)
  } else {
    updateValue(clampedValue)
  }
}, { immediate: true })

// Lifecycle hooks
onMounted(() => {
  // Initialize value
  updateValue(props.value)
})

onUnmounted(() => {
  if (animationFrame.value) {
    cancelAnimationFrame(animationFrame.value)
  }
})

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'progressbar'
})

// Generate ID if not provided
const progressBarId = computed(() => props.id || generateId('progress-bar'))

// Computed accessibility attributes
const accessibilityAttributes = computed(() => ({
  ...ariaAttributes.value,
  'aria-valuenow': props.indeterminate ? undefined : internalValue.value,
  'aria-valuemin': 0,
  'aria-valuemax': 100,
  'aria-valuetext': props.indeterminate ? 'Loading...' : undefined
}))
</script>

<template>
  <div class="w-full">
    <!-- Progress bar container -->
    <div
      :id="progressBarId"
      :class="containerClasses"
      v-bind="{ ...$attrs, ...accessibilityAttributes }"
    >
      <!-- Progress bar fill -->
      <div
        :class="progressClasses"
        :style="!indeterminate ? (orientation === 'horizontal' ? `width: ${internalValue}%` : `height: ${internalValue}%`) : undefined"
      >
        <slot name="progress" :value="internalValue" :is-complete="isComplete">
          <!-- Custom progress content -->
        </slot>
      </div>
    </div>

    <!-- Label and percentage -->
    <div v-if="showLabel || showPercentage" :class="labelContainerClasses">
      <!-- Label -->
      <div v-if="showLabel && label">
        <slot name="label" :value="internalValue" :is-complete="isComplete">
          {{ label }}
        </slot>
      </div>

      <!-- Percentage -->
      <div v-if="showPercentage" :class="percentageClasses">
        {{ indeterminate ? '...' : Math.round(internalValue) }}%
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Indeterminate animation */
@keyframes indeterminate {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.animate-indeterminate {
  animation: indeterminate 1.5s ease-in-out infinite;
}

/* Striped pattern */
.bg-stripes {
  background-image: repeating-linear-gradient(
    45deg,
    transparent,
    transparent 10px,
    rgba(255, 255, 255, 0.1) 10px,
    rgba(255, 255, 255, 0.1) 20px
  );
}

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
  .bg-green-500,
  .bg-yellow-500,
  .bg-red-500,
  .bg-blue-500 {
    background-color: currentColor !important;
    opacity: 0.3;
  }

  .transition-all {
    transition: none !important;
  }

  .animate-pulse {
    animation: none !important;
  }

  .animate-indeterminate {
    animation: none !important;
    transform: translateX(0) !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .bg-muted {
    background-color: hsl(var(--muted) / 0.5) !important;
    border: 1px solid currentColor;
  }

  .bg-primary {
    background-color: hsl(var(--primary) / 0.3) !important;
    border: 1px solid currentColor;
  }

  .bg-green-500,
  .bg-yellow-500,
  .bg-red-500,
  .bg-blue-500 {
    opacity: 0.8 !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }

  .animate-pulse {
    animation: none !important;
  }

  .animate-indeterminate {
    animation: none !important;
  }
}

/* RTL support */
[dir="rtl"] .left-0 {
  left: auto;
  right: 0;
}

[dir="rtl"] .right-0 {
  right: auto;
  left: 0;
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
</style>
