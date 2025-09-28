<script setup lang="ts">
// No script needed for this component
</script>

<template>
  <div class="space-y-8">
    <!-- Alerts -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Alerts</h3>
      <div class="space-y-4">
        <NuiAlert variant="info" title="Information" description="This is an informational alert." />
        <NuiAlert variant="success" title="Success" description="Your changes have been saved successfully." />
        <NuiAlert variant="warning" title="Warning" description="Please review your input before proceeding." />
        <NuiAlert variant="error" title="Error" description="Something went wrong. Please try again." />
      </div>
    </div>

    <!-- Progress Bar -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Progress Bar</h3>
      <div class="space-y-4">
        <NuiProgressBar :value="25" />
        <NuiProgressBar :value="50" variant="success" />
        <NuiProgressBar :value="75" variant="warning" />
        <NuiProgressBar :value="90" variant="error" />
      </div>
    </div>

    <!-- Skeleton -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Skeleton Loading</h3>
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <NuiSkeleton variant="circular" :width="40" :height="40" />
          <div class="flex-1">
            <NuiSkeleton variant="text" :width="200" :height="20" />
            <NuiSkeleton
variant="text"
:width="150"
:height="16"
class="mt-2" />
          </div>
        </div>
        <NuiSkeleton variant="rectangular" :width="100" :height="100" />
      </div>
    </div>

    <!-- Empty State -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Empty State</h3>
      <NuiEmptyState
        title="No Data Found"
        description="There are no items to display at the moment."
        icon="i-lucide-inbox"
      >
        <template #actions>
          <NuiButton>Refresh Data</NuiButton>
        </template>
      </NuiEmptyState>
    </div>

    <!-- Chips -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Chips</h3>
      <div class="flex flex-wrap gap-2">
        <NuiChip>Vue.js</NuiChip>
        <NuiChip variant="secondary">TypeScript</NuiChip>
        <NuiChip variant="success">Tailwind CSS</NuiChip>
        <NuiChip variant="warning">In Progress</NuiChip>
        <NuiChip variant="error">Blocked</NuiChip>
      </div>
    </div>
  </div>
</template>
