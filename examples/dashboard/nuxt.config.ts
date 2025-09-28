// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Modules
  modules: [
    '@nuxt/ui-framework',
    '@pinia/nuxt',
    '@nuxt/devtools'
  ],

  // UI Framework Configuration
  uiFramework: {
    theme: 'system',
    tokens: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a'
        },
        success: {
          50: '#f0fdf4',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d'
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309'
        },
        error: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c'
        }
      },
      spacing: {
        18: '4.5rem',
        88: '22rem'
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem'
      }
    },
    css: {
      preflight: true,
      includeBase: true
    },
    components: {
      global: true,
      autoImport: true
    },
    composables: {
      autoImport: true
    },
    accessibility: {
      reducedMotion: true,
      focusManagement: true,
      ariaAttributes: true
    },
    dev: {
      performanceMonitoring: true,
      componentInspector: true
    }
  },

  // App Configuration
  app: {
    head: {
      title: 'Nuxt Dashboard',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Modern analytics dashboard built with Nuxt UI Framework' },
        { name: 'theme-color', content: '#3b82f6' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  // Runtime Configuration
  runtimeConfig: {
    public: {
      apiBase: process.env.API_BASE_URL || 'https://api.example.com',
      analyticsId: process.env.ANALYTICS_ID || 'default-id'
    },
    private: {
      apiKey: process.env.API_KEY
    }
  },

  // Build Configuration
  build: {
    transpile: ['chart.js', 'vue-chartjs']
  },

  // CSS Configuration
  css: ['~/assets/css/dashboard.css'],

  // TypeScript Configuration
  typescript: {
    strict: true,
    typeCheck: true
  },

  // Development Tools
  devtools: {
    enabled: true
  },

  // Experimental Features
  experimental: {
    componentIslands: true,
    payloadExtraction: false,
    treeshake: true
  },

  // Nitro Configuration
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/']
    },
    compressPublicAssets: true
  },

  // Vite Configuration
  vite: {
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: {
            charts: ['chart.js', 'vue-chartjs'],
            ui: ['@nuxt/ui-framework']
          }
        }
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/assets/css/variables.scss" as *;'
        }
      }
    }
  },

  // Features
  features: {
    inlineStyles: false,
    globalComponentCompilerOptions: {
      isCustomElement: (tag) => tag.includes('-')
    }
  },

  // Hooks
  hooks: {
    'app:created'() {
      console.log('Dashboard app created')
    }
  },

  // Alias
  alias: {
    '@': './',
    '@components': './components',
    '@composables': './composables',
    '@types': './types'
  }
})
