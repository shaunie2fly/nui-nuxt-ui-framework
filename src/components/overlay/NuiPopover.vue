<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/vue'
// import { Icon } from '@iconify/vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { InteractiveComponentProps } from '@/types'

export interface PopoverProps extends InteractiveComponentProps {
  /** Popover label for trigger */
  label?: string
  /** Popover title */
  title?: string
  /** Trigger button icon */
  triggerIcon?: string
  /** Popover position */
  position?: 'top' | 'bottom' | 'left' | 'right'
  /** Popover alignment */
  align?: 'start' | 'center' | 'end'
  /** Popover size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /** Whether popover is disabled */
  disabled?: boolean
  /** Whether to show arrow */
  showArrow?: boolean
  /** Whether to close on outside click */
  closeOnOutsideClick?: boolean
  /** Whether to close on escape key */
  closeOnEscape?: boolean
  /** Popover width */
  width?: string
  /** Popover max width */
  maxWidth?: string
  /** Popover max height */
  maxHeight?: string
  /** Custom z-index */
  zIndex?: string
  /** Accessible label for trigger */
  ariaLabel?: string
  /** Accessible label for panel */
  panelAriaLabel?: string
  /** Whether to trap focus inside popover */
  trapFocus?: boolean
  /** Whether to return focus to trigger on close */
  returnFocus?: boolean
}

const props = withDefaults(defineProps<PopoverProps>(), {
  triggerIcon: 'lucide:info',
  position: 'bottom',
  align: 'center',
  size: 'md',
  disabled: false,
  showArrow: true,
  closeOnOutsideClick: true,
  closeOnEscape: true,
  zIndex: '50',
  trapFocus: true,
  returnFocus: true
})

const emit = defineEmits<{
  'update:open': [open: boolean]
  open: []
  close: []
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

// Refs
const triggerRef = ref()
const panelRef = ref()
const previousActiveElement = ref<HTMLElement | null>(null)

// Component variants
const variants = [
  createVariant(
    'default',
    'Default popover style',
    'relative inline-block'
  ),
  createVariant(
    'light',
    'Light popover style',
    'relative inline-block'
  ),
  createVariant(
    'dark',
    'Dark popover style',
    'relative inline-block'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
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
const popoverClasses = computed(() => {
  const base = classes.value
  const customClasses = props.class || ''
  return `${base} ${customClasses}`.trim()
})

const triggerButtonClasses = computed(() => {
  const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

  const variants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90',
    outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
    ghost: 'hover:bg-accent hover:text-accent-foreground',
    link: 'underline-offset-4 hover:underline text-primary'
  }

  const sizes = {
    xs: 'h-6 px-2 text-xs',
    sm: 'h-7 px-3 text-sm',
    md: 'h-8 px-4 py-2',
    lg: 'h-9 px-6 text-base',
    xl: 'h-10 px-8 text-lg'
  }

  const variantClass = variants[props.variant || 'default'] || variants.default
  const sizeClass = sizes[props.size] || sizes.md

  return `${base} ${variantClass} ${sizeClass}`.trim()
})

const triggerIconClasses = computed(() => {
  const base = 'ml-2 h-4 w-4'
  const sizes = {
    xs: 'h-3 w-3',
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
    xl: 'h-6 w-6'
  }
  const sizeClass = sizes[props.size] || sizes.md
  return props.label ? `${base} ${sizeClass}` : base
})

const panelClasses = computed(() => {
  const base = 'absolute z-50 rounded-md border bg-popover text-popover-foreground shadow-lg outline-none'

  const positions = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2'
  }

  const alignments = {
    start: '',
    center: '',
    end: ''
  }

  const positionClass = positions[props.position] || positions.bottom

  let widthClass = ''
  if (props.width) {
    widthClass = `w-[${props.width}]`
  } else {
    const widths = {
      xs: 'w-48',
      sm: 'w-56',
      md: 'w-64',
      lg: 'w-80',
      xl: 'w-96'
    }
    widthClass = widths[props.size] || widths.md
  }

  const maxWidthClass = props.maxWidth ? `max-w-[${props.maxWidth}]` : ''

  return `${base} ${positionClass} ${widthClass} ${maxWidthClass}`.trim()
})

const panelContentClasses = computed(() => 'overflow-hidden rounded-md')

const headerClasses = computed(() => 'border-b bg-muted/50 px-4 py-3 text-sm font-medium text-muted-foreground')

const titleClasses = computed(() => 'text-sm font-medium leading-6')

const bodyClasses = computed(() => {
  const base = 'p-4'
  const maxHeightClass = props.maxHeight ? `max-h-[${props.maxHeight}] overflow-y-auto` : ''
  return `${base} ${maxHeightClass}`.trim()
})

const footerClasses = computed(() => 'border-t bg-muted/50 px-4 py-3')

const arrowClasses = computed(() => {
  const base = 'absolute z-[-1] h-4 w-4 rotate-45 bg-popover border'

  const positions = {
    top: 'bottom-[-8px] left-1/2 transform -translate-x-1/2 border-r border-b',
    bottom: 'top-[-8px] left-1/2 transform -translate-x-1/2 border-l border-t',
    left: 'right-[-8px] top-1/2 transform -translate-y-1/2 border-r border-t',
    right: 'left-[-8px] top-1/2 transform -translate-y-1/2 border-l border-b'
  }

  const positionClass = positions[props.position] || positions.bottom

  return `${base} ${positionClass}`.trim()
})

const arrowInnerClasses = computed(() => 'absolute inset-0 bg-popover')

// Event handlers
const handleTriggerClick = () => {
  emit('update:open', true)
  emit('open')
}

const handleTriggerKeydown = (event: KeyboardEvent) => {
  emit('keydown', event)

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    handleTriggerClick()
  }
}

