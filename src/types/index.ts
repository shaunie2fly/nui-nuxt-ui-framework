// Type exports for the Nuxt UI Framework

export * from './component'

// Theme types
export interface ThemeConfig {
  /** Current theme mode */
  mode: 'light' | 'dark' | 'system'
  /** Whether to respect system preference */
  respectSystemPreference?: boolean
  /** Custom theme overrides */
  customColors?: Record<string, string>
  /** Custom font sizes */
  customFontSizes?: Record<string, string>
  /** Custom spacing scale */
  customSpacing?: Record<string, string>
}

// Utility types
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type ColorVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
export type LoadingState = 'idle' | 'loading' | 'success' | 'error'

// Component category types
export type ComponentCategory =
  | 'elements'
  | 'forms'
  | 'overlays'
  | 'layout'
  | 'data-display'
  | 'navigation'

// Navigation types
export interface NavigationItem {
  /** Unique identifier */
  id: string
  /** Display label */
  label: string
  /** Navigation URL */
  to?: string
  /** Icon identifier */
  icon?: string
  /** Badge text or number */
  badge?: string | number
  /** Whether the item is active */
  active?: boolean
  /** Whether the item is disabled */
  disabled?: boolean
  /** Child navigation items */
  children?: NavigationItem[]
}

// Table types
export interface TableColumn {
  /** Column key or accessor */
  key: string
  /** Column header label */
  label: string
  /** Whether the column is sortable */
  sortable?: boolean
  /** Column alignment */
  align?: 'left' | 'center' | 'right'
  /** Column width */
  width?: string
  /** Custom cell renderer */
  render?: (value: any, row: any) => any
}

// Form validation types
export interface ValidationRule {
  /** Rule name */
  name: string
  /** Validation function */
  validate: (value: any) => boolean | Promise<boolean>
  /** Error message */
  message: string
}

export interface ValidationState {
  /** Whether the field is valid */
  valid: boolean
  /** Error messages */
  errors: string[]
  /** Whether the field has been touched */
  touched: boolean
  /** Whether the field is dirty */
  dirty: boolean
}

// Animation types
export interface AnimationConfig {
  /** Animation duration in milliseconds */
  duration?: number
  /** Animation easing function */
  easing?: string
  /** Animation delay in milliseconds */
  delay?: number
  /** Whether animation should repeat */
  repeat?: boolean
  /** Animation direction */
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse'
}
