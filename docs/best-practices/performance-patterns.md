# Performance Patterns

This guide covers performance optimization patterns and techniques for building fast, efficient applications with Nuxt UI Framework.

## Table of Contents

- [Code Splitting](#code-splitting)
- [Lazy Loading](#lazy-loading)
- [Virtual Scrolling](#virtual-scrolling)
- [Memoization](#memoization)
- [Debouncing and Throttling](#debouncing-and-throttling)
- [Image Optimization](#image-optimization)
- [Bundle Optimization](#bundle-optimization)
- [Caching Strategies](#caching-strategies)
- [Performance Monitoring](#performance-monitoring)
- [Rendering Optimization](#rendering-optimization)

## Code Splitting

### Route-based Code Splitting

```typescript
// ✅ Good: Route-based code splitting
// router/index.ts
{
  path: '/dashboard',
  component: () => import('@/pages/Dashboard.vue'),
  children: [
    {
      path: 'analytics',
      component: () => import('@/pages/dashboard/Analytics.vue')
    },
    {
      path: 'settings',
      component: () => import('@/pages/dashboard/Settings.vue')
    }
  ]
}

// ✅ Good: Component-based code splitting
const HeavyChart = defineAsyncComponent(() =>
  import('@/components/HeavyChart.vue')
)

const AdminPanel = defineAsyncComponent(() =>
  import('@/components/AdminPanel.vue')
)
```

### Dynamic Imports with Loading States

```vue
<template>
  <div>
    <Suspense>
      <AsyncComponent />
      <template #fallback>
        <div class="loading-spinner">Loading...</div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
const AsyncComponent = defineAsyncComponent({
  loader: () => import('@/components/HeavyComponent.vue'),
  loadingComponent: LoadingSpinner,
  errorComponent: ErrorComponent,
  delay: 200,
  timeout: 3000
})
</script>
```

## Lazy Loading

### Component Lazy Loading

```vue
<template>
  <div>
    <!-- Always loaded -->
    <Header />

    <!-- Lazy loaded when visible -->
    <NuiLazyComponent>
      <HeavyComponent />
    </NuiLazyComponent>

    <!-- Lazy loaded on interaction -->
    <NuiButton @click="showChart = true">
      Show Chart
    </NuiButton>
    <ClientOnly>
      <ChartComponent v-if="showChart" />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
const HeavyComponent = defineAsyncComponent(() =>
  import('@/components/HeavyComponent.vue')
)

const ChartComponent = defineAsyncComponent(() =>
  import('@/components/ChartComponent.vue')
)
</script>
```

### Route Preloading

```typescript
// composables/usePreloadRoute.ts
export const usePreloadRoute = () => {
  const preloadRoute = (routePath: string) => {
    const router = useRouter()
    const route = router.resolve(routePath)

    // Preload the route component
    if (route.matched.length > 0) {
      const matchedRoute = route.matched[0]
      if (matchedRoute.components?.default) {
        matchedRoute.components.default()
      }
    }
  }

  return { preloadRoute }
}

// Usage
const { preloadRoute } = usePreloadRoute()

// Preload on hover
const handleHover = () => {
  preloadRoute('/dashboard')
}
```

## Virtual Scrolling

### Basic Virtual Scrolling

```vue
<!-- components/VirtualList.vue -->
<template>
  <div
    class="virtual-scroll-container"
    ref="containerRef"
    @scroll="handleScroll"
  >
    <div class="virtual-scroll-spacer" :style="{ height: `${totalHeight}px` }">
      <div
        v-for="item in visibleItems"
        :key="item.id"
        class="virtual-scroll-item"
        :style="{ transform: `translateY(${item.offset}px)` }"
      >
        <slot :item="item.data" :index="item.index" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Props {
  items: any[]
  itemHeight: number
  overscan?: number
}

const props = withDefaults(defineProps<Props>(), {
  overscan: 5
})

const containerRef = ref<HTMLElement>()
const scrollTop = ref(0)
const containerHeight = ref(0)

const totalHeight = computed(() => props.items.length * props.itemHeight)

const visibleItems = computed(() => {
  const startIndex = Math.max(0, Math.floor(scrollTop.value / props.itemHeight) - props.overscan)
  const endIndex = Math.min(
    props.items.length,
    startIndex + Math.ceil(containerHeight.value / props.itemHeight) + props.overscan * 2
  )

  return Array.from({ length: endIndex - startIndex }, (_, index) => ({
    id: `${startIndex + index}`,
    data: props.items[startIndex + index],
    index: startIndex + index,
    offset: (startIndex + index) * props.itemHeight
  }))
})

const handleScroll = () => {
  if (containerRef.value) {
    scrollTop.value = containerRef.value.scrollTop
  }
}

onMounted(() => {
  if (containerRef.value) {
    containerHeight.value = containerRef.value.clientHeight
    containerRef.value.addEventListener('scroll', handleScroll, { passive: true })
  }
})

onUnmounted(() => {
  if (containerRef.value) {
    containerRef.value.removeEventListener('scroll', handleScroll)
  }
})
</script>
```

### Advanced Virtual Scrolling with Dynamic Heights

```vue
<!-- components/VirtualListDynamic.vue -->
<template>
  <div
    class="virtual-scroll-container"
    ref="containerRef"
    @scroll="handleScroll"
  >
    <div class="virtual-scroll-spacer" :style="{ height: `${totalHeight}px` }">
      <div
        v-for="item in visibleItems"
        :key="item.id"
        ref="itemRefs"
        class="virtual-scroll-item"
        :style="{ transform: `translateY(${item.offset}px)` }"
      >
        <slot :item="item.data" :index="item.index" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'

interface Props {
  items: any[]
  estimateHeight: (item: any, index: number) => number
  overscan?: number
}

const props = withDefaults(defineProps<Props>(), {
  overscan: 5
})

const containerRef = ref<HTMLElement>()
const itemRefs = ref<HTMLElement[]>([])
const scrollTop = ref(0)
const containerHeight = ref(0)

const itemPositions = ref<{ offset: number; height: number }[]>([])
const totalHeight = computed(() => {
  return itemPositions.value.reduce((sum, pos) => sum + pos.height, 0)
})

const visibleItems = computed(() => {
  const startIndex = Math.max(0, findItemIndex(scrollTop.value) - props.overscan)
  const endIndex = Math.min(
    props.items.length,
    findItemIndex(scrollTop.value + containerHeight.value) + props.overscan
  )

  return Array.from({ length: endIndex - startIndex }, (_, index) => ({
    id: `${startIndex + index}`,
    data: props.items[startIndex + index],
    index: startIndex + index,
    offset: itemPositions.value[startIndex + index]?.offset || 0
  }))
})

const findItemIndex = (scrollOffset: number) => {
  let low = 0
  let high = itemPositions.value.length - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    const midPos = itemPositions.value[mid]

    if (midPos.offset < scrollOffset) {
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  return low
}

const updateItemPositions = async () => {
  const positions = []
  let currentOffset = 0

  for (let i = 0; i < props.items.length; i++) {
    const estimatedHeight = props.estimateHeight(props.items[i], i)
    positions.push({ offset: currentOffset, height: estimatedHeight })
    currentOffset += estimatedHeight
  }

  itemPositions.value = positions

  // Measure actual heights after render
  await nextTick()
  measureActualHeights()
}

const measureActualHeights = () => {
  const positions = [...itemPositions.value]
  let currentOffset = 0

  itemRefs.value.forEach((element, index) => {
    if (element) {
      const actualHeight = element.offsetHeight
      positions[index] = { offset: currentOffset, height: actualHeight }
      currentOffset += actualHeight
    }
  })

  itemPositions.value = positions
}

const handleScroll = () => {
  if (containerRef.value) {
    scrollTop.value = containerRef.value.scrollTop
  }
}

onMounted(() => {
  if (containerRef.value) {
    containerHeight.value = containerRef.value.clientHeight
    containerRef.value.addEventListener('scroll', handleScroll, { passive: true })
  }
  updateItemPositions()
})

onUnmounted(() => {
  if (containerRef.value) {
    containerRef.value.removeEventListener('scroll', handleScroll)
  }
})
</script>
```

## Memoization

### Computed Properties

```typescript
// ✅ Good: Use computed for derived values
const filteredItems = computed(() => {
  return items.value.filter(item =>
    item.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const sortedItems = computed(() => {
  return [...filteredItems.value].sort((a, b) => a.name.localeCompare(b.name))
})

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return sortedItems.value.slice(start, end)
})
```

### Memo Functions

```typescript
// composables/useMemo.ts
export const useMemo = <T>(
  factory: () => T,
  deps: Ref<any>[],
  { equals = shallowEqual }: { equals?: (a: T, b: T) => boolean } = {}
) => {
  const memoized = ref<T>()

  const compute = () => {
    const newValue = factory()
    if (!memoized.value || !equals(newValue, memoized.value)) {
      memoized.value = newValue
    }
    return memoized.value
  }

  // Recompute when dependencies change
  watch(deps, compute, { deep: true, immediate: true })

  return computed(() => memoized.value!)
}

// Usage
const expensiveResult = useMemo(
  () => {
    return largeArray.value.reduce((acc, item) => {
      return acc + complexCalculation(item)
    }, 0)
  },
  [largeArray]
)
```

### Shallow Comparison

```typescript
// utils/comparison.ts
export const shallowEqual = (a: any, b: any): boolean => {
  if (a === b) return true

  if (typeof a !== 'object' || a === null || typeof b !== 'object' || b === null) {
    return false
  }

  const keysA = Object.keys(a)
  const keysB = Object.keys(b)

  if (keysA.length !== keysB.length) return false

  for (let i = 0; i < keysA.length; i++) {
    const key = keysA[i]
    if (a[key] !== b[key]) return false
  }

  return true
}

export const deepEqual = (a: any, b: any): boolean => {
  return JSON.stringify(a) === JSON.stringify(b)
}
```

## Debouncing and Throttling

### Debounce Implementation

```typescript
// composables/useDebounce.ts
export const useDebounce = <T extends (...args: any[]) => any>(
  fn: T,
  delay: number
) => {
  let timeoutId: NodeJS.Timeout

  const debouncedFn = (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }

  const cancel = () => {
    clearTimeout(timeoutId)
  }

  onUnmounted(() => {
    cancel()
  })

  return { debouncedFn, cancel }
}

// Usage
const { debouncedFn: debouncedSearch } = useDebounce((query: string) => {
  performSearch(query)
}, 300)
```

### Throttle Implementation

```typescript
// composables/useThrottle.ts
export const useThrottle = <T extends (...args: any[]) => any>(
  fn: T,
  delay: number
) => {
  let lastCall = 0
  let timeoutId: NodeJS.Timeout

  const throttledFn = (...args: Parameters<T>) => {
    const now = Date.now()

    if (now - lastCall >= delay) {
      fn(...args)
      lastCall = now
    } else {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        fn(...args)
        lastCall = Date.now()
      }, delay - (now - lastCall))
    }
  }

  const cancel = () => {
    clearTimeout(timeoutId)
  }

  onUnmounted(() => {
    cancel()
  })

  return { throttledFn, cancel }
}

// Usage
const { throttledFn: throttledScroll } = useThrottle((event: Event) => {
  handleScroll(event)
}, 100)
```

### Request Animation Frame Throttle

```typescript
// composables/useRafThrottle.ts
export const useRafThrottle = <T extends (...args: any[]) => any>(
  fn: T
) => {
  let lastArgs: Parameters<T> | null = null
  let rafId: number

  const throttledFn = (...args: Parameters<T>) => {
    lastArgs = args

    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        if (lastArgs) {
          fn(...lastArgs)
          lastArgs = null
        }
        rafId = 0
      })
    }
  }

  const cancel = () => {
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  }

  onUnmounted(() => {
    cancel()
  })

  return { throttledFn, cancel }
}

// Usage
const { throttledFn: throttledResize } = useRafThrottle((event: Event) => {
  handleResize(event)
})
```

## Image Optimization

### Lazy Loading Images

```vue
<template>
  <NuiImg
    :src="image.src"
    :alt="image.alt"
    :width="image.width"
    :height="image.height"
    :placeholder="image.placeholder"
    loading="lazy"
    format="webp"
    :sizes="image.sizes"
    :srcset="image.srcset"
    @load="handleImageLoad"
    @error="handleImageError"
  />
</template>

<script setup lang="ts">
interface Image {
  src: string
  alt: string
  width: number
  height: number
  placeholder?: string
  sizes?: string
  srcset?: string
}

const props = defineProps<{
  image: Image
}>()

const handleImageLoad = (event: Event) => {
  console.log('Image loaded:', props.image.src)
}

const handleImageError = (event: Event) => {
  console.error('Image failed to load:', props.image.src)
}
</script>
```

### Responsive Images

```typescript
// utils/imageUtils.ts
export const generateSrcset = (
  baseUrl: string,
  widths: number[],
  format = 'webp'
) => {
  return widths
    .map(width => `${baseUrl}?w=${width}&format=${format} ${width}w`)
    .join(', ')
}

export const generateSizes = (breakpoints: Record<string, number>) => {
  return Object.entries(breakpoints)
    .map(([breakpoint, width]) => `(min-width: ${breakpoint}) ${width}px`)
    .join(', ')
}

// Usage
const image = {
  src: '/images/hero.jpg',
  alt: 'Hero image',
  width: 1200,
  height: 600,
  srcset: generateSrcset('/images/hero.jpg', [400, 800, 1200]),
  sizes: generateSizes({
    '640px': '100vw',
    '1024px': '50vw',
    '1280px': '33vw'
  })
}
```

### Image Preloading

```typescript
// composables/useImagePreloader.ts
export const useImagePreloader = () => {
  const preloadImage = (src: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve()
      img.onerror = reject
      img.src = src
    })
  }

  const preloadImages = async (srcs: string[]) => {
    await Promise.all(srcs.map(preloadImage))
  }

  return { preloadImage, preloadImages }
}

// Usage
const { preloadImage } = useImagePreloader()

// Preload critical images
onMounted(() => {
  preloadImage('/images/hero.jpg')
})
```

## Bundle Optimization

### Dynamic Imports

```typescript
// ✅ Good: Dynamic imports for conditional features
const loadHeavyFeature = async () => {
  const { default: HeavyFeature } = await import('@/features/HeavyFeature.vue')
  return HeavyFeature
}

// ✅ Good: Dynamic imports with webpack magic comments
const loadChartLibrary = () => import(
  /* webpackChunkName: "chart-library" */
  /* webpackPrefetch: true */
  'chart.js'
)
```

### Tree Shaking

```typescript
// ✅ Good: Import only what you need
import { Button, Card } from '@nuxt/ui-framework'

// ❌ Bad: Import entire library
import * as NUI from '@nuxt/ui-framework'

// ✅ Good: Use specific exports
import { useTheme } from '@nuxt/ui-framework/composables/useTheme'
```

### Bundle Analysis

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  build: {
    analyze: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'pinia'],
          ui: ['@nuxt/ui-framework'],
          charts: ['chart.js', 'vue-chartjs'],
          utils: ['lodash-es', 'date-fns']
        }
      }
    }
  }
})
```

## Caching Strategies

### Browser Caching

```typescript
// utils/cacheUtils.ts
export const getCacheKey = (key: string, params?: any) => {
  return params ? `${key}:${JSON.stringify(params)}` : key
}

export const getCachedData = <T>(
  key: string,
  ttl: number = 5 * 60 * 1000 // 5 minutes
): T | null => {
  const cached = localStorage.getItem(key)
  if (!cached) return null

  const { data, timestamp } = JSON.parse(cached)
  if (Date.now() - timestamp > ttl) {
    localStorage.removeItem(key)
    return null
  }

  return data
}

export const setCachedData = <T>(key: string, data: T): void => {
  const cacheData = {
    data,
    timestamp: Date.now()
  }
  localStorage.setItem(key, JSON.stringify(cacheData))
}
```

### SWR (Stale-While-Revalidate)

```typescript
// composables/useSWR.ts
export const useSWR = <T>(
  key: string,
  fetcher: () => Promise<T>,
  options = {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    refreshInterval: 0,
    ttl: 5 * 60 * 1000
  }
) => {
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)
  const loading = ref(false)

  const mutate = (newData: T) => {
    data.value = newData
    setCachedData(key, { data: newData, timestamp: Date.now() })
  }

  const revalidate = async () => {
    loading.value = true
    error.value = null

    try {
      const freshData = await fetcher()
      mutate(freshData)
    } catch (err) {
      error.value = err as Error
    } finally {
      loading.value = false
    }
  }

  // Load data
  onMounted(() => {
    const cached = getCachedData<{ data: T; timestamp: number }>(key, options.ttl)
    if (cached) {
      data.value = cached.data
    }

    revalidate()
  })

  // Auto refresh
  if (options.refreshInterval > 0) {
    const interval = setInterval(revalidate, options.refreshInterval)
    onUnmounted(() => clearInterval(interval))
  }

  // Revalidate on focus
  if (options.revalidateOnFocus) {
    useEventListener('focus', revalidate)
  }

  // Revalidate on reconnect
  if (options.revalidateOnReconnect) {
    useEventListener('online', revalidate)
  }

  return { data, error, loading, revalidate, mutate }
}
```

## Performance Monitoring

### Performance Metrics

```typescript
// composables/usePerformanceMetrics.ts
export const usePerformanceMetrics = () => {
  const metrics = ref({
    loadTime: 0,
    firstContentfulPaint: 0,
    largestContentfulPaint: 0,
    cumulativeLayoutShift: 0,
    firstInputDelay: 0
  })

  const measurePerformance = () => {
    if (typeof performance !== 'undefined') {
      // Navigation Timing
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      metrics.value.loadTime = navigation.loadEventEnd - navigation.startTime

      // Paint Timing
      const paintEntries = performance.getEntriesByType('paint')
      const fcp = paintEntries.find(entry => entry.name === 'first-contentful-paint')
      if (fcp) {
        metrics.value.firstContentfulPaint = fcp.startTime
      }

      // Largest Contentful Paint
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const lcp = entries[entries.length - 1]
        metrics.value.largestContentfulPaint = lcp.startTime
      })
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] })

      // Layout Shift
      const clsObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        let clsValue = 0
        entries.forEach(entry => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value
          }
        })
        metrics.value.cumulativeLayoutShift = clsValue
      })
      clsObserver.observe({ entryTypes: ['layout-shift'] })

      // First Input Delay
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const fid = entries[0]
        metrics.value.firstInputDelay = fid.processingStart - fid.startTime
      })
      fidObserver.observe({ entryTypes: ['first-input'] })
    }
  }

  onMounted(() => {
    measurePerformance()
  })

  return { metrics }
}
```

### Component Performance

```typescript
// composables/useComponentPerformance.ts
export const useComponentPerformance = (componentName: string) => {
  const renderTime = ref(0)
  const renderCount = ref(0)
  const lastRenderTime = ref(0)

  const startRender = () => {
    lastRenderTime.value = performance.now()
  }

  const endRender = () => {
    const currentTime = performance.now()
    renderTime.value = currentTime - lastRenderTime.value
    renderCount.value++

    // Log slow renders
    if (renderTime.value > 16) { // 60fps threshold
      console.warn(`Slow render detected in ${componentName}:`, {
        renderTime: renderTime.value,
        renderCount: renderCount.value
      })
    }
  }

  return { renderTime, renderCount, startRender, endRender }
}

