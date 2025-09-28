import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import type { Ref } from 'vue'
import type { AccessibilityProps } from '../types'

export interface UseAccessibilityOptions extends AccessibilityProps {
  /** Whether to enable keyboard navigation */
  enableKeyboardNavigation?: boolean
  /** Whether to enable focus trapping */
  enableFocusTrap?: boolean
  /** Whether to enable ARIA attributes */
  enableAriaAttributes?: boolean
  /** Custom keyboard handlers */
  keyboardHandlers?: Record<string, (event: KeyboardEvent) => void>
}

export interface UseAccessibilityReturn {
  /** Whether the element is focused */
  isFocused: Ref<boolean>
  /** Whether focus is within the element (for focus trap) */
  focusWithin: Ref<boolean>
  /** ARIA attributes computed object */
  ariaAttributes: Ref<Record<string, string | boolean>>
  /** Focus the element */
  focus: () => void
  /** Blur the element */
  blur: () => void
  /** Trap focus within the element */
  trapFocus: () => void
  /** Release focus trap */
  releaseFocus: () => void
  /** Handle keyboard events */
  handleKeyDown: (event: KeyboardEvent) => void
  /** Generate unique ID */
  generateId: (prefix?: string) => string
  /** Announce message to screen readers */
  announce: (message: string, priority?: 'polite' | 'assertive') => void
}

/**
 * Composable for managing accessibility features
 */
export function useAccessibility(
  options: UseAccessibilityOptions = {}
): UseAccessibilityReturn {
  const {
    role,
    ariaLabel,
    ariaLabelledby,
    ariaDescribedby,
    expanded,
    current,
    selected,
    tabIndex = 0,
    enableKeyboardNavigation = true,
    enableFocusTrap = false,
    enableAriaAttributes = true,
    keyboardHandlers = {}
  } = options

  // Reactive state
  const isFocused = ref(false)
  const focusWithin = ref(false)
  const elementRef = ref<HTMLElement>()
  const focusTrapRef = ref<{ release:() => void }>()

  // Computed ARIA attributes
  const ariaAttributes = computed(() => {
    const attributes: Record<string, string | boolean> = {}

    if (!enableAriaAttributes) return attributes

    if (role) attributes.role = role
    if (ariaLabel) attributes['aria-label'] = ariaLabel
    if (ariaLabelledby) attributes['aria-labelledby'] = ariaLabelledby
    if (ariaDescribedby) attributes['aria-describedby'] = ariaDescribedby
    if (expanded !== undefined) attributes['aria-expanded'] = expanded
    if (current !== undefined) attributes['aria-current'] = current ? 'page' : false
    if (selected !== undefined) attributes['aria-selected'] = selected

    return attributes
  })

  // Focus management
  const focus = () => {
    nextTick(() => {
      elementRef.value?.focus()
    })
  }

  const blur = () => {
    elementRef.value?.blur()
  }

  // Focus trap implementation
  const trapFocus = () => {
    if (!enableFocusTrap || !elementRef.value) return

    releaseFocus()

    const element = elementRef.value
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as NodeListOf<HTMLElement>

    if (focusableElements.length === 0) return

    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return

      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          event.preventDefault()
          lastElement.focus()
        }
      } else {
        if (document.activeElement === lastElement) {
          event.preventDefault()
          firstElement.focus()
        }
      }
    }

    element.addEventListener('keydown', handleKeyDown)
    focusWithin.value = true

    focusTrapRef.value = {
      release: () => {
        element.removeEventListener('keydown', handleKeyDown)
        focusWithin.value = false
      }
    }
  }

  const releaseFocus = () => {
    focusTrapRef.value?.release()
    focusTrapRef.value = undefined
  }

  // Keyboard navigation
  const handleKeyDown = (event: KeyboardEvent) => {
    if (!enableKeyboardNavigation) return

    // Handle custom keyboard handlers
    const handler = keyboardHandlers[event.key]
    if (handler) {
      handler(event)
      return
    }

    // Default keyboard behaviors
    switch (event.key) {
    case 'Enter':
    case ' ':
      if (role === 'button' || role === 'link') {
        event.preventDefault()
        elementRef.value?.click()
      }
      break

    case 'Escape':
      if (enableFocusTrap) {
        event.preventDefault()
        releaseFocus()
      }
      break

    case 'Tab':
      if (enableFocusTrap) {
        // Let the focus trap handle Tab
        return
      }
      break
    }
  }

  // Utility functions
  const generateId = (prefix = 'nui'): string => {
    return `${prefix}-${Math.random().toString(36).substr(2, 9)}`
  }

  const announce = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', priority)
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message

    document.body.appendChild(announcement)

    // Remove after announcement
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }

  // Event listeners
  const handleFocus = () => {
    isFocused.value = true
  }

  const handleBlur = () => {
    isFocused.value = false
  }

  // Lifecycle
  onMounted(() => {
    const element = elementRef.value
    if (!element) return

    element.addEventListener('focus', handleFocus)
    element.addEventListener('blur', handleBlur)
    element.addEventListener('keydown', handleKeyDown)

    // Set initial ARIA attributes
    Object.entries(ariaAttributes.value).forEach(([key, value]) => {
      if (value !== undefined && value !== false) {
        element.setAttribute(key, String(value))
      }
    })
  })

  onUnmounted(() => {
    const element = elementRef.value
    if (!element) return

    element.removeEventListener('focus', handleFocus)
    element.removeEventListener('blur', handleBlur)
    element.removeEventListener('keydown', handleKeyDown)

    releaseFocus()
  })

  return {
    isFocused,
    focusWithin,
    ariaAttributes,
    focus,
    blur,
    trapFocus,
    releaseFocus,
    handleKeyDown,
    generateId,
    announce
  }
}

/**
 * Helper for creating keyboard navigation handlers
 */
export function createKeyboardHandlers(
  handlers: Record<string, (event: KeyboardEvent) => void>
): Record<string, (event: KeyboardEvent) => void> {
  return handlers
}

/**
 * Helper for common keyboard navigation patterns
 */
export const keyboardPatterns = {
  // Arrow key navigation for lists
  arrowNavigation: (
    items: HTMLElement[],
    currentIndex: number,
    setCurrentIndex: (index: number) => void,
    loop = true
  ) => (event: KeyboardEvent) => {
    const { key } = event

    if (key === 'ArrowDown' || key === 'ArrowRight') {
      event.preventDefault()
      const nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : loop ? 0 : currentIndex
      setCurrentIndex(nextIndex)
      items[nextIndex]?.focus()
    } else if (key === 'ArrowUp' || key === 'ArrowLeft') {
      event.preventDefault()
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : loop ? items.length - 1 : currentIndex
      setCurrentIndex(prevIndex)
      items[prevIndex]?.focus()
    }
  },

  // Home/End navigation for lists
  homeEndNavigation: (
    items: HTMLElement[],
    setCurrentIndex: (index: number) => void
  ) => (event: KeyboardEvent) => {
    const { key } = event

    if (key === 'Home') {
      event.preventDefault()
      setCurrentIndex(0)
      items[0]?.focus()
    } else if (key === 'End') {
      event.preventDefault()
      setCurrentIndex(items.length - 1)
      items[items.length - 1]?.focus()
    }
  }
}
