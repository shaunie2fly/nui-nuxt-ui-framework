<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTheme } from '../src/composables/useTheme'
import ElementsShowcase from './components/ElementsShowcase.vue'
import FormsShowcase from './components/FormsShowcase.vue'
import LayoutShowcase from './components/LayoutShowcase.vue'
import OverlayShowcase from './components/OverlayShowcase.vue'
import DataDisplayShowcase from './components/DataDisplayShowcase.vue'
import NavigationShowcase from './components/NavigationShowcase.vue'
import MarketingShowcase from './components/MarketingShowcase.vue'
import FeedbackShowcase from './components/FeedbackShowcase.vue'

const { theme, setTheme, isDark } = useTheme()

const activeSection = ref('elements')
const showPerformance = ref(false)

const sections = [
  { id: 'elements', name: 'Elements' },
  { id: 'forms', name: 'Forms' },
  { id: 'layout', name: 'Layout' },
  { id: 'overlay', name: 'Overlay' },
  { id: 'data-display', name: 'Data Display' },
  { id: 'navigation', name: 'Navigation' },
  { id: 'marketing', name: 'Marketing' },
  { id: 'feedback', name: 'Feedback' }
]

const toggleTheme = () => {
  setTheme(isDark.value ? 'light' : 'dark')
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- Header -->
    <header class="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <h1 class="text-2xl font-bold">Nuxt UI Framework Playground</h1>
            <NuiBadge variant="secondary">v1.0.0</NuiBadge>
          </div>
          <div class="flex items-center space-x-4">
            <NuiButton variant="ghost" size="sm" @click="toggleTheme">
              <span :class="isDark ? 'i-lucide-sun' : 'i-lucide-moon'" />
            </NuiButton>
            <NuiButton variant="ghost" size="sm" @click="showPerformance = true">
              <span class="i-lucide-activity mr-2" />
              Performance
            </NuiButton>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <!-- Navigation -->
      <nav class="mb-8">
        <div class="flex flex-wrap gap-2">
          <NuiButton
            v-for="section in sections"
            :key="section.id"
            :variant="activeSection === section.id ? 'primary' : 'ghost'"
            size="sm"
            @click="activeSection = section.id"
          >
            {{ section.name }}
          </NuiButton>
        </div>
      </nav>

      <!-- Section Content -->
      <div class="space-y-8">
        <!-- Elements Section -->
        <div v-if="activeSection === 'elements'" class="space-y-6">
          <NuiCard>
            <template #header>
              <h2 class="text-xl font-semibold">Elements</h2>
            </template>
            <ElementsShowcase />
          </NuiCard>
        </div>

        <!-- Forms Section -->
        <div v-if="activeSection === 'forms'" class="space-y-6">
          <NuiCard>
            <template #header>
              <h2 class="text-xl font-semibold">Forms</h2>
            </template>
            <FormsShowcase />
          </NuiCard>
        </div>

        <!-- Layout Section -->
        <div v-if="activeSection === 'layout'" class="space-y-6">
          <NuiCard>
            <template #header>
              <h2 class="text-xl font-semibold">Layout</h2>
            </template>
            <LayoutShowcase />
          </NuiCard>
        </div>

        <!-- Overlay Section -->
        <div v-if="activeSection === 'overlay'" class="space-y-6">
          <NuiCard>
            <template #header>
              <h2 class="text-xl font-semibold">Overlay</h2>
            </template>
            <OverlayShowcase />
          </NuiCard>
        </div>

        <!-- Data Display Section -->
        <div v-if="activeSection === 'data-display'" class="space-y-6">
          <NuiCard>
            <template #header>
              <h2 class="text-xl font-semibold">Data Display</h2>
            </template>
            <DataDisplayShowcase />
          </NuiCard>
        </div>

        <!-- Navigation Section -->
        <div v-if="activeSection === 'navigation'" class="space-y-6">
          <NuiCard>
            <template #header>
              <h2 class="text-xl font-semibold">Navigation</h2>
            </template>
            <NavigationShowcase />
          </NuiCard>
        </div>

        <!-- Marketing Section -->
        <div v-if="activeSection === 'marketing'" class="space-y-6">
          <NuiCard>
            <template #header>
              <h2 class="text-xl font-semibold">Marketing</h2>
            </template>
            <MarketingShowcase />
          </NuiCard>
        </div>

        <!-- Feedback Section -->
        <div v-if="activeSection === 'feedback'" class="space-y-6">
          <NuiCard>
            <template #header>
              <h2 class="text-xl font-semibold">Feedback</h2>
            </template>
            <FeedbackShowcase />
          </NuiCard>
        </div>
      </div>
    </main>

    <!-- Performance Dashboard -->
    <NuiPerformanceDashboard v-model="showPerformance" />
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground) / 0.3);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground) / 0.5);
}
</style>
