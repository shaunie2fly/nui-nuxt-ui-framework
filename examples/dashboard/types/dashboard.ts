// Dashboard TypeScript Types

export interface DashboardStats {
  totalRevenue: number
  newCustomers: number
  activeUsers: number
  conversionRate: number
  totalOrders: number
  averageOrderValue: number
  revenueGrowth: number
  customerGrowth: number
  userGrowth: number
  conversionGrowth: number
}

export interface ChartData {
  labels: string[]
  datasets: ChartDataset[]
}

export interface ChartDataset {
  label: string
  data: number[]
  borderColor?: string
  backgroundColor?: string
  fill?: boolean
  tension?: number
}

export interface ActivityItem {
  id: string
  type: 'user' | 'order' | 'payment' | 'system'
  title: string
  description: string
  timestamp: Date
  user?: {
    id: string
    name: string
    avatar?: string
  }
  metadata?: Record<string, any>
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'user' | 'moderator'
  status: 'active' | 'inactive' | 'pending'
  createdAt: Date
  lastLoginAt: Date
  totalOrders: number
  totalSpent: number
}

export interface Order {
  id: string
  userId: string
  customerName: string
  email: string
  items: OrderItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentMethod: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  quantity: number
  price: number
  total: number
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image?: string
  stock: number
  status: 'active' | 'inactive' | 'out_of_stock'
  createdAt: Date
  updatedAt: Date
}

export interface AnalyticsData {
  visitors: {
    daily: number[]
    weekly: number[]
    monthly: number[]
  }
  pageViews: {
    daily: number[]
    weekly: number[]
    monthly: number[]
  }
  bounceRate: number
  averageSessionDuration: number
  topPages: Array<{
    path: string
    views: number
    avgDuration: number
  }>
  devices: {
    desktop: number
    mobile: number
    tablet: number
  }
  browsers: Record<string, number>
  countries: Array<{
    country: string
    visitors: number
    percentage: number
  }>
}

export interface DashboardConfig {
  theme: 'light' | 'dark' | 'system'
  refreshInterval: number
  showCharts: boolean
  showActivity: boolean
  notifications: {
    email: boolean
    push: boolean
    slack: boolean
  }
  widgets: Array<{
    id: string
    type: string
    title: string
    enabled: boolean
    position: { x: number; y: number; width: number; height: number }
    config: Record<string, any>
  }>
}

export interface Widget {
  id: string
  type: 'stat' | 'chart' | 'table' | 'activity'
  title: string
  data: any
  config: WidgetConfig
}

export interface WidgetConfig {
  size: 'small' | 'medium' | 'large'
  position: { x: number; y: number }
  refreshInterval?: number
  filters?: Record<string, any>
  options?: Record<string, any>
}

export interface FilterOptions {
  dateRange: {
    start: Date
    end: Date
  }
  status?: string[]
  category?: string[]
  user?: string
  search?: string
}

export interface ExportOptions {
  format: 'csv' | 'xlsx' | 'pdf' | 'json'
  includeCharts: boolean
  includeFilters: boolean
  dateRange: {
    start: Date
    end: Date
  }
}

export interface NotificationSettings {
  email: {
    enabled: boolean
    address: string
    frequency: 'immediate' | 'daily' | 'weekly'
    events: string[]
  }
  push: {
    enabled: boolean
    browser: boolean
    mobile: boolean
    events: string[]
  }
  slack: {
    enabled: boolean
    webhook: string
    channel: string
    events: string[]
  }
}

export interface PerformanceMetrics {
  loadTime: number
  responseTime: number
  throughput: number
  errorRate: number
  availability: number
  cpu: number
  memory: number
  disk: number
}

export interface DashboardLayout {
  id: string
  name: string
  description?: string
  widgets: Widget[]
  isDefault: boolean
  createdAt: Date
  updatedAt: Date
  createdBy: string
}
