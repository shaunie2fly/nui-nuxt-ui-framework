# Debugging Tips & Techniques

This guide provides advanced debugging techniques and tips for troubleshooting issues with Nuxt UI Framework.

## Table of Contents

- [Browser Developer Tools](#browser-developer-tools)
- [Vue DevTools](#vue-devtools)
- [Performance Debugging](#performance-debugging)
- [Memory Debugging](#memory-debugging)
- [Network Debugging](#network-debugging)
- [Console Debugging](#console-debugging)
- [Source Maps](#source-maps)
- [Error Tracking](#error-tracking)
- [Debugging in Production](#debugging-in-production)

## Browser Developer Tools

### Elements Panel

**Inspecting Components:**
1. Right-click on any element and select "Inspect"
2. Examine the DOM structure and computed styles
3. Check for CSS conflicts and specificity issues

**CSS Debugging:**
```css
/* Add these to your CSS for debugging */
* {
  outline: 1px solid red !important;
}

/* Debug flexbox layouts */
.debug-flex {
  background: rgba(255, 0, 0, 0.1);
  border: 1px dashed red;
}

/* Debug grid layouts */
.debug-grid {
  background: rgba(0, 0, 255, 0.1);
  border: 1px dashed blue;
}
```

**Accessibility Tree:**
1. Open Elements panel
2. Go to Accessibility tab
3. Check ARIA attributes and roles
4. Verify contrast ratios and focus order

### Console Panel

**Advanced Console Logging:**
```javascript
// Styled console output
console.log('%c Nuxt UI Framework Debug', 'color: #3b82f6; font-size: 16px; font-weight: bold;');

// Group related logs
console.group('Component Lifecycle');
console.log('Mounted:', Date.now());
console.log('Props:', props);
console.log('State:', state);
console.groupEnd();

// Timer functions
console.time('Component Render');
// ... component code
console.timeEnd('Component Render');

// Table output for objects
console.table(userList);

// Conditional logging
const debug = true;
if (debug) {
  console.log('Debug info:', data);
}

// Error tracking
console.error('Component Error:', error);
console.warn('Performance Warning:', metric);
```

### Network Panel

**Network Request Analysis:**
1. Filter by XHR/Fetch requests
2. Check request/response headers
3. Monitor payload sizes
4. Analyze loading times

**Request Debugging:**
```javascript
// Add debug headers to requests
const debugHeaders = {
  'X-Debug-Mode': 'true',
  'X-Request-ID': generateUUID()
};

// Monitor fetch requests
const originalFetch = window.fetch;
window.fetch = async (...args) => {
  console.log('Fetch Request:', args[0]);
  const start = performance.now();

  const response = await originalFetch(...args);

  const end = performance.now();
  console.log(`Fetch completed in ${end - start}ms`);

  return response;
};
```

## Vue DevTools

### Component Inspection

**Installing Vue DevTools:**
- Chrome Web Store: [Vue DevTools](https://chrome.google.com/webstore/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- Firefox Add-ons: [Vue DevTools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

**Component State Debugging:**
```javascript
// Expose component to window for debugging
onMounted(() => {
  window.$component = {
    props,
    state,
    methods: {
      handleClick,
      updateData
    }
  };
});

// Access in console
window.$component.state.someValue = 'new value';
```

**Event Debugging:**
```javascript
// Log all component events
const emit = defineEmits(['click', 'change']);

const debugEmit = (event, ...args) => {
  console.log(`Emitting event: ${event}`, args);
  emit(event, ...args);
};
```

### Performance Profiling

**Component Performance:**
```javascript
// Performance monitoring
const performanceMetrics = ref({
  renderTime: 0,
  updateTime: 0,
  memoryUsage: 0
});

onMounted(() => {
  const start = performance.now();

  // Component logic

  const end = performance.now();
  performanceMetrics.value.renderTime = end - start;

  // Monitor memory usage
  if (performance.memory) {
    performanceMetrics.value.memoryUsage = performance.memory.usedJSHeapSize;
  }
});
```

## Performance Debugging

### Frame Rate Monitoring

**FPS Counter:**
```javascript
// composables/useFPS.ts
export const useFPS = () => {
  const fps = ref(0);
  const frames = ref([]);
  let lastTime = performance.now();

  const updateFPS = () => {
    const now = performance.now();
    const delta = now - lastTime;

    frames.value.push(1000 / delta);

    if (frames.value.length > 60) {
      frames.value.shift();
    }

    fps.value = frames.value.reduce((a, b) => a + b, 0) / frames.value.length;
    lastTime = now;

    requestAnimationFrame(updateFPS);
  };

  onMounted(() => {
    requestAnimationFrame(updateFPS);
  });

  return { fps };
};
```

### Bundle Analysis

**Analyze Bundle Size:**
```bash
# Install bundle analyzer
npm install --save-dev @rollup/plugin-visualizer

# Add to nuxt.config.ts
export default defineNuxtConfig({
  build: {
    rollupOptions: {
      plugins: [
        visualizer({
          open: true,
          filename: 'stats.html'
        })
      ]
    }
  }
});
```

**Lazy Loading Debug:**
```javascript
// Track lazy loaded components
const loadedComponents = ref(new Set());

const LazyComponent = defineAsyncComponent(() => {
  return import('./HeavyComponent.vue').then((component) => {
    loadedComponents.value.add('HeavyComponent');
    console.log('Component loaded:', 'HeavyComponent');
    return component;
  });
});
```

## Memory Debugging

### Memory Leak Detection

**Memory Monitor:**
```javascript
// composables/useMemoryMonitor.ts
export const useMemoryMonitor = () => {
  const memoryUsage = ref({
    used: 0,
    total: 0,
    limit: 0,
    percentage: 0
  });

  const updateMemoryUsage = () => {
    if (performance.memory) {
      const memory = performance.memory;
      memoryUsage.value = {
        used: memory.usedJSHeapSize,
        total: memory.totalJSHeapSize,
        limit: memory.jsHeapSizeLimit,
        percentage: (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100
      };
    }
  };

  onMounted(() => {
    setInterval(updateMemoryUsage, 1000);
  });

  return { memoryUsage };
};
```

**Event Listener Cleanup:**
```javascript
// Track event listeners
const eventListeners = ref(new Map());

const addTrackedListener = (element, event, handler) => {
  element.addEventListener(event, handler);
  eventListeners.value.set(`${event}-${Date.now()}`, { element, event, handler });
};

const cleanupListeners = () => {
  eventListeners.value.forEach(({ element, event, handler }) => {
    element.removeEventListener(event, handler);
  });
  eventListeners.value.clear();
};

onUnmounted(() => {
  cleanupListeners();
});
```

## Network Debugging

### Request Interceptor

**Fetch Interceptor:**
```javascript
// composables/useFetchInterceptor.ts
export const useFetchInterceptor = () => {
  const requests = ref([]);

  onMounted(() => {
    const originalFetch = window.fetch;

    window.fetch = async (...args) => {
      const request = {
        url: args[0],
        options: args[1],
        startTime: performance.now(),
        status: 'pending'
      };

      requests.value.push(request);

      try {
        const response = await originalFetch(...args);
        request.endTime = performance.now();
        request.status = 'success';
        request.duration = request.endTime - request.startTime;

        return response;
      } catch (error) {
        request.endTime = performance.now();
        request.status = 'error';
        request.error = error;
        request.duration = request.endTime - request.startTime;

        throw error;
      }
    };
  });

  return { requests };
};
```

### WebSocket Debugging

**WebSocket Monitor:**
```javascript
// composables/useWebSocketMonitor.ts
export const useWebSocketMonitor = () => {
  const connections = ref([]);
  const messages = ref([]);

  const createTrackedWebSocket = (url) => {
    const ws = new WebSocket(url);
    const connection = {
      url,
      state: 'connecting',
      connectedAt: Date.now(),
      messageCount: 0
    };

    connections.value.push(connection);

    ws.onopen = () => {
      connection.state = 'connected';
      console.log('WebSocket connected:', url);
    };

    ws.onmessage = (event) => {
      connection.messageCount++;
      messages.value.push({
        connection: url,
        type: 'received',
        data: event.data,
        timestamp: Date.now()
      });
    };

    ws.onclose = () => {
      connection.state = 'closed';
      console.log('WebSocket closed:', url);
    };

    ws.onerror = (error) => {
      connection.state = 'error';
      console.error('WebSocket error:', error);
    };

    return ws;
  };

  return { connections, messages, createTrackedWebSocket };
};
```

## Console Debugging

### Advanced Console Methods

**Console Groups:**
```javascript
// Organize related logs
console.group('API Requests');
console.log('User Profile:', userProfile);
console.log('Settings:', userSettings);
console.groupEnd();

console.groupCollapsed('Component State');
console.log('Props:', props);
console.log('Data:', data);
console.groupEnd();
```

**Console Assertion:**
```javascript
// Debug assertions
console.assert(condition, 'Assertion failed: condition should be true');
console.assert(user.id, 'User ID is required');
console.assert(response.status === 200, `Expected 200, got ${response.status}`);
```

**Console Table:**
```javascript
// Display objects as tables
console.table(users);
console.table(performances, ['component', 'renderTime', 'memoryUsage']);
```

### Custom Debug Utilities

**Debug Logger:**
```typescript
// utils/debug.ts
export class DebugLogger {
  private enabled: boolean;
  private prefix: string;

  constructor(prefix = 'NUI', enabled = true) {
    this.prefix = prefix;
    this.enabled = enabled;
  }

  log(...args: any[]) {
    if (this.enabled) {
      console.log(`[${this.prefix}]`, ...args);
    }
  }

  error(...args: any[]) {
    if (this.enabled) {
      console.error(`[${this.prefix}]`, ...args);
    }
  }

  warn(...args: any[]) {
    if (this.enabled) {
      console.warn(`[${this.prefix}]`, ...args);
    }
  }

  group(label: string, callback: () => void) {
    if (this.enabled) {
      console.group(`[${this.prefix}] ${label}`);
      callback();
      console.groupEnd();
    }
  }

  time(label: string) {
    if (this.enabled) {
      console.time(`[${this.prefix}] ${label}`);
    }
  }

  timeEnd(label: string) {
    if (this.enabled) {
      console.timeEnd(`[${this.prefix}] ${label}`);
    }
  }
}

// Usage
const debug = new DebugLogger('Component');
debug.log('Component mounted');
debug.time('render');
// ... render logic
debug.timeEnd('render');
```

## Source Maps

### Enabling Source Maps

**Development Source Maps:**
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  build: {
    cssSourceMap: true,
    devtools: true
  },
  sourcemap: {
    server: true,
    client: true
  }
});
```

**Production Source Maps:**
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  build: {
    sourcemap: process.env.NODE_ENV === 'development'
  }
});
```

### Debugging Minified Code

**Source Map Integration:**
```javascript
// Debug minified code with source maps
const error = new Error('Test error');
console.log(error.stack);

// With source maps, stack traces will show original source files
// instead of minified files
```

## Error Tracking

### Global Error Handler

**Error Boundary:**
```vue
<!-- components/ErrorBoundary.vue -->
<template>
  <div v-if="error" class="error-boundary">
    <h2>Something went wrong</h2>
    <p>{{ error.message }}</p>
    <button @click="reset">Try again</button>
    <details v-if="debug">
      <summary>Error details</summary>
      <pre>{{ error.stack }}</pre>
    </details>
  </div>
  <slot v-else />
</template>

<script setup>
const error = ref(null);
const debug = ref(process.env.NODE_ENV === 'development');

const handleError = (err) => {
  error.value = err;
  console.error('Error caught by boundary:', err);
};

const reset = () => {
  error.value = null;
};

onErrorCaptured(handleError);
</script>
```

**Error Tracking Service:**
```typescript
// utils/errorTracking.ts
export class ErrorTracker {
  private static instance: ErrorTracker;
  private errors: Error[];

  private constructor() {
    this.errors = [];
  }

  static getInstance(): ErrorTracker {
    if (!ErrorTracker.instance) {
      ErrorTracker.instance = new ErrorTracker();
    }
    return ErrorTracker.instance;
  }

  track(error: Error, context?: any) {
    const errorInfo = {
      message: error.message,
      stack: error.stack,
      timestamp: new Date(),
      context,
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    this.errors.push(errorInfo);
    console.error('Error tracked:', errorInfo);

    // Send to error tracking service
    this.sendToService(errorInfo);
  }

  private sendToService(errorInfo: any) {
    // Send to your error tracking service
    // e.g., Sentry, LogRocket, etc.
  }

  getErrors(): Error[] {
    return this.errors;
  }

  clear(): void {
    this.errors = [];
  }
}

// Usage
const errorTracker = ErrorTracker.getInstance();

try {
  // Code that might throw
} catch (error) {
  errorTracker.track(error, { component: 'MyComponent' });
}
```

## Debugging in Production

### Production Debug Tools

**Debug Mode Toggle:**
```typescript
// composables/useDebugMode.ts
export const useDebugMode = () => {
  const debugMode = ref(false);

  const toggleDebugMode = () => {
    debugMode.value = !debugMode.value;
    localStorage.setItem('debugMode', debugMode.value.toString());
  };

  onMounted(() => {
    const saved = localStorage.getItem('debugMode');
    if (saved) {
      debugMode.value = saved === 'true';
    }
  });

  return { debugMode, toggleDebugMode };
};
```

**Remote Debugging:**
```typescript
// utils/remoteDebug.ts
export class RemoteDebugger {
  private ws: WebSocket | null = null;
  private connected = false;

  constructor(private url: string) {
    this.connect();
  }

  private connect() {
    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      this.connected = true;
      console.log('Remote debugger connected');
    };

    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      this.handleMessage(message);
    };

    this.ws.onclose = () => {
      this.connected = false;
      console.log('Remote debugger disconnected');
    };
  }

  private handleMessage(message: any) {
    switch (message.type) {
      case 'log':
        console.log('[Remote]', ...message.args);
        break;
      case 'error':
        console.error('[Remote]', ...message.args);
        break;
      case 'command':
        this.executeCommand(message.command);
        break;
    }
  }

  log(...args: any[]) {
    if (this.connected && this.ws) {
      this.ws.send(JSON.stringify({
        type: 'log',
        args
      }));
    }
  }

  error(...args: any[]) {
    if (this.connected && this.ws) {
      this.ws.send(JSON.stringify({
        type: 'error',
        args
      }));
    }
  }

  private executeCommand(command: string) {
    try {
      // Execute command safely
      console.log('Executing command:', command);
    } catch (error) {
      this.error('Command execution failed:', error);
    }
  }
}
```

### Performance Monitoring in Production

**Real User Monitoring (RUM):**
```typescript
// utils/rum.ts
export class RUMTracker {
  private metrics: any[] = [];

  constructor() {
    this.setupObservers();
  }

  private setupObservers() {
    // Performance Observer
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          this.trackMetric({
            type: entry.entryType,
            name: entry.name,
            value: entry.startTime + entry.duration,
            timestamp: Date.now()
          });
        });
      });

      observer.observe({ entryTypes: ['measure', 'navigation', 'resource'] });
    }
  }

  trackMetric(metric: any) {
    this.metrics.push(metric);

    // Send to analytics service
    if (this.metrics.length >= 10) {
      this.flushMetrics();
    }
  }

  private flushMetrics() {
    // Send metrics to analytics service
    this.metrics = [];
  }

  getMetrics(): any[] {
    return this.metrics;
  }
}
```

## Debugging Best Practices

### 1. Use Meaningful Log Messages
```javascript
// Bad
console.log('Data:', data);

// Good
console.log('User profile loaded successfully:', data.id);
console.error('Failed to load user profile:', error.message);
```

### 2. Group Related Logs
```javascript
// Good
console.group('API Request: /api/users');
console.log('Request started:', Date.now());
console.log('Request payload:', payload);
console.log('Response received:', response);
console.groupEnd();
```

### 3. Use Conditional Debugging
```javascript
const DEBUG = process.env.NODE_ENV === 'development';

if (DEBUG) {
  console.log('Debug info:', sensitiveData);
}
```

### 4. Clean Up Debug Code
```javascript
// Remove debug code before production
// Or use build tools to strip debug code
```

### 5. Use Error Boundaries
```vue
<ErrorBoundary>
  <ComponentThatMightFail />
</ErrorBoundary>
```

### 6. Monitor Performance
```javascript
// Track key performance metrics
const renderTime = performance.now() - startTime;
console.log('Component render time:', renderTime);
```

## Debugging Checklist

When debugging issues, follow this checklist:

### 1. Reproduce the Issue
- Can you reproduce the issue consistently?
- What are the exact steps to reproduce?
- What are the expected vs. actual results?

### 2. Check the Console
- Are there any JavaScript errors?
- Are there any warnings or info messages?
- Are there any network request failures?

### 3. Inspect the Elements
- Are elements rendering correctly?
- Are styles applying as expected?
- Are there any accessibility issues?

### 4. Check the Network Tab
- Are requests being made correctly?
- Are responses coming back as expected?
- Are there any performance issues?

### 5. Use Vue DevTools
- Is component state correct?
- Are props being passed correctly?
- Are events firing correctly?

### 6. Check Performance
- Is the application running smoothly?
- Are there any memory leaks?
- Is the bundle size optimized?

### 7. Test in Different Environments
- Does the issue occur in different browsers?
- Does it occur on different devices?
- Does it occur in different network conditions?

### 8. Review Code
- Is the logic correct?
- Are there any edge cases?
- Are there any race conditions?

### 9. Check Configuration
- Is the framework configured correctly?
- Are dependencies up to date?
- Are environment variables set correctly?

### 10. Get Help
- Search for similar issues
- Ask for help from the community
- Create a minimal reproduction case

Remember: Good debugging is systematic and methodical. Start with the simplest possible explanation and work your way up to more complex causes.