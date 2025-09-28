<script setup lang="ts">
import { computed, ref } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { FormComponentProps } from '@/types'

export interface SelectOption {
  /** Option value */
  value: any
  /** Option label */
  label: string
  /** Whether option is disabled */
  disabled?: boolean
  /** Option group */
  group?: string
  /** Accessible label */
  ariaLabel?: string
}

export interface SelectProps extends FormComponentProps {
  /** Select options */
  options?: (SelectOption | string | number)[]
  /** Placeholder text */
  placeholder?: string
  /** Whether to allow multiple selection */
  multiple?: boolean
  /** Select size */
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<SelectProps>(), {
  options: [],
  multiple: false,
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
const selectRef = ref<HTMLSelectElement>()

// Generate IDs
const selectId = computed(() => props.id || generateId('select'))
const helpTextId = computed(() => `${selectId.value}-help`)
const errorId = computed(() => `${selectId.value}-error`)
const validationMessageId = computed(() => `${selectId.value}-validation`)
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
    return option as SelectOption
  })
})

// Component variants
const variants = [
  createVariant(
    'default',
    'Default select style',
    'border border-input bg-background text-foreground'
  ),
  createVariant(
    'filled',
    'Filled select style',
    'border-0 bg-muted text-foreground'
  ),
  createVariant(
    'underlined',
    'Underlined select style',
    'border-0 border-b border-input bg-transparent'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    xs: 'h-8 px-2 py-1 text-xs',
    sm: 'h-9 px-2.5 py-1.5 text-xs',
    md: 'h-10 px-3 py-2 text-sm',
    lg: 'h-11 px-4 py-3 text-base'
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

// Computed classes
const wrapperClasses = computed(() => 'flex flex-col space-y-1.5')

const labelClasses = computed(() => {
  const base = 'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
  const errorClass = props.error || props.validationMessage ? 'text-destructive' : 'text-foreground'
  return `${base} ${errorClass}`
})

const selectWrapperClasses = computed(() => {
  const base = 'relative flex items-center rounded-md'
  const errorClass = props.error || props.validationMessage ? 'border-destructive' : ''
  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : ''
  return `${base} ${errorClass} ${disabledClass}`
})

const selectClasses = computed(() => {
  const base = classes.value
  const appearance = 'appearance-none'
  const hasPrefix = props.$slots?.prefix ? 'pl-10' : ''
  const hasSuffix = props.$slots?.suffix ? 'pr-10' : 'pr-8'
  const multipleClass = props.multiple ? 'min-h-[100px]' : ''

  return `${base} ${appearance} ${hasPrefix} ${hasSuffix} ${multipleClass}`.trim()
})

const prefixClasses = computed(() => 'absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none z-10')

const suffixClasses = computed(() => 'absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none z-10')

const helpTextClasses = computed(() => 'text-xs text-muted-foreground')

const errorClasses = computed(() => 'text-xs text-destructive')

const validationMessageClasses = computed(() => 'text-xs text-destructive')

// Accessibility
const { generateId } = useAccessibility()

// Utility functions
const getOptionValue = (option: SelectOption) => option.value

const getOptionLabel = (option: SelectOption) => option.label

// Event handlers
const handleInput = (event: Event) => {
  const target = event.target as HTMLSelectElement
  let value: any

  if (props.multiple) {
    const selectedOptions = Array.from(target.selectedOptions)
    value = selectedOptions.map(option => option.value)
  } else {
    value = target.value
  }

  emit('update:modelValue', value)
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
  emit('keydown', event)
}

// Public methods
defineExpose({
  focus: () => selectRef.value?.focus(),
  blur: () => selectRef.value?.blur(),
  select: () => selectRef.value?.select(),
  input: selectRef
})
</script>

<template>
  <div :class="wrapperClasses">
    <!-- Label -->
    <label
      v-if="label"
      :for="selectId"
      :class="labelClasses"
    >
      {{ label }}
      <span v-if="required" class="text-destructive ml-1">*</span>
    </label>

    <!-- Select wrapper -->
    <div :class="selectWrapperClasses">
      <!-- Prefix slot -->
      <div v-if="$slots.prefix" :class="prefixClasses">
        <slot name="prefix" />
      </div>

      <!-- Select element -->
      <select
        :id="selectId"
        ref="selectRef"
        :value="modelValue"
        :disabled="disabled"
        :required="required"
        :name="name"
        :class="selectClasses"
        :aria-invalid="!!error || !!validationMessage"
        :aria-describedby="ariaDescribedby"
        @input="handleInput"
        @change="handleChange"
        @focus="handleFocus"
        @blur="handleBlur"
        @keydown="handleKeydown"
      >
        <option
          v-if="placeholder"
          value=""
          disabled
          selected
        >
          {{ placeholder }}
        </option>

        <option
          v-for="option in normalizedOptions"
          :key="getOptionValue(option)"
          :value="getOptionValue(option)"
          :disabled="option.disabled"
          :aria-label="option.ariaLabel"
        >
          {{ getOptionLabel(option) }}
        </option>
      </select>

      <!-- Suffix/caret -->
      <div :class="suffixClasses">
        <slot name="suffix">
          <svg
class="h-4 w-4 text-muted-foreground"
fill="none"
stroke="currentColor"
viewBox="0 0 24 24">
            <path
stroke-linecap="round"
stroke-linejoin="round"
stroke-width="2"
d="M19 9l-7 7-7-7" />
          </svg>
        </slot>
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
/* Remove default select styles */
select {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted-foreground)) hsl(var(--muted));
}

select::-webkit-scrollbar {
  width: 6px;
}

select::-webkit-scrollbar-track {
  background: hsl(var(--muted) / 0.3);
  border-radius: 3px;
}

select::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground) / 0.5);
  border-radius: 3px;
}

select::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground) / 0.7);
}

/* Focus transitions */
select {
  transition: all 0.2s ease-in-out;
}

/* Caret animation */
.nui-select-caret {
  transition: transform 0.2s ease-in-out;
}

select:focus + .nui-select-wrapper .nui-select-caret {
  transform: translateY(-2px);
}

/* Disabled state */
select:disabled {
  cursor: not-allowed;
}

/* Multiple select styling */
select[multiple] option {
  padding: 0.25rem 0.5rem;
}

select[multiple] option:hover {
  background-color: hsl(var(--muted) / 0.5);
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  select {
    border-width: 2px;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  select,
  .nui-select-caret {
    transition: none;
  }
}

/* Print styles */
@media print {
  select {
    border: 1px solid currentColor;
    background-color: white !important;
  }
}
</style>
