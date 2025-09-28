<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useTheme } from '@nuxt/ui-framework'
import { formatDistanceToNow } from 'date-fns'

// Theme management
const { theme, toggleTheme } = useTheme()
const themeIcon = computed(() =>
  theme.value === 'dark' ? 'i-lucide-sun' : 'i-lucide-moon'
)

// State
const sidebarOpen = ref(false)
const searchQuery = ref('')
const user = ref({
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
})

const notifications = ref([
  {
    id: '1',
    title: 'New user registered',
    description: 'Sarah Johnson just created an account',
    timestamp: new Date(Date.now() - 5 * 60 * 1000)
  },
  {
    id: '2',
    title: 'Order #1234 completed',
    description: 'Customer completed their purchase',
    timestamp: new Date(Date.now() - 15 * 60 * 1000)
  },
  {
    id: '3',
    title: 'Server maintenance',
    description: 'Scheduled maintenance in 2 hours',
    timestamp: new Date(Date.now() - 30 * 60 * 1000)
  }
])

// Navigation
const navigation = [
  { name: 'Dashboard', href: '/', icon: 'i-lucide-home' },
  { name: 'Analytics', href: '/analytics', icon: 'i-lucide-bar-chart-3' },
  { name: 'Users', href: '/users', icon: 'i-lucide-users' },
  { name: 'Orders', href: '/orders', icon: 'i-lucide-shopping-cart' },
  { name: 'Products', href: '/products', icon: 'i-lucide-package' },
  { name: 'Settings', href: '/settings', icon: 'i-lucide-settings' }
]

// Methods
const handleSignOut = () => {
  // Implement sign out logic
  console.log('Sign out clicked')
}

// Lifecycle
onMounted(() => {
  // Initialize dashboard
  console.log('Dashboard layout mounted')
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed left-0 top-0 z-40 h-screen w-64 bg-card border-r border-border transition-transform duration-300',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        'lg:translate-x-0'
      ]"
    >
      <div class="flex h-full flex-col">
        <!-- Logo -->
        <div class="flex h-16 items-center border-b border-border px-6">
          <NuiIcon name="i-lucide-layout-dashboard" class="h-8 w-8 text-primary" />
          <span class="ml-2 text-lg font-semibold">Dashboard</span>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 space-y-1 px-3 py-4">
          <NuxtLink
            v-for="item in navigation"
            :key="item.name"
            :to="item.href"
            :class="[
              'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              $route.path === item.href
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            ]"
          >
            <NuiIcon :name="item.icon" class="mr-3 h-5 w-5" />
            {{ item.name }}
          </NuxtLink>
        </nav>

        <!-- User Profile -->
        <div class="border-t border-border p-4">
          <div class="flex items-center space-x-3">
            <NuiAvatar :src="user?.avatar" :name="user?.name" size="sm" />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-foreground truncate">
                {{ user?.name }}
              </p>
              <p class="text-xs text-muted-foreground truncate">
                {{ user?.email }}
              </p>
            </div>
            <NuiButton
              size="sm"
              variant="ghost"
              @click="handleSignOut"
            >
              <NuiIcon name="i-lucide-log-out" class="h-4 w-4" />
            </NuiButton>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="lg:pl-64">
      <!-- Header -->
      <header class="bg-background border-b border-border">
        <div class="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <!-- Mobile menu button -->
          <NuiButton
            variant="ghost"
            size="sm"
            class="lg:hidden"
            @click="sidebarOpen = !sidebarOpen"
          >
            <NuiIcon name="i-lucide-menu" class="h-6 w-6" />
          </NuiButton>

          <!-- Header Actions -->
          <div class="flex items-center space-x-4">
            <!-- Search -->
            <div class="hidden md:block">
              <div class="relative">
                <NuiInput
                  v-model="searchQuery"
                  placeholder="Search..."
                  class="w-64"
                >
                  <template #prefix>
                    <NuiIcon name="i-lucide-search" class="h-4 w-4" />
                  </template>
                </NuiInput>
              </div>
            </div>

            <!-- Notifications -->
            <NuiDropdown>
              <template #trigger>
                <NuiButton variant="ghost" size="sm" class="relative">
                  <NuiIcon name="i-lucide-bell" class="h-5 w-5" />
                  <span
                    v-if="notifications.length > 0"
                    class="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center"
                  >
                    {{ notifications.length }}
                  </span>
                </NuiButton>
              </template>
              <div class="w-80 p-4">
                <h3 class="text-lg font-semibold mb-4">Notifications</h3>
                <div v-if="notifications.length === 0" class="text-center text-muted-foreground py-4">
                  No new notifications
                </div>
                <div v-else class="space-y-2">
                  <div
                    v-for="notification in notifications"
                    :key="notification.id"
                    class="p-3 rounded-lg bg-muted cursor-pointer hover:bg-muted/80 transition-colors"
                  >
                    <p class="text-sm font-medium">{{ notification.title }}</p>
                    <p class="text-xs text-muted-foreground">{{ notification.description }}</p>
                    <p class="text-xs text-muted-foreground mt-1">
                      {{ formatDistanceToNow(notification.timestamp) }} ago
                    </p>
                  </div>
                </div>
              </div>
            </NuiDropdown>

            <!-- Theme Toggle -->
            <NuiButton
              variant="ghost"
              size="sm"
              @click="toggleTheme"
            >
              <NuiIcon :name="themeIcon" class="h-5 w-5" />
            </NuiButton>

            <!-- User Menu -->
            <NuiDropdown>
              <template #trigger>
                <NuiAvatar
                  :src="user?.avatar"
                  :name="user?.name"
                  size="sm"
                  class="cursor-pointer"
                />
              </template>
              <div class="w-48 p-2">
                <div class="px-3 py-2 border-b border-border">
                  <p class="text-sm font-medium">{{ user?.name }}</p>
                  <p class="text-xs text-muted-foreground">{{ user?.email }}</p>
                </div>
                <NuxtLink to="/settings" class="block px-3 py-2 text-sm hover:bg-accent rounded">
                  Settings
                </NuxtLink>
                <NuxtLink to="/profile" class="block px-3 py-2 text-sm hover:bg-accent rounded">
                  Profile
                </NuxtLink>
                <div class="border-t border-border mt-2 pt-2">
                  <button
                    class="w-full text-left px-3 py-2 text-sm hover:bg-accent rounded text-destructive"
                    @click="handleSignOut"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            </NuiDropdown>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1">
        <div class="p-4 sm:p-6 lg:p-8">
          <slot />
        </div>
      </main>
    </div>

    <!-- Mobile Sidebar Overlay -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 z-30 bg-black/50 lg:hidden"
      @click="sidebarOpen = false"
    />
  </div>
</template>
