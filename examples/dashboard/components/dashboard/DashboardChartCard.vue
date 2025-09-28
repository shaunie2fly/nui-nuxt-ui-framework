<script setup lang="ts">
interface Props {
  title: string
  description?: string
}

defineProps<Props>()
</script>

<template>
  <NuiCard class="dashboard-card">
    <div class="flex flex-col space-y-4">
      <div class="flex flex-col space-y-1">
        <h3 class="text-lg font-semibold text-foreground">{{ title }}</h3>
        <p class="text-sm text-muted-foreground">{{ description }}</p>
      </div>
      <div class="dashboard-chart">
        <slot />
      </div>
    </div>
  </NuiCard>
</template>
