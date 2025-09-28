# Advanced Theming & Customization - Video Script

**Video Title:** Master Nuxt UI Framework Theming - Advanced Customization Guide
**Duration:** 25 minutes
**Level:** Advanced

## Script

### [0:00-1:00] - Introduction

*[Dynamic intro showing multiple themes switching]*
*[Upbeat tech music]*
*[Show title card with theme examples]*

**Host (energetic):** Welcome back to the Nuxt UI Framework series! In today's advanced tutorial, we're diving deep into the theming system that makes this framework so powerful. We'll go beyond basic colors and create professional, brand-specific designs that will make your applications stand out.

*[Show quick montage of different theme variations]*
**Host:** By the end of this video, you'll know how to create custom themes, implement dynamic theming, and build multi-brand applications using Nuxt UI Framework.

### [1:00-2:00] - What We'll Build

**Host:** Today we're building a theme studio application that demonstrates:
- Custom design tokens
- Multiple brand themes
- Real-time theme switching
- Advanced CSS custom properties
- Component-level overrides
- Theme export/import functionality

*[Show final application preview]*
**Host:** This isn't just about changing colors – we're building a complete theming system that you can use in production applications.

### [2:00-3:30] - Understanding the Theme System

*[Switch to code editor with theme visualization]*
**Host:** Before we start building, let's understand how the theme system works under the hood.

*[Explain concepts with visual diagrams]*
**Host:** The framework uses a three-layer theming approach:

1. **Design Tokens** - Core CSS custom properties
2. **Component Variants** - Pre-built component styles
3. **Custom Overrides** - Your custom modifications

*[Show code structure]*
```css
/* Layer 1: Design Tokens */
:root {
  --color-primary: 59 130 246; /* blue-500 */
  --color-background: 0 0% 100%;
  --radius: 0.5rem;
}

/* Layer 2: Component Variants */
.nui-button[data-variant="primary"] {
  background-color: rgb(var(--color-primary));
}

/* Layer 3: Custom Overrides */
.nui-button.brand-button {
  /* Your custom styles */
}
```

### [3:30-5:30] - Setting Up the Theme Studio

**Host:** Let's create our theme studio project:

*[Create new project]*
```bash
npx nuxi@latest init theme-studio
cd theme-studio
npm install
npm install @nuxt/ui-framework chroma-js
```

*[Create basic theme structure]*
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxt/ui-framework'],
  uiFramework: {
    theme: 'custom',
    css: true,
    components: {
      autoImport: true
    }
  }
})
```

**Host:** We're using chroma-js for color manipulation, which will help us generate harmonious color palettes.

### [5:30-8:00] - Creating Custom Design Tokens

**Host:** Now let's create our custom design tokens. Create a new file for our theme configuration:

*[Create assets/css/theme.css]*
```css
@import url('@nuxt/ui-framework/assets/css/main.css');

:root {
  /* Base Colors */
  --color-primary: 139 92 246; /* violet-500 */
  --color-secondary: 236 72 153; /* pink-500 */
  --color-accent: 34 197 94; /* green-500 */

  /* Generated Colors */
  --color-primary-50: 245 243 255;
  --color-primary-100: 237 233 254;
  --color-primary-200: 221 214 254;
  --color-primary-300: 196 181 253;
  --color-primary-400: 167 139 250;
  --color-primary-500: 139 92 246;
  --color-primary-600: 124 58 237;
  --color-primary-700: 109 40 217;
  --color-primary-800: 91 33 182;
  --color-primary-900: 76 29 149;

  /* Background Colors */
  --color-background: 0 0% 100%;
  --color-foreground: 222 84% 4.9%;
  --color-muted: 210 40% 96%;
  --color-muted-foreground: 215 16% 47%;

  /* Border Colors */
  --color-border: 214 32% 91%;
  --color-input: 214 32% 91%;

  /* Radius */
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;

  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  --spacing-2xl: 2.5rem;

  /* Typography */
  --font-sans: ui-sans-serif, system-ui, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, monospace;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
}

[data-theme="dark"] {
  --color-background: 222 84% 4.9%;
  --color-foreground: 210 40% 98%;
  --color-muted: 217 32% 17%;
  --color-muted-foreground: 215 20% 65%;
  --color-border: 217 32% 17%;
  --color-input: 217 32% 17%;
}
```

### [8:00-10:30] - Creating Theme Composables

**Host:** Let's create a powerful composable for managing our themes:

*[Create composables/useThemeStudio.ts]*
```typescript
import chroma from 'chroma-js'

