<script setup lang="ts">
import { computed, ref, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { FormComponentProps } from '@/types'

export interface TextareaProps extends FormComponentProps {
  /** Number of visible rows */
  rows?: number
  /** Minimum number of rows */
  minRows?: number
  /** Maximum number of rows */
  maxRows?: number
  /** Maximum length of input */
  maxlength?: number
  /** Minimum length of input */
  minlength?: number
  /** Whether textarea auto-resizes */
  autoResize?: boolean
  /** Resize behavior */
  resize?: 'none' | 'both' | 'horizontal' | 'vertical'
  /** Whether to show character counter */
  showCounter?: boolean
}

const props = withDefaults(defineProps<TextareaProps>(), {
  rows: 3,
  autoResize: true,
  resize: 'none',
  showCounter: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: [event: Event]
  change: [event: Event]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

// Refs
const textareaRef = ref<HTMLTextAreaElement>()

// Generate IDs
const textareaId = computed(() => props.id || generateId('textarea'))
const helpTextId = computed(() => `${textareaId.value}-help`)
const errorId = computed(() => `${textareaId.value}-error`)
const validationMessageId = computed(() => `${textareaId.value}-validation`)
const ariaDescribedby = computed(() => {
  const ids = []
  if (props.helpText) ids.push(helpTextId.value)
  if (props.error) ids.push(errorId.value)
  if (props.validationMessage) ids.push(validationMessageId.value)
  return ids.length > 0 ? ids.join(' ') : undefined
})

// Character counter
const currentLength = computed(() => {
  return props.modelValue?.length || 0
})

// Component variants
const variants = [
  createVariant(
    'default',
    'Default textarea style',
    'border border-input bg-background text-foreground'
  ),
  createVariant(
    'filled',
    'Filled textarea style',
    'border-0 bg-muted text-foreground'
  ),
  createVariant(
    'underlined',
    'Underlined textarea style',
    'border-0 border-b border-input bg-transparent'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  'flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    xs: 'min-h-[60px] px-2 py-1 text-xs',
    sm: 'min-h-[70px] px-2.5 py-1.5 text-xs',
    md: 'min-h-[80px] px-3 py-2 text-sm',
    lg: 'min-h-[100px] px-4 py-3 text-base',
    xl: 'min-h-[120px] px-5 py-4 text-lg'
  }
)

// Use component variants composable
const { classes, getElementClasses } = useComponentVariants({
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

const textareaWrapperClasses = computed(() => {
  const base = 'relative flex items-start rounded-md'
  const errorClass = props.error || props.validationMessage ? 'border-destructive' : ''
  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : ''
  return `${base} ${errorClass} ${disabledClass}`
})

const textareaClasses = computed(() => {
  const base = classes.value
  const resizeClass = props.resize === 'none' ? 'resize-none' : `resize-${props.resize}`
  const autoResizeClass = props.autoResize ? 'overflow-hidden' : ''
  const hasPrefix = props.$slots?.prefix ? 'pl-10' : ''
  const hasSuffix = props.$slots?.suffix ? 'pr-10' : ''

  // Min/max height constraints
  const minRowsClass = props.minRows ? `min-h-[${props.minRows * 1.5}rem]` : ''
  const maxRowsClass = props.maxRows ? `max-h-[${props.maxRows * 1.5}rem]` : ''

  return `${base} ${resizeClass} ${autoResizeClass} ${hasPrefix} ${hasSuffix} ${minRowsClass} ${maxRowsClass}`.trim()
})

const prefixClasses = computed(() => 'absolute left-3 top-3 text-muted-foreground pointer-events-none')

const suffixClasses = computed(() => 'absolute right-3 top-3 text-muted-foreground pointer-events-none')

const counterClasses = computed(() => {
  const base = 'text-xs self-end'
  const errorClass = currentLength.value > (props.maxlength || 0) ? 'text-destructive' : 'text-muted-foreground'
  return `${base} ${errorClass}`
})

const helpTextClasses = computed(() => 'text-xs text-muted-foreground')

const errorClasses = computed(() => 'text-xs text-destructive')

const validationMessageClasses = computed(() => 'text-xs text-destructive')

// Accessibility
const { generateId } = useAccessibility()

// Auto-resize functionality
const autoResize = () => {
  if (!props.autoResize || !textareaRef.value) return

  const textarea = textareaRef.value
  textarea.style.height = 'auto'

  let newHeight = textarea.scrollHeight

  // Apply constraints
  if (props.minRows) {
    const minHeight = props.minRows * 24 // Approximate row height
    newHeight = Math.max(newHeight, minHeight)
  }

  if (props.maxRows) {
    const maxHeight = props.maxRows * 24
    if (newHeight > maxHeight) {
      newHeight = maxHeight
      textarea.style.overflowY = 'auto'
    } else {
      textarea.style.overflowY = 'hidden'
    }
  }

  textarea.style.height = `${newHeight}px`
}

// Event handlers
const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  const value = target.value

  // Enforce maxlength
  if (props.maxlength && value.length > props.maxlength) {
    target.value = value.substring(0, props.maxlength)
    emit('update:modelValue', target.value)
  } else {
    emit('update:modelValue', value)
  }

  emit('input', event)

  // Auto-resize
  if (props.autoResize) {
    nextTick(() => autoResize())
  }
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

// Watch for modelValue changes to auto-resize
watch(() => props.modelValue, () => {
  if (props.autoResize) {
    nextTick(() => autoResize())
  }
})

// Lifecycle hooks
onMounted(() => {
  if (props.autoResize) {
    nextTick(() => autoResize())
  }
})

onUnmounted(() => {
  if (textareaRef.value) {
    textareaRef.value.style.height = ''
  }
})

// Public methods
defineExpose({
  focus: () => textareaRef.value?.focus(),
  blur: () => textareaRef.value?.blur(),
  select: () => textareaRef.value?.select(),
  resize: autoResize
})
</script>

<template>
  <div :class="wrapperClasses">
    <!-- Label -->
    <label
      v-if="label"
      :for="textareaId"
      :class="labelClasses"
    >
      {{ label }}
      <span v-if="required" class="text-destructive ml-1">*</span>
    </label>

    <!-- Textarea wrapper -->
    <div :class="textareaWrapperClasses">
      <!-- Prefix slot -->
      <div v-if="$slots.prefix" :class="prefixClasses">
        <slot name="prefix" />
      </div>

      <!-- Textarea element -->
      <textarea
        :id="textareaId"
        ref="textareaRef"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :rows="rows"
        :minlength="minlength"
        :maxlength="maxlength"
        :name="name"
        :class="textareaClasses"
        :aria-invalid="!!error || !!validationMessage"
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
    </div>

    <!-- Character counter -->
    <div
      v-if="showCounter && maxlength"
      :class="counterClasses"
    >
      {{ currentLength }}/{{ maxlength }}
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
/* Remove default textarea styles */
textarea {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted-foreground)) hsl(var(--muted));
}

textarea::-webkit-scrollbar {
  width: 6px;
}

textarea::-webkit-scrollbar-track {
  background: hsl(var(--muted) / 0.3);
  border-radius: 3px;
}

textarea::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground) / 0.5);
  border-radius: 3px;
}

textarea::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground) / 0.7);
}

/* Focus transitions */
textarea {
  transition: all 0.2s ease-in-out;
}

/* Character counter animation */
.nui-textarea-counter {
  transition: color 0.2s ease-in-out;
}

/* Label transitions */
label {
  transition: color 0.2s ease-in-out;
}
</style>
