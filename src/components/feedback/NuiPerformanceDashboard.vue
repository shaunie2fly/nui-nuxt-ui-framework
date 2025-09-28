<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { getGlobalPerformanceMonitor, getGlobalOptimizationManager, getPerformanceReport, type PerformanceReport, type BundleAnalysisResult } from '../../utils'

interface Props {
  modelValue?: boolean
  autoRefresh?: boolean
  refreshInterval?: number
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  autoRefresh: true,
  refreshInterval: 5000
})

const emit = defineEmits<Emits>()

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const report = ref<PerformanceReport>({
  totalMetrics: 0,
  slowMetricsCount: 0,
  slowMetricsPercentage: 0,
  averageRenderTime: 0,
  averageMountTime: 0,
  slowMetrics: [],
  timestamp: Date.now()
})

const bundleAnalysis = ref<BundleAnalysisResult | null>(null)
const webVitals = ref({
  lcp: null as number | null,
  fid: null as number | null,
  cls: null as number | null
})

let refreshTimer: number | null = null

// Computed properties
const slowMetricsColor = computed(() => {
  const percentage = report.value.slowMetricsPercentage
  if (percentage > 20) return 'text-red-600'
  if (percentage > 10) return 'text-yellow-600'
  return 'text-green-600'
})

// Methods
const refreshData = async () => {
  const performanceMonitor = getGlobalPerformanceMonitor()
  const optimizationManager = getGlobalOptimizationManager()

  report.value = getPerformanceReport()
  bundleAnalysis.value = await optimizationManager.analyzeBundle()

  // Simulate web vitals (in real implementation, this would come from actual web vitals)
  webVitals.value = {
    lcp: Math.random() * 1000 + 2000,
    fid: Math.random() * 100 + 50,
    cls: Math.random() * 0.1 + 0.05
  }
}

const clearMetrics = () => {
  const performanceMonitor = getGlobalPerformanceMonitor()
  performanceMonitor.clearMetrics()
  refreshData()
}

