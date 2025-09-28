# Dashboard Application Example

A modern analytics dashboard built with Nuxt UI Framework, featuring real-time metrics, data visualization, and comprehensive user management.

## Features

### Core Dashboard
- **Real-time Metrics**: Live statistics and KPIs
- **Data Visualization**: Interactive charts and graphs
- **User Management**: User profiles and permissions
- **Responsive Design**: Mobile-first responsive layout
- **Dark Mode**: Automatic theme switching
- **Performance**: Optimized for speed and SEO

### Key Components
- **Statistics Cards**: Revenue, users, conversion rates
- **Chart Components**: Line charts, bar charts, pie charts
- **Data Tables**: Sortable, filterable data tables
- **Activity Feed**: Real-time user activity monitoring
- **Settings Panel**: User preferences and configuration

## Tech Stack

- **Framework**: Nuxt 3
- **UI Library**: Nuxt UI Framework
- **Charts**: Chart.js with Vue integration
- **Icons**: Lucide Icons
- **Styling**: Tailwind CSS v4
- **TypeScript**: Full type safety
- **Testing**: Vitest + Playwright

## Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm 8.0 or higher
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/nuxt/ui-framework.git
   cd ui-framework/examples/dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit `http://localhost:3000` to view the dashboard.

## Project Structure

```
dashboard/
├── README.md
├── package.json
├── nuxt.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── public/
│   └── favicon.ico
├── components/
│   ├── dashboard/
│   │   ├── DashboardStats.vue
│   │   ├── DashboardCharts.vue
│   │   ├── DashboardTable.vue
│   │   ├── ActivityFeed.vue
│   │   └── SettingsPanel.vue
│   └── charts/
│       ├── LineChart.vue
│       ├── BarChart.vue
│       └── PieChart.vue
├── pages/
│   ├── index.vue
│   ├── users/
│   │   ├── index.vue
│   │   └── [id].vue
│   ├── analytics/
│   │   └── index.vue
│   └── settings/
│       └── index.vue
├── layouts/
│   └── dashboard.vue
├── composables/
│   ├── useDashboardData.ts
│   ├── useCharts.ts
│   └── useActivityFeed.ts
├── assets/
│   └── css/
│       └── dashboard.css
└── types/
    └── dashboard.ts
```

## Key Features Implementation

### 1. Dashboard Statistics

```vue
<!-- components/dashboard/DashboardStats.vue -->
<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    <NuiCard class="p-6">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-muted-foreground">Total Revenue</p>
          <p class="text-2xl font-bold">$45,231.89</p>
          <p class="text-sm text-green-600">+20.1% from last month</p>
        </div>
        <NuiIcon name="i-lucide-dollar-sign" class="h-8 w-8 text-green-600" />
      </div>
    </NuiCard>

    <!-- More stat cards... -->
  </div>
</template>
```

### 2. Interactive Charts

```vue
<!-- components/charts/LineChart.vue -->
<template>
  <NuiCard class="p-6">
    <h3 class="text-lg font-semibold mb-4">Revenue Overview</h3>
    <canvas ref="chartRef" width="400" height="200"></canvas>
  </NuiCard>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Chart } from 'chart.js/auto'

const chartRef = ref<HTMLCanvasElement>()
let chart: Chart

onMounted(() => {
  if (chartRef.value) {
    chart = new Chart(chartRef.value, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Revenue',
          data: [30000, 35000, 32000, 40000, 38000, 45000],
          borderColor: 'rgb(99, 102, 241)',
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    })
  }
})

onUnmounted(() => {
  chart?.destroy()
})
</script>
```

### 3. Data Tables

```vue
<!-- components/dashboard/DashboardTable.vue -->
<template>
  <NuiCard class="p-6">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-lg font-semibold">Recent Users</h3>
      <NuiButton size="sm">View All</NuiButton>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b">
            <th class="text-left p-2">Name</th>
            <th class="text-left p-2">Email</th>
            <th class="text-left p-2">Status</th>
            <th class="text-left p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id" class="border-b hover:bg-muted/50">
            <td class="p-2">{{ user.name }}</td>
            <td class="p-2">{{ user.email }}</td>
            <td class="p-2">
              <NuiBadge :variant="user.status === 'active' ? 'success' : 'warning'">
                {{ user.status }}
              </NuiBadge>
            </td>
            <td class="p-2">
              <NuiButton size="sm" variant="outline">Edit</NuiButton>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </NuiCard>
</template>
```

## Configuration Files

### package.json

