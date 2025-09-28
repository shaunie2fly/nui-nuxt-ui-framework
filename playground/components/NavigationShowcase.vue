<script setup lang="ts">
import { ref } from 'vue'

const activeTab = ref('overview')
const tabItems = [
  { label: 'Overview', value: 'overview' },
  { label: 'Settings', value: 'settings' },
  { label: 'Analytics', value: 'analytics' }
]

const breadcrumbItems = [
  { label: 'Home', href: '/' },
  { label: 'Components', href: '/components' },
  { label: 'Navigation', href: '/components/navigation' }
]

const currentPage = ref(1)
</script>

<template>
  <div class="space-y-8">
    <!-- Tabs -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Tabs</h3>
      <div class="space-y-4">
        <NuiTabs v-model="activeTab" :items="tabItems" />

        <NuiCard>
          <div v-if="activeTab === 'overview'">
            <h4 class="font-semibold mb-2">Overview</h4>
            <p>This is the overview tab content.</p>
          </div>
          <div v-else-if="activeTab === 'settings'">
            <h4 class="font-semibold mb-2">Settings</h4>
            <p>This is the settings tab content.</p>
          </div>
          <div v-else-if="activeTab === 'analytics'">
            <h4 class="font-semibold mb-2">Analytics</h4>
            <p>This is the analytics tab content.</p>
          </div>
        </NuiCard>
      </div>
    </div>

    <!-- Breadcrumbs -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Breadcrumbs</h3>
      <NuiBreadcrumbs :items="breadcrumbItems" />
    </div>

    <!-- Pagination -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Pagination</h3>
      <div class="space-y-4">
        <NuiPagination :current="currentPage" :total="50" @update:current="currentPage = $event" />
        <p class="text-sm text-muted-foreground">Current page: {{ currentPage }}</p>
      </div>
    </div>
  </div>
</template>
