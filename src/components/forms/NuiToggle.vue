<script setup lang="ts">
import { computed, ref } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { FormComponentProps } from '@/types'

export interface ToggleProps extends FormComponentProps {
  /** Description text */
  description?: string
  /** Toggle size */
  size?: 'sm' | 'md' | 'lg'
  /** Toggle variant */
  variant?: 'default' | 'filled' | 'outline'
  /** Label position */
  labelPosition?: 'inline' | 'stacked'
  /** Icon to show when checked */
  checkedIcon?: string
  /** Icon to show when unchecked */
  uncheckedIcon?: string
}

const props = withDefaults(defineProps<ToggleProps>(), {
  size: 'md',
  variant: 'default',
  labelPosition: 'inline'
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [event: Event]
  input: [event: Event]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

// Refs
const inputRef = ref<HTMLInputElement>()

// Generate IDs
const inputId = computed(() => props.id || generateId('toggle'))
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
const toggleState = computed(() => props.modelValue ? 'checked' : 'unchecked')

// Component variants
const variants = [
  createVariant(
    'default',
    'Default toggle style',
    'bg-input border-transparent'
  ),
  createVariant(
    'filled',
    'Filled toggle style',
    'bg-muted border-transparent'
  ),
  createVariant(
    'outline',
    'Outlined toggle style',
    'bg-background border-2 border-input'
  )
]

// Size configurations
const sizeConfigs = {
  sm: {
    toggle: 'h-5 w-9',
    thumb: 'h-4 w-4',
    thumbTranslate: {
      checked: 'translate-x-4',
      unchecked: 'translate-x-0.5'
    },
    icon: 'text-xs'
  },
  md: {
    toggle: 'h-6 w-11',
    thumb: 'h-5 w-5',
    thumbTranslate: {
      checked: 'translate-x-5',
      unchecked: 'translate-x-0.5'
    },
    icon: 'text-sm'
  },
  lg: {
    toggle: 'h-7 w-14',
    thumb: 'h-6 w-6',
    thumbTranslate: {
      checked: 'translate-x-7',
      unchecked: 'translate-x-0.5'
    },
    icon: 'text-base'
  }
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
const wrapperClasses = computed(() => 'flex flex-col space-y-1')

const containerClasses = computed(() => {
  const base = 'flex items-center space-x-3'
  const stackedClass = props.labelPosition === 'stacked' ? 'flex-col space-y-2 space-x-0 items-start' : ''
  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : ''
  return `${base} ${stackedClass} ${disabledClass}`.trim()
})

const hiddenInputClasses = computed(() => {
  return 'absolute opacity-0 pointer-events-none -z-10'
})

const toggleClasses = computed(() => {
  const base = `relative inline-flex shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${sizeConfigs[props.size].toggle}`

  // State-based classes
  const stateClasses = {
    checked: 'bg-primary data-[state=checked]:bg-primary',
    unchecked: 'bg-input data-[state=unchecked]:bg-input'
  }

  const errorClasses = props.error || props.validationMessage
    ? 'border-destructive'
    : ''

  const disabledClasses = props.disabled
    ? 'opacity-50 cursor-not-allowed'
    : 'cursor-pointer'

  return `${base} ${stateClasses[toggleState.value]} ${classes.value} ${errorClasses} ${disabledClasses}`.trim()
})

const thumbClasses = computed(() => {
  const base = `pointer-events-none block rounded-full bg-background shadow-lg ring-0 transition-transform ${sizeConfigs[props.size].thumb}`
  const translate = props.modelValue
    ? sizeConfigs[props.size].thumbTranslate.checked
    : sizeConfigs[props.size].thumbTranslate.unchecked

  return `${base} ${translate}`
})

const iconClasses = computed(() => {
  return `flex items-center justify-center w-full h-full text-foreground ${sizeConfigs[props.size].icon}`
})

const labelClasses = computed(() => {
  const base = 'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 select-none'
  const errorClass = props.error || props.validationMessage ? 'text-destructive' : 'text-foreground'
  const disabledClass = props.disabled ? 'cursor-not-allowed' : 'cursor-pointer'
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
  emit('update:modelValue', target.checked)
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
    toggleSwitch()
  }

  emit('keydown', event)
}

const handleToggleClick = () => {
  if (props.disabled || props.readonly) return
  toggleSwitch()
}

const handleLabelClick = () => {
  if (props.disabled || props.readonly) return
  toggleSwitch()
}

const toggleSwitch = () => {
  if (!inputRef.value) return

  // Toggle the hidden input
  inputRef.value.checked = !inputRef.value.checked

  // Trigger change event
  const event = new Event('input', { bubbles: true })
  inputRef.value.dispatchEvent(event)
}

// Public methods
defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
  toggle: toggleSwitch,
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
        :checked="modelValue"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :name="name"
        :class="hiddenInputClasses"
        :aria-invalid="!!error || !!validationMessage"
        :aria-describedby="ariaDescribedby"
        role="switch"
        @input="handleInput"
        @change="handleChange"
        @focus="handleFocus"
        @blur="handleBlur"
        @keydown="handleKeydown"
      />

      <!-- Visual toggle -->
      <div
        :class="toggleClasses"
        :data-state="toggleState"
        @click="handleToggleClick"
      >
        <!-- Toggle thumb -->
        <div :class="thumbClasses">
          <!-- Icon slot -->
          <div v-if="$slots.icon || checkedIcon || uncheckedIcon" :class="iconClasses">
            <slot name="icon" :checked="modelValue">
              {{ modelValue ? checkedIcon : uncheckedIcon }}
            </slot>
          </div>
        </div>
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
/* Toggle transitions */
.nui-toggle {
  transition: all 0.2s ease-in-out;
}

.nui-toggle:hover:not(:disabled) {
  transform: scale(1.02);
}

/* Thumb transitions */
.nui-toggle-thumb {
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
}

/* Icon transitions */
.nui-toggle-icon {
  transition: opacity 0.2s ease-in-out;
}

/* Focus styles */
.nui-toggle:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Active state */
.nui-toggle:active:not(:disabled) {
  transform: scale(0.98);
}

/* Disabled state styling */
.nui-toggle-wrapper:disabled .nui-toggle {
  cursor: not-allowed;
}

.nui-toggle-wrapper:disabled .nui-toggle-thumb {
  opacity: 0.5;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .nui-toggle {
    border-width: 2px;
  }

  .nui-toggle[data-state="checked"] {
    border-color: hsl(var(--primary-foreground));
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .nui-toggle,
  .nui-toggle-thumb,
  .nui-toggle-icon {
    transition: none;
  }
}

/* Print styles */
@media print {
  .nui-toggle {
    border: 1px solid currentColor;
    background-color: transparent !important;
  }

  .nui-toggle[data-state="checked"] {
    background-color: currentColor !important;
  }

  .nui-toggle-thumb {
    border: 1px solid currentColor;
    background-color: white !important;
  }

  .nui-toggle-icon {
    display: none;
  }
}

/* RTL support */
[dir="rtl"] .nui-toggle-thumb {
  transform-direction: rtl;
}

[dir="rtl"] .nui-toggle[data-state="checked"] .nui-toggle-thumb {
  transform: translateX(-100%);
}

/* Custom animations */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.nui-toggle[data-state="checked"]::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 9999px;
  background: radial-gradient(circle, transparent 0%, rgba(255, 255, 255, 0.1) 100%);
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Icon color transitions */
.nui-toggle-icon {
  transition: color 0.2s ease-in-out;
}

.nui-toggle[data-state="checked"] .nui-toggle-icon {
  color: hsl(var(--primary-foreground));
}

.nui-toggle[data-state="unchecked"] .nui-toggle-icon {
  color: hsl(var(--muted-foreground));
}
</style>
