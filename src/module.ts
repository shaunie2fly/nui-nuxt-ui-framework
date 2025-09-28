import { defineNuxtModule, addPlugin, addComponentsDir, addImportsDir, addImports, createResolver } from '@nuxt/kit'
import { fileURLToPath } from 'url'

// Enhanced module options interface
export interface ModuleOptions {
  /**
   * Theme configuration
   * @default 'light'
   */
  theme?: 'light' | 'dark' | 'auto'

  /**
   * Design tokens for customization
   */
  tokens?: {
    colors?: Record<string, string>
    spacing?: Record<string, string>
    typography?: Record<string, string>
    borderRadius?: Record<string, string>
    shadows?: Record<string, string>
  }

  /**
   * Global UI configuration
   */
  globalUiConfig?: Record<string, any>

  /**
   * Enable CSS imports
   * @default true
   */
  css?: boolean

  /**
   * Enable auto-imports for components
   * @default true
   */
  components?: boolean

  /**
   * Enable composables auto-imports
   * @default true
   */
  composables?: boolean

  /**
   * Enable headless UI components
   * @default true
   */
  headless?: boolean

  /**
   * Enable icon support
   * @default true
   */
  icons?: boolean

  /**
   * Accessibility features
   */
  accessibility?: {
    /**
     * Enable ARIA attributes by default
     * @default true
     */
    ariaLabels?: boolean

    /**
     * Enable keyboard navigation
     * @default true
     */
    keyboardNav?: boolean

    /**
     * Enable reduced motion support
     * @default true
     */
    reducedMotion?: boolean
  }

  /**
   * Development features
   */
  dev?: {
    /**
     * Enable component devtools
     * @default true
     */
    devtools?: boolean

    /**
     * Enable hot reload for components
     * @default true
     */
    hmr?: boolean
  }
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@nuxt/ui-framework',
    configKey: 'uiFramework',
    compatibility: {
      nuxt: '^3.0.0'
    }
  },

  defaults: {
    theme: 'auto',
    tokens: {},
    globalUiConfig: {},
    css: true,
    components: true,
    composables: true,
    headless: true,
    icons: true,
    accessibility: {
      ariaLabels: true,
      keyboardNav: true,
      reducedMotion: true
    },
    dev: {
      devtools: true,
      hmr: true
    }
  },

  setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)

    // Add CSS
    if (options.css) {
      nuxt.options.css.push(resolve('./src/assets/css/main.css'))
    }

    // Add components directory with advanced configuration
    if (options.components) {
      addComponentsDir({
        path: resolve('./src/components'),
        global: true,
        prefix: 'Nui',
        watch: options.dev?.hmr,
        level: 1,
        extendComponent: (component) => {
          // Add metadata for devtools
          component.meta = component.meta || {}
          component.meta.category = component.path.split('/')[component.path.split('/').length - 2]
          return component
        }
      })
    }

    // Add composables directory
    if (options.composables) {
      addImportsDir(resolve('./src/composables'))
    }

    // Add specific imports for better tree-shaking and IntelliSense
    addImports([
      {
        name: 'useTheme',
        from: '@nuxt/ui-framework',
        as: 'useTheme'
      },
      {
        name: 'useComponentVariants',
        from: '@nuxt/ui-framework',
        as: 'useComponentVariants'
      },
      {
        name: 'useAccessibility',
        from: '@nuxt/ui-framework',
        as: 'useAccessibility'
      },
      {
        name: 'useNui',
        from: '@nuxt/ui-framework',
        as: 'useNui'
      },
      {
        name: 'useToast',
        from: '@nuxt/ui-framework',
        as: 'useToast'
      }
    ])

    // Add plugins for global functionality
    addPlugin(resolve('./runtime/plugin'))

    // Add theme plugin
    addPlugin(resolve('./runtime/theme-plugin'))

    // Add accessibility plugin
    addPlugin(resolve('./runtime/accessibility-plugin'))

    // Provide runtime configuration
    nuxt.options.runtimeConfig.public.uiFramework = {
      theme: options.theme,
      tokens: options.tokens,
      globalUiConfig: options.globalUiConfig,
      accessibility: options.accessibility,
      icons: options.icons
    }

    // Build configuration with optimizations
    nuxt.options.build.transpile.push(
      '@headlessui/vue',
      '@iconify-json/lucide',
      '@vueuse/core',
      '@nuxt/ui-framework'
    )

    // Extend Vite configuration for better tree-shaking and HMR
    nuxt.hook('vite:extendConfig', (config) => {
      config.optimizeDeps = config.optimizeDeps || {}
      config.optimizeDeps.include = config.optimizeDeps.include || [
        '@headlessui/vue',
        '@iconify-json/lucide',
        '@vueuse/core',
        'vue'
      ]

      // Configure build output for better tree-shaking
      config.build = config.build || {}
      config.build.rollupOptions = config.build.rollupOptions || {}
      config.build.rollupOptions.output = config.build.rollupOptions.output || {
        exports: 'named',
        globals: {
          vue: 'Vue'
        },
        preserveEntrySignatures: 'strict'
      }

      // Enable HMR for better development experience
      if (options.dev?.hmr) {
        config.server = config.server || {}
        config.server.hmr = config.server.hmr || {}
        config.server.hmr.overlay = false
      }
    })

    // Configure Nitro for better SSR support
    nuxt.hook('nitro:config', (nitroConfig) => {
      nitroConfig.imports = nitroConfig.imports || {}
      nitroConfig.imports.presets = nitroConfig.imports.presets || []
      nitroConfig.imports.presets.push({
        from: '@nuxt/ui-framework',
        imports: ['useTheme', 'useComponentVariants', 'useAccessibility', 'useNui']
      })
    })

    // Add TypeScript declarations
    nuxt.hook('prepare:types', ({ references }) => {
      references.push({
        path: resolve('./types/module.d.ts')
      })
    })

    // Auto-imports configuration
    if (options.components) {
      nuxt.hook('imports:dirs', (dirs) => {
        dirs.push({
          path: resolve('./src/components'),
          prefix: 'Nui',
          global: true
        })
      })
    }

    // Add devtools integration
    if (options.dev?.devtools) {
      nuxt.hook('devtools:customTabs', (tabs) => {
        tabs.push({
          name: 'nui-framework',
          title: 'NUI Framework',
          icon: 'i-lucide-palette',
          view: {
            type: 'iframe',
            src: '/__nuxt_devtools__/nui-framework'
          }
        })
      })
    }
  }
})

// Export types for TypeScript users
export type { ModuleOptions }

// Extend Nuxt schema
declare module '@nuxt/schema' {
  interface RuntimeConfig {
    uiFramework: {
      theme: 'light' | 'dark' | 'auto'
      tokens: {
        colors?: Record<string, string>
        spacing?: Record<string, string>
        typography?: Record<string, string>
        borderRadius?: Record<string, string>
        shadows?: Record<string, string>
      }
      globalUiConfig: Record<string, any>
      accessibility: {
        ariaLabels: boolean
        keyboardNav: boolean
        reducedMotion: boolean
      }
      icons: boolean
    }
  }

  interface PublicRuntimeConfig {
    uiFramework: {
      theme: 'light' | 'dark' | 'auto'
      tokens: {
        colors?: Record<string, string>
        spacing?: Record<string, string>
        typography?: Record<string, string>
        borderRadius?: Record<string, string>
        shadows?: Record<string, string>
      }
      globalUiConfig: Record<string, any>
      accessibility: {
        ariaLabels: boolean
        keyboardNav: boolean
        reducedMotion: boolean
      }
      icons: boolean
    }
  }
}
