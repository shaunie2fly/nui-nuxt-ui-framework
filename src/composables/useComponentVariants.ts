import { computed, type Ref } from 'vue'
import type { ComponentProps, UiConfig, Variant } from '../types'

export interface UseComponentVariantsOptions<TProps extends ComponentProps> {
  /** Component props */
  props: TProps
  /** Available variants for the component */
  variants: Variant[]
  /** Default variant name */
  defaultVariant?: string
  /** Default size */
  defaultSize?: string
  /** Size classes mapping */
  sizeClasses?: Record<string, string>
}

export interface UseComponentVariantsReturn {
  /** Computed classes for the component */
  classes: Ref<string>
  /** Computed UI configuration */
  uiConfig: Ref<UiConfig>
  /** Current variant */
  currentVariant: Ref<Variant | undefined>
  /** Current size classes */
  currentSizeClasses: Ref<string>
  /** Generate classes for a specific element */
  getElementClasses: (element: keyof UiConfig) => string
  /** Check if a variant is active */
  isVariantActive: (variantName: string) => boolean
}

/**
 * Composable for managing component variants and styling
 */
export function useComponentVariants<TProps extends ComponentProps>(
  options: UseComponentVariantsOptions<TProps>
): UseComponentVariantsReturn {
  const {
    props,
    variants,
    defaultVariant,
    defaultSize = 'md',
    sizeClasses = {}
  } = options

  // Find current variant
  const currentVariant = computed(() => {
    if (!props.variant && !defaultVariant) return undefined
    const variantName = props.variant || defaultVariant
    return variants.find(v => v.name === variantName)
  })

  // Check if variant is active
  const isVariantActive = (variantName: string) => {
    return currentVariant.value?.name === variantName
  }

  // Get size classes
  const currentSizeClasses = computed(() => {
    const size = props.size || defaultSize
    return sizeClasses[size] || sizeClasses[defaultSize] || ''
  })

  // Merge UI configurations
  const uiConfig = computed(() => {
    const baseConfig: UiConfig = {}

    // Start with variant-specific config
    if (currentVariant.value?.uiConfig) {
      Object.assign(baseConfig, currentVariant.value.uiConfig)
    }

    // Merge size-specific config
    const size = props.size || defaultSize
    if (currentVariant.value?.uiConfig?.sizes?.[size]) {
      Object.assign(baseConfig, currentVariant.value.uiConfig.sizes[size])
    }

    // Apply user-provided ui config
    if (props.ui) {
      mergeUiConfig(baseConfig, props.ui)
    }

    return baseConfig
  })

  // Generate root classes
  const classes = computed(() => {
    const baseClasses = currentVariant.value?.defaultClasses || ''
    const sizeClassesValue = currentSizeClasses.value
    const customClasses = props.class || ''

    return [baseClasses, sizeClassesValue, customClasses]
      .filter(Boolean)
      .join(' ')
      .trim()
  })

  // Generate classes for specific elements
  const getElementClasses = (element: keyof UiConfig): string => {
    const elementClasses = uiConfig.value[element] || ''
    return elementClasses.trim()
  }

  return {
    classes,
    uiConfig,
    currentVariant,
    currentSizeClasses,
    getElementClasses,
    isVariantActive
  }
}

/**
 * Deep merge UI configuration objects
 */
function mergeUiConfig(target: UiConfig, source: Partial<UiConfig>): void {
  Object.keys(source).forEach(key => {
    const targetValue = target[key as keyof UiConfig]
    const sourceValue = source[key as keyof UiConfig]

    if (sourceValue === undefined) return

    if (typeof targetValue === 'object' && targetValue !== null && typeof sourceValue === 'object') {
      Object.assign(targetValue, sourceValue)
    } else {
      target[key as keyof UiConfig] = sourceValue as any
    }
  })
}

/**
 * Helper to create variant configurations
 */
export function createVariant(
  name: string,
  description: string,
  defaultClasses: string,
  uiConfig?: Partial<UiConfig>
): Variant {
  return {
    name,
    description,
    defaultClasses,
    uiConfig: uiConfig || {}
  }
}

/**
 * Helper to create size class mappings
 */
export function createSizeClasses(
  base: string,
  sizes: Record<string, string> = {}
): Record<string, string> {
  const defaultSizes = {
    xs: `${base} px-2 py-1 text-xs`,
    sm: `${base} px-3 py-1.5 text-sm`,
    md: `${base} px-4 py-2 text-base`,
    lg: `${base} px-6 py-3 text-lg`,
    xl: `${base} px-8 py-4 text-xl`
  }

  return { ...defaultSizes, ...sizes }
}
