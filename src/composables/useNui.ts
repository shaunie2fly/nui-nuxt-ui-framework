import { provide, inject, type InjectionKey } from 'vue'
import type { ThemeConfig } from '../types'
import { useTheme } from './useTheme'

export interface NuiConfig {
  /** Theme configuration */
  theme?: Partial<ThemeConfig>
  /** Whether to enable animations */
  enableAnimations?: boolean
  /** Whether to enable transitions */
  enableTransitions?: boolean
  /** Default component variants */
  defaultVariants?: Record<string, string>
  /** Custom component configurations */
  componentConfigs?: Record<string, any>
}

export interface NuiContext {
  /** Global configuration */
  config: NuiConfig
  /** Theme methods */
  theme: ReturnType<typeof useTheme>
  /** Update global configuration */
  updateConfig: (newConfig: Partial<NuiConfig>) => void
}

const NUI_SYMBOL: InjectionKey<NuiContext> = Symbol('nui')

/**
 * Global Nui configuration and context
 */
export function useNui(): NuiContext {
  const context = inject(NUI_SYMBOL)
  if (!context) {
    throw new Error('useNui must be used within a NuiProvider')
  }
  return context
}

/**
 * Provide Nui context to the component tree
 */
export function provideNui(config: NuiConfig = {}): NuiContext {
  const theme = useTheme(config.theme)

  const context: NuiContext = {
    config,
    theme,
    updateConfig: (newConfig: Partial<NuiConfig>) => {
      Object.assign(context.config, newConfig)

      // Update theme if provided
      if (newConfig.theme) {
        context.theme.updateConfig(newConfig.theme)
      }
    }
  }

  provide(NUI_SYMBOL, context)
  return context
}

/**
 * Nui provider component
 */
export const NuiProvider = {
  name: 'NuiProvider',

  props: {
    /** Initial configuration */
    config: {
      type: Object as () => NuiConfig,
      default: () => ({})
    }
  },

  setup(props: { config: NuiConfig }, { slots }) {
    provideNui(props.config)
    return () => slots.default?.()
  }
}
