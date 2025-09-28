<script setup lang="ts">
import { computed, watch, nextTick } from 'vue'
import { useAccessibility } from '@/composables/useAccessibility'
import type { InteractiveComponentProps } from '@/types'

export interface ModalProps extends InteractiveComponentProps {
  /** Whether modal is open */
  open?: boolean
  /** Modal title */
  title?: string
  /** Modal description for accessibility */
  description?: string
  /** Modal size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  /** Modal position */
  position?: 'center' | 'top' | 'bottom'
  /** Whether modal can be closed */
  preventClose?: boolean
  /** Whether to show close button */
  showCloseButton?: boolean
  /** Whether modal content can scroll */
  scrollable?: boolean
  /** Custom close button aria label */
  closeButtonAriaLabel?: string
  /** Whether to focus on open */
  focusOnOpen?: boolean
}

const props = withDefaults(defineProps<ModalProps>(), {
  size: 'md',
  position: 'center',
  preventClose: false,
  showCloseButton: true,
  scrollable: false,
  focusOnOpen: true,
  closeButtonAriaLabel: 'Close modal'
})

const emit = defineEmits<{
  'update:open': [value: boolean]
  open: []
  close: []
}>()

// Accessibility
const { generateId, trapFocus, manageFocus } = useAccessibility()

// Generate IDs
const modalId = computed(() => props.id || generateId('modal'))
const titleId = computed(() => `${modalId.value}-title`)
const descriptionId = computed(() => `${modalId.value}-description`)

// Size classes
const sizeClasses = {
  xs: 'max-w-sm w-full',
  sm: 'max-w-md w-full',
  md: 'max-w-lg w-full',
  lg: 'max-w-4xl w-full',
  xl: 'max-w-6xl w-full',
  full: 'max-w-full w-full h-full'
}

// Position classes
const positionClasses = {
  center: 'items-center',
  top: 'items-start pt-8',
  bottom: 'items-end pb-8'
}

// Computed classes
const containerClasses = computed(() => {
  return positionClasses[props.position]
})

const classes = computed(() => {
  const base = 'relative bg-background text-foreground border rounded-lg shadow-lg w-full'
  const size = sizeClasses[props.size]
  const scrollable = props.scrollable ? 'max-h-[calc(100vh-4rem)] overflow-hidden' : ''
  const custom = props.class || ''

  return [base, size, scrollable, custom].filter(Boolean).join(' ').trim()
})

const contentClasses = computed(() => {
  const base = 'flex-1'
  const scrollable = props.scrollable ? 'overflow-y-auto max-h-[calc(100vh-12rem)]' : 'p-6'
  const hasHeader = props.title || props.$slots?.header
  const hasFooter = props.$slots?.footer

  const padding = !hasHeader && !hasFooter ? 'p-6' : ''
  const paddingHeaderFooter = hasHeader && hasFooter ? 'p-6' : ''

  return `${base} ${padding} ${paddingHeaderFooter} ${scrollable}`.trim()
})

const closeButtonClasses = computed(() => {
  return 'rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground'
})

// Event handlers
const handleBackdropClick = () => {
  if (!props.preventClose) {
    close()
  }
}

const handleClose = () => {
  if (!props.preventClose) {
    close()
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && !props.preventClose) {
    close()
  }
}

const close = () => {
  emit('update:open', false)
  emit('close')
}

// Focus management
let previousActiveElement: HTMLElement | null = null

const saveActiveElement = () => {
  previousActiveElement = document.activeElement as HTMLElement
}

const restoreActiveElement = () => {
  if (previousActiveElement && previousActiveElement.focus) {
    nextTick(() => {
      previousActiveElement?.focus()
    })
  }
}

// Body scroll management
const manageBodyScroll = (disable: boolean) => {
  if (typeof document !== 'undefined') {
    const body = document.body
    if (disable) {
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth
      body.style.overflow = 'hidden'
      body.style.paddingRight = `${scrollBarWidth}px`
    } else {
      body.style.overflow = ''
      body.style.paddingRight = ''
    }
  }
}

