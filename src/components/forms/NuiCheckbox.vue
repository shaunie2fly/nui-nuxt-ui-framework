<script setup lang="ts">
import { computed, ref, nextTick, watch } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { FormComponentProps } from '@/types'

export interface CheckboxProps extends FormComponentProps {
  /** Checkbox value for arrays */
  value?: any
  /** Whether checkbox is indeterminate */
  indeterminate?: boolean
  /** Description text */
  description?: string
  /** Additional checkbox styling */
  variant?: 'default' | 'filled' | 'outline'
  /** Checkbox size */
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<CheckboxProps>(), {
  indeterminate: false,
  variant: 'default',
  size: 'md'
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean | any[]]
  change: [event: Event]
  input: [event: Event]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

// Refs
const inputRef = ref<HTMLInputElement>()

// Generate IDs
const inputId = computed(() => props.id || generateId('checkbox'))
const descriptionId = computed(() => `${inputId.value}-description`)
const helpTextId = computed(() => `${inputId.value}-help`)
const errorId = computed(() => `${inputId.value}-error`)
const validationMessageId = computed(() => `${inputId.value}-validation`)
const ariaDescribedby = computed(() => {
  const ids = []
  if (props.description) ids.push(descriptionId.value)
  if (props.helpText) ids.push(helpTextId.value)
  if (props.error) ids.push(errorId.value)
  if (props.validationMessage) ids.push(validationMessageId.value)
  return ids.length > 0 ? ids.join(' ') : undefined
})

// Computed states
const isChecked = computed(() => {
  if (Array.isArray(props.modelValue)) {
    return props.modelValue.includes(props.value)
  }
  return !!props.modelValue
})

const checkboxState = computed(() => {
  if (props.indeterminate) return 'indeterminate'
  if (isChecked.value) return 'checked'
  return 'unchecked'
})

// Component variants
const variants = [
  createVariant(
    'default',
    'Default checkbox style',
    'border border-input bg-background text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
  ),
  createVariant(
    'filled',
    'Filled checkbox style',
    'border-2 border-transparent bg-muted text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
  ),
  createVariant(
    'outline',
    'Outlined checkbox style',
    'border-2 border-input bg-background text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
  )
]

// Size classes
const sizeClasses = {
  xs: 'h-3 w-3',
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5'
}

const checkmarkSizeClasses = {
  xs: 'h-2 w-2',
  sm: 'h-2.5 w-2.5',
  md: 'h-3 w-3',
  lg: 'h-4 w-4'
}

// Use component variants composable
const { classes, getElementClasses } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default',
  defaultSize: 'md',
  sizeClasses: []
})

// Computed classes
const wrapperClasses = computed(() => 'flex flex-col space-y-1')

const containerClasses = computed(() => {
  const base = 'flex items-start space-x-2'
  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : ''
  return `${base} ${disabledClass}`.trim()
})

const hiddenInputClasses = computed(() => {
  return 'absolute opacity-0 pointer-events-none -z-10'
})

const visualClasses = computed(() => {
  const base = `relative flex items-center justify-center rounded border ${sizeClasses[props.size]} transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`

  // State-based classes
  const stateClasses = {
    checked: 'bg-primary text-primary-foreground border-primary',
    unchecked: 'border-input bg-background hover:bg-muted',
    indeterminate: 'bg-primary text-primary-foreground border-primary'
  }

  const disabledClasses = props.disabled
    ? 'opacity-50 cursor-not-allowed'
    : 'cursor-pointer'

  const errorClasses = props.error || props.validationMessage
    ? 'border-destructive'
    : ''

  return `${base} ${stateClasses[checkboxState.value]} ${classes.value} ${disabledClasses} ${errorClasses}`.trim()
})

const checkmarkClasses = computed(() => {
  return `${checkmarkSizeClasses[props.size]} transition-all duration-200`
})

const labelClasses = computed(() => {
  const base = 'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
  const errorClass = props.error || props.validationMessage ? 'text-destructive' : 'text-foreground'
  const disabledClass = props.disabled ? 'cursor-not-allowed' : 'cursor-pointer select-none'
  return `${base} ${errorClass} ${disabledClass}`.trim()
})

const descriptionClasses = computed(() => 'text-xs text-muted-foreground mt-1')

const helpTextClasses = computed(() => 'text-xs text-muted-foreground mt-1')

const errorClasses = computed(() => 'text-xs text-destructive mt-1')

const validationMessageClasses = computed(() => 'text-xs text-destructive mt-1')

// Accessibility
const { generateId } = useAccessibility()

// Event handlers
const handleInput = (event: Event) => {
  if (props.disabled || props.readonly) return

  const target = event.target as HTMLInputElement
  let newValue: boolean | any[]

  if (Array.isArray(props.modelValue)) {
    if (target.checked) {
      newValue = [...props.modelValue, props.value]
    } else {
      newValue = props.modelValue.filter(item => item !== props.value)
    }
  } else {
    newValue = target.checked
  }

  emit('update:modelValue', newValue)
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
  if (props.disabled || props.readonly) return

  // Toggle on space or enter
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault()
    toggleCheckbox()
  }

  emit('keydown', event)
}

