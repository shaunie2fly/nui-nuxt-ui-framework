<script setup lang="ts">
interface Props {
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative'
  icon: string
  iconColor: string
}

defineProps<Props>()
</script>

<template>
  <NuiCard class="dashboard-card dashboard-card-hover overflow-hidden">
    <div class="flex items-center justify-between">
      <div class="space-y-2">
        <p class="text-sm font-medium text-muted-foreground">{{ title }}</p>
        <p class="text-2xl font-bold text-foreground">{{ value }}</p>
        <div
          :class="[
            'flex items-center text-sm',
            changeType === 'positive' ? 'text-green-600' : 'text-red-600'
          ]"
        >
          <NuiIcon
            :name="changeType === 'positive' ? 'i-lucide-trending-up' : 'i-lucide-trending-down'"
            class="mr-1 h-4 w-4"
          />
          {{ change }}
        </div>
      </div>
      <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
        <NuiIcon :name="icon" :class="['h-6 w-6', iconColor]" />
      </div>
    </div>
  </NuiCard>
</template>