```json
{
  "name": "nui-dashboard-example",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "nuxt dev",
    "build": "nuxt build",
    "preview": "nuxt preview",
    "type-check": "nuxt type-check",
    "test": "vitest",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "nuxt": "^3.8.0",
    "vue": "^3.3.0",
    "@nuxt/ui-framework": "latest",
    "chart.js": "^4.4.0",
    "vue-chartjs": "^5.3.0"
  },
  "devDependencies": {
    "@nuxt/devtools": "latest",
    "@playwright/test": "^1.39.0",
    "@types/node": "^20.8.0",
    "vitest": "^0.34.0"
  }
}
```

### nuxt.config.ts

```typescript
export default defineNuxtConfig({
  modules: ['@nuxt/ui-framework'],
  uiFramework: {
    theme: 'system',
    tokens: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a'
        }
      }
    }
  },
  css: ['~/assets/css/dashboard.css'],
  typescript: {
    strict: true
  }
})
```

## Development Workflow

### 1. Adding New Dashboard Components

1. **Create component:**
   ```bash
   touch components/dashboard/NewComponent.vue
   ```

2. **Add types:**
   ```typescript
   // types/dashboard.ts
   export interface NewComponentProps {
     data: DashboardData
     options?: ComponentOptions
   }
   ```

3. **Add to dashboard:**
   ```vue
   <!-- pages/index.vue -->
   <template>
     <div class="p-6">
       <NewComponent :data="dashboardData" />
     </div>
   </template>
   ```

### 2. Adding New Charts

1. **Create chart component:**
   ```bash
   touch components/charts/NewChart.vue
   ```

2. **Configure chart:**
   ```typescript
   // Use Chart.js configuration
   const chartConfig = {
     type: 'bar',
     data: { /* your data */ },
     options: { /* chart options */ }
   }
   ```

3. **Add to dashboard:**
   ```vue
   <DashboardCharts>
     <NewChart :data="chartData" />
   </DashboardCharts>
   ```

## Testing

### Unit Tests

```typescript
// tests/components/DashboardStats.test.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import DashboardStats from '@/components/dashboard/DashboardStats.vue'

describe('DashboardStats', () => {
  it('renders statistics cards correctly', () => {
    const wrapper = mount(DashboardStats, {
      props: {
        stats: mockStats
      }
    })

    expect(wrapper.find('.text-2xl').text()).toBe('$45,231.89')
  })
})
```

### E2E Tests

```typescript
// tests/e2e/dashboard.spec.ts
import { test, expect } from '@playwright/test'

test('dashboard loads correctly', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('h1')).toHaveText('Dashboard Overview')
  await expect(page.locator('.stat-card')).toHaveCount(4)
  await expect(page.locator('canvas')).toBeVisible()
})
```

## Deployment

### Vercel Deployment

1. **Push to GitHub**
2. **Connect to Vercel**
3. **Configure environment variables**
4. **Deploy automatically**

### Docker Deployment

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Customization

### Theme Customization

```typescript
// tailwind.config.ts
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a'
        }
      }
    }
  }
}
```

### Component Variants

```vue
<template>
  <NuiCard
    :ui="{
      base: 'border-2 border-primary-200',
      background: 'bg-primary-50',
      rounded: 'rounded-xl'
    }"
  >
    Custom styled card
  </NuiCard>
</template>
```

## Performance Optimization

### 1. Code Splitting

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  experimental: {
    componentIslands: true
  }
})
```

### 2. Lazy Loading

```vue
<template>
  <NuiLazyComponent>
    <HeavyDashboardComponent />
  </NuiLazyComponent>
</template>
```

### 3. Image Optimization

```vue
<template>
  <NuiImg
    src="/dashboard-hero.jpg"
    alt="Dashboard hero"
    width="1200"
    height="600"
    loading="lazy"
  />
</template>
```

## Troubleshooting

### Common Issues

1. **Charts not rendering**: Check Chart.js installation
2. **Styles not loading**: Verify Tailwind CSS configuration
3. **TypeScript errors**: Update type definitions
4. **Build errors**: Check dependencies and versions

### Performance Issues

1. **Slow initial load**: Implement code splitting
2. **Large bundle size**: Optimize imports and use tree-shaking
3. **Memory usage**: Monitor component lifecycle

## Support

For support and questions:

- [Documentation](../../../docs/README.md)
- [GitHub Issues](https://github.com/nuxt/ui-framework/issues)
- [Discord Community](https://discord.gg/nuxt)

## License

This example is licensed under the MIT License.