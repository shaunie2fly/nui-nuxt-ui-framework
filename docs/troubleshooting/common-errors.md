# Common Error Solutions

This document provides solutions to the most common errors encountered when using Nuxt UI Framework.

## Build Errors

### ERROR: Module not found: Can't resolve '@nuxt/ui-framework'

**Cause:** The module is not installed or not properly configured.

**Solution:**
1. Install the package:
   ```bash
   npm install @nuxt/ui-framework
   ```

2. Configure in `nuxt.config.ts`:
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

### ERROR: TypeError: Cannot read properties of undefined (reading 'config')

**Cause:** Module configuration is missing or incorrect.

**Solution:**
1. Add proper configuration:
   ```typescript
   export default defineNuxtConfig({
     modules: ['@nuxt/ui-framework'],
     uiFramework: {
       theme: 'system'
     }
   })
   ```

2. Restart the development server.

### ERROR: Failed to resolve component: NuiButton

**Cause:** Components are not properly imported or auto-import is disabled.

**Solution:**
1. Enable auto-import:
   ```typescript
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

2. Manual import:
   ```vue
   <script setup>
   import { NuiButton } from '@nuxt/ui-framework'
   </script>
   ```

## Runtime Errors

### ERROR: [Vue warn]: Failed to resolve component: NuiButton

**Cause:** Component is not registered or imported.

**Solution:**
1. Check if component is properly imported
2. Verify auto-import configuration
3. Restart development server

### ERROR: Uncaught TypeError: window is not defined

**Cause:** Client-side code running on server during SSR.

**Solution:**
1. Wrap client-side code:
   ```typescript
   onMounted(() => {
     // Client-side only code
   })

   // OR
   if (process.client) {
     // Client-side code
   }
   ```

2. Use dynamic imports:
   ```vue
   <template>
     <ClientOnly>
       <ClientOnlyComponent />
     </ClientOnly>
   </template>
   ```

### ERROR: Hydration mismatch

**Cause:** Server and client rendering different content.

**Solution:**
1. Ensure consistent rendering:
   ```vue
   <template>
     <div v-if="mounted">
       <!-- Client-side only content -->
     </div>
     <div v-else>
       <!-- Server-side placeholder -->
     </div>
   </template>

   <script setup>
   const mounted = ref(false)
   onMounted(() => {
     mounted.value = true
   })
   </script>
   ```

2. Use client-only components:
   ```vue
   <ClientOnly>
     <HeavyComponent />
   </ClientOnly>
   ```

## TypeScript Errors

### ERROR: TS2307: Cannot find module '@nuxt/ui-framework'

**Cause:** TypeScript cannot find the module.

**Solution:**
1. Install types:
   ```bash
   npm install --save-dev @types/node
   ```

2. Update tsconfig.json:
   ```json
   {
     "compilerOptions": {
       "types": ["@nuxt/ui-framework"]
     }
   }
   ```

3. Restart TypeScript server:
   ```bash
   npx tsc --noEmit
   ```

### ERROR: TS2322: Type 'string' is not assignable to type 'never'

**Cause:** Type inference issue with props.

**Solution:**
1. Define proper prop types:
   ```typescript
   interface Props {
     variant: 'primary' | 'secondary' | 'outline'
   }

   const props = defineProps<Props>()
   ```

2. Use type assertion if necessary:
   ```typescript
   const variant = ref<'primary' | 'secondary'>('primary')
   ```

## Styling Errors

### ERROR: CSS classes not applying

**Cause:** CSS not properly loaded or Tailwind CSS configuration issues.

**Solution:**
1. Check CSS imports:
   ```typescript
   // nuxt.config.ts
   export default defineNuxtConfig({
     css: ['~/assets/css/main.css']
   })
   ```

2. Verify Tailwind CSS config:
   ```typescript
   // tailwind.config.ts
   export default {
     content: [
       './components/**/*.{vue,js,ts}',
       './layouts/**/*.vue',
       './pages/**/*.vue'
     ]
   }
   ```

3. Restart development server

### ERROR: Dark mode not working

**Cause:** Theme configuration issues.

**Solution:**
1. Configure theme:
   ```typescript
   export default defineNuxtConfig({
     uiFramework: {
       theme: 'system'
     }
   })
   ```

2. Add CSS variables:
   ```css
   :root {
     --background: 0 0% 100%;
   }

   .dark {
     --background: 0 0% 3.9%;
   }
   ```

## Performance Errors

### ERROR: Application is slow

**Cause:** Performance issues with bundle size or rendering.

**Solution:**
1. Analyze bundle size:
   ```bash
   npm run build -- --analyze
   ```

2. Enable performance monitoring:
   ```typescript
   export default defineNuxtConfig({
     uiFramework: {
       dev: {
         performanceMonitoring: true
       }
     }
   })
   ```

3. Use lazy loading:
   ```vue
   <template>
     <NuiLazyComponent>
       <HeavyComponent />
     </NuiLazyComponent>
   </template>
   ```

### ERROR: Memory leak detected

**Cause:** Event listeners or timers not properly cleaned up.

**Solution:**
1. Clean up resources:
   ```typescript
   onUnmounted(() => {
     clearInterval(timer)
     window.removeEventListener('resize', handleResize)
   })
   ```

2. Use composition API properly:
   ```typescript
   const timer = ref<NodeJS.Timeout>()

   onMounted(() => {
     timer.value = setInterval(() => {
       // Timer logic
     }, 1000)
   })

   onUnmounted(() => {
     clearInterval(timer.value)
   })
   ```

## Testing Errors

### ERROR: Tests failing with component errors

**Cause:** Test environment not properly configured.

**Solution:**
1. Configure test setup:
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

2. Mock components:
   ```typescript
   // tests/setup.ts
   vi.mock('@nuxt/ui-framework', () => ({
     NuiButton: {
       name: 'NuiButton',
       template: '<button><slot /></button>'
     }
   }))
   ```

3. Use proper mounting:
   ```typescript
   const wrapper = mount(NuiButton, {
     props: { variant: 'primary' },
     slots: { default: 'Click me' }
   })
   ```

## Deployment Errors

### ERROR: Build fails on deployment platform

**Cause:** Deployment platform configuration issues.

**Solution:**
1. Check build command:
   ```json
   {
     "scripts": {
       "build": "nuxt build",
       "start": "node .output/server/index.mjs"
     }
   }
   ```

2. Verify environment variables:
   ```bash
   # Set required environment variables
   NODE_ENV=production
   ```

3. Build locally first:
   ```bash
   npm run build
   npm run preview
   ```

### ERROR: Static assets not loading

**Cause:** Static file serving configuration issues.

**Solution:**
1. Check public directory:
   ```bash
   # Place static assets in public/ directory
   public/
   ├── images/
   ├── fonts/
   └── favicon.ico
   ```

2. Use proper asset paths:
   ```vue
   <template>
     <img src="/images/logo.png" alt="Logo" />
   </template>
   ```

## Accessibility Errors

### ERROR: Accessibility violations detected

**Cause:** Components not meeting accessibility standards.

**Solution:**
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
       handleClick()
     }
   }
   ```

