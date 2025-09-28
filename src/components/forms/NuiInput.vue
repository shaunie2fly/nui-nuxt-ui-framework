<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { FormComponentProps } from '@/types'

export interface InputProps extends FormComponentProps {
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
  /** Whether input is clearable */
  clearable?: boolean
  /** Input autocomplete attribute */
  autocomplete?: string
  /** Maximum length */
  maxlength?: number
  /** Minimum length */
  minlength?: number
  /** Pattern for validation */
  pattern?: string
  /** Input mode for mobile keyboards */
  inputmode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'
}

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  clearable: false,
  autocomplete: 'off'
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  input: [event: Event]
  change: [event: Event]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
  clear: []
}>()

// Refs
const inputRef = ref<HTMLInputElement>()

// Generate IDs
const inputId = computed(() => props.id || generateId('input'))
const helpTextId = computed(() => `${inputId.value}-help`)
const errorId = computed(() => `${inputId.value}-error`)
const ariaDescribedby = computed(() => {
  const ids = []
  if (props.helpText) ids.push(helpTextId.value)
  if (props.error) ids.push(errorId.value)
  return ids.length > 0 ? ids.join(' ') : undefined
})

// Component variants
const variants = [
  createVariant(
    'default',
    'Default input style',
    'border border-input bg-background text-foreground'
  ),
  createVariant(
    'filled',
    'Filled input style',
    'border-0 bg-muted text-foreground'
  ),
  createVariant(
    'underlined',
    'Underlined input style',
    'border-0 border-b border-input bg-transparent'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  'flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    xs: 'h-7 px-2 text-xs',
    sm: 'h-8 px-3 text-sm',
    md: 'h-9 px-3 py-1',
    lg: 'h-10 px-4 text-base',
    xl: 'h-11 px-5 text-lg'
  }
)

// Use component variants composable
const { classes, getElementClasses, currentVariant } = useComponentVariants({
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
  const errorClass = props.error ? 'text-destructive' : 'text-foreground'
  return `${base} ${errorClass}`
})

const inputWrapperClasses = computed(() => {
  const base = 'relative flex items-center rounded-md'
  const errorClass = props.error ? 'border-destructive' : ''
  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : ''
  return `${base} ${errorClass} ${disabledClass}`
})

const inputClasses = computed(() => {
  const base = classes.value
  const hasPrefix = props.$slots?.prefix ? 'pl-10' : ''
  const hasSuffix = props.$slots?.suffix ? 'pr-10' : ''
  const hasClearButton = props.clearable && props.modelValue ? 'pr-10' : ''

  return `${base} ${hasPrefix} ${hasSuffix} ${hasClearButton}`.trim()
})

const prefixClasses = computed(() => 'absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none')

const suffixClasses = computed(() => 'absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none')

const clearButtonClasses = computed(() => 'absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors')

const helpTextClasses = computed(() => 'text-xs text-muted-foreground')

const errorClasses = computed(() => 'text-xs text-destructive')

// Accessibility
const { generateId } = useAccessibility()

// Event handlers
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  let value = target.value

  // Handle number inputs
  if (props.type === 'number') {
    value = value === '' ? '' : Number(value)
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

const handleClear = () => {
  emit('update:modelValue', '')
  emit('clear')
  nextTick(() => {
    inputRef.value?.focus()
  })
}

// Public methods
defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
  select: () => inputRef.value?.select()
})
</script>

<template>
  <div :class="wrapperClasses">
    <!-- Label -->
    <label
      v-if="label"
      :for="inputId"
      :class="labelClasses"
    >
      {{ label }}
      <span v-if="required" class="text-destructive ml-1">*</span>
    </label>

    <!-- Input wrapper -->
    <div :class="inputWrapperClasses">
      <!-- Prefix slot -->
      <div v-if="$slots.prefix" :class="prefixClasses">
        <slot name="prefix" />
      </div>

      <!-- Input element -->
      <input
        :id="inputId"
        ref="inputRef"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :name="name"
        :autocomplete="autocomplete"
        :class="inputClasses"
        :aria-invalid="!!error"
        :aria-describedby="ariaDescribedby"
        @input="handleInput"
        @change="handleChange"
        @focus="handleFocus"
        @blur="handleBlur"
        @keydown="handleKeydown"
      />

      <!-- Suffix slot -->
      <div v-if="$slots.suffix" :class="suffixClasses">
        <slot name="suffix" />
      </div>

      <!-- Clear button for clearable inputs -->
      <button
        v-if="clearable && modelValue"
        type="button"
        :class="clearButtonClasses"
        aria-label="Clear input"
        @click="handleClear"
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

    <!-- Help text -->
    <p v-if="helpText && !error" :id="helpTextId" :class="helpTextClasses">
      {{ helpText }}
    </p>

    <!-- Error message -->
    <p v-if="error" :id="errorId" :class="errorClasses">
      {{ error }}
    </p>
  </div>
</template>

<style scoped>
/* Remove default input styles in WebKit */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type='number'] {
  -moz-appearance: textfield;
}

/* Remove search input cancel button in WebKit */
input[type='search']::-webkit-search-cancel-button,
input[type='search']::-webkit-search-decoration {
  -webkit-appearance: none;
}
</style>
