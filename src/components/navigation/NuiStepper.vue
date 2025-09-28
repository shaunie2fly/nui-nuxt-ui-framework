<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface StepItem {
  /** Step identifier */
  id: string | number
  /** Step title */
  title: string
  /** Step description */
  description?: string
  /** Step icon */
  icon?: string
  /** Whether step is completed */
  completed?: boolean
  /** Whether step is optional */
  optional?: boolean
  /** Step error message */
  error?: string
  /** Custom title slot content */
  titleSlot?: any
  /** Custom description slot content */
  descriptionSlot?: any
  /** Custom icon slot content */
  iconSlot?: any
}

export interface StepperProps extends BaseComponentProps {
  /** Step items */
  items: StepItem[]
  /** Currently active step id */
  modelValue?: string | number
  /** Step orientation */
  orientation?: 'horizontal' | 'vertical'
  /** Stepper variant */
  variant?: 'default' | 'dots' | 'numbers' | 'simple'
  /** Stepper size */
  size?: 'sm' | 'md' | 'lg'
  /** Whether steps are clickable */
  clickable?: boolean
  /** Whether to show step labels */
  showLabels?: boolean
  /** Whether to show step descriptions */
  showDescriptions?: boolean
  /** Whether to show step icons */
  showIcons?: boolean
  /** Whether to show progress line */
  showProgress?: boolean
  /** Whether to show step numbers */
  showNumbers?: boolean
  /** Whether to use linear progression */
  linear?: boolean
  /** Whether to animate transitions */
  animated?: boolean
  /** Whether to align steps */
  align?: 'start' | 'center' | 'end'
  /** Accessible label */
  ariaLabel?: string
}

const props = withDefaults(defineProps<StepperProps>(), {
  orientation: 'horizontal',
  variant: 'default',
  size: 'md',
  clickable: true,
  showLabels: true,
  showDescriptions: true,
  showIcons: true,
  showProgress: true,
  showNumbers: true,
  linear: true,
  animated: true,
  align: 'center',
  ariaLabel: 'Step navigation'
})

const emit = defineEmits<{
  'update:modelValue': [stepId: string | number]
  'step-change': [step: StepItem, index: number]
  'step-click': [step: StepItem, index: number, event: Event]
  'step-complete': [step: StepItem, index: number]
}>()

// Reactive state
const activeStepId = ref(props.modelValue || props.items[0]?.id)

// Component variants
const variants = [
  createVariant(
    'default',
    'Default stepper with icons and progress lines',
    ''
  ),
  createVariant(
    'dots',
    'Dot-style stepper with minimal appearance',
    ''
  ),
  createVariant(
    'numbers',
    'Number-style stepper without icons',
    ''
  ),
  createVariant(
    'simple',
    'Simple text-based stepper',
    ''
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    sm: 'text-sm space-y-1',
    md: 'text-base space-y-2',
    lg: 'text-lg space-y-3'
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
  const base = classes.value
  const sizeClass = sizeClasses[props.size]

  const orientationClasses = {
    horizontal: 'flex flex-row items-center justify-center space-x-4',
    vertical: 'flex flex-col items-start space-y-4'
  }

  const alignmentClasses = {
    start: props.orientation === 'horizontal' ? 'justify-start' : 'items-start',
    center: props.orientation === 'horizontal' ? 'justify-center' : 'items-center',
    end: props.orientation === 'horizontal' ? 'justify-end' : 'items-end'
  }

  return `${base} ${orientationClasses[props.orientation]} ${alignmentClasses[props.align]} ${sizeClass}`.trim()
})

const stepClasses = computed((step: StepItem, index: number) => {
  const base = 'relative flex items-center'

  const isActive = activeStepId.value === step.id
  const isCompleted = step.completed || getStepStatus(step, index) === 'completed'
  const isError = step.error
  const isClickable = props.clickable && (!props.linear || isCompleted || isActive)

  return `${base} ${isClickable ? 'cursor-pointer' : ''}`.trim()
})

