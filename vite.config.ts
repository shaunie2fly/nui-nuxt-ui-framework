import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { globSync } from 'glob'

// Tree-shaking plugins
const treeShakingPlugins = [
  {
    name: 'tree-shaking-helper',
    generateBundle(options, bundle) {
      // Add tree-shaking hints to bundle
      Object.keys(bundle).forEach(fileName => {
        const chunk = bundle[fileName]
        if (chunk.type === 'chunk') {
          // Add tree-shaking comments
          chunk.code += `\n//# sourceMappingURL=${fileName}.map`
        }
      })
    }
  }
]

export default defineConfig(({ mode }) => {
  const isLib = mode === 'lib'

  if (isLib) {
    // Library build configuration
    return {
      plugins: [vue(), ...treeShakingPlugins],

      build: {
        lib: {
          entry: {
            index: resolve(__dirname, 'src/index.ts'),
            // Auto-generate component entries
            ...globSync('src/components/**/*.vue').reduce((acc, file) => {
              const path = file.replace('src/components/', '').replace('.vue', '')
              const key = `components/${path}`
              acc[key] = resolve(__dirname, file)
              return acc
            }, {}),
            // Auto-generate composable entries
            ...globSync('src/composables/**/*.ts').reduce((acc, file) => {
              const path = file.replace('src/composables/', '').replace('.ts', '')
              const key = `composables/${path}`
              acc[key] = resolve(__dirname, file)
              return acc
            }, {})
          },
          name: 'Nui',
          fileName: (format, entryName) => {
            if (format === 'es') {
              return `${entryName}.mjs`
            }
            return `${entryName}.js`
          },
          formats: ['es', 'cjs']
        },
        rollupOptions: {
          external: ['vue', '@headlessui/vue', '@iconify-json/lucide', '@vueuse/core'],
          output: {
            globals: {
              vue: 'Vue',
              '@headlessui/vue': 'HeadlessUI',
              '@iconify-json/lucide': 'LucideIcons',
              '@vueuse/core': 'VueUse'
            },
            assetFileNames: (assetInfo) => {
              if (assetInfo.name === 'style.css') {
                return 'style.css'
              }
              return assetInfo.name || 'asset'
            },
            // Generate separate declarations for each entry
            entryFileNames: (chunkInfo) => {
              const { facadeModuleId } = chunkInfo
              if (facadeModuleId) {
                const relativePath = facadeModuleId.replace(resolve(__dirname, 'src/'), '')
                return `${relativePath.replace('.vue', '').replace('.ts', '').replace(/^\//, '')}.[format]`
              }
              return '[name].[format]'
            },
            // Tree-shaking optimizations
            exports: 'named',
            preserveEntrySignatures: 'strict'
          }
        },
        cssCodeSplit: false,
        sourcemap: true,
        // Generate TypeScript declarations
        emptyOutDir: false
      },

      resolve: {
        alias: {
          '@': resolve(__dirname, 'src')
        }
      },

      css: {
        devSourcemap: true,
        preprocessorOptions: {
          css: {
            charset: false
          }
        }
      },

      // Type declaration generation
      esbuild: {
        pure: ['console.log', 'debugger']
      }
    }
  }

  // Development build configuration
  return {
    plugins: [vue()],

    build: {
      rollupOptions: {
        external: ['vue', '@headlessui/vue', '@iconify-json/lucide', '@vueuse/core']
      }
    },

    resolve: {
      alias: {
        '@': resolve(__dirname, 'src')
      }
    },

    css: {
      devSourcemap: true,
      preprocessorOptions: {
        css: {
          charset: false
        }
      }
    },

    server: {
      port: 3000,
      fs: {
        allow: ['..']
      }
    }
  }
})
