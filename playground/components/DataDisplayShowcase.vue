<script setup lang="ts">
const tableData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' }
]

const tableColumns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' }
]

const descriptionItems = [
  { term: 'Name', description: 'John Doe' },
  { term: 'Email', description: 'john@example.com' },
  { term: 'Role', description: 'Administrator' },
  { term: 'Joined', description: 'January 15, 2023' }
]
</script>

<template>
  <div class="space-y-8">
    <!-- Table -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Table</h3>
      <NuiCard>
        <NuiTable :data="tableData" :columns="tableColumns" />
      </NuiCard>
    </div>

    <!-- Stats -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Stats</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <NuiCard>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted-foreground">Total Users</p>
              <p class="text-2xl font-semibold">1,234</p>
              <p class="text-sm text-green-600">+12% from last month</p>
            </div>
            <div class="p-3 bg-blue-100 rounded-lg">
              <span class="i-lucide-users text-blue-600" />
            </div>
          </div>
        </NuiCard>

        <NuiCard>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted-foreground">Revenue</p>
              <p class="text-2xl font-semibold">$45.2k</p>
              <p class="text-sm text-green-600">+8% from last month</p>
            </div>
            <div class="p-3 bg-green-100 rounded-lg">
              <span class="i-lucide-dollar-sign text-green-600" />
            </div>
          </div>
        </NuiCard>

        <NuiCard>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted-foreground">Conversion Rate</p>
              <p class="text-2xl font-semibold">3.2%</p>
              <p class="text-sm text-red-600">-2% from last month</p>
            </div>
            <div class="p-3 bg-orange-100 rounded-lg">
              <span class="i-lucide-trending-up text-orange-600" />
            </div>
          </div>
        </NuiCard>
      </div>
    </div>

    <!-- Description List -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Description List</h3>
      <NuiCard>
        <NuiDescriptionList :items="descriptionItems" />
      </NuiCard>
    </div>
  </div>
</template>