const stepConnectorClasses = computed((index: number) => {
  const base = 'flex-1 transition-all duration-300'

  const orientationClasses = {
    horizontal: 'h-0.5',
    vertical: 'w-0.5'
  }

  const isCompleted = getStepStatus(props.items[index], index) === 'completed'
  const isActive = activeStepId.value === props.items[index + 1]?.id

  const statusClasses = isCompleted
    ? 'bg-primary'
    : isActive
      ? 'bg-primary/50'
      : 'bg-muted'

  return `${base} ${orientationClasses[props.orientation]} ${statusClasses}`.trim()
})

const stepIndicatorClasses = computed((step: StepItem, index: number) => {
  const base = 'flex items-center justify-center rounded-full transition-all duration-300 flex-shrink-0'

  const isActive = activeStepId.value === step.id
  const isCompleted = step.completed || getStepStatus(step, index) === 'completed'
  const isError = step.error

  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base'
  }

  const statusClasses = isActive
    ? 'bg-primary text-primary-foreground'
    : isCompleted
      ? 'bg-primary text-primary-foreground'
      : isError
        ? 'bg-destructive text-destructive-foreground'
        : 'bg-muted text-muted-foreground'

  return `${base} ${sizeClasses[props.size]} ${statusClasses}`.trim()
})

const stepContentClasses = computed(() => {
  const base = 'flex-1 min-w-0'

  const orientationClasses = {
    horizontal: props.orientation === 'horizontal' ? 'ml-3' : 'mt-3',
    vertical: 'mt-3'
  }

  return `${base} ${orientationClasses[props.orientation]}`.trim()
})

