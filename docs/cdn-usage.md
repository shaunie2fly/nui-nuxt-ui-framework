# CDN Usage Guide

The Nuxt UI Framework is available via multiple CDN providers for easy integration into any project.

## Available CDN Providers

### 1. unpkg
```html
<!-- Main bundle -->
<script src="https://unpkg.com/@nuxt/ui-framework@latest/dist/index.mjs" type="module"></script>

<!-- CSS bundle -->
<link rel="stylesheet" href="https://unpkg.com/@nuxt/ui-framework@latest/dist/style.css">

<!-- Types (for TypeScript projects) -->
<script src="https://unpkg.com/@nuxt/ui-framework@latest/dist/index.d.ts" type="text/typescript"></script>
```

### 2. jsDelivr
```html
<!-- Main bundle -->
<script src="https://cdn.jsdelivr.net/npm/@nuxt/ui-framework@latest/dist/index.mjs" type="module"></script>

<!-- CSS bundle -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@nuxt/ui-framework@latest/dist/style.css">

<!-- Types -->
<script src="https://cdn.jsdelivr.net/npm/@nuxt/ui-framework@latest/dist/index.d.ts" type="text/typescript"></script>
```

### 3. Cloudflare CDN
```html
<!-- Main bundle -->
<script src="https://ui.nuxt.com/cdn/latest/dist/index.mjs" type="module"></script>

<!-- CSS bundle -->
<link rel="stylesheet" href="https://ui.nuxt.com/cdn/latest/dist/style.css">

<!-- Types -->
<script src="https://ui.nuxt.com/cdn/latest/dist/index.d.ts" type="text/typescript"></script>
```

## Version Pinning

For production use, we recommend pinning to a specific version:

```html
<!-- Example: Using version 1.0.0 -->
<script src="https://unpkg.com/@nuxt/ui-framework@1.0.0/dist/index.mjs" type="module"></script>
<link rel="stylesheet" href="https://unpkg.com/@nuxt/ui-framework@1.0.0/dist/style.css">
```

## Import Maps

Use with import maps for better module resolution:

```html
<script type="importmap">
{
  "imports": {
    "@nuxt/ui-framework": "https://unpkg.com/@nuxt/ui-framework@latest/dist/index.mjs",
    "@nuxt/ui-framework/style.css": "https://unpkg.com/@nuxt/ui-framework@latest/dist/style.css"
  }
}
</script>

<script type="module">
  import { NuiButton, NuiCard } from '@nuxt/ui-framework'
  import '@nuxt/ui-framework/style.css'

  // Use components
</script>
```

## Tree-shaking with CDN

For optimal bundle size, import individual components:

```html
<script type="module">
  // Import only what you need
  import { NuiButton } from 'https://unpkg.com/@nuxt/ui-framework@latest/dist/components/elements/NuiButton.mjs'
  import { NuiInput } from 'https://unpkg.com/@nuxt/ui-framework@latest/dist/components/forms/NuiInput.mjs'
</script>
```

## Framework Integration

### React Example
```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { NuiButton, NuiCard } from '@nuxt/ui-framework'
import '@nuxt/ui-framework/style.css'

function App() {
  return (
    <div>
      <NuiCard>
        <NuiButton variant="primary">Hello React!</NuiButton>
      </NuiCard>
    </div>
  )
}

const root = createRoot(document.getElementById('root'))
root.render(<App />)
```

### Svelte Example
```svelte
<script>
  import { NuiButton, NuiCard } from '@nuxt/ui-framework'
  import '@nuxt/ui-framework/style.css'
</script>

<NuiCard>
  <NuiButton variant="primary">Hello Svelte!</NuiButton>
</NuiCard>
```

### Vanilla JavaScript Example
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="https://unpkg.com/@nuxt/ui-framework@latest/dist/style.css">
</head>
<body>
  <div id="app"></div>

  <script type="module">
    import { NuiButton, NuiCard } from 'https://unpkg.com/@nuxt/ui-framework@latest/dist/index.mjs'

    // Create components
    const card = new NuiCard()
    card.innerHTML = `
      <h3>Hello CDN!</h3>
      <p>This is a Nuxt UI Framework component loaded via CDN.</p>
    `

    const button = new NuiButton()
    button.textContent = 'Click me!'
    button.addEventListener('click', () => {
      alert('Button clicked!')
    })

    // Mount to DOM
    card.appendChild(button)
    document.getElementById('app').appendChild(card)
  </script>
</body>
</html>
```

## CDN Features

### Automatic Version Detection
The CDN automatically serves the latest stable version when using `@latest`.

### Compression
All CDN assets are served with Brotli and Gzip compression for optimal performance.

### Caching
- **JavaScript/CSS**: Cached for 1 year with version-based cache busting
- **Types**: Cached for 1 year
- **Manifest files**: Cached for 1 hour

### HTTPS
All CDN endpoints are served over HTTPS with valid SSL certificates.

### Performance
- **Global CDN**: Multiple edge locations worldwide
- **HTTP/2**: Optimized multiplexing and header compression
- **Brotli**: Superior compression algorithm

## Monitoring

### CDN Health Check
```bash
# Check CDN availability
curl -I https://unpkg.com/@nuxt/ui-framework@latest/dist/index.mjs

# Check bundle size
curl -s https://unpkg.com/@nuxt/ui-framework@latest/dist/index.mjs | wc -c
```

### Performance Metrics
```bash
# Measure load time
curl -o /dev/null -s -w "%{time_total}\n" https://unpkg.com/@nuxt/ui-framework@latest/dist/index.mjs

# Check headers
curl -I https://unpkg.com/@nuxt/ui-framework@latest/dist/style.css
```

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure you're using the correct CDN endpoint for your use case
2. **Version Mismatches**: Pin to specific versions in production
3. **Missing Types**: Include the `.d.ts` file for TypeScript support
4. **CSS Not Loading**: Ensure CSS is imported before JavaScript

### Debug Mode
Add `?debug` to any CDN URL for debugging information:

```html
<script src="https://unpkg.com/@nuxt/ui-framework@latest/dist/index.mjs?debug"></script>
```

### Fallback URLs
Implement fallback mechanisms for production:

```javascript
const CDN_URLS = [
  'https://unpkg.com/@nuxt/ui-framework@latest/dist/index.mjs',
  'https://cdn.jsdelivr.net/npm/@nuxt/ui-framework@latest/dist/index.mjs',
  'https://ui.nuxt.com/cdn/latest/dist/index.mjs'
]

async function loadFromCDN(urls) {
  for (const url of urls) {
    try {
      const response = await fetch(url)
      if (response.ok) {
        return import(url)
      }
    } catch (error) {
      console.warn(`Failed to load from ${url}:`, error)
    }
  }
  throw new Error('All CDN URLs failed')
}
```

## Best Practices

1. **Version Pinning**: Always use specific versions in production
2. **Fallback URLs**: Implement multiple CDN fallbacks
3. **Caching**: Use appropriate cache headers
4. **Monitoring**: Monitor CDN performance and uptime
5. **Security**: Use HTTPS and validate integrity hashes
6. **Performance**: Use tree-shaking and code splitting