const handlePanelKeydown = (event: KeyboardEvent) => {
  emit('keydown', event)

  if (event.key === 'Escape' && props.closeOnEscape) {
    event.preventDefault()
    emit('update:open', false)
    emit('close')
  }
}

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}

// Handle outside click
const handleClickOutside = (event: MouseEvent) => {
  if (props.closeOnOutsideClick) {
    const target = event.target as HTMLElement
    if (
      triggerRef.value &&
      !triggerRef.value.contains(target) &&
      panelRef.value &&
      !panelRef.value.contains(target)
    ) {
      emit('update:open', false)
      emit('close')
    }
  }
}

// Setup click outside listener
if (typeof window !== 'undefined') {
  // We'll use Headless UI's built-in outside click handling instead
}

// Accessibility
const { generateId } = useAccessibility()

// Public methods
defineExpose({
  focus: () => triggerRef.value?.$el?.focus(),
  blur: () => triggerRef.value?.$el?.blur(),
  trigger: triggerRef,
  panel: panelRef
})
</script>

<template>
  <Popover v-slot="{ open }: { open: boolean }" :class="popoverClasses" v-bind="$attrs">
    <!-- Popover trigger -->
    <PopoverButton
      ref="triggerRef"
      :class="triggerButtonClasses"
      :disabled="disabled"
      :aria-label="ariaLabel"
      @click="handleTriggerClick"
      @keydown="handleTriggerKeydown"
      @focus="handleFocus"
      @blur="handleBlur"
    >
      <slot name="trigger">
        <span v-if="label" class="mr-2">{{ label }}</span>
        <span :class="triggerIconClasses">▼</span>
      </slot>
    </PopoverButton>

    <!-- Popover panel transition -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <PopoverPanel
        v-if="open"
        ref="panelRef"
        v-focus-trap
        :class="panelClasses"
        :aria-label="panelAriaLabel"
        @keydown="handlePanelKeydown"
      >
        <div :class="panelContentClasses">
          <!-- Panel header -->
          <div v-if="$slots.header || title" :class="headerClasses">
            <slot name="header">
              <h3 v-if="title" :class="titleClasses">{{ title }}</h3>
            </slot>
          </div>

          <!-- Panel body -->
          <div :class="bodyClasses">
            <slot />
          </div>

          <!-- Panel footer -->
          <div v-if="$slots.footer" :class="footerClasses">
            <slot name="footer" />
          </div>
        </div>

        <!-- Arrow -->
        <div v-if="showArrow" :class="arrowClasses" :data-popper-arrow="true">
          <div :class="arrowInnerClasses" />
        </div>
      </PopoverPanel>
    </Transition>
  </Popover>
</template>

<style scoped>
/* Focus management */
button:focus {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Popover arrow styling */
[data-popper-arrow]::before {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  background: inherit;
  border: inherit;
}

/* Scrollbar styling for body content */
.overflow-y-auto {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted-foreground)) hsl(var(--muted));
}

.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: hsl(var(--muted) / 0.3);
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground) / 0.5);
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground) / 0.7);
}

/* Focus trap directive */
[v-focus-trap] {
  contain: content;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .rounded-md {
    border: 1px solid hsl(var(--foreground));
  }

  button:focus {
    outline-width: 3px;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition {
    transition: none !important;
  }

  .transform {
    transition: none !important;
  }
}

/* Print styles */
@media print {
  .relative {
    position: static !important;
  }

  .absolute {
    position: static !important;
    display: none !important;
  }
}

/* Mobile touch optimization */
@media (hover: none) {
  button:active {
    transform: scale(0.98);
  }
}

/* RTL support */
[dir="rtl"] .transform {
  transform: scaleX(-1);
}

/* Keyboard navigation enhancement */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Accessibility: Ensure proper color contrast */
.bg-popover {
  color-scheme: light dark;
}

.text-popover-foreground {
  color: hsl(var(--popover-foreground));
}

.bg-muted\/50 {
  background-color: hsl(var(--muted) / 0.5);
}

.text-muted-foreground {
  color: hsl(var(--muted-foreground));
}
</style>