// Usage in component
const { startRender, endRender } = useComponentPerformance('MyComponent')

onBeforeUpdate(startRender)
onUpdated(endRender)
```

## Rendering Optimization

### v-memo Directive

```vue
<template>
  <!-- ✅ Good: Use v-memo for expensive lists -->
  <div v-for="item in largeList" :key="item.id" v-memo="[item.id, item.updatedAt]">
    <ExpensiveComponent :item="item" />
  </div>

  <!-- ✅ Good: Use v-memo for conditional rendering -->
  <div v-memo="[shouldShow]">
    <ExpensiveComponent v-if="shouldShow" />
  </div>
</template>
```

### v-once Directive

```vue
<template>
  <!-- ✅ Good: Use v-once for static content -->
  <header v-once>
    <h1>Static Header</h1>
    <p>This content never changes</p>
  </header>

  <!-- ✅ Good: Use v-once with v-for for static lists -->
  <ul>
    <li v-for="item in staticList" :key="item.id" v-once>
      {{ item.name }}
    </li>
  </ul>
</template>
```

### Shallow Ref and Reactive

```typescript
// ✅ Good: Use shallowRef for large objects
const largeObject = shallowRef({})
const updateObject = () => {
  largeObject.value = { ...largeObject.value, newField: 'value' }
}

// ✅ Good: Use shallowReactive for performance
const largeArray = shallowReactive([])
const updateArray = () => {
  largeArray.push({ id: Date.now() })
}
```

## Conclusion

These performance patterns provide a comprehensive approach to optimizing your Nuxt UI Framework applications. Key takeaways:

1. **Lazy Loading**: Load resources only when needed
2. **Code Splitting**: Split your application into smaller chunks
3. **Virtual Scrolling**: Handle large lists efficiently
4. **Memoization**: Cache expensive computations
5. **Debouncing/Throttling**: Optimize event handlers
6. **Image Optimization**: Use modern image formats and techniques
7. **Bundle Analysis**: Monitor and optimize your bundle size
8. **Caching**: Implement smart caching strategies
9. **Performance Monitoring**: Track key metrics
10. **Rendering Optimization**: Use Vue's built-in optimization features

Remember to profile your application regularly and focus on the optimizations that provide the most impact for your specific use case.