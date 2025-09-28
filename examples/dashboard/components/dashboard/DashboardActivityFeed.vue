<script setup lang="ts">
import { formatDistanceToNow } from 'date-fns'
import type { ActivityItem } from '@/types/dashboard'

interface Props {
  activities: ActivityItem[]
}

defineProps<Props>()

const getActivityIcon = (type: ActivityItem['type']) => {
  switch (type) {
  case 'user':
    return 'i-lucide-user-plus'
  case 'order':
    return 'i-lucide-shopping-cart'
  case 'payment':
    return 'i-lucide-credit-card'
  case 'system':
    return 'i-lucide-settings'
  default:
    return 'i-lucide-info'
  }
}

const getActivityIconClass = (type: ActivityItem['type']) => {
  switch (type) {
  case 'user':
    return 'bg-blue-500'
  case 'order':
    return 'bg-green-500'
  case 'payment':
    return 'bg-purple-500'
  case 'system':
    return 'bg-orange-500'
  default:
    return 'bg-gray-500'
  }
}
</script>

<template>
  <NuiCard class="dashboard-card">
    <div class="flex flex-col space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-semibold text-foreground">Recent Activity</h3>
        <NuiButton variant="outline" size="sm">View All</NuiButton>
      </div>

      <div class="space-y-3 max-h-96 overflow-y-auto dashboard-scrollbar">
        <div
          v-for="activity in activities"
          :key="activity.id"
          class="dashboard-activity-item"
        >
          <div class="flex-shrink-0">
            <div
              :class="[
                'flex h-8 w-8 items-center justify-center rounded-full',
                getActivityIconClass(activity.type)
              ]"
            >
              <NuiIcon
                :name="getActivityIcon(activity.type)"
                class="h-4 w-4 text-white"
              />
            </div>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-foreground">
              {{ activity.title }}
            </p>
            <p class="text-sm text-muted-foreground">
              {{ activity.description }}
            </p>
            <p class="text-xs text-muted-foreground mt-1">
              {{ formatDistanceToNow(activity.timestamp) }} ago
            </p>
          </div>
          <div v-if="activity.user" class="flex-shrink-0">
            <NuiAvatar
              :src="activity.user.avatar"
              :name="activity.user.name"
              size="xs"
            />
          </div>
        </div>
      </div>
    </div>
  </NuiCard>
</template>
