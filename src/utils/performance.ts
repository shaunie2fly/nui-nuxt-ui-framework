import type { Component, App } from 'vue'

interface PerformanceMetric {
  name: string
  duration: number
  timestamp: number
  componentName?: string
  type: 'render' | 'mount' | 'update' | 'unmount'
}

interface PerformanceOptions {
  enabled?: boolean
  sampleRate?: number
  maxMetrics?: number
  reportThreshold?: number
}

class PerformanceMonitor {
  private metrics: PerformanceMetric[] = []
  private options: Required<PerformanceOptions>
  private observers: PerformanceObserver[] = []

  constructor(options: PerformanceOptions = {}) {
    this.options = {
      enabled: true,
      sampleRate: 0.1, // 10% sample rate
      maxMetrics: 1000,
      reportThreshold: 16, // Report metrics > 16ms (1 frame)
      ...options
    }

    this.setupObservers()
  }

  private setupObservers() {
    if (typeof window === 'undefined' || !this.options.enabled) return

    // Monitor long tasks
    if ('PerformanceObserver' in window) {
      try {
        const longTaskObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.duration > this.options.reportThreshold) {
              this.recordMetric({
                name: 'long-task',
                duration: entry.duration,
                timestamp: entry.startTime,
                type: 'render'
              })
            }
          }
        })
        longTaskObserver.observe({ entryTypes: ['longtask'] })
        this.observers.push(longTaskObserver)
      } catch (e) {
        console.warn('PerformanceObserver not supported for long tasks')
      }
    }

    // Monitor measure events
    if (typeof performance !== 'undefined' && performance.mark) {
      try {
        const measureObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            this.recordMetric({
              name: entry.name,
              duration: entry.duration,
              timestamp: entry.startTime,
              type: 'render'
            })
          }
        })
        measureObserver.observe({ entryTypes: ['measure'] })
        this.observers.push(measureObserver)
      } catch (e) {
        console.warn('PerformanceObserver not supported for measures')
      }
    }
  }

  private shouldSample(): boolean {
    return Math.random() < this.options.sampleRate
  }

  recordMetric(metric: Omit<PerformanceMetric, 'timestamp'>) {
    if (!this.options.enabled || !this.shouldSample()) return

    const fullMetric: PerformanceMetric = {
      ...metric,
      timestamp: Date.now()
    }

    this.metrics.push(fullMetric)

    // Keep only recent metrics
    if (this.metrics.length > this.options.maxMetrics) {
      this.metrics = this.metrics.slice(-this.options.maxMetrics)
    }

    // Report slow metrics
    if (metric.duration > this.options.reportThreshold) {
      this.reportSlowMetric(fullMetric)
    }
  }

  private reportSlowMetric(metric: PerformanceMetric) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[Performance] Slow ${metric.type}: ${metric.name} took ${metric.duration.toFixed(2)}ms`)
    }

    // Send to analytics service if available
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'performance_metric', {
        event_category: metric.type,
        event_label: metric.name,
        value: Math.round(metric.duration)
      })
    }
  }

  startMeasure(name: string, componentName?: string) {
    if (!this.options.enabled) return () => {}

    const markName = `${name}_start_${Date.now()}`
    if (typeof performance !== 'undefined' && performance.mark) {
      performance.mark(markName)
    }

    return () => {
      const endMarkName = `${name}_end_${Date.now()}`
      if (typeof performance !== 'undefined' && performance.mark) {
        performance.mark(endMarkName)
        performance.measure(name, markName, endMarkName)
      }
    }
  }

  wrapComponentMethod<T extends (...args: any[]) => any>(
    componentName: string,
    methodName: string,
    method: T
  ): T {
    if (!this.options.enabled) return method

    return ((...args: any[]) => {
      const endMeasure = this.startMeasure(`${componentName}.${methodName}`, componentName)
      try {
        const result = method.apply(this, args)
        endMeasure()
        return result
      } catch (error) {
        endMeasure()
        throw error
      }
    }) as T
  }

  getMetrics(): PerformanceMetric[] {
    return [...this.metrics]
  }

  getMetricsByType(type: PerformanceMetric['type']): PerformanceMetric[] {
    return this.metrics.filter(m => m.type === type)
  }

  getMetricsByComponent(componentName: string): PerformanceMetric[] {
    return this.metrics.filter(m => m.componentName === componentName)
  }

  getAverageMetric(name: string): number {
    const relevantMetrics = this.metrics.filter(m => m.name === name)
    if (relevantMetrics.length === 0) return 0

    const total = relevantMetrics.reduce((sum, m) => sum + m.duration, 0)
    return total / relevantMetrics.length
  }

  getSlowMetrics(threshold?: number): PerformanceMetric[] {
    const reportThreshold = threshold || this.options.reportThreshold
    return this.metrics.filter(m => m.duration > reportThreshold)
  }

  clearMetrics() {
    this.metrics = []
  }

  generateReport(): PerformanceReport {
    const totalMetrics = this.metrics.length
    const slowMetrics = this.getSlowMetrics()
    const avgRenderTime = this.getAverageMetric('render')
    const avgMountTime = this.getAverageMetric('mount')

    return {
      totalMetrics,
      slowMetricsCount: slowMetrics.length,
      slowMetricsPercentage: totalMetrics > 0 ? (slowMetrics.length / totalMetrics) * 100 : 0,
      averageRenderTime: avgRenderTime,
      averageMountTime: avgMountTime,
      slowMetrics: slowMetrics.slice(0, 10), // Top 10 slowest
      timestamp: Date.now()
    }
  }

  destroy() {
    this.observers.forEach(observer => observer.disconnect())
    this.observers = []
    this.clearMetrics()
  }
}

interface PerformanceReport {
  totalMetrics: number
  slowMetricsCount: number
  slowMetricsPercentage: number
  averageRenderTime: number
  averageMountTime: number
  slowMetrics: PerformanceMetric[]
  timestamp: number
}

// Global performance monitor instance
let globalPerformanceMonitor: PerformanceMonitor | null = null

export function createPerformanceMonitor(options?: PerformanceOptions): PerformanceMonitor {
  return new PerformanceMonitor(options)
}

export function getGlobalPerformanceMonitor(): PerformanceMonitor {
  if (!globalPerformanceMonitor) {
    globalPerformanceMonitor = new PerformanceMonitor()
  }
  return globalPerformanceMonitor
}

export function setGlobalPerformanceMonitor(monitor: PerformanceMonitor): void {
  if (globalPerformanceMonitor) {
    globalPerformanceMonitor.destroy()
  }
  globalPerformanceMonitor = monitor
}

// Vue plugin for performance monitoring
export const PerformancePlugin = {
  install(app: App, options?: PerformanceOptions) {
    const monitor = new PerformanceMonitor(options)
    setGlobalPerformanceMonitor(monitor)

    app.config.performance = true
    app.provide('performanceMonitor', monitor)

    // Track component lifecycle
    app.mixin({
      beforeCreate() {
        if (!this.$options.name) return

        const endMeasure = monitor.startMeasure(`mount:${this.$options.name}`, this.$options.name)
        this.$once('hook:mounted', () => {
          endMeasure()
        })
      },

      beforeUpdate() {
        if (!this.$options.name) return

        const endMeasure = monitor.startMeasure(`update:${this.$options.name}`, this.$options.name)
        this.$once('hook:updated', () => {
          endMeasure()
        })
      },

      beforeUnmount() {
        if (!this.$options.name) return

        const endMeasure = monitor.startMeasure(`unmount:${this.$options.name}`, this.$options.name)
        this.$once('hook:unmounted', () => {
          endMeasure()
        })
      }
    })
  }
}

// Performance utilities
export function measureFunction<T extends (...args: any[]) => any>(
  name: string,
  fn: T,
  componentName?: string
): T {
  const monitor = getGlobalPerformanceMonitor()
  return monitor.wrapComponentMethod(componentName || 'unknown', name, fn)
}

export function startMeasure(name: string, componentName?: string): () => void {
  const monitor = getGlobalPerformanceMonitor()
  return monitor.startMeasure(name, componentName)
}

export function getPerformanceReport(): PerformanceReport {
  const monitor = getGlobalPerformanceMonitor()
  return monitor.generateReport()
}

// Web Vitals monitoring
export function setupWebVitalsMonitoring() {
  if (typeof window === 'undefined') return

  const monitor = getGlobalPerformanceMonitor()

  // Core Web Vitals
  const vitals = [
    'FCP', // First Contentful Paint
    'LCP', // Largest Contentful Paint
    'FID', // First Input Delay
    'CLS', // Cumulative Layout Shift
    'TTFB', // Time to First Byte
    'INP'  // Interaction to Next Paint
  ]

  vitals.forEach(vital => {
    if ((window as any)[vital]) {
      (window as any)[vital]((metric: any) => {
        monitor.recordMetric({
          name: `web-vital:${vital}`,
          duration: metric.value,
          type: 'render'
        })
      })
    }
  })
}

// React component performance hook equivalent
export function usePerformance(componentName: string) {
  const monitor = getGlobalPerformanceMonitor()

  const measureRender = () => {
    return monitor.startMeasure(`render:${componentName}`, componentName)
  }

  const measureMount = () => {
    return monitor.startMeasure(`mount:${componentName}`, componentName)
  }

  const measureUpdate = () => {
    return monitor.startMeasure(`update:${componentName}`, componentName)
  }

  return {
    measureRender,
    measureMount,
    measureUpdate,
    getMetrics: () => monitor.getMetricsByComponent(componentName),
    getAverageRenderTime: () => monitor.getAverageMetric(`render:${componentName}`),
    getAverageMountTime: () => monitor.getAverageMetric(`mount:${componentName}`)
  }
}
