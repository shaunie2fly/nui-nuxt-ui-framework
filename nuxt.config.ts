import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  // Module configuration
  modules: ['@nuxtjs/tailwindcss'],

  // Tailwind CSS configuration
  tailwindcss: {
    config: {
      content: [
        './src/components/**/*.{vue,js,ts}',
        './src/composables/**/*.{js,ts}',
        './src/pages/**/*.{vue,js,ts}',
        './src/layouts/**/*.{vue,js,ts}',
        './playground/**/*.{vue,js,ts}'
      ]
    }
  },

  // Build configuration
  build: {
    transpile: ['@headlessui/vue', '@iconify-json/lucide']
  },

  // TypeScript configuration
  typescript: {
    strict: true,
    typeCheck: true
  },

  // Development tools
  devtools: { enabled: true },

  // Auto-imports
  imports: {
    dirs: ['./src/composables/**']
  },

  // CSS configuration
  css: ['~/assets/css/main.css'],

  // Head configuration
  app: {
    head: {
      title: 'Nuxt UI Framework',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Comprehensive UI standard for Nuxt + Tailwind v4' }
      ]
    }
  },

  // Runtime configuration
  runtimeConfig: {
    public: {
      uiFramework: {
        theme: 'light',
        tokens: {}
      }
    }
  }
})
