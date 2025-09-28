<script setup lang="ts">
import { computed, ref, watch, nextTick, onUnmounted } from 'vue'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'
// import { Icon } from '@iconify/vue'
import { useComponentVariants, createVariant } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { InteractiveComponentProps } from '@/types'

export interface SlideoverProps extends InteractiveComponentProps {
  /** Whether slideover is open */
  open?: boolean
  /** Slideover title */
  title?: string
  /** Slideover position */
  position?: 'left' | 'right' | 'top' | 'bottom'
  /** Slideover size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  /** Whether slideover is closable */
  closable?: boolean
  /** Close button icon */
  closeIcon?: string
  /** Accessible label for close button */
  closeAriaLabel?: string
  /** Whether to close on escape key */
  closeOnEscape?: boolean
  /** Whether to close on outside click */
  closeOnOutsideClick?: boolean
  /** Whether to show backdrop */
  showBackdrop?: boolean
  /** Whether to prevent body scroll when open */
  preventBodyScroll?: boolean
  /** Maximum slideover width */
  maxWidth?: string
  /** Custom z-index */
  zIndex?: string
}

const props = withDefaults(defineProps<SlideoverProps>(), {
  open: false,
  position: 'right',
  size: 'md',
  closable: true,
  closeIcon: 'lucide:x',
  closeAriaLabel: 'Close slideover',
  closeOnEscape: true,
  closeOnOutsideClick: true,
  showBackdrop: true,
  preventBodyScroll: true,
  zIndex: '50'
})

const emit = defineEmits<{
  'update:open': [open: boolean]
  open: []
  close: []
  'before-close': []
  'after-close': []
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

// Refs
const panelRef = ref()
const closeButtonRef = ref()
const previousActiveElement = ref<HTMLElement | null>(null)

// Watch for open state changes
watch(
  () => props.open,
  async (newOpen) => {
    if (newOpen) {
      // Store currently focused element
      previousActiveElement.value = document.activeElement as HTMLElement

      // Prevent body scroll
      if (props.preventBodyScroll) {
        document.body.style.overflow = 'hidden'
      }

      // Emit open event
      emit('open')

      // Focus management
      await nextTick()
      if (props.closable && closeButtonRef.value) {
        closeButtonRef.value.focus()
      }
    } else {
      // Handle close
      emit('before-close')

      // Restore body scroll
      if (props.preventBodyScroll) {
        document.body.style.overflow = ''
      }

      // Restore focus
      if (previousActiveElement.value) {
        previousActiveElement.value.focus()
        previousActiveElement.value = null
      }

      // Emit close event
      emit('close')
      emit('after-close')
    }
  },
  { immediate: true }
)

// Component variants
const variants = [
  createVariant(
    'default',
    'Default slideover style',
    'fixed inset-0 z-50'
  ),
  createVariant(
    'light',
    'Light slideover style',
    'fixed inset-0 z-50'
  ),
  createVariant(
    'dark',
    'Dark slideover style',
    'fixed inset-0 z-50'
  )
]

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed classes
const dialogClasses = computed(() => {
  const base = classes.value
  const customClasses = props.class || ''
  return `${base} ${customClasses}`.trim()
})

const backdropClasses = computed(() => {
  const base = 'fixed inset-0 bg-black/50 backdrop-blur-sm'
  const zIndexClass = `z-${props.zIndex}`
  return `${base} ${zIndexClass}`.trim()
})

const panelClasses = computed(() => {
  const base = 'fixed inset-y-0 flex flex-col bg-background text-foreground shadow-xl focus:outline-none'
  const zIndexClass = `z-[${props.zIndex}]`

  const positions = {
    left: 'left-0',
    right: 'right-0',
    top: 'top-0 left-0 right-0 h-auto max-h-full',
    bottom: 'bottom-0 left-0 right-0 h-auto max-h-full'
  }

  const sizes = {
    xs: 'w-64',
    sm: 'w-80',
    md: 'w-96',
    lg: 'w-[28rem]',
    xl: 'w-[32rem]',
    full: 'w-full'
  }

  const topBottomSizes = {
    xs: 'max-h-64',
    sm: 'max-h-80',
    md: 'max-h-96',
    lg: 'max-h-[28rem]',
    xl: 'max-h-[32rem]',
    full: 'max-h-full'
  }

  const positionClass = positions[props.position]
  const sizeClass = props.position === 'top' || props.position === 'bottom'
    ? topBottomSizes[props.size] || topBottomSizes.md
    : sizes[props.size] || sizes.md

  return `${base} ${zIndexClass} ${positionClass} ${sizeClass}`.trim()
})

const contentClasses = computed(() => 'flex flex-col h-full')

const headerClasses = computed(() => 'flex items-center justify-between px-6 py-4 border-b')

const headerContentClasses = computed(() => 'flex-1 min-w-0')

const titleClasses = computed(() => 'text-lg font-semibold text-foreground')

const closeButtonClasses = computed(() => {
  const base = 'flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'
  const hoverClass = 'hover:bg-accent hover:text-accent-foreground'
  const sizeClass = 'h-8 w-8 p-0'

  return `${base} ${hoverClass} ${sizeClass}`.trim()
})

const closeIconClasses = computed(() => 'h-4 w-4')

const bodyClasses = computed(() => {
  const base = 'flex-1 overflow-y-auto'
  const paddingClass = 'px-6 py-4'
  return `${base} ${paddingClass}`.trim()
})

const footerClasses = computed(() => 'border-t px-6 py-4')

// Animation classes
const getEnterActiveClass = () => {
  const base = 'transform transition-all duration-300 ease-out'
  return base
}

const getEnterFromClass = () => {
  const positions = {
    left: '-translate-x-full',
    right: 'translate-x-full',
    top: '-translate-y-full',
    bottom: 'translate-y-full'
  }
  return positions[props.position]
}

const getEnterToClass = () => {
  return 'translate-x-0 translate-y-0'
}

const getLeaveActiveClass = () => {
  const base = 'transform transition-all duration-200 ease-in'
  return base
}

const getLeaveFromClass = () => {
  return 'translate-x-0 translate-y-0'
}

const getLeaveToClass = () => {
  const positions = {
    left: '-translate-x-full',
    right: 'translate-x-full',
    top: '-translate-y-full',
    bottom: 'translate-y-full'
  }
  return positions[props.position]
}

// Event handlers
const handleClose = () => {
  emit('update:open', false)
}

const handleCloseKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    handleClose()
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  emit('keydown', event)

  if (event.key === 'Escape' && props.closeOnEscape && props.closable) {
    event.preventDefault()
    handleClose()
  }
}