const stepTitleClasses = computed((step: StepItem, index: number) => {
  const base = 'font-medium truncate'

  const isActive = activeStepId.value === step.id
  const isCompleted = step.completed || getStepStatus(step, index) === 'completed'
  const isError = step.error

  const statusClasses = isActive
    ? 'text-primary'
    : isCompleted
      ? 'text-foreground'
      : isError
        ? 'text-destructive'
        : 'text-muted-foreground'

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]} ${statusClasses}`.trim()
})

const stepDescriptionClasses = computed(() => {
  const base = 'text-sm text-muted-foreground truncate'

  return base
})

const stepNumberClasses = computed(() => {
  const base = 'font-bold'

  return base
})

const stepIconClasses = computed(() => {
  const base = ''

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const stepErrorClasses = computed(() => {
  const base = 'text-xs text-destructive mt-1'

  return base
})

// Helper methods
const getStepStatus = (step: StepItem, index: number) => {
  const activeIndex = props.items.findIndex(item => item.id === activeStepId.value)

  if (index < activeIndex) return 'completed'
  if (index === activeIndex) return 'active'
  return 'pending'
}

const canNavigateToStep = (step: StepItem, index: number) => {
  if (!props.clickable) return false
  if (!props.linear) return true

  const activeIndex = props.items.findIndex(item => item.id === activeStepId.value)
  return index <= activeIndex + 1
}

// Event handlers
const handleStepClick = (step: StepItem, index: number, event: Event) => {
  if (!canNavigateToStep(step, index)) return

  activeStepId.value = step.id
  emit('update:modelValue', step.id)
  emit('step-change', step, index)
  emit('step-click', step, index, event)
}

const getActiveStep = () => {
  return props.items.find(item => item.id === activeStepId.value)
}

// Watch for modelValue changes
watch(() => props.modelValue, (newId) => {
  if (newId !== undefined && newId !== activeStepId.value) {
    activeStepId.value = newId
  }
})

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'navigation',
  ariaLabel: props.ariaLabel
})

// Generate ID if not provided
const stepperId = computed(() => props.id || generateId('stepper'))
</script>

<template>
  <div :id="stepperId" :class="containerClasses" v-bind="$attrs">
    <template v-for="(step, index) in items" :key="step.id">
      <!-- Step item -->
      <div :class="stepClasses(step, index)" @click="handleStepClick(step, index, $event)">
        <!-- Step indicator -->
        <div
          :class="stepIndicatorClasses(step, index)"
          :aria-current="activeStepId === step.id ? 'step' : undefined"
          :aria-disabled="!canNavigateToStep(step, index)"
        >
          <!-- Step number or icon -->
          <span v-if="variant === 'numbers' || (showNumbers && !step.icon)" :class="stepNumberClasses">
            {{ index + 1 }}
          </span>

          <!-- Step icon -->
          <span v-else-if="showIcons && step.icon" :class="stepIconClasses">
            <slot
:name="`icon-${step.id}`"
:step="step"
:index="index"
:is-active="activeStepId === step.id">
              {{ step.icon }}
            </slot>
          </span>

          <!-- Completion checkmark -->
          <span v-else-if="getStepStatus(step, index) === 'completed'" :class="stepIconClasses">
            
          </span>

          <!-- Default number -->
          <span v-else :class="stepNumberClasses">
            {{ index + 1 }}
          </span>
        </div>

        <!-- Step content -->
        <div v-if="showLabels" :class="stepContentClasses">
          <!-- Step title -->
          <div :class="stepTitleClasses(step, index)">
            <slot
:name="`title-${step.id}`"
:step="step"
:index="index"
:is-active="activeStepId === step.id">
              {{ step.title }}
            </slot>

            <!-- Optional indicator -->
            <span v-if="step.optional" class="text-xs text-muted-foreground ml-2">
              (Optional)
            </span>
          </div>

          <!-- Step description -->
          <div v-if="showDescriptions && step.description" :class="stepDescriptionClasses">
            <slot :name="`description-${step.id}`" :step="step" :index="index">
              {{ step.description }}
            </slot>
          </div>

          <!-- Step error -->
          <div v-if="step.error" :class="stepErrorClasses">
            {{ step.error }}
          </div>
        </div>
      </div>

      <!-- Step connector -->
      <div
        v-if="index < items.length - 1 && showProgress"
        :class="stepConnectorClasses(index)"
        aria-hidden="true"
      />
    </template>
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
  .bg-primary {
    background-color: currentColor !important;
    opacity: 0.1;
  }

  .text-primary {
    color: currentColor !important;
  }

  .text-muted-foreground {
    color: currentColor !important;
    opacity: 0.6;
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
  .bg-muted {
    background-color: hsl(var(--muted) / 0.5) !important;
    border: 1px solid currentColor;
  }

  .bg-primary {
    background-color: hsl(var(--primary) / 0.3) !important;
    border: 1px solid currentColor;
  }

  .text-muted-foreground {
    color: hsl(var(--foreground)) !important;
    opacity: 0.7;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }
}

/* RTL support */
[dir="rtl"] .flex-row {
  flex-direction: row-reverse;
}

[dir="rtl"] .flex-col {
  flex-direction: column-reverse;
}

[dir="rtl"] .space-x-4 > * + * {
  margin-left: 0;
  margin-right: 1rem;
}

[dir="rtl"] .space-y-4 > * + * {
  margin-top: 0;
  margin-bottom: 1rem;
}

[dir="rtl"] .ml-3 {
  margin-left: 0;
  margin-right: 0.75rem;
}

[dir="rtl"] .mt-3 {
  margin-top: 0;
  margin-bottom: 0.75rem;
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

[dir="rtl"] .text-left {
  text-align: right;
}

[dir="rtl"] .text-right {
  text-align: left;
}

/* Mobile optimization */
@media (max-width: 640px) {
  .flex-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .space-x-4 > * + * {
    margin-left: 0;
    margin-top: 1rem;
  }

  .ml-3 {
    margin-left: 0;
    margin-top: 0.5rem;
  }
}
</style>