const exportMetrics = () => {
  const data = {
    report: report.value,
    bundleAnalysis: bundleAnalysis.value,
    webVitals: webVitals.value,
    timestamp: new Date().toISOString()
  }

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `performance-report-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const getMetricColor = (duration: number) => {
  if (duration > 100) return 'text-red-600'
  if (duration > 50) return 'text-yellow-600'
  return 'text-green-600'
}

const formatTime = (timestamp: number) => {
  const date = new Date(timestamp)
  return date.toLocaleTimeString()
}

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

const startAutoRefresh = () => {
  if (props.autoRefresh && isOpen.value) {
    refreshTimer = window.setInterval(refreshData, props.refreshInterval)
  }
}

const stopAutoRefresh = () => {
  if (refreshTimer) {
    clearInterval(refreshTimer)
    refreshTimer = null
  }
}

// Lifecycle hooks
onMounted(() => {
  refreshData()
  startAutoRefresh()
})

onUnmounted(() => {
  stopAutoRefresh()
})

// Watch for modal state changes
watch(isOpen, (newValue) => {
  if (newValue) {
    refreshData()
    startAutoRefresh()
  } else {
    stopAutoRefresh()
  }
})
</script>

<template>
  <NuiModal
    v-model:open="isOpen"
    title="Performance Dashboard"
    size="lg"
    class="performance-dashboard"
  >
    <div class="space-y-6">
      <!-- Summary Stats -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <NuiCard>
          <div class="text-center">
            <h3 class="text-lg font-semibold text-blue-600">{{ report.totalMetrics }}</h3>
            <p class="text-sm text-muted-foreground">Total Metrics</p>
          </div>
        </NuiCard>

        <NuiCard>
          <div class="text-center">
            <h3 class="text-lg font-semibold" :class="slowMetricsColor">
              {{ report.slowMetricsCount }}
            </h3>
            <p class="text-sm text-muted-foreground">Slow Metrics</p>
          </div>
        </NuiCard>

        <NuiCard>
          <div class="text-center">
            <h3 class="text-lg font-semibold">{{ report.averageRenderTime?.toFixed(2) || 0 }}ms</h3>
            <p class="text-sm text-muted-foreground">Avg Render Time</p>
          </div>
        </NuiCard>

        <NuiCard>
          <div class="text-center">
            <h3 class="text-lg font-semibold">{{ report.averageMountTime?.toFixed(2) || 0 }}ms</h3>
            <p class="text-sm text-muted-foreground">Avg Mount Time</p>
          </div>
        </NuiCard>
      </div>

      <!-- Performance Chart -->
      <NuiCard>
        <h3 class="text-lg font-semibold mb-4">Performance Over Time</h3>
        <div class="h-64 bg-muted rounded-lg flex items-center justify-center">
          <span class="text-muted-foreground">Performance Chart Placeholder</span>
        </div>
      </NuiCard>

      <!-- Slow Metrics Table -->
      <NuiCard>
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold">Slow Metrics</h3>
          <NuiButton size="sm" variant="outline" @click="exportMetrics">
            Export
          </NuiButton>
        </div>

        <div v-if="report.slowMetrics.length === 0" class="text-center py-8 text-muted-foreground">
          No slow metrics detected
        </div>

        <div v-else class="space-y-2">
          <div
            v-for="(metric, index) in report.slowMetrics"
            :key="index"
            class="flex items-center justify-between p-3 bg-muted rounded-lg"
          >
            <div class="flex-1">
              <h4 class="font-medium">{{ metric.name }}</h4>
              <p class="text-sm text-muted-foreground">
                {{ metric.type }} • {{ metric.componentName || 'Global' }}
              </p>
            </div>
            <div class="text-right">
              <span class="font-semibold" :class="getMetricColor(metric.duration)">
                {{ metric.duration.toFixed(2) }}ms
              </span>
              <p class="text-xs text-muted-foreground">
                {{ formatTime(metric.timestamp) }}
              </p>
            </div>
          </div>
        </div>
      </NuiCard>

      <!-- Bundle Analysis -->
      <NuiCard v-if="bundleAnalysis">
        <h3 class="text-lg font-semibold mb-4">Bundle Analysis</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div class="text-center">
            <h3 class="text-lg font-semibold">{{ formatBytes(bundleAnalysis.size) }}</h3>
            <p class="text-sm text-muted-foreground">Bundle Size</p>
          </div>
          <div class="text-center">
            <h3 class="text-lg font-semibold">{{ formatBytes(bundleAnalysis.gzipSize) }}</h3>
            <p class="text-sm text-muted-foreground">Gzip Size</p>
          </div>
        </div>

        <div v-if="bundleAnalysis.recommendations.length > 0" class="space-y-2">
          <h4 class="font-medium">Recommendations</h4>
          <div
            v-for="(recommendation, index) in bundleAnalysis.recommendations"
            :key="index"
            class="p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
          >
            <p class="text-sm text-yellow-800">{{ recommendation }}</p>
          </div>
        </div>
      </NuiCard>

      <!-- Web Vitals -->
      <NuiCard>
        <h3 class="text-lg font-semibold mb-4">Web Vitals</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="text-center">
            <h3 class="text-lg font-semibold">{{ webVitals.lcp || 'N/A' }}</h3>
            <p class="text-sm text-muted-foreground">LCP (ms)</p>
          </div>
          <div class="text-center">
            <h3 class="text-lg font-semibold">{{ webVitals.fid || 'N/A' }}</h3>
            <p class="text-sm text-muted-foreground">FID (ms)</p>
          </div>
          <div class="text-center">
            <h3 class="text-lg font-semibold">{{ webVitals.cls || 'N/A' }}</h3>
            <p class="text-sm text-muted-foreground">CLS</p>
          </div>
        </div>
      </NuiCard>
    </div>

    <template #footer>
      <div class="flex justify-between items-center">
        <NuiButton variant="ghost" @click="clearMetrics">
          Clear Metrics
        </NuiButton>
        <div class="flex gap-2">
          <NuiButton variant="outline" @click="refreshData">
            Refresh
          </NuiButton>
          <NuiButton @click="isOpen = false">
            Close
          </NuiButton>
        </div>
      </div>
    </template>
  </NuiModal>
</template>

<style scoped>
.performance-dashboard :deep(.performance-metric-slow) {
  color: #dc2626;
}

.performance-dashboard :deep(.performance-metric-warning) {
  color: #d97706;
}

.performance-dashboard :deep(.performance-metric-good) {
  color: #16a34a;
}
</style>
