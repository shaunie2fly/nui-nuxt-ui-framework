# Troubleshooting Guide & FAQ

This guide provides solutions to common issues and answers to frequently asked questions about Nuxt UI Framework.

## Table of Contents

- [Installation & Setup](#installation--setup)
- [Development Issues](#development-issues)
- [Build & Deployment](#build--deployment)
- [Performance Issues](#performance-issues)
- [Styling & Theming](#styling--theming)
- [Component Issues](#component-issues)
- [TypeScript Issues](#typescript-issues)
- [Testing Issues](#testing-issues)
- [Accessibility Issues](#accessibility-issues)
- [Frequently Asked Questions](#frequently-asked-questions)

## Installation & Setup

### npm install fails with peer dependency errors

**Problem:**
```bash
npm ERR! peer dep missing: @nuxt/ui-framework@^1.0.0, required by example@1.0.0
```

**Solution:**
Use the `--legacy-peer-deps` flag when installing:
```bash
npm install --legacy-peer-deps
```

### Module not found errors

**Problem:**
```bash
Module not found: Error: Can't resolve '@nuxt/ui-framework'
```

**Solutions:**
1. Ensure the package is installed:
   ```bash
   npm list @nuxt/ui-framework
   ```

2. Check your `nuxt.config.ts`:
   ```typescript
   export default defineNuxtConfig({
     modules: ['@nuxt/ui-framework']
   })
   ```

3. Clear Nuxt cache:
   ```bash
   rm -rf .nuxt
   npm run dev
   ```

### Components not auto-importing

**Problem:** Components are not being automatically imported.

**Solutions:**
1. Check your module configuration:
   ```typescript
   // nuxt.config.ts
   export default defineNuxtConfig({
     modules: ['@nuxt/ui-framework'],
     uiFramework: {
       components: {
         autoImport: true,
         global: true
       }
     }
   })
   ```

2. Restart your development server:
   ```bash
   npm run dev
   ```

3. Manually import components:
   ```vue
   <script setup>
   import { NuiButton } from '@nuxt/ui-framework'
   </script>
   ```

## Development Issues

### Hot Module Replacement (HMR) not working

**Problem:** Changes are not reflected in the browser during development.

**Solutions:**
1. Clear browser cache and hard refresh (Ctrl+Shift+R)
2. Restart the development server:
   ```bash
   npm run dev
   ```

3. Check console for WebSocket connection errors
4. Disable browser extensions that might interfere with HMR

### Development server is slow

**Problem:** The development server takes a long time to start or respond.

**Solutions:**
1. Increase Node.js memory limit:
   ```bash
   NODE_OPTIONS="--max-old-space-size=4096" npm run dev
   ```

2. Disable unnecessary features in development:
   ```typescript
   // nuxt.config.ts
   export default defineNuxtConfig({
     uiFramework: {
       dev: {
         performanceMonitoring: false,
         componentInspector: false
       }
     }
   })
   ```

3. Use Vite's dev mode optimization:
   ```typescript
   // nuxt.config.ts
   export default defineNuxtConfig({
     vite: {
       server: {
         watch: {
           usePolling: true
         }
       }
     }
   })
   ```

### Console errors during development

**Problem:** Various console errors appear during development.

**Common errors and solutions:**

1. **Hydration mismatch warnings:**
   ```typescript
   // Ensure server and client render the same content
   // Use onMounted for client-only operations
   onMounted(() => {
     // Client-side only code
   })
   ```

2. **TypeScript compilation errors:**
   ```bash
   npm run type-check
   npm run lint -- --fix
   ```

3. **Missing type definitions:**
   ```bash
   npm install --save-dev @types/node
   npx tsc --noEmit
   ```

## Build & Deployment

### Build fails with TypeScript errors

**Problem:**
```bash
ERROR: TypeScript compilation failed
```

**Solutions:**
1. Check TypeScript configuration:
   ```bash
   npm run type-check
   ```

2. Fix individual errors:
   ```bash
   npm run lint -- --fix
   ```

3. Update TypeScript types:
   ```bash
   npm install
   npx tsc --noEmit
   ```

### Production build is too large

**Problem:** The built application bundle is too large.

**Solutions:**
1. Enable code splitting:
   ```typescript
   // nuxt.config.ts
   export default defineNuxtConfig({
     experimental: {
       componentIslands: true
     },
     build: {
       splitChunks: {
         layouts: true,
         pages: true,
         commons: true
       }
     }
   })
   ```

2. Use dynamic imports for heavy components:
   ```vue
   <template>
     <NuiLazyComponent>
       <HeavyComponent />
     </NuiLazyComponent>
   </template>
   ```

3. Optimize images:
   ```vue
   <template>
     <NuiImg
       src="/large-image.jpg"
       width="1200"
       height="600"
       format="webp"
       loading="lazy"
     />
   </template>
   ```

### Deployment issues on Vercel/Netlify

**Problem:** Application fails to deploy or runs differently in production.

**Solutions:**
1. Check environment variables:
   ```bash
   # Ensure all required env vars are set
   echo $NODE_ENV
   echo $SITE_URL
   ```

2. Build locally first:
   ```bash
   npm run build
   npm run preview
   ```

3. Check deployment logs for specific errors
4. Ensure proper static file serving configuration

## Performance Issues

### Slow initial page load

**Problem:** The first page load is slow.

**Solutions:**
1. Enable preloading and prefetching:
   ```typescript
   // nuxt.config.ts
   export default defineNuxtConfig({
     experimental: {
       payloadExtraction: true
     },
     nitro: {
       prerender: {
         routes: ['/']
       }
     }
   })
   ```

2. Optimize bundle size:
   ```bash
   npm run analyze
   # Review the bundle analyzer report
   ```

3. Use lazy loading for routes:
   ```typescript
   // pages/dashboard.vue
   definePageMeta({
     middleware: () => import('~/middleware/auth')
   })
   ```

### High memory usage

**Problem:** The application uses too much memory.

**Solutions:**
1. Monitor memory usage:
   ```typescript
   // composables/useMemoryMonitor.ts
   export const useMemoryMonitor = () => {
     const memoryUsage = ref(0)

     if (process.client) {
       setInterval(() => {
         if (performance.memory) {
           memoryUsage.value = performance.memory.usedJSHeapSize
         }
       }, 1000)
     }

     return { memoryUsage }
   }
   ```

2. Clean up event listeners and timeouts:
   ```typescript
   onUnmounted(() => {
     clearInterval(interval)
     window.removeEventListener('resize', handleResize)
   })
   ```

3. Use virtual scrolling for large lists:
   ```vue
   <template>
     <NuiVirtualList :items="largeList" :item-size="50">
       <template #default="{ item }">
         <div>{{ item.name }}</div>
       </template>
     </NuiVirtualList>
   </template>
   ```

### Poor Lighthouse scores

**Problem:** Low scores in Google Lighthouse audit.

**Solutions:**
1. Improve accessibility:
   ```vue
   <template>
     <NuiButton aria-label="Close dialog" @click="close">
       <NuiIcon name="i-lucide-x" />
     </NuiButton>
   </template>
   ```

2. Optimize images and assets:
   ```bash
   # Use modern image formats
   # Implement proper lazy loading
   # Use responsive images
   ```

3. Reduce JavaScript bundle size:
   ```bash
   npm run build -- --analyze
   # Remove unused dependencies
   # Use dynamic imports
   ```

## Styling & Theming

### Styles not applying correctly

**Problem:** Custom styles are not being applied.

**Solutions:**
1. Check CSS import order:
   ```typescript
   // nuxt.config.ts
   export default defineNuxtConfig({
     css: [
       '~/assets/css/main.css',
       '~/assets/css/custom.css'
     ]
   })
   ```

2. Use the `ui` prop for deep customization:
   ```vue
   <template>
     <NuiButton
       :ui="{
         base: 'border-2 border-primary-500',
         background: 'bg-primary-50',
         rounded: 'rounded-lg'
       }"
     >
       Custom Button
     </NuiButton>
   </template>
   ```

3. Check Tailwind CSS configuration:
   ```bash
   npm run dev
   # Check browser console for CSS errors
   ```

### Dark mode not working

**Problem:** Dark mode is not switching or applying correctly.

**Solutions:**
1. Configure theme in `nuxt.config.ts`:
   ```typescript
   export default defineNuxtConfig({
     uiFramework: {
       theme: 'system'
     }
   })
   ```

2. Manually toggle theme:
   ```typescript
   const { theme, toggleTheme } = useTheme()

   // Toggle between light and dark
   toggleTheme()
   ```

3. Check CSS custom properties:
   ```css
   :root {
     --background: 0 0% 100%;
   }

   .dark {
     --background: 0 0% 3.9%;
   }
   ```

### Custom fonts not loading

**Problem:** Custom fonts are not loading or displaying correctly.

**Solutions:**
1. Import fonts properly:
   ```css
   /* assets/css/fonts.css */
   @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
   ```

2. Configure Tailwind CSS:
   ```typescript
   // tailwind.config.ts
   export default {
     theme: {
       extend: {
         fontFamily: {
           sans: ['Inter', 'sans-serif']
         }
       }
     }
   }
   ```

3. Use font-display for better loading:
   ```css
   @font-face {
     font-family: 'Custom Font';
     src: url('/fonts/custom.woff2') format('woff2');
     font-display: swap;
   }
   ```

## Component Issues

### Component props not working

**Problem:** Component props are not being applied correctly.

**Solutions:**
1. Check prop types:
   ```typescript
   interface Props {
     variant?: 'primary' | 'secondary'
     size?: 'sm' | 'md' | 'lg'
     disabled?: boolean
   }

   const props = withDefaults(defineProps<Props>(), {
     variant: 'primary',
     size: 'md',
     disabled: false
   })
   ```

2. Use proper prop binding:
   ```vue
   <!-- Correct -->
   <NuiButton :disabled="true" variant="primary">

   <!-- Incorrect -->
   <NuiButton disabled="true" variant="primary">
   ```

3. Check for prop validation errors in console

### Component events not firing

**Problem:** Component events are not being triggered.

**Solutions:**
1. Define emits properly:
   ```typescript
   const emit = defineEmits<{
     click: [event: MouseEvent]
     change: [value: string]
   }>

   // Emit event
   const handleClick = (event: MouseEvent) => {
     emit('click', event)
   }
   ```

2. Use correct event syntax:
   ```vue
   <!-- Correct -->
   <NuiButton @click="handleClick">

   <!-- Incorrect -->
   <NuiButton v-on:click="handleClick">
   ```

### Component slots not working

**Problem:** Component slots are not rendering content.

**Solutions:**
1. Define slot properly:
   ```vue
   <template>
     <div class="card">
       <div class="card-header">
         <slot name="header" />
       </div>
       <div class="card-content">
         <slot />
       </div>
     </div>
   </template>
   ```

2. Use correct slot syntax:
   ```vue
   <NuiCard>
     <template #header>
       <h3>Card Title</h3>
     </template>
     <p>Card content</p>
   </NuiCard>
   ```

## TypeScript Issues

### Type errors with components

**Problem:** TypeScript reports type errors with Nuxt UI Framework components.

**Solutions:**
1. Install TypeScript definitions:
   ```bash
   npm install --save-dev @types/node
   ```

2. Configure TypeScript properly:
   ```typescript
   // tsconfig.json
   {
     "extends": "./.nuxt/tsconfig.json",
     "compilerOptions": {
       "strict": true,
       "types": ["@nuxt/ui-framework"]
     }
   }
   ```

3. Use proper type imports:
   ```typescript
   import type { NuiButtonProps } from '@nuxt/ui-framework'
   ```

### Interface not found errors

**Problem:** TypeScript cannot find component interfaces.

**Solutions:**
1. Check module exports:
   ```typescript
   // src/index.ts
   export interface NuiButtonProps {
     variant?: string
     size?: string
   }
   ```

2. Use proper import syntax:
   ```typescript
   import type { NuiButtonProps } from '@nuxt/ui-framework'
   ```

3. Generate TypeScript declarations:
   ```bash
   npm run build:lib
   ```

## Testing Issues

### Tests failing with component errors

**Problem:** Unit tests are failing with component-related errors.

**Solutions:**
1. Mock Nuxt UI Framework components:
   ```typescript
   // tests/setup.ts
   vi.mock('@nuxt/ui-framework', () => ({
     NuiButton: {
       name: 'NuiButton',
       template: '<button><slot /></button>'
     }
   }))
   ```

2. Configure test environment:
   ```typescript
   // vitest.config.ts
   export default defineConfig({
     test: {
       environment: 'happy-dom',
       globals: true,
       setupFiles: ['./tests/setup.ts']
     }
   })
   ```

3. Use proper component mounting:
   ```typescript
   import { mount } from '@vue/test-utils'
   import NuiButton from '@nuxt/ui-framework'

   const wrapper = mount(NuiButton, {
     props: {
       variant: 'primary'
     },
     slots: {
       default: 'Click me'
     }
   })
   ```

### E2E tests failing on CI/CD

**Problem:** End-to-end tests are failing in CI/CD environment.

**Solutions:**
1. Configure proper test timeout:
   ```typescript
   // playwright.config.ts
   export default defineConfig({
     timeout: 30000,
     expect: {
       timeout: 5000
     }
   })
   ```

2. Use proper waiting strategies:
   ```typescript
   // Wait for element to be visible
   await page.waitForSelector('.button', { state: 'visible' })

   // Wait for network requests
   await page.waitForResponse(response =>
     response.url().includes('/api/data')
   )
   ```

## Accessibility Issues

### WCAG compliance issues

**Problem:** Components are not meeting WCAG accessibility standards.

**Solutions:**
1. Add proper ARIA attributes:
   ```vue
   <template>
     <button
       :aria-label="label"
       :aria-describedby="descriptionId"
       @click="handleClick"
     >
       <slot />
     </button>
   </template>
   ```

2. Ensure keyboard navigation:
   ```typescript
   const handleKeyDown = (event: KeyboardEvent) => {
     if (event.key === 'Enter' || event.key === ' ') {
       event.preventDefault()
       handleClick()
     }
   }
   ```

3. Use semantic HTML elements:
   ```vue
   <template>
     <nav aria-label="Main navigation">
       <ul>
         <li><a href="/home">Home</a></li>
       </ul>
     </nav>
   </template>
   ```

### Screen reader issues

**Problem:** Screen readers are not properly reading component content.

**Solutions:**
1. Use proper heading hierarchy:
   ```vue
   <template>
     <div>
       <h1>Main Title</h1>
       <h2>Section Title</h2>
       <h3>Subsection Title</h3>
     </div>
   </template>
   ```

2. Add live region support:
   ```vue
   <template>
     <div
       role="status"
       aria-live="polite"
       aria-atomic="true"
     >
       {{ notification }}
     </div>
   </template>
   ```

## Frequently Asked Questions

### General Questions

**Q: Is Nuxt UI Framework free to use?**
A: Yes, Nuxt UI Framework is open-source and free to use under the MIT license.

**Q: What browsers are supported?**
A: Nuxt UI Framework supports all modern browsers including Chrome, Firefox, Safari, and Edge.

**Q: Can I use Nuxt UI Framework with Vue 2?**
A: No, Nuxt UI Framework requires Vue 3 and Nuxt 3.

**Q: How do I report a bug?**
A: Please report bugs on our [GitHub Issues](https://github.com/nuxt/ui-framework/issues) page.

### Development Questions

**Q: How do I contribute to the framework?**
A: Please read our [Contributing Guide](../CONTRIBUTING.md) for detailed instructions.

**Q: Can I create custom components?**
A: Yes, you can create custom components that extend or complement the framework.

**Q: How do I customize the theme?**
A: You can customize the theme through Tailwind CSS configuration and the `ui` prop.

### Performance Questions

**Q: Is Nuxt UI Framework performant?**
A: Yes, the framework is optimized for performance with tree-shaking, code splitting, and lazy loading.

**Q: How do I optimize my application's performance?**
A: Use the built-in performance monitoring tools and follow our optimization guide.

### Deployment Questions

**Q: Where can I deploy my Nuxt UI Framework application?**
A: You can deploy to any platform that supports Node.js applications, including Vercel, Netlify, AWS, and more.

**Q: How do I set up environment variables?**
A: Use a `.env` file or your deployment platform's environment variable management.

### Troubleshooting Questions

**Q: My styles are not working. What should I do?**
A: Check your CSS imports, Tailwind CSS configuration, and browser console for errors.

**Q: Components are not rendering. What's wrong?**
A: Verify that the module is properly configured and components are correctly imported.

**Q: I'm getting TypeScript errors. How do I fix them?**
A: Ensure TypeScript is properly configured and all type definitions are installed.

## Getting Help

If you're still having issues after trying these solutions:

1. **Check the documentation**: [Documentation](../README.md)
2. **Search existing issues**: [GitHub Issues](https://github.com/nuxt/ui-framework/issues)
3. **Join our community**: [Discord Server](https://discord.gg/nuxt)
4. **Create a new issue**: [Report a Bug](https://github.com/nuxt/ui-framework/issues/new)

## Common Debugging Steps

### 1. Clear Cache
```bash
rm -rf .nuxt
rm -rf node_modules/.cache
npm install
```

### 2. Check Console Errors
Open browser developer tools and check for:
- JavaScript errors
- Network request failures
- CSS loading issues

### 3. Verify Configuration
Check your `nuxt.config.ts` and `tailwind.config.ts` for proper configuration.

### 4. Test in Clean Environment
Create a new project and test with minimal configuration:
```bash
npx nuxi init test-project
cd test-project
npm install @nuxt/ui-framework
```

### 5. Update Dependencies
```bash
npm update
npm install --legacy-peer-deps
```

## Additional Resources

- [Performance Optimization Guide](../performance/README.md)
- [Accessibility Guide](../accessibility/README.md)
- [Best Practices](../best-practices/README.md)
- [API Reference](../api/README.md)