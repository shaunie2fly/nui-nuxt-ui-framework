import type { StorybookConfig } from '@storybook/vue3-vite'

const config: StorybookConfig = {
  stories: [
    '../src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../docs/**/*.mdx',
    '../playground/**/*.stories.@(js|jsx|mjs|ts|tsx)'
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-styling'
  ],
  framework: {
    name: '@storybook/vue3-vite',
    options: {}
  },
  viteFinal: async (config) => {
    return {
      ...config,
      define: {
        ...config.define,
        global: 'window'
      },
      css: {
        preprocessorOptions: {
          css: {
            charset: false
          }
        }
      },
      resolve: {
        alias: {
          '@': '/src',
          '@/components': '/src/components',
          '@/composables': '/src/composables',
          '@/assets': '/src/assets',
          '@/types': '/src/types',
          '@/utils': '/src/utils'
        }
      },
      css: {
        postcss: {
          plugins: [
            require('tailwindcss'),
            require('autoprefixer')
          ]
        }
      }
    }
  },
  docs: {
    autodocs: 'tag',
    defaultName: 'Documentation'
  },
  typescript: {
    check: false,
    reactDocgen: false,
    checkOptions: {
      tsconfigPath: './tsconfig.json',
      webpack: false,
      include: ['src/**/*', '../src/**/*']
    }
  }
}

export default config