const handleVisualClick = () => {
  if (props.disabled || props.readonly) return
  toggleCheckbox()
}

const handleLabelClick = () => {
  if (props.disabled || props.readonly) return
  toggleCheckbox()
}

const toggleCheckbox = () => {
  if (!inputRef.value) return

  // Toggle the hidden input
  inputRef.value.checked = !inputRef.value.checked

  // Trigger change event
  const event = new Event('input', { bubbles: true })
  inputRef.value.dispatchEvent(event)
}

// Watch for indeterminate prop changes
watch(() => props.indeterminate, (newValue) => {
  if (inputRef.value) {
    inputRef.value.indeterminate = newValue
  }
}, { immediate: true })

// Public methods
defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
  toggle: toggleCheckbox,
  input: inputRef
})
</script>

<template>
  <div :class="wrapperClasses">
    <div :class="containerClasses">
      <!-- Hidden input for form submission -->
      <input
        :id="inputId"
        ref="inputRef"
        type="checkbox"
        :checked="isChecked"
        :value="value"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :name="name"
        :class="hiddenInputClasses"
        :aria-invalid="!!error || !!validationMessage"
        :aria-describedby="ariaDescribedby"
        @input="handleInput"
        @change="handleChange"
        @focus="handleFocus"
        @blur="handleBlur"
        @keydown="handleKeydown"
      />

      <!-- Visual checkbox -->
      <div
        :class="visualClasses"
        :data-state="checkboxState"
        @click="handleVisualClick"
      >
        <!-- Checkmark icon -->
        <svg
          v-if="isChecked && !indeterminate"
          :class="checkmarkClasses"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
stroke-linecap="round"
stroke-linejoin="round"
stroke-width="2"
d="M5 13l4 4L19 7" />
        </svg>

        <!-- Indeterminate icon -->
        <svg
          v-if="indeterminate"
          :class="checkmarkClasses"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
stroke-linecap="round"
stroke-linejoin="round"
stroke-width="2"
d="M5 12h14" />
        </svg>
      </div>

      <!-- Label -->
      <label
        v-if="label || $slots.default"
        :for="inputId"
        :class="labelClasses"
        @click="handleLabelClick"
      >
        <slot>{{ label }}</slot>
        <span v-if="required" class="text-destructive ml-1">*</span>
      </label>
    </div>

    <!-- Description text -->
    <p
      v-if="description && !error && !validationMessage"
      :id="descriptionId"
      :class="descriptionClasses"
    >
      {{ description }}
    </p>

    <!-- Help text -->
    <p
      v-if="helpText && !error && !validationMessage"
      :id="helpTextId"
      :class="helpTextClasses"
    >
      {{ helpText }}
    </p>

    <!-- Error message -->
    <p
      v-if="error"
      :id="errorId"
      :class="errorClasses"
    >
      {{ error }}
    </p>

    <!-- Validation message -->
    <p
      v-if="validationMessage"
      :id="validationMessageId"
      :class="validationMessageClasses"
    >
      {{ validationMessage }}
    </p>
  </div>
</template>

<style scoped>
/* Checkbox visual transitions */
.nui-checkbox-visual {
  transition: all 0.2s ease-in-out;
}

.nui-checkbox-visual:hover:not(:disabled) {
  transform: scale(1.05);
}

/* Checkmark animations */
.checkmark-icon {
  animation: checkIn 0.2s ease-in-out;
}

@keyframes checkIn {
  from {
    opacity: 0;
    transform: scale(0.8) rotate(-10deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

/* Indeterminate state specific styles */
.nui-checkbox-visual[data-state="indeterminate"] {
  background-color: hsl(var(--primary));
  border-color: hsl(var(--primary));
}

/* Focus styles */
.nui-checkbox-visual:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Disabled state styling */
.nui-checkbox-wrapper:disabled .nui-checkbox-visual {
  cursor: not-allowed;
  opacity: 0.5;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .nui-checkbox-visual {
    border-width: 2px;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .nui-checkbox-visual,
  .checkmark-icon {
    transition: none;
    animation: none;
  }
}

/* Print styles */
@media print {
  .nui-checkbox-visual {
    border: 1px solid currentColor;
  }

  .nui-checkbox-visual[data-state="checked"]::after,
  .nui-checkbox-visual[data-state="indeterminate"]::after {
    content: '';
    position: absolute;
    background-color: currentColor;
  }

  .nui-checkbox-visual[data-state="checked"]::after {
    width: 40%;
    height: 70%;
    transform: translate(-50%, -50%) rotate(45deg);
    clip-path: polygon(0 100%, 100% 0, 100% 100%);
  }

  .nui-checkbox-visual[data-state="indeterminate"]::after {
    width: 60%;
    height: 2px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>
