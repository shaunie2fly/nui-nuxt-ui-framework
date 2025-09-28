<script setup lang="ts">
interface Product {
  id: number
  name: string
  price: number
  sales: number
  image: string
}

interface Props {
  products: Product[]
}

defineProps<Props>()
</script>

<template>
  <NuiCard class="dashboard-card">
    <div class="flex flex-col space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-semibold text-foreground">Top Products</h3>
        <NuiButton variant="outline" size="sm">View All</NuiButton>
      </div>

      <div class="space-y-3">
        <div
          v-for="product in products"
          :key="product.id"
          class="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
        >
          <NuiImg
            :src="product.image"
            :alt="product.name"
            class="h-12 w-12 rounded-lg object-cover"
          />
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-foreground truncate">
              {{ product.name }}
            </p>
            <p class="text-sm text-muted-foreground">
              ${{ product.price.toFixed(2) }}
            </p>
          </div>
          <div class="text-right">
            <p class="text-sm font-medium text-foreground">
              {{ product.sales }}
            </p>
            <p class="text-xs text-muted-foreground">sales</p>
          </div>
        </div>
      </div>
    </div>
  </NuiCard>
</template>
