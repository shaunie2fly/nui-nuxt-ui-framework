<script setup lang="ts">
import { ref } from 'vue'

const isLoading = ref(false)

const simulateLoading = () => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
  }, 2000)
}
</script>

<template>
  <div class="space-y-8">
    <!-- Buttons -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Buttons</h3>
      <div class="space-y-4">
        <div>
          <p class="text-sm text-muted-foreground mb-2">Variants</p>
          <div class="flex flex-wrap gap-2">
            <NuiButton variant="primary">Primary</NuiButton>
            <NuiButton variant="secondary">Secondary</NuiButton>
            <NuiButton variant="ghost">Ghost</NuiButton>
            <NuiButton variant="link">Link</NuiButton>
            <NuiButton variant="destructive">Destructive</NuiButton>
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Sizes</p>
          <div class="flex flex-wrap gap-2 items-center">
            <NuiButton size="xs">Extra Small</NuiButton>
            <NuiButton size="sm">Small</NuiButton>
            <NuiButton size="md">Medium</NuiButton>
            <NuiButton size="lg">Large</NuiButton>
            <NuiButton size="xl">Extra Large</NuiButton>
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">States</p>
          <div class="flex flex-wrap gap-2">
            <NuiButton :loading="isLoading" @click="simulateLoading">
              {{ isLoading ? 'Loading...' : 'Click to Load' }}
            </NuiButton>
            <NuiButton disabled>Disabled</NuiButton>
            <NuiButton block>Block Button</NuiButton>
            <NuiButton rounded>Rounded</NuiButton>
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">With Icons</p>
          <div class="flex flex-wrap gap-2">
            <NuiButton>
              <span class="i-lucide-search mr-2" />
              Search
            </NuiButton>
            <NuiButton variant="secondary">
              <span class="i-lucide-download mr-2" />
              Download
            </NuiButton>
            <NuiButton variant="ghost">
              <span class="i-lucide-heart mr-2" />
              Like
            </NuiButton>
          </div>
        </div>
      </div>
    </div>

    <!-- Badges -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Badges</h3>
      <div class="space-y-4">
        <div>
          <p class="text-sm text-muted-foreground mb-2">Variants</p>
          <div class="flex flex-wrap gap-2">
            <NuiBadge variant="primary">Primary</NuiBadge>
            <NuiBadge variant="secondary">Secondary</NuiBadge>
            <NuiBadge variant="success">Success</NuiBadge>
            <NuiBadge variant="warning">Warning</NuiBadge>
            <NuiBadge variant="error">Error</NuiBadge>
            <NuiBadge variant="info">Info</NuiBadge>
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Styles</p>
          <div class="flex flex-wrap gap-2">
            <NuiBadge rounded>Rounded</NuiBadge>
            <NuiBadge dot>Dot</NuiBadge>
            <NuiBadge variant="success" dot>Success</NuiBadge>
            <NuiBadge size="lg">Large</NuiBadge>
            <NuiBadge size="xs">Small</NuiBadge>
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">With Icons</p>
          <div class="flex flex-wrap gap-2">
            <NuiBadge>
              <span class="i-lucide-bell mr-1" />
              3
            </NuiBadge>
            <NuiBadge variant="success">
              <span class="i-lucide-check mr-1" />
              Done
            </NuiBadge>
            <NuiBadge variant="warning">
              <span class="i-lucide-alert-triangle mr-1" />
              Alert
            </NuiBadge>
          </div>
        </div>
      </div>
    </div>

    <!-- Avatars -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Avatars</h3>
      <div class="space-y-4">
        <div>
          <p class="text-sm text-muted-foreground mb-2">Sizes</p>
          <div class="flex flex-wrap gap-2 items-center">
            <NuiAvatar size="xs" fallback="JD" />
            <NuiAvatar size="sm" fallback="JD" />
            <NuiAvatar size="md" fallback="JD" />
            <NuiAvatar size="lg" fallback="JD" />
            <NuiAvatar size="xl" fallback="JD" />
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Shapes</p>
          <div class="flex flex-wrap gap-2">
            <NuiAvatar shape="circle" fallback="JD" />
            <NuiAvatar shape="square" fallback="JD" />
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Status Indicators</p>
          <div class="flex flex-wrap gap-2">
            <NuiAvatar fallback="JD" status="online" />
            <NuiAvatar fallback="JD" status="offline" />
            <NuiAvatar fallback="JD" status="away" />
            <NuiAvatar fallback="JD" status="busy" />
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Group Display</p>
          <div class="flex -space-x-2">
            <NuiAvatar size="sm" fallback="JD" />
            <NuiAvatar size="sm" fallback="AS" />
            <NuiAvatar size="sm" fallback="MJ" />
            <NuiAvatar size="sm" fallback="+5" />
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Custom Content</p>
          <div class="flex flex-wrap gap-2">
            <NuiAvatar>
              <span class="i-lucide-user text-xl" />
            </NuiAvatar>
            <NuiAvatar>
              <span class="i-lucide-users text-xl" />
            </NuiAvatar>
          </div>
        </div>
      </div>
    </div>

    <!-- Interactive Examples -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Interactive Examples</h3>
      <div class="space-y-4">
        <NuiCard>
          <template #header>
            <h4 class="font-medium">Notification Demo</h4>
          </template>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <NuiAvatar fallback="JD" status="online" />
              <div>
                <p class="font-medium">John Doe</p>
                <p class="text-sm text-muted-foreground">Online now</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <NuiBadge variant="success">
                <span class="i-lucide-check mr-1" />
                Active
              </NuiBadge>
              <NuiButton size="sm">Message</NuiButton>
            </div>
          </div>
        </NuiCard>

        <NuiCard>
          <template #header>
            <h4 class="font-medium">User Profile Card</h4>
          </template>
          <div class="flex items-center gap-4">
            <NuiAvatar size="lg" fallback="JD" status="online" />
            <div class="flex-1">
              <h5 class="font-semibold">Jane Smith</h5>
              <p class="text-sm text-muted-foreground">Software Developer</p>
              <div class="flex gap-2 mt-2">
                <NuiBadge variant="primary">5 years exp</NuiBadge>
                <NuiBadge variant="secondary">Remote</NuiBadge>
              </div>
            </div>
            <NuiButton>View Profile</NuiButton>
          </div>
        </NuiCard>
      </div>
    </div>
  </div>
</template>
