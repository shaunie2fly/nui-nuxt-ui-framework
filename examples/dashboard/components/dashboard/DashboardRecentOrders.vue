<script setup lang="ts">
interface Order {
  id: string
  customer: string
  email: string
  amount: number
  status: string
  date: Date
}

interface Props {
  orders: Order[]
}

defineProps<Props>()

const getStatusVariant = (status: string) => {
  switch (status.toLowerCase()) {
  case 'delivered':
    return 'success'
  case 'shipped':
    return 'info'
  case 'processing':
    return 'warning'
  case 'pending':
    return 'secondary'
  default:
    return 'secondary'
  }
}
</script>

<template>
  <NuiCard class="dashboard-card">
    <div class="flex flex-col space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-semibold text-foreground">Recent Orders</h3>
        <NuiButton variant="outline" size="sm">View All</NuiButton>
      </div>

      <div class="space-y-3">
        <div
          v-for="order in orders"
          :key="order.id"
          class="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
        >
          <div class="flex items-center space-x-3">
            <div>
              <p class="text-sm font-medium text-foreground">{{ order.id }}</p>
              <p class="text-sm text-muted-foreground">{{ order.customer }}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-sm font-medium text-foreground">
              ${{ order.amount.toFixed(2) }}
            </p>
            <NuiBadge
              :variant="getStatusVariant(order.status)"
              size="sm"
            >
              {{ order.status }}
            </NuiBadge>
          </div>
        </div>
      </div>
    </div>
  </NuiCard>
</template>