// Handle click outside
const handleClickOutside = (event: MouseEvent) => {
  if (props.closeOnOutsideClick && props.closable) {
    const target = event.target as HTMLElement
    if (panelRef.value && !panelRef.value.contains(target)) {
      handleClose()
    }
  }
}

// Accessibility
const { generateId } = useAccessibility()

// Setup click outside listener
if (typeof window !== 'undefined') {
  watch(
    () => props.open,
    (newOpen) => {
      if (newOpen && props.closeOnOutsideClick && props.closable) {
        setTimeout(() => {
          document.addEventListener('click', handleClickOutside as any)
        }, 0)
      } else {
        document.removeEventListener('click', handleClickOutside as any)
      }
    },
    { immediate: true }
  )
}

// Cleanup
onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside as any)

  // Restore body scroll on unmount
  if (props.preventBodyScroll) {
    document.body.style.overflow = ''
  }
})

// Public methods
defineExpose({
  focus: () => closeButtonRef.value?.focus(),
  blur: () => closeButtonRef.value?.blur(),
  panel: panelRef,
  closeButton: closeButtonRef
})
</script>

<template>
  <Dialog
    :open="open"
    :class="dialogClasses"
    v-bind="$attrs"
    @close="handleClose"
  >
    <!-- Backdrop -->
    <Transition
      appear
      enter-active-class="transition-opacity ease-out duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="open" :class="backdropClasses" />
    </Transition>

    <!-- Slideover panel -->
    <Transition
      appear
      :enter-active-class="getEnterActiveClass()"
      :enter-from-class="getEnterFromClass()"
      :enter-to-class="getEnterToClass()"
      :leave-active-class="getLeaveActiveClass()"
      :leave-from-class="getLeaveFromClass()"
      :leave-to-class="getLeaveToClass()"
    >
      <DialogPanel
        v-if="open"
        ref="panelRef"
        :class="panelClasses"
        @keydown="handleKeydown"
      >
        <div :class="contentClasses">
          <!-- Header -->
          <div v-if="$slots.header || title || closable" :class="headerClasses">
            <div :class="headerContentClasses">
              <DialogTitle v-if="title" :class="titleClasses">
                {{ title }}
              </DialogTitle>
              <slot name="header" />
            </div>

            <!-- Close button -->
            <button
              v-if="closable"
              ref="closeButtonRef"
              :class="closeButtonClasses"
              :aria-label="closeAriaLabel"
              @click="handleClose"
              @keydown="handleCloseKeydown"
            >
              <slot name="closeIcon">
                <!-- <Icon :name="closeIcon" :class="closeIconClasses" aria-hidden="true" /> -->
              <span :class="closeIconClasses">✕</span>
              </slot>
            </button>
          </div>

          <!-- Body -->
          <div :class="bodyClasses">
            <slot />
          </div>

          <!-- Footer -->
          <div v-if="$slots.footer" :class="footerClasses">
            <slot name="footer" />
          </div>
        </div>
      </DialogPanel>
    </Transition>
  </Dialog>
</template>

<style scoped>
/* Focus management */
button:focus {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Scrollbar styling for body */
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

/* Backdrop blur */
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .bg-black\/50 {
    background-color: rgba(0, 0, 0, 0.9);
  }

  button:focus {
    outline-width: 3px;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }
}

/* Print styles */
@media print {
  .fixed {
    position: static !important;
  }

  .inset-0 {
    position: static !important;
  }

  .bg-black\/50 {
    display: none !important;
  }
}

/* Mobile touch optimization */
@media (hover: none) {
  button:active {
    transform: scale(0.98);
  }
}

/* Keyboard navigation support */
@media (prefers-reduced-motion: reduce) {
  * {
    scroll-behavior: auto !important;
  }
}
</style>
