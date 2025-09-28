import { ref, readonly } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  const runtimeConfig = useRuntimeConfig()
  const config = runtimeConfig.public.uiFramework

  // Initialize theme system
  const themeCookie = useCookie('nui-theme', {
    default: () => config.theme,
    maxAge: 60 * 60 * 24 * 365, // 1 year
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  })

  // Determine initial theme
  const getInitialTheme = () => {
    const savedTheme = themeCookie.value
    if (savedTheme === 'auto') {
      return process.client && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    }
    return savedTheme || config.theme
  }

  const currentTheme = ref<'light' | 'dark' | 'auto'>(getInitialTheme())

  // Apply theme to DOM
  const applyTheme = (theme: string) => {
    if (process.client) {
      const actualTheme = theme === 'auto'
        ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : theme

      document.documentElement.setAttribute('data-theme', actualTheme)

      // Update theme cookie
      themeCookie.value = theme
    }
  }

  // Apply initial theme
  applyTheme(currentTheme.value)

  // Theme composable with enhanced functionality
  const useTheme = () => {
    const themeState = ref(currentTheme.value)

    const toggle = () => {
      const newTheme = themeState.value === 'light' ? 'dark' : 'light'
      setTheme(newTheme)
    }

    const setTheme = (newTheme: 'light' | 'dark' | 'auto') => {
      themeState.value = newTheme
      currentTheme.value = newTheme
      applyTheme(newTheme)

      // Emit theme change event
      if (nuxtApp.$nui?.events) {
        nuxtApp.$nui.events.emitThemeChange(newTheme)
      }
    }

    const getEffectiveTheme = () => {
      if (themeState.value === 'auto') {
        return process.client && window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
      }
      return themeState.value
    }

    return {
      theme: readonly(themeState),
      effectiveTheme: computed(getEffectiveTheme),
      toggle,
      set: setTheme
    }
  }

  // Global UI Framework instance
  nuxtApp.provide('nui', {
    theme: config.theme,
    tokens: config.tokens,
    globalUiConfig: config.globalUiConfig,
    accessibility: config.accessibility,
    icons: config.icons,

    // Theme methods
    setTheme: (theme: 'light' | 'dark' | 'auto') => {
      const themeComposable = useTheme()
      themeComposable.set(theme)
    },

    getTheme: () => {
      return currentTheme.value
    },

    getEffectiveTheme: () => {
      if (currentTheme.value === 'auto') {
        return process.client && window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
      }
      return currentTheme.value
    },

    // Event system
    events: {
      onThemeChange: [] as Array<(theme: string) => void>,
      emitThemeChange(theme: string) {
        this.onThemeChange.forEach(callback => callback(theme))
      },
      onThemeChange(callback: (theme: string) => void) {
        this.onThemeChange.push(callback)
        // Return unsubscribe function
        return () => {
          const index = this.onThemeChange.indexOf(callback)
          if (index > -1) {
            this.onThemeChange.splice(index, 1)
          }
        }
      }
    },

    // Configuration helpers
    updateTokens: (newTokens: Record<string, any>) => {
      Object.assign(config.tokens, newTokens)
    },

    updateGlobalConfig: (newConfig: Record<string, any>) => {
      Object.assign(config.globalUiConfig, newConfig)
    }
  })

  // Listen for system theme changes
  if (process.client && currentTheme.value === 'auto') {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      applyTheme('auto')
      nuxtApp.$nui.events.emitThemeChange(e.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange)

    // Cleanup on app unmount
    onUnmounted(() => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange)
    })
  }

  // Provide theme composable globally
  provide('useTheme', useTheme)

  // Accessibility initialization
  if (process.client && config.accessibility) {
    // Apply reduced motion if preferred
    if (config.accessibility.reducedMotion) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) {
        document.documentElement.setAttribute('data-reduced-motion', 'true')
      }

      // Listen for reduced motion preference changes
      const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      const handleReducedMotionChange = (e: MediaQueryListEvent) => {
        document.documentElement.setAttribute('data-reduced-motion', e.matches ? 'true' : 'false')
      }

      reducedMotionQuery.addEventListener('change', handleReducedMotionChange)

      onUnmounted(() => {
        reducedMotionQuery.removeEventListener('change', handleReducedMotionChange)
      })
    }
  }

  // Initialize components and provide global utilities
  nuxtApp.hook('app:created', () => {
    // Additional initialization can be added here
  })
})
