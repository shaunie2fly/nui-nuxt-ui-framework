import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import type { Ref } from 'vue'
import type { ThemeConfig } from '../types'

export interface UseThemeOptions {
  /** Initial theme mode */
  initialMode?: 'light' | 'dark' | 'system'
  /** Whether to respect system preference */
  respectSystemPreference?: boolean
  /** Theme storage key */
  storageKey?: string
}

export interface UseThemeReturn {
  /** Current theme mode */
  mode: Ref<'light' | 'dark' | 'system'>
  /** Current effective theme (light or dark) */
  effectiveTheme: Ref<'light' | 'dark'>
  /** Whether dark mode is active */
  isDark: Ref<boolean>
  /** Set theme mode */
  setMode: (mode: 'light' | 'dark' | 'system') => void
  /** Toggle between light and dark */
  toggle: () => void
  /** Theme configuration */
  config: Ref<ThemeConfig>
  /** Update theme configuration */
  updateConfig: (newConfig: Partial<ThemeConfig>) => void
}

/**
 * Composable for managing theme state and configuration
 */
export function useTheme(options: UseThemeOptions = {}): UseThemeReturn {
  const {
    initialMode = 'system',
    respectSystemPreference = true,
    storageKey = 'nui-theme'
  } = options

  // Reactive state
  const mode = ref<'light' | 'dark' | 'system'>(initialMode)
  const systemPrefersDark = ref(false)
  const config = ref<ThemeConfig>({
    mode: initialMode,
    respectSystemPreference,
    customColors: {},
    customFontSizes: {},
    customSpacing: {}
  })

  // Computed effective theme
  const effectiveTheme = computed<'light' | 'dark'>(() => {
    if (mode.value === 'system' && respectSystemPreference) {
      return systemPrefersDark.value ? 'dark' : 'light'
    }
    return mode.value
  })

  const isDark = computed(() => effectiveTheme.value === 'dark')

  // Methods
  const setMode = (newMode: 'light' | 'dark' | 'system') => {
    mode.value = newMode
    saveToStorage()
    applyTheme()
  }

  const toggle = () => {
    setMode(isDark.value ? 'light' : 'dark')
  }

  const updateConfig = (newConfig: Partial<ThemeConfig>) => {
    config.value = { ...config.value, ...newConfig }
    applyTheme()
  }

  // Storage helpers
  const saveToStorage = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        mode: mode.value,
        config: config.value
      }))
    } catch (error) {
      console.warn('Failed to save theme to localStorage:', error)
    }
  }

  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed.mode) {
          mode.value = parsed.mode
        }
        if (parsed.config) {
          config.value = { ...config.value, ...parsed.config }
        }
      }
    } catch (error) {
      console.warn('Failed to load theme from localStorage:', error)
    }
  }

  // System preference detection
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

  const handleSystemPreferenceChange = (e: MediaQueryListEvent) => {
    systemPrefersDark.value = e.matches
  }

  const setupSystemPreference = () => {
    systemPrefersDark.value = mediaQuery.matches
    mediaQuery.addEventListener('change', handleSystemPreferenceChange)
  }

  const cleanupSystemPreference = () => {
    mediaQuery.removeEventListener('change', handleSystemPreferenceChange)
  }

  // Theme application
  const applyTheme = () => {
    const root = document.documentElement

    // Apply theme attribute
    root.setAttribute('data-theme', effectiveTheme.value)

    // Apply dark mode class
    if (isDark.value) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    // Apply custom colors if provided
    if (config.value.customColors) {
      Object.entries(config.value.customColors).forEach(([key, value]) => {
        root.style.setProperty(`--color-${key}`, value)
      })
    }

    // Apply custom font sizes if provided
    if (config.value.customFontSizes) {
      Object.entries(config.value.customFontSizes).forEach(([key, value]) => {
        root.style.setProperty(`--text-${key}`, value)
      })
    }

    // Apply custom spacing if provided
    if (config.value.customSpacing) {
      Object.entries(config.value.customSpacing).forEach(([key, value]) => {
        root.style.setProperty(`--space-${key}`, value)
      })
    }
  }

  // Lifecycle
  onMounted(() => {
    loadFromStorage()
    setupSystemPreference()
    applyTheme()
  })

  onUnmounted(() => {
    cleanupSystemPreference()
  })

  // Watch for config changes
  watch(config, saveToStorage, { deep: true })

  return {
    mode,
    effectiveTheme,
    isDark,
    setMode,
    toggle,
    config,
    updateConfig
  }
}
