<script setup lang="ts">
import { formatDistanceToNow } from 'date-fns'

interface User {
  id: string
  name: string
  email: string
  role: string
  status: string
  joined: Date
}

interface Props {
  users: User[]
}

defineProps<Props>()
</script>

<template>
  <NuiCard class="dashboard-card">
    <div class="flex flex-col space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-semibold text-foreground">Recent Users</h3>
        <NuiButton variant="outline" size="sm">View All</NuiButton>
      </div>

      <div class="space-y-3">
        <div
          v-for="user in users"
          :key="user.id"
          class="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
        >
          <div class="flex items-center space-x-3">
            <NuiAvatar
              :src="user.avatar"
              :name="user.name"
              size="sm"
            />
            <div>
              <p class="text-sm font-medium text-foreground">{{ user.name }}</p>
              <p class="text-sm text-muted-foreground">{{ user.email }}</p>
            </div>
          </div>
          <div class="text-right">
            <NuiBadge
              :variant="user.status === 'active' ? 'success' : 'secondary'"
              size="sm"
            >
              {{ user.status }}
            </NuiBadge>
            <p class="text-xs text-muted-foreground mt-1">
              {{ formatDistanceToNow(user.joined) }} ago
            </p>
          </div>
        </div>
      </div>
    </div>
  </NuiCard>
</template>