## Network Errors

### ERROR: Failed to fetch

**Cause:** Network request failures.

**Solution:**
1. Check API endpoints:
   ```typescript
   const { data } = await useFetch('/api/data', {
     baseURL: 'https://api.example.com'
   })
   ```

2. Handle errors gracefully:
   ```typescript
   try {
     const response = await fetch('/api/data')
     const data = await response.json()
   } catch (error) {
     console.error('Fetch error:', error)
   }
   ```

3. Use proper error boundaries:
   ```vue
   <template>
     <ErrorBoundary @error="handleError">
       <ComponentThatMightFail />
     </ErrorBoundary>
   </template>
   ```

## Debugging Checklist

When encountering errors, follow this checklist:

### 1. Check Console Errors
- Open browser developer tools
- Look for JavaScript errors
- Check network requests
- Review console warnings

### 2. Verify Configuration
- Check `nuxt.config.ts`
- Verify `tailwind.config.ts`
- Ensure proper module configuration

### 3. Clear Cache
```bash
rm -rf .nuxt
rm -rf node_modules/.cache
npm install
```

### 4. Test with Minimal Setup
- Create a new project
- Test with basic configuration
- Gradually add complexity

### 5. Check Dependencies
- Update packages: `npm update`
- Install with legacy peer deps: `npm install --legacy-peer-deps`
- Verify package versions

### 6. Review Environment
- Check Node.js version
- Verify npm version
- Test in different browsers

### 7. Check Documentation
- Read the main documentation
- Review troubleshooting guide
- Search GitHub issues

### 8. Get Help
- Join Discord community
- Create GitHub issue
- Ask for help in forums

## Error Prevention Tips

### 1. Use TypeScript
- Enable strict mode
- Define proper types
- Use type checking

### 2. Write Tests
- Unit tests for components
- Integration tests for features
- E2E tests for user flows

### 3. Follow Best Practices
- Use composition API
- Implement proper error handling
- Follow accessibility guidelines

### 4. Monitor Performance
- Use performance monitoring tools
- Analyze bundle size regularly
- Optimize critical rendering path

### 5. Keep Dependencies Updated
- Regularly update packages
- Check for security vulnerabilities
- Test updates in development

## Getting Additional Help

If you're still experiencing issues after trying these solutions:

1. **Search GitHub Issues**: Check if the issue has been reported before
2. **Create a Minimal Reproduction**: Create a simple example that demonstrates the issue
3. **Provide Detailed Information**: Include error messages, configuration, and steps to reproduce
4. **Join the Community**: Get help from other users in our Discord server

Remember to provide as much information as possible when seeking help, including:
- Error messages
- Configuration files
- Steps to reproduce
- Expected vs. actual behavior
- Browser and environment information