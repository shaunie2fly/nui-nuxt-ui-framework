<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant } from '@/composables/useComponentVariants'
import type { BaseComponentProps } from '@/types'

export interface AlertProps extends BaseComponentProps {
  /** Alert title */
  title?: string
  /** Alert variant */
  variant?: 'default' | 'info' | 'success' | 'warning' | 'error' | 'destructive'
  /** Whether to show icon */
  showIcon?: boolean
  /** Whether alert can be dismissed */
  dismissible?: boolean
  /** Custom close button aria label */
  closeButtonAriaLabel?: string
}

const props = withDefaults(defineProps<AlertProps>(), {
  variant: 'default',
  showIcon: true,
  dismissible: false,
  closeButtonAriaLabel: 'Close alert'
})

const emit = defineEmits<{
  close: []
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Default alert style',
    'bg-background text-foreground border'
  ),
  createVariant(
    'info',
    'Information alert style',
    'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-800'
  ),
  createVariant(
    'success',
    'Success alert style',
    'bg-green-50 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800'
  ),
  createVariant(
    'warning',
    'Warning alert style',
    'bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-950 dark:text-yellow-200 dark:border-yellow-800'
  ),
  createVariant(
    'error',
    'Error alert style',
    'bg-red-50 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-200 dark:border-red-800'
  ),
  createVariant(
    'destructive',
    'Destructive alert style',
    'bg-destructive/15 text-destructive border-destructive/20'
  )
]

// Icon mapping for variants
const iconMap = {
  default: 'AlertCircleIcon',
  info: 'InfoIcon',
  success: 'CheckCircleIcon',
  warning: 'AlertTriangleIcon',
  error: 'XCircleIcon',
  destructive: 'XCircleIcon'
}

// Simple icon components
const AlertCircleIcon = {
  template: '<svg fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>'
}

const InfoIcon = {
  template: '<svg fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>'
}

const CheckCircleIcon = {
  template: '<svg fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>'
}

const AlertTriangleIcon = {
  template: '<svg fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>'
}

const XCircleIcon = {
  template: '<svg fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>'
}

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default',
  defaultSize: 'md',
  sizeClasses: []
})

// Current icon based on variant
const currentIcon = computed(() => {
  return {
    default: AlertCircleIcon,
    info: InfoIcon,
    success: CheckCircleIcon,
    warning: AlertTriangleIcon,
    error: XCircleIcon,
    destructive: XCircleIcon
  }[props.variant]
})

// Computed classes
const iconClasses = computed(() => {
  const iconColors = {
    default: 'text-muted-foreground',
    info: 'text-blue-600 dark:text-blue-400',
    success: 'text-green-600 dark:text-green-400',
    warning: 'text-yellow-600 dark:text-yellow-400',
    error: 'text-red-600 dark:text-red-400',
    destructive: 'text-destructive'
  }

  return `flex-shrink-0 ${iconColors[props.variant]}`
})

const titleClasses = computed(() => {
  const titleColors = {
    default: 'text-foreground',
    info: 'text-blue-800 dark:text-blue-200',
    success: 'text-green-800 dark:text-green-200',
    warning: 'text-yellow-800 dark:text-yellow-200',
    error: 'text-red-800 dark:text-red-200',
    destructive: 'text-destructive'
  }

  return `font-medium ${titleColors[props.variant]}`
})

const contentClasses = computed(() => {
  const contentColors = {
    default: 'text-foreground',
    info: 'text-blue-700 dark:text-blue-300',
    success: 'text-green-700 dark:text-green-300',
    warning: 'text-yellow-700 dark:text-yellow-300',
    error: 'text-red-700 dark:text-red-300',
    destructive: 'text-destructive'
  }

  return `text-sm ${contentColors[props.variant]}`
})

const actionClasses = computed(() => {
  return 'ml-4 flex-shrink-0'
})

const closeButtonClasses = computed(() => {
  const buttonColors = {
    default: 'text-muted-foreground hover:text-foreground',
    info: 'text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200',
    success: 'text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-200',
    warning: 'text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-200',
    error: 'text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200',
    destructive: 'text-destructive hover:text-destructive/80'
  }

  return `rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${buttonColors[props.variant]}`
})

// Event handlers
const handleClose = () => {
  emit('close')
}
</script>

<template>
  <div
    :id="id"
    :class="classes"
    role="alert"
    aria-live="polite"
  >
    <!-- Alert Icon -->
    <div v-if="showIcon" :class="iconClasses">
      <slot name="icon">
        <component :is="currentIcon" class="h-4 w-4" />
      </slot>
    </div>

    <!-- Alert Content -->
    <div class="flex-1 space-y-1">
      <!-- Alert Title -->
      <h4 v-if="title" :class="titleClasses">
        {{ title }}
      </h4>

      <!-- Alert Message -->
      <div :class="contentClasses">
        <slot />
      </div>
    </div>

    <!-- Alert Action -->
    <div v-if="$slots.action" :class="actionClasses">
      <slot name="action" />
    </div>

    <!-- Close Button -->
    <button
      v-if="dismissible"
      type="button"
      :class="closeButtonClasses"
      :aria-label="closeButtonAriaLabel"
      @click="handleClose"
    >
      <svg
class="h-4 w-4"
fill="none"
stroke="currentColor"
viewBox="0 0 24 24">
        <path
stroke-linecap="round"
stroke-linejoin="round"
stroke-width="2"
d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
/* Alert transitions */
.nui-alert {
  transition: all 0.2s ease-in-out;
}

/* Icon animations */
.nui-alert-icon {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Close button hover effects */
.close-button:hover {
  transform: scale(1.1);
}

/* Focus styles */
.nui-alert:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .nui-alert {
    flex-direction: column;
    align-items: flex-start;
  }

  .nui-alert-icon {
    margin-bottom: 0.5rem;
  }

  .action-slot {
    margin-left: 0;
    margin-top: 0.5rem;
    width: 100%;
  }

  .close-button {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
  }
}
</style>
