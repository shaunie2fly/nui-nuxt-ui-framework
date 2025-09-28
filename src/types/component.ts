import type { ComputedRef, Ref } from 'vue'

export interface BaseComponentProps {
  /** Additional CSS classes for root element */
  class?: string
  /** Deep styling configuration */
  ui?: UiConfig
  /** Whether component is disabled */
  disabled?: boolean
  /** Unique identifier for the component */
  id?: string
}

export interface InteractiveComponentProps extends BaseComponentProps {
  /** Loading state */
  loading?: boolean
  /** Component variant */
  variant?: string
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
}

export interface FormComponentProps extends InteractiveComponentProps {
  /** Whether field is required */
  required?: boolean
  /** Error message */
  error?: string
  /** Help text */
  helpText?: string
  /** Field label */
  label?: string
  /** Placeholder text */
  placeholder?: string
}

export interface ModelComponentProps<T = any> extends FormComponentProps {
  /** Current value for v-model binding */
  modelValue?: T
}

export interface UiConfig {
  /** Root element classes */
  wrapper?: string
  /** Interactive trigger classes */
  trigger?: string
  /** Panel/overlay classes */
  panel?: string
  /** Main content classes */
  content?: string
  /** Header section classes */
  header?: string
  /** Body section classes */
  body?: string
  /** Footer section classes */
  footer?: string
  /** List item classes */
  item?: string
  /** Icon container classes */
  icon?: string
  /** Label text classes */
  label?: string
  /** Input element classes */
  input?: string
  /** Size-specific configurations */
  sizes?: Record<string, Partial<UiConfig>>
  /** Variant-specific configurations */
  variants?: Record<string, Partial<UiConfig>>
}

export interface Variant {
  /** Variant identifier */
  name: string
  /** Variant purpose */
  description: string
  /** Default Tailwind classes */
  defaultClasses: string
  /** UI configuration for this variant */
  uiConfig?: UiConfig
}

export interface ComponentEvent<T = any> {
  /** Event name in kebab-case */
  name: string
  /** Event payload structure */
  payload?: T
  /** Event description */
  description: string
}

export interface ComponentSlot<T = any> {
  /** Slot name (empty for default slot) */
  name: string
  /** Slot purpose and content */
  description: string
  /** Scoped slot data properties */
  scope?: T
}

export interface ComponentDefinition {
  /** Unique component identifier */
  id: string
  /** Component class name */
  name: string
  /** Component category */
  category: 'elements' | 'forms' | 'overlays' | 'layout' | 'data-display' | 'navigation'
  /** Component props */
  props: Array<ComponentProp>
  /** Component slots */
  slots: Array<ComponentSlot>
  /** Component events */
  events: Array<ComponentEvent>
  /** Component variants */
  variants: Array<Variant>
}

export interface ComponentProp {
  /** Prop name in camelCase */
  name: string
  /** Prop data type */
  type: 'string' | 'number' | 'boolean' | 'array' | 'object' | 'function'
  /** Whether prop is required */
  required: boolean
  /** Default value */
  default?: any
  /** Human-readable description */
  description: string
  /** Validation function signature */
  validator?: string
}

export interface AccessibilitySpec {
  /** WCAG compliance level */
  wcagLevel: '2.1.AA' | '2.1.AAA'
  /** Required ARIA roles */
  roles: string[]
  /** Required ARIA states */
  states: string[]
  /** Required ARIA properties */
  properties: string[]
  /** Supported keyboard interactions */
  keyboardNavigation: string[]
  /** Screen reader compatibility */
  screenReaderSupport: boolean
}

// Type helpers
export type ComponentProps<T> = T extends object ? T : never
export type MaybeComputedRef<T> = T | ComputedRef<T> | Ref<T>

// Event handler types
export type EventHandler<T = any> = (payload: T) => void
export type AsyncEventHandler<T = any> = (payload: T) => Promise<void>

// Common event payloads
export interface ClickEvent {
  event: MouseEvent
  value?: any
}

export interface ChangeEvent<T = any> {
  event: Event
  value: T
  previousValue: T
}

export interface FocusEvent {
  event: FocusEvent
  relatedTarget?: HTMLElement
}

export interface BlurEvent {
  event: FocusEvent
  relatedTarget?: HTMLElement
}

export interface SubmitEvent {
  event: SubmitEvent
  formData: FormData
  valid: boolean
}