// Watch for open changes
watch(
  () => props.open,
  (newOpen) => {
    if (newOpen) {
      saveActiveElement()
      manageBodyScroll(true)
      if (props.focusOnOpen) {
        nextTick(() => {
          const modal = document.getElementById(modalId.value)
          if (modal) {
            modal.focus()
          }
        })
      }
      emit('open')
    } else {
      restoreActiveElement()
      manageBodyScroll(false)
    }
  },
  { immediate: true }
)

// Cleanup on unmount
if (typeof window !== 'undefined') {
  watch(
    () => props.open,
    (newOpen) => {
      if (!newOpen) {
        // Cleanup any remaining focus traps
        restoreActiveElement()
        manageBodyScroll(false)
      }
    }
  )
}
</script>

<template>
  <Teleport to="body">
    <Transition name="nui-modal-backdrop" appear>
      <div
        v-if="open"
        class="nui-modal-backdrop fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        @click="handleBackdropClick"
      />
    </Transition>

    <Transition name="nui-modal" appear>
      <div
        v-if="open"
        class="nui-modal-container fixed inset-0 z-50 flex overflow-y-auto"
        :class="containerClasses"
        role="presentation"
      >
        <div
          :id="id"
          :class="classes"
          role="dialog"
          :aria-modal="open"
          :aria-labelledby="titleId"
          :aria-describedby="descriptionId"
          :tabindex="0"
          @keydown="handleKeydown"
        >
          <!-- Modal Header -->
          <div v-if="$slots.header || title" class="nui-modal-header flex items-center justify-between border-b p-6">
            <div class="flex items-center space-x-3">
              <slot name="header">
                <h2
                  v-if="title"
                  :id="titleId"
                  class="nui-modal-title text-lg font-semibold text-foreground"
                >
                  {{ title }}
                </h2>
              </slot>
            </div>

            <button
              v-if="showCloseButton"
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

          <!-- Modal Description -->
          <p
            v-if="description"
            :id="descriptionId"
            class="sr-only"
          >
            {{ description }}
          </p>

          <!-- Modal Content -->
          <div
            :class="contentClasses"
            role="document"
          >
            <slot />
          </div>

          <!-- Modal Footer -->
          <div v-if="$slots.footer" class="nui-modal-footer border-t p-6">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* Modal transitions */
.nui-modal-backdrop-enter-active,
.nui-modal-backdrop-leave-active {
  transition: opacity 0.3s ease-in-out;
}

.nui-modal-backdrop-enter-from,
.nui-modal-backdrop-leave-to {
  opacity: 0;
}

.nui-modal-enter-active,
.nui-modal-leave-active {
  transition: all 0.3s ease-in-out;
}

.nui-modal-enter-from,
.nui-modal-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

/* Position-specific transitions */
.nui-modal-container[data-position="top"] .nui-modal-enter-from,
.nui-modal-container[data-position="top"] .nui-modal-leave-to {
  transform: translateY(-20px) scale(0.95);
}

.nui-modal-container[data-position="bottom"] .nui-modal-enter-from,
.nui-modal-container[data-position="bottom"] .nui-modal-leave-to {
  transform: translateY(20px) scale(0.95);
}

/* Smooth transitions for modal content */
.nui-modal-header,
.nui-modal-footer {
  transition: border-color 0.2s ease-in-out;
}

/* Focus styles */
.nui-modal:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Close button hover effects */
.close-button:hover {
  background-color: hsl(var(--muted) / 0.8);
}

.close-button:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Scrollbar styling for modal content */
.content-scrollable::-webkit-scrollbar {
  width: 6px;
}

.content-scrollable::-webkit-scrollbar-track {
  background: hsl(var(--muted) / 0.3);
  border-radius: 3px;
}

.content-scrollable::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground) / 0.5);
  border-radius: 3px;
}

.content-scrollable::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground) / 0.7);
}
</style>
