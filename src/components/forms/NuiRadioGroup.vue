<script setup lang="ts">
import { computed, ref } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { FormComponentProps } from '@/types'

export interface RadioOption {
  /** Radio value */
  value: any
  /** Radio label */
  label: string
  /** Whether radio is disabled */
  disabled?: boolean
  /** Option description */
  description?: string
  /** Accessible label */
  ariaLabel?: string
}

export interface RadioGroupProps extends FormComponentProps {
  /** Radio options */
  options?: (RadioOption | string | number)[]
  /** Layout direction */
  direction?: 'horizontal' | 'vertical'
  /** Radio size */
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<RadioGroupProps>(), {
  options: [],
  direction: 'vertical',
  size: 'md'
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
  change: [event: Event]
  input: [event: Event]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

// Refs
const radioRefs = ref<HTMLInputElement[]>([])

// Generate IDs
const radioId = computed(() => props.id || generateId('radio'))
const labelId = computed(() => `${radioId.value}-label`)
const helpTextId = computed(() => `${radioId.value}-help`)
const errorId = computed(() => `${radioId.value}-error`)
const validationMessageId = computed(() => `${radioId.value}-validation`)
const ariaDescribedby = computed(() => {
  const ids = []
  if (props.helpText) ids.push(helpTextId.value)
  if (props.error) ids.push(errorId.value)
  if (props.validationMessage) ids.push(validationMessageId.value)
  return ids.length > 0 ? ids.join(' ') : undefined
})

// Normalize options
const normalizedOptions = computed(() => {
  return props.options.map(option => {
    if (typeof option === 'string' || typeof option === 'number') {
      return {
        value: option,
        label: option.toString()
      }
    }
    return option as RadioOption
  })
})

// Component variants
const variants = [
  createVariant(
    'default',
    'Default radio style',
    'border border-input bg-background text-foreground'
  ),
  createVariant(
    'filled',
    'Filled radio style',
    'border-2 border-transparent bg-muted text-muted-foreground'
  ),
  createVariant(
    'outline',
    'Outlined radio style',
    'border-2 border-input bg-background text-foreground'
  )
]

// Size classes
const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-4 w-4',
  lg: 'h-5 w-5'
}

const dotSizeClasses = {
  sm: 'h-2 w-2',
  md: 'h-2 w-2',
  lg: 'h-3 w-3'
}

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default',
  defaultSize: 'md',
  sizeClasses: []
})

// Computed classes
const wrapperClasses = computed(() => 'flex flex-col space-y-1.5')

const labelClasses = computed(() => {
  const base = 'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
  const errorClass = props.error || props.validationMessage ? 'text-destructive' : 'text-foreground'
  return `${base} ${errorClass}`
})

const groupClasses = computed(() => {
  const base = 'flex gap-4'
  const direction = props.direction === 'horizontal' ? 'flex-row' : 'flex-col'
  return `${base} ${direction}`
})

const radioWrapperClasses = computed(() => {
  const base = 'flex items-center space-x-2'
  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : ''
  return `${base} ${disabledClass}`
})

const hiddenInputClasses = computed(() => {
  return 'absolute opacity-0 pointer-events-none -z-10'
})

const visualClasses = (option: RadioOption) => {
  const base = `relative flex-shrink-0 rounded-full border cursor-pointer ${sizeClasses[props.size]} transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`

  // State-based classes
  const stateClasses = isChecked(option)
    ? 'bg-primary border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary'
    : 'bg-background border-input data-[state=unchecked]:bg-background data-[state=unchecked]:border-input'

  const disabledClasses = props.disabled || option.disabled
    ? 'opacity-50 cursor-not-allowed'
    : 'cursor-pointer'

  const errorClasses = props.error || props.validationMessage
    ? 'border-destructive'
    : ''

  return `${base} ${stateClasses} ${classes.value} ${disabledClasses} ${errorClasses}`.trim()
}

const dotClasses = (option: RadioOption) => {
  const base = `absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-all duration-200 ${dotSizeClasses[props.size]}`

  const stateClasses = isChecked(option)
    ? 'opacity-100 scale-100'
    : 'opacity-0 scale-50'

  return `${base} ${stateClasses}`.trim()
}

const radioLabelClasses = (option: RadioOption) => {
  const base = 'text-sm font-medium leading-none cursor-pointer select-none'
  const errorClass = props.error || props.validationMessage ? 'text-destructive' : 'text-foreground'
  const disabledClass = props.disabled || option.disabled
    ? 'cursor-not-allowed opacity-50'
    : 'cursor-pointer'

  return `${base} ${errorClass} ${disabledClass}`.trim()
}

const helpTextClasses = computed(() => 'text-xs text-muted-foreground')

const errorClasses = computed(() => 'text-xs text-destructive')

const validationMessageClasses = computed(() => 'text-xs text-destructive')

// Accessibility
const { generateId } = useAccessibility()

// Utility functions
const getOptionValue = (option: RadioOption) => option.value

const getOptionLabel = (option: RadioOption) => option.label

const isChecked = (option: RadioOption) => {
  return props.modelValue === option.value
}

// Event handlers
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
  emit('input', event)
}

const handleChange = (event: Event) => {
  emit('change', event)
}

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}

