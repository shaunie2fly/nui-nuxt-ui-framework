<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { Chart, type ChartData, type ChartOptions } from 'chart.js/auto'

interface Props {
  data: ChartData
  options?: ChartOptions
}

const props = defineProps<Props>()

const chartRef = ref<HTMLCanvasElement>()
const chartContainer = ref<HTMLDivElement>()
let chart: Chart

// Default chart options for bar chart
const defaultOptions: ChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        usePointStyle: true,
        padding: 20
      }
    },
    tooltip: {
      mode: 'index',
      intersect: false,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#fff',
      bodyColor: '#fff',
      borderColor: '#ddd',
      borderWidth: 1,
      cornerRadius: 8,
      padding: 12
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      },
      ticks: {
        color: '#6b7280'
      }
    },
    y: {
      grid: {
        color: 'rgba(0, 0, 0, 0.1)'
      },
      ticks: {
        color: '#6b7280'
      },
      beginAtZero: true
    }
  },
  interaction: {
    mode: 'nearest',
    axis: 'x',
    intersect: false
  }
}

const createChart = () => {
  if (!chartRef.value) return

  const ctx = chartRef.value.getContext('2d')
  if (!ctx) return

  chart = new Chart(ctx, {
    type: 'bar',
    data: props.data,
    options: {
      ...defaultOptions,
      ...props.options
    }
  })
}

const updateChart = () => {
  if (!chart) return

  chart.data = props.data
  chart.update('active')
}

const destroyChart = () => {
  if (chart) {
    chart.destroy()
    chart = null
  }
}

// Watch for data changes
watch(() => props.data, updateChart, { deep: true })

// Handle responsive resize
const handleResize = () => {
  if (chart) {
    chart.resize()
  }
}

onMounted(() => {
  createChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  destroyChart()
  window.removeEventListener('resize', handleResize)
})

// Expose chart instance for external access
defineExpose({
  chart,
  updateChart,
  destroyChart
})
</script>

<template>
  <div ref="chartContainer" class="dashboard-chart">
    <canvas ref="chartRef"></canvas>
  </div>
</template>