export interface ThemeConfig {
  name: string
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    foreground: string
  }
  radius: {
    sm: string
    md: string
    lg: string
    xl: string
  }
  spacing: {
    xs: string
    sm: string
    md: string
    lg: string
    xl: string
  }
}

export const useThemeStudio = () => {
  const currentTheme = ref<ThemeConfig>({
    name: 'Default',
    colors: {
      primary: '#8b5cf6',
      secondary: '#ec4899',
      accent: '#22c55e',
      background: '#ffffff',
      foreground: '#171717'
    },
    radius: {
      sm: '0.375rem',
      md: '0.5rem',
      lg: '0.75rem',
      xl: '1rem'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    }
  })

  const generateColorScale = (baseColor: string, name: string) => {
    const scale = chroma.scale(['white', baseColor, 'black'])
      .mode('lab')
      .colors(11)

    return scale.reduce((acc, color, index) => {
      const shade = index * 100
      acc[`--color-${name}-${shade}`] = chroma(color).rgb().join(' ')
      return acc
    }, {} as Record<string, string>)
  }

  const generateCSSVariables = (theme: ThemeConfig) => {
    const variables: Record<string, string> = {}

    // Generate color scales
    Object.entries(theme.colors).forEach(([name, color]) => {
      if (name !== 'background' && name !== 'foreground') {
        Object.assign(variables, generateColorScale(color, name))
      }
    })

    // Add base colors
    variables['--color-primary'] = chroma(theme.colors.primary).rgb().join(' ')
    variables['--color-secondary'] = chroma(theme.colors.secondary).rgb().join(' ')
    variables['--color-accent'] = chroma(theme.colors.accent).rgb().join(' ')
    variables['--color-background'] = chroma(theme.colors.background).rgb().join(' ')
    variables['--color-foreground'] = chroma(theme.colors.foreground).rgb().join(' ')

    // Add spacing
    Object.entries(theme.spacing).forEach(([size, value]) => {
      variables[`--spacing-${size}`] = value
    })

    // Add radius
    Object.entries(theme.radius).forEach(([size, value]) => {
      variables[`--radius-${size}`] = value
    })

    return variables
  }

  const applyTheme = (theme: ThemeConfig) => {
    currentTheme.value = theme
    const variables = generateCSSVariables(theme)

    // Apply to document root
    Object.entries(variables).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value)
    })

    // Save to localStorage
    localStorage.setItem('theme-config', JSON.stringify(theme))
  }

  const exportTheme = (theme: ThemeConfig) => {
    const variables = generateCSSVariables(theme)
    const css = `
:root {
${Object.entries(variables).map(([key, value]) => `  ${key}: ${value};`).join('\n')}
}

[data-theme="dark"] {
  /* Dark theme variations would go here */
}
    `.trim()

    const blob = new Blob([css], { type: 'text/css' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${theme.name.replace(/\s+/g, '-')}-theme.css`
    a.click()
    URL.revokeObjectURL(url)
  }

  const importTheme = (file: File) => {
    return new Promise<ThemeConfig>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const theme = JSON.parse(e.target?.result as string)
          resolve(theme)
        } catch (error) {
          reject(error)
        }
      }
      reader.readAsText(file)
    })
  }

  // Load saved theme on mount
  onMounted(() => {
    const saved = localStorage.getItem('theme-config')
    if (saved) {
      try {
        const theme = JSON.parse(saved)
        applyTheme(theme)
      } catch (error) {
        console.error('Failed to load saved theme:', error)
      }
    }
  })

  return {
    currentTheme: readonly(currentTheme),
    applyTheme,
    exportTheme,
    importTheme,
    generateColorScale
  }
}
```

### [10:30-13:00] - Building the Theme Studio UI

**Host:** Now let's create the main interface for our theme studio:

*[Create pages/index.vue]*
```vue
<template>
  <div class="min-h-screen bg-background">
    <NuiHeader class="border-b">
      <template #left>
        <h1 class="text-xl font-bold">Theme Studio</h1>
      </template>

      <template #right>
        <div class="flex gap-2">
          <NuiButton @click="exportTheme" variant="outline">
            <NuiIcon name="download" class="mr-2" />
            Export
          </NuiButton>
          <NuiButton @click="showImportDialog = true" variant="outline">
            <NuiIcon name="upload" class="mr-2" />
            Import
          </NuiButton>
          <NuiButton @click="resetTheme" variant="outline">
            <NuiIcon name="refresh-cw" class="mr-2" />
            Reset
          </NuiButton>
        </div>
      </template>
    </NuiHeader>

    <NuiContainer class="py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Theme Controls -->
        <div class="lg:col-span-1 space-y-6">
          <!-- Theme Name -->
          <NuiCard>
            <template #header>
              <h2 class="text-lg font-semibold">Theme Settings</h2>
            </template>

            <NuiInput
              v-model="currentTheme.name"
              label="Theme Name"
              placeholder="My Custom Theme"
            />
          </NuiCard>

          <!-- Color Controls -->
          <NuiCard>
            <template #header>
              <h2 class="text-lg font-semibold">Colors</h2>
            </template>

            <div class="space-y-4">
              <ColorPicker
                v-model="currentTheme.colors.primary"
                label="Primary Color"
                @update:model-value="applyTheme"
              />

              <ColorPicker
                v-model="currentTheme.colors.secondary"
                label="Secondary Color"
                @update:model-value="applyTheme"
              />

              <ColorPicker
                v-model="currentTheme.colors.accent"
                label="Accent Color"
                @update:model-value="applyTheme"
              />

              <ColorPicker
                v-model="currentTheme.colors.background"
                label="Background Color"
                @update:model-value="applyTheme"
              />

              <ColorPicker
                v-model="currentTheme.colors.foreground"
                label="Foreground Color"
                @update:model-value="applyTheme"
              />
            </div>
          </NuiCard>

          <!-- Spacing Controls -->
          <NuiCard>
            <template #header>
              <h2 class="text-lg font-semibold">Spacing</h2>
            </template>

            <div class="space-y-4">
              <SliderControl
                v-model="currentTheme.spacing.xs"
                label="Extra Small"
                :min="0"
                :max="2"
                :step="0.125"
                unit="rem"
                @update:model-value="applyTheme"
              />

              <SliderControl
                v-model="currentTheme.spacing.sm"
                label="Small"
                :min="0"
                :max="4"
                :step="0.125"
                unit="rem"
                @update:model-value="applyTheme"
              />

              <SliderControl
                v-model="currentTheme.spacing.md"
                label="Medium"
                :min="0"
                :max="8"
                :step="0.125"
                unit="rem"
                @update:model-value="applyTheme"
              />

              <SliderControl
                v-model="currentTheme.spacing.lg"
                label="Large"
                :min="0"
                :max="12"
                :step="0.125"
                unit="rem"
                @update:model-value="applyTheme"
              />

              <SliderControl
                v-model="currentTheme.spacing.xl"
                label="Extra Large"
                :min="0"
                :max="16"
                :step="0.125"
                unit="rem"
                @update:model-value="applyTheme"
              />
            </div>
          </NuiCard>
        </div>

        <!-- Preview -->
        <div class="lg:col-span-2 space-y-6">
          <NuiCard>
            <template #header>
              <h2 class="text-lg font-semibold">Component Preview</h2>
            </template>

            <div class="space-y-8">
              <!-- Buttons -->
              <div>
                <h3 class="text-md font-medium mb-4">Buttons</h3>
                <div class="flex flex-wrap gap-3">
                  <NuiButton>Default</NuiButton>
                  <NuiButton variant="secondary">Secondary</NuiButton>
                  <NuiButton variant="outline">Outline</NuiButton>
                  <NuiButton variant="ghost">Ghost</NuiButton>
                  <NuiButton variant="destructive">Destructive</NuiButton>
                </div>
              </div>

              <!-- Inputs -->
              <div>
                <h3 class="text-md font-medium mb-4">Inputs</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <NuiInput label="Text Input" placeholder="Enter text..." />
                  <NuiInput label="Email Input" type="email" placeholder="email@example.com" />
                  <NuiInput label="Password Input" type="password" placeholder="••••••••" />
                  <NuiInput label="Disabled Input" disabled value="Disabled" />
                </div>
              </div>

              <!-- Cards -->
              <div>
                <h3 class="text-md font-medium mb-4">Cards</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <NuiCard>
                    <template #header>
                      <h4 class="font-semibold">Card Title</h4>
                    </template>
                    <p class="text-sm text-muted-foreground">
                      This is a sample card content area demonstrating the current theme styling.
                    </p>
                    <template #footer>
                      <NuiButton size="sm">Action</NuiButton>
                    </template>
                  </NuiCard>

                  <NuiCard variant="outline">
                    <template #header>
                      <h4 class="font-semibold">Outline Card</h4>
                    </template>
                    <p class="text-sm text-muted-foreground">
                      This card demonstrates the outline variant with the current theme.
                    </p>
                  </NuiCard>
                </div>
              </div>

              <!-- Badges -->
              <div>
                <h3 class="text-md font-medium mb-4">Badges</h3>
                <div class="flex flex-wrap gap-2">
                  <NuiBadge>Default</NuiBadge>
                  <NuiBadge variant="secondary">Secondary</NuiBadge>
                  <NuiBadge variant="outline">Outline</NuiBadge>
                  <NuiBadge variant="destructive">Destructive</NuiBadge>
                  <NuiBadge variant="success">Success</NuiBadge>
                </div>
              </div>

              <!-- Alerts -->
              <div>
                <h3 class="text-md font-medium mb-4">Alerts</h3>
                <div class="space-y-3">
                  <NuiAlert>
                    <NuiIcon name="info" class="h-4 w-4" />
                    <NuiAlertTitle>Information</NuiAlertTitle>
                    <NuiAlertDescription>
                      This is an informational alert message.
                    </NuiAlertDescription>
                  </NuiAlert>

                  <NuiAlert variant="success">
                    <NuiIcon name="check-circle" class="h-4 w-4" />
                    <NuiAlertTitle>Success</NuiAlertTitle>
                    <NuiAlertDescription>
                      Your changes have been saved successfully.
                    </NuiAlertDescription>
                  </NuiAlert>

                  <NuiAlert variant="warning">
                    <NuiIcon name="alert-triangle" class="h-4 w-4" />
                    <NuiAlertTitle>Warning</NuiAlertTitle>
                    <NuiAlertDescription>
                      Please review your input before proceeding.
                    </NuiAlertDescription>
                  </NuiAlert>

                  <NuiAlert variant="destructive">
                    <NuiIcon name="x-circle" class="h-4 w-4" />
                    <NuiAlertTitle>Error</NuiAlertTitle>
                    <NuiAlertDescription>
                      Something went wrong. Please try again.
                    </NuiAlertDescription>
                  </NuiAlert>
                </div>
              </div>
            </div>
          </NuiCard>

          <!-- Color Palette Preview -->
          <NuiCard>
            <template #header>
              <h2 class="text-lg font-semibold">Generated Color Palette</h2>
            </template>

            <div class="space-y-4">
              <div v-for="(color, name) in currentTheme.colors" :key="name">
                <h3 class="text-sm font-medium mb-2 capitalize">{{ name }} Scale</h3>
                <div class="flex gap-1 overflow-x-auto">
                  <div
                    v-for="shade in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]"
                    :key="shade"
                    class="flex-shrink-0 w-12 h-12 rounded flex items-center justify-center text-xs font-medium"
                    :style="{ backgroundColor: generateColorScale(color, name)[`--color-${name}-${shade}`] }"
                  >
                    <span :style="{ color: shade > 500 ? '#fff' : '#000' }">{{ shade }}</span>
                  </div>
                </div>
              </div>
            </div>
          </NuiCard>
        </div>
      </div>
    </NuiContainer>

    <!-- Import Dialog -->
    <NuiDialog v-model:open="showImportDialog">
      <NuiDialogContent>
        <NuiDialogHeader>
          <NuiDialogTitle>Import Theme</NuiDialogTitle>
          <NuiDialogDescription>
            Upload a theme configuration file (.json)
          </NuiDialogDescription>
        </NuiDialogHeader>

        <div class="space-y-4">
          <div
            class="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center"
            @drop="handleFileDrop"
            @dragover.prevent
            @dragleave.prevent
          >
            <NuiIcon name="upload" class="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p class="text-sm text-muted-foreground mb-2">
              Drag and drop your theme file here, or click to browse
            </p>
            <input
              ref="fileInput"
              type="file"
              accept=".json"
              class="hidden"
              @change="handleFileSelect"
            />
            <NuiButton @click="fileInput?.click()" variant="outline">
              Browse Files
            </NuiButton>
          </div>
        </div>

        <NuiDialogFooter>
          <NuiButton variant="outline" @click="showImportDialog = false">
            Cancel
          </NuiButton>
        </NuiDialogFooter>
      </NuiDialogContent>
    </NuiDialog>
  </div>
</template>

<script setup>
// Component implementation continues...
</script>
```

### [13:00-15:00] - Creating Custom Components

**Host:** Let's create our custom components for the theme studio:

*[Create components/ColorPicker.vue]*
```vue
<template>
  <div class="space-y-2">
    <label class="text-sm font-medium">{{ label }}</label>
    <div class="flex gap-2">
      <input
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        type="color"
        class="h-10 w-20 rounded border cursor-pointer"
      />
      <NuiInput
        :model-value="modelValue"
        @update:model-value="$emit('update:modelValue', $event)"
        placeholder="#000000"
        class="flex-1"
      />
    </div>
  </div>
</template>

<script setup>
defineProps<{
  modelValue: string
  label: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
```

*[Create components/SliderControl.vue]*
```vue
<template>
  <div class="space-y-2">
    <div class="flex justify-between">
      <label class="text-sm font-medium">{{ label }}</label>
      <span class="text-sm text-muted-foreground">{{ modelValue }}{{ unit }}</span>
    </div>
    <input
      :value="parseFloat(modelValue)"
      @input="$emit('update:modelValue', $event.target.value + unit)"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      class="w-full"
    />
  </div>
</template>

<script setup>
defineProps<{
  modelValue: string
  label: string
  min: number
  max: number
  step: number
  unit: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
```

### [15:00-17:00] - Implementing Theme Persistence

**Host:** Let's add theme persistence and sharing capabilities:

*[Add to pages/index.vue script]*
```typescript
const showImportDialog = ref(false)
const fileInput = ref<HTMLInputElement>()

const { currentTheme, applyTheme, exportTheme, importTheme, generateColorScale } = useThemeStudio()

// Export theme
const exportTheme = () => {
  const themeData = {
    name: currentTheme.value.name,
    version: '1.0.0',
    created: new Date().toISOString(),
    config: currentTheme.value
  }

  const blob = new Blob([JSON.stringify(themeData, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${currentTheme.value.name.replace(/\s+/g, '-')}-theme.json`
  a.click()
  URL.revokeObjectURL(url)
}

// Import theme
const handleFileSelect = async (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (file) {
    try {
      const themeData = await importTheme(file)
      applyTheme(themeData.config)
      showImportDialog.value = false
    } catch (error) {
      console.error('Failed to import theme:', error)
      alert('Invalid theme file format')
    }
  }
}

const handleFileDrop = async (event: DragEvent) => {
  event.preventDefault()
  const file = event.dataTransfer?.files[0]
  if (file && file.type === 'application/json') {
    try {
      const themeData = await importTheme(file)
      applyTheme(themeData.config)
    } catch (error) {
      console.error('Failed to import theme:', error)
      alert('Invalid theme file format')
    }
  }
}

// Reset theme
const resetTheme = () => {
  if (confirm('Are you sure you want to reset to default theme?')) {
    const defaultTheme: ThemeConfig = {
      name: 'Default',
      colors: {
        primary: '#8b5cf6',
        secondary: '#ec4899',
        accent: '#22c55e',
        background: '#ffffff',
        foreground: '#171717'
      },
      radius: {
        sm: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem'
      },
      spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem'
      }
    }
    applyTheme(defaultTheme)
  }
}
```

### [17:00-19:00] - Adding Advanced Features

**Host:** Let's add some advanced features like theme presets and real-time synchronization:

*[Create composables/useThemePresets.ts]*
```typescript
export const themePresets = [
  {
    name: 'Modern Violet',
    colors: {
      primary: '#8b5cf6',
      secondary: '#ec4899',
      accent: '#22c55e',
      background: '#ffffff',
      foreground: '#171717'
    },
    radius: {
      sm: '0.375rem',
      md: '0.5rem',
      lg: '0.75rem',
      xl: '1rem'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    }
  },
  {
    name: 'Ocean Blue',
    colors: {
      primary: '#3b82f6',
      secondary: '#06b6d4',
      accent: '#10b981',
      background: '#ffffff',
      foreground: '#0f172a'
    },
    radius: {
      sm: '0.5rem',
      md: '0.75rem',
      lg: '1rem',
      xl: '1.5rem'
    },
    spacing: {
      xs: '0.5rem',
      sm: '0.75rem',
      md: '1.25rem',
      lg: '2rem',
      xl: '3rem'
    }
  },
  {
    name: 'Forest Green',
    colors: {
      primary: '#22c55e',
      secondary: '#84cc16',
      accent: '#eab308',
      background: '#ffffff',
      foreground: '#1a1a1a'
    },
    radius: {
      sm: '0.25rem',
      md: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem'
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.375rem',
      md: '0.75rem',
      lg: '1.25rem',
      xl: '2rem'
    }
  }
]
```

*[Add preset selector to the UI]*
```vue
<NuiCard>
  <template #header>
    <h2 class="text-lg font-semibold">Theme Presets</h2>
  </template>

  <div class="grid grid-cols-1 gap-2">
    <NuiButton
      v-for="preset in themePresets"
      :key="preset.name"
      variant="outline"
      @click="applyTheme({ ...preset, name: preset.name })"
      class="justify-start"
    >
      <div
        class="w-4 h-4 rounded-full mr-2"
        :style="{ backgroundColor: preset.colors.primary }"
      />
      {{ preset.name }}
    </NuiButton>
  </div>
</NuiCard>
```

### [19:00-21:00] - Live Theme Sharing

**Host:** Let's add real-time theme sharing using WebSockets:

*[Create composables/useThemeSync.ts]*
```typescript
export const useThemeSync = () => {
  const socket = ref<WebSocket | null>(null)
  const isSyncing = ref(false)
  const roomId = ref('')

  const connect = (id: string) => {
    roomId.value = id
    socket.value = new WebSocket(`wss://your-websocket-server.com/themes/${id}`)

    socket.value.onopen = () => {
      isSyncing.value = true
      console.log('Connected to theme sync room')
    }

    socket.value.onmessage = (event) => {
      const theme = JSON.parse(event.data)
      applyTheme(theme)
    }

    socket.value.onclose = () => {
      isSyncing.value = false
      console.log('Disconnected from theme sync room')
    }
  }

  const disconnect = () => {
    if (socket.value) {
      socket.value.close()
      socket.value = null
    }
  }

  const broadcastTheme = (theme: ThemeConfig) => {
    if (socket.value && socket.value.readyState === WebSocket.OPEN) {
      socket.value.send(JSON.stringify(theme))
    }
  }

  onUnmounted(() => {
    disconnect()
  })

  return {
    isSyncing: readonly(isSyncing),
    roomId: readonly(roomId),
    connect,
    disconnect,
    broadcastTheme
  }
}
```

### [21:00-23:00] - Final Demo and Testing

**Host:** Let's test our complete theme studio:

*[Demonstrate all features]*
1. **Color Customization**: Show how changing primary color updates all components
2. **Spacing Adjustments**: Demonstrate how spacing changes affect layout
3. **Theme Export/Import**: Show exporting and importing themes
4. **Real-time Sync**: Demonstrate live theme sharing (if WebSocket server available)
5. **Responsive Design**: Test on different screen sizes

### [23:00-24:00] - Best Practices and Tips

**Host:** Here are some best practices when working with themes:

*[Show tips overlay]*
- ✅ Use semantic color names (primary, secondary, accent)
- ✅ Maintain sufficient contrast ratios
- ✅ Test themes in both light and dark modes
- ✅ Use relative units for scalability
- ✅ Document your theme variables
- ❌ Avoid hard-coding colors in components
- ❌ Don't use too many variations
- ❌ Remember accessibility requirements

### [24:00-25:00] - Conclusion

**Host:** Congratulations! You've built a powerful theme studio application that showcases the advanced theming capabilities of Nuxt UI Framework.

*[Show final application]*
**Host:** You now have the skills to:
- Create custom design tokens
- Build theme management systems
- Implement real-time theme synchronization
- Export and share themes
- Apply theming best practices

*[Show call-to-action]*
**Host:** In the next tutorial, we'll explore performance optimization techniques. Make sure to subscribe so you don't miss it!

*[End screen with links]*
**Host:** You can find all the code from this tutorial in the GitHub repository linked below. Thanks for watching, and happy theming!

*[Outro music]*

---

## Production Notes

### Visual Elements
- Show side-by-side comparisons of different themes
- Use smooth color transitions when applying themes
- Highlight code changes with visual emphasis
- Include keyboard shortcuts demonstration

### Engagement Tips
- Show common theming mistakes and fixes
- Provide keyboard shortcuts for power users
- Include accessibility testing examples
- Share performance optimization tips

### Additional Resources
- **Color Theory Resources:** Links to color psychology and harmony guides
- **Accessibility Tools:** Links to contrast checkers and accessibility validators
- **Design Systems:** Examples of production design systems using similar approaches
- **Community Themes:** Link to community-contributed theme presets

This comprehensive script provides a detailed guide for creating an advanced video tutorial that demonstrates professional theming capabilities with Nuxt UI Framework.