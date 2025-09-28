<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { formatCurrency } from '@/composables/useFormat'

// Mock data for dashboard
const dashboardStats = ref([
  {
    id: 1,
    title: 'Total Revenue',
    value: '$45,231.89',
    change: '+20.1%',
    changeType: 'positive',
    icon: 'i-lucide-dollar-sign',
    iconColor: 'text-green-600'
  },
  {
    id: 2,
    title: 'New Customers',
    value: '2,350',
    change: '+12.5%',
    changeType: 'positive',
    icon: 'i-lucide-users',
    iconColor: 'text-blue-600'
  },
  {
    id: 3,
    title: 'Active Users',
    value: '1,234',
    change: '+5.2%',
    changeType: 'positive',
    icon: 'i-lucide-user-check',
    iconColor: 'text-purple-600'
  },
  {
    id: 4,
    title: 'Conversion Rate',
    value: '3.2%',
    change: '-0.8%',
    changeType: 'negative',
    icon: 'i-lucide-trending-up',
    iconColor: 'text-orange-600'
  }
])

const revenueData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [{
    label: 'Revenue',
    data: [30000, 35000, 32000, 40000, 38000, 45000],
    borderColor: 'rgb(99, 102, 241)',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    fill: true,
    tension: 0.4
  }]
})

const userGrowthData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [{
    label: 'New Users',
    data: [120, 190, 300, 500, 420, 530],
    backgroundColor: 'rgba(34, 197, 94, 0.8)'
  }]
})

const recentActivities = ref([
  {
    id: 1,
    type: 'user',
    title: 'New user registered',
    description: 'Sarah Johnson created an account',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    user: {
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: 2,
    type: 'order',
    title: 'Order completed',
    description: 'Order #1234 was completed successfully',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    user: {
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: 3,
    type: 'payment',
    title: 'Payment received',
    description: 'Received payment of $299.00',
    timestamp: new Date(Date.now() - 30 * 60 * 1000)
  },
  {
    id: 4,
    type: 'system',
    title: 'System update',
    description: 'Dashboard updated to version 2.1.0',
    timestamp: new Date(Date.now() - 60 * 60 * 1000)
  }
])

const topProducts = ref([
  {
    id: 1,
    name: 'Premium T-Shirt',
    price: 29.99,
    sales: 234,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=64&h=64&fit=crop&crop=face'
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 199.99,
    sales: 189,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=64&h=64&fit=crop&crop=face'
  },
  {
    id: 3,
    name: 'Smart Watch',
    price: 399.99,
    sales: 156,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=64&h=64&fit=crop&crop=face'
  },
  {
    id: 4,
    name: 'Running Shoes',
    price: 129.99,
    sales: 143,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=64&h=64&fit=crop&crop=face'
  },
  {
    id: 5,
    name: 'Coffee Maker',
    price: 89.99,
    sales: 98,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=64&h=64&fit=crop&crop=face'
  }
])

const recentOrders = ref([
  {
    id: 'ORD-001',
    customer: 'Alice Johnson',
    email: 'alice@example.com',
    amount: 299.99,
    status: 'delivered',
    date: new Date(Date.now() - 2 * 60 * 60 * 1000)
  },
  {
    id: 'ORD-002',
    customer: 'Bob Smith',
    email: 'bob@example.com',
    amount: 159.99,
    status: 'shipped',
    date: new Date(Date.now() - 4 * 60 * 60 * 1000)
  },
  {
    id: 'ORD-003',
    customer: 'Carol Davis',
    email: 'carol@example.com',
    amount: 449.99,
    status: 'processing',
    date: new Date(Date.now() - 6 * 60 * 60 * 1000)
  },
  {
    id: 'ORD-004',
    customer: 'David Wilson',
    email: 'david@example.com',
    amount: 89.99,
    status: 'pending',
    date: new Date(Date.now() - 8 * 60 * 60 * 1000)
  }
])

const recentUsers = ref([
  {
    id: 'USR-001',
    name: 'Emma Thompson',
    email: 'emma@example.com',
    role: 'Customer',
    status: 'active',
    joined: new Date(Date.now() - 24 * 60 * 60 * 1000)
  },
  {
    id: 'USR-002',
    name: 'Michael Brown',
    email: 'michael@example.com',
    role: 'Customer',
    status: 'active',
    joined: new Date(Date.now() - 48 * 60 * 60 * 1000)
  },
  {
    id: 'USR-003',
    name: 'Sophia Garcia',
    email: 'sophia@example.com',
    role: 'Customer',
    status: 'inactive',
    joined: new Date(Date.now() - 72 * 60 * 60 * 1000)
  },
  {
    id: 'USR-004',
    name: 'James Lee',
    email: 'james@example.com',
    role: 'Customer',
    status: 'active',
    joined: new Date(Date.now() - 96 * 60 * 60 * 1000)
  }
])

// Methods
const refreshData = () => {
  // Simulate data refresh
  console.log('Refreshing dashboard data...')
  // In a real app, this would fetch fresh data from your API
}

const exportData = () => {
  // Simulate data export
  console.log('Exporting dashboard data...')
  // In a real app, this would trigger a file download
}

// Lifecycle
onMounted(() => {
  console.log('Dashboard page mounted')
  // In a real app, this would fetch initial data from your API
})
</script>

<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-foreground">Dashboard Overview</h1>
        <p class="text-muted-foreground">Welcome back! Here's what's happening with your store today.</p>
      </div>
      <div class="mt-4 sm:mt-0 flex gap-2">
        <NuiButton @click="refreshData">
          <NuiIcon name="i-lucide-refresh-cw" class="mr-2 h-4 w-4" />
          Refresh
        </NuiButton>
        <NuiButton variant="outline" @click="exportData">
          <NuiIcon name="i-lucide-download" class="mr-2 h-4 w-4" />
          Export
        </NuiButton>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <DashboardStatsCard
        v-for="stat in dashboardStats"
        :key="stat.id"
        :title="stat.title"
        :value="stat.value"
        :change="stat.change"
        :change-type="stat.changeType"
        :icon="stat.icon"
        :icon-color="stat.iconColor"
      />
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Revenue Chart -->
      <DashboardChartCard
        title="Revenue Overview"
        description="Monthly revenue trends"
      >
        <LineChart :data="revenueData" />
      </DashboardChartCard>

      <!-- User Growth Chart -->
      <DashboardChartCard
        title="User Growth"
        description="New user registrations over time"
      >
        <BarChart :data="userGrowthData" />
      </DashboardChartCard>
    </div>

    <!-- Recent Activity and Top Products -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Recent Activity -->
      <div class="lg:col-span-2">
        <DashboardActivityFeed :activities="recentActivities" />
      </div>

      <!-- Top Products -->
      <div>
        <DashboardTopProducts :products="topProducts" />
      </div>
    </div>

    <!-- Data Tables -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Recent Orders -->
      <DashboardRecentOrders :orders="recentOrders" />

      <!-- Recent Users -->
      <DashboardRecentUsers :users="recentUsers" />
    </div>
  </div>
</template>