const handleKeydown = (event: KeyboardEvent) => {
  // Handle arrow key navigation
  if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
    event.preventDefault()
    navigateRadios(-1)
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
    event.preventDefault()
    navigateRadios(1)
  }

  emit('keydown', event)
}

const handleRadioClick = (option: RadioOption) => {
  if (props.disabled || option.disabled) return

  const value = getOptionValue(option)
  if (value !== props.modelValue) {
    emit('update:modelValue', value)
  }
}

const handleLabelClick = (option: RadioOption) => {
  if (props.disabled || option.disabled) return

  const value = getOptionValue(option)
  if (value !== props.modelValue) {
    emit('update:modelValue', value)
  }
}

// Keyboard navigation
const navigateRadios = (direction: number) => {
  const enabledOptions = normalizedOptions.value.filter(option => !props.disabled && !option.disabled)
  if (enabledOptions.length === 0) return

  const currentIndex = enabledOptions.findIndex(option => option.value === props.modelValue)
  let newIndex = currentIndex + direction

  if (newIndex < 0) {
    newIndex = enabledOptions.length - 1
  } else if (newIndex >= enabledOptions.length) {
    newIndex = 0
  }

  const newOption = enabledOptions[newIndex]
  emit('update:modelValue', newOption.value)

  // Focus the new radio
  nextTick(() => {
    const optionIndex = normalizedOptions.value.findIndex(option => option.value === newOption.value)
    const radioElement = radioRefs.value[optionIndex]
    if (radioElement) {
      radioElement.focus()
    }
  })
}

// Public methods
defineExpose({
  focus: (index = 0) => radioRefs.value[index]?.focus(),
  blur: () => radioRefs.value.forEach(radio => radio?.blur()),
  radios: radioRefs
})
</script>

<template>
  <div :class="wrapperClasses">
    <!-- Label -->
    <label
      v-if="label"
      :class="labelClasses"
    >
      {{ label }}
      <span v-if="required" class="text-destructive ml-1">*</span>
    </label>

    <!-- Radio group -->
    <div
      :class="groupClasses"
      role="radiogroup"
      :aria-labelledby="labelId"
      :aria-required="required"
      :aria-invalid="!!error || !!validationMessage"
      :aria-describedby="ariaDescribedby"
    >
      <div
        v-for="(option, index) in normalizedOptions"
        :key="getOptionValue(option)"
        :class="radioWrapperClasses"
      >
        <!-- Hidden input for form submission -->
        <input
          :id="`${radioId}-${index}`"
          ref="radioRefs"
          type="radio"
          :name="name"
          :value="getOptionValue(option)"
          :checked="isChecked(option)"
          :disabled="disabled || option.disabled"
          :class="hiddenInputClasses"
          @input="handleInput"
          @change="handleChange"
          @focus="handleFocus"
          @blur="handleBlur"
          @keydown="handleKeydown"
        />

        <!-- Visual radio -->
        <div
          :class="visualClasses(option)"
          :data-state="isChecked(option) ? 'checked' : 'unchecked'"
          :data-disabled="disabled || option.disabled"
          @click="handleRadioClick(option)"
        >
          <!-- Radio dot -->
          <div :class="dotClasses(option)" />
        </div>

        <!-- Radio label -->
        <label
          :for="`${radioId}-${index}`"
          :class="radioLabelClasses(option)"
          @click="handleLabelClick(option)"
        >
          {{ getOptionLabel(option) }}
        </label>
      </div>
    </div>

    <!-- Help text -->
    <p v-if="helpText && !error && !validationMessage" :id="helpTextId" :class="helpTextClasses">
      {{ helpText }}
    </p>

    <!-- Error message -->
    <p v-if="error" :id="errorId" :class="errorClasses">
      {{ error }}
    </p>

    <!-- Validation message -->
    <p v-if="validationMessage" :id="validationMessageId" :class="validationMessageClasses">
      {{ validationMessage }}
    </p>
  </div>
</template>

<style scoped>
/* Radio transitions */
.nui-radio-visual {
  transition: all 0.2s ease-in-out;
}

.nui-radio-visual:hover:not(:disabled) {
  transform: scale(1.1);
}

/* Dot transitions */
.nui-radio-dot {
  transition: all 0.2s ease-in-out;
}

/* Focus styles */
.nui-radio-visual:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Active state */
.nui-radio-visual:active:not(:disabled) {
  transform: scale(0.95);
}

/* Disabled state styling */
.nui-radio-wrapper:disabled .nui-radio-visual {
  cursor: not-allowed;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .nui-radio-visual {
    border-width: 2px;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .nui-radio-visual,
  .nui-radio-dot {
    transition: none;
  }
}

/* Print styles */
@media print {
  .nui-radio-visual {
    border: 1px solid currentColor;
    background-color: transparent !important;
  }

  .nui-radio-visual[data-state="checked"] {
    background-color: currentColor !important;
  }

  .nui-radio-dot {
    border: 1px solid currentColor;
    background-color: white !important;
  }
}

/* RTL support */
[dir="rtl"] .nui-radio-group {
  direction: rtl;
}

/* Group focus styles */
.nui-radio-group:focus-within {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
  border-radius: 0.375rem;
}
</style>
