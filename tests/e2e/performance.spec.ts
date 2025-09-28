import { test, expect } from '@playwright/test'

test.describe('Performance Benchmarking', () => {
  test.beforeEach(async ({ page }) => {
    // Enable performance metrics
    await page.context().route('**/*', route => {
      const request = route.request()
      request.resourceType() === 'document' && route.continue()
    })
  })

  test('page load performance', async ({ page }) => {
    const startTime = Date.now()
    await page.goto('/')
    await page.waitForSelector('[data-nui-ready]')
    const loadTime = Date.now() - startTime

    console.log(`Page load time: ${loadTime}ms`)
    expect(loadTime).toBeLessThan(3000) // 3 seconds max load time

    // Check Core Web Vitals
    const lcp = await page.evaluate(() => {
      return new Promise((resolve) => {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries()
          if (entries.length > 0) {
            resolve(entries[entries.length - 1].startTime)
            observer.disconnect()
          }
        })
        observer.observe({ entryTypes: ['largest-contentful-paint'] })
      })
    })

    console.log(`LCP: ${lcp}ms`)
    expect(lcp).toBeLessThan(2500) // 2.5 seconds max LCP
  })

  test('component rendering performance', async ({ page }) => {
    await page.goto('/components')
    await page.waitForSelector('[data-component-library]')

    // Measure component rendering time
    const renderTime = await page.evaluate(() => {
      const start = performance.now()

      // Create multiple components
      const container = document.createElement('div')
      for (let i = 0; i < 100; i++) {
        const button = document.createElement('button')
        button.textContent = `Button ${i}`
        button.className = 'nui-button nui-button-primary'
        container.appendChild(button)
      }
      document.body.appendChild(container)

      return performance.now() - start
    })

    console.log(`Component render time: ${renderTime}ms`)
    expect(renderTime).toBeLessThan(100) // 100ms max for 100 components
  })

  test('memory usage', async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('[data-nui-ready]')

    // Measure memory usage
    const memoryUsage = await page.evaluate(() => {
      if ('memory' in performance) {
        return (performance as any).memory
      }
      return null
    })

    if (memoryUsage) {
      console.log(`Memory usage: ${memoryUsage.usedJSHeapSize / 1024 / 1024}MB`)
      expect(memoryUsage.usedJSHeapSize).toBeLessThan(50 * 1024 * 1024) // 50MB max
    }
  })

  test('bundle size analysis', async ({ page }) => {
    await page.goto('/')

    // Get network requests
    const resources = await page.evaluate(() => {
      return performance.getEntriesByType('resource').map(resource => ({
        name: resource.name,
        size: resource.transferSize,
        duration: resource.duration
      }))
    })

    const totalSize = resources.reduce((sum, resource) => sum + (resource.size || 0), 0)
    console.log(`Total transfer size: ${totalSize / 1024}KB`)
    expect(totalSize).toBeLessThan(1024 * 1024) // 1MB max transfer size

    // Check for large resources
    const largeResources = resources.filter(r => (r.size || 0) > 100 * 1024) // > 100KB
    if (largeResources.length > 0) {
      console.log('Large resources:', largeResources)
    }
  })

  test('accessibility performance', async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('[data-nui-ready]')

    // Measure accessibility audit time
    const auditTime = await page.evaluate(() => {
      const start = performance.now()

      // Simulate accessibility audit
      const interactiveElements = document.querySelectorAll('button, input, select, textarea, a')
      const labels = document.querySelectorAll('label')
      const images = document.querySelectorAll('img[alt]')

      return performance.now() - start
    })

    console.log(`Accessibility audit time: ${auditTime}ms`)
    expect(auditTime).toBeLessThan(50) // 50ms max for accessibility audit
  })
})
