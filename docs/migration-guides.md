# Migration Guides

This section provides comprehensive migration guides for moving from popular UI libraries to Nuxt UI Framework.

## Table of Contents

- [From Bootstrap](#from-bootstrap)
- [From Tailwind UI](#from-tailwind-ui)
- [From Material UI](#from-material-ui)
- [From Ant Design](#from-ant-design)
- [From Chakra UI](#from-chakra-ui)
- [From Element UI](#from-element-ui)
- [From Vuetify](#from-vuetify)
- [From Headless UI](#from-headless-ui)

## From Bootstrap

### Overview
Bootstrap is a popular CSS framework with utility classes and JavaScript components. Nuxt UI Framework offers a more modern, component-based approach with better TypeScript support.

### Installation Changes

**Bootstrap:**
```bash
npm install bootstrap
```

**Nuxt UI Framework:**
```bash
npm install @nuxt/ui-framework
```

### Configuration Changes

**Bootstrap (main.js):**
```javascript
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
```

**Nuxt UI Framework (nuxt.config.ts):**
```typescript
export default defineNuxtConfig({
  modules: ['@nuxt/ui-framework'],
  uiFramework: {
    theme: 'auto',
    tokens: {
      colors: {
        primary: '#3B82F6',
        secondary: '#6B7280'
      }
    }
  }
})
```

### Component Mapping

| Bootstrap | Nuxt UI Framework |
|-----------|------------------|
| `btn btn-primary` | `<NuiButton variant="primary">` |
| `card` | `<NuiCard>` |
| `alert alert-info` | `<NuiAlert variant="info">` |
| `form-control` | `<NuiInput>` |
| `dropdown` | `<NuiDropdown>` |
| `modal` | `<NuiModal>` |
| `spinner-border` | `<NuiSkeleton variant="circular">` |

### Example Migration

**Before (Bootstrap):**
```html
<div class="card">
  <div class="card-header">
    <h5 class="card-title">Card Title</h5>
  </div>
  <div class="card-body">
    <p class="card-text">Card content goes here.</p>
    <button class="btn btn-primary">Action</button>
  </div>
</div>
```

**After (Nuxt UI Framework):**
```vue
<template>
  <NuiCard>
    <template #header>
      <h3>Card Title</h3>
    </template>
    <p>Card content goes here.</p>
    <NuiButton variant="primary">Action</NuiButton>
  </NuiCard>
</template>
```

## From Tailwind UI

### Overview
Tailwind UI provides pre-built components that work with Tailwind CSS. Nuxt UI Framework offers a more structured approach with built-in accessibility and theming.

### Component Mapping

| Tailwind UI | Nuxt UI Framework |
|-------------|------------------|
| `<button class="bg-blue-500...">` | `<NuiButton variant="primary">` |
| `<div class="bg-white rounded-lg...">` | `<NuiCard>` |
| `<div class="bg-blue-50 border-l-4...">` | `<NuiAlert variant="info">` |
| `<input class="border rounded-md...">` | `<NuiInput>` |
| `<div class="relative group">` | `<NuiDropdown>` |

### Configuration Changes

**Tailwind UI (tailwind.config.js):**
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
      }
    }
  }
}
```

**Nuxt UI Framework (nuxt.config.ts):**
```typescript
export default defineNuxtConfig({
  modules: ['@nuxt/ui-framework'],
  uiFramework: {
    tokens: {
      colors: {
        primary: '#3B82F6'
      }
    }
  }
})
```

### Example Migration

**Before (Tailwind UI):**
```html
<div class="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
  <div class="md:flex">
    <div class="md:shrink-0">
      <img class="h-48 w-full object-cover md:h-full md:w-48" src="/img/building.jpg" alt="Modern building architecture">
    </div>
    <div class="p-8">
      <div class="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Case Study</div>
      <a href="#" class="block mt-1 text-lg leading-tight font-medium text-black hover:underline">Finding customers for your new business</a>
      <p class="mt-2 text-gray-500">Getting a new business off the ground is a lot of hard work.</p>
    </div>
  </div>
</div>
```

**After (Nuxt UI Framework):**
```vue
<template>
  <NuiCard class="max-w-2xl mx-auto">
    <div class="flex flex-col md:flex-row">
      <div class="md:shrink-0">
        <NuiAvatar src="/img/building.jpg" size="lg" class="h-48 w-full" />
      </div>
      <div class="p-8">
        <NuiBadge variant="primary">Case Study</NuiBadge>
        <h3 class="text-lg font-medium mt-1 hover:underline cursor-pointer">Finding customers for your new business</h3>
        <p class="mt-2 text-muted-foreground">Getting a new business off the ground is a lot of hard work.</p>
      </div>
    </div>
  </NuiCard>
</template>
```

## From Material UI

### Overview
Material UI implements Google's Material Design. Nuxt UI Framework offers a more flexible design system with better customization options.

### Installation Changes

**Material UI:**
```bash
npm install @mui/material @emotion/react @emotion/styled
```

**Nuxt UI Framework:**
```bash
npm install @nuxt/ui-framework
```

### Component Mapping

| Material UI | Nuxt UI Framework |
|-------------|------------------|
| `<Button>` | `<NuiButton>` |
| `<Card>` | `<NuiCard>` |
| `<Alert>` | `<NuiAlert>` |
| `<TextField>` | `<NuiInput>` |
| `<Select>` | `<NuiSelect>` |
| `<Dialog>` | `<NuiModal>` |
| `<Skeleton>` | `<NuiSkeleton>` |
| `<Tabs>` | `<NuiTabs>` |

### Example Migration

**Before (Material UI):**
```jsx
import { Button, Card, CardContent, Typography } from '@mui/material'

function MyComponent() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" component="div">
          Card Title
        </Typography>
        <Typography variant="body2">
          Card content goes here.
        </Typography>
        <Button variant="contained">Action</Button>
      </CardContent>
    </Card>
  )
}
```

**After (Nuxt UI Framework):**
```vue
<template>
  <NuiCard>
    <h3>Card Title</h3>
    <p>Card content goes here.</p>
    <NuiButton variant="primary">Action</NuiButton>
  </NuiCard>
</template>
```

## From Ant Design

### Overview
Ant Design provides enterprise-class UI components. Nuxt UI Framework offers a more lightweight approach with better performance and customization.

### Component Mapping

| Ant Design | Nuxt UI Framework |
|-------------|------------------|
| `<Button>` | `<NuiButton>` |
| `<Card>` | `<NuiCard>` |
| `<Alert>` | `<NuiAlert>` |
| `<Input>` | `<NuiInput>` |
| `<Select>` | `<NuiSelect>` |
| `<Modal>` | `<NuiModal>` |
| `<Tabs>` | `<NuiTabs>` |
| `<Table>` | `<NuiTable>` |

### Example Migration

**Before (Ant Design):**
```jsx
import { Card, Button, Space } from 'antd'

function MyComponent() {
  return (
    <Card
      title="Card title"
      extra={<Button>More</Button>}
      style={{ width: 300 }}
    >
      <p>Card content</p>
      <Space>
        <Button type="primary">Primary</Button>
        <Button>Default</Button>
      </Space>
    </Card>
  )
}
```

**After (Nuxt UI Framework):**
```vue
<template>
  <NuiCard class="w-80">
    <template #header>
      <div class="flex justify-between items-center">
        <h3>Card title</h3>
        <NuiButton size="sm">More</NuiButton>
      </div>
    </template>
    <p>Card content</p>
    <div class="flex gap-2">
      <NuiButton variant="primary">Primary</NuiButton>
      <NuiButton>Default</NuiButton>
    </div>
  </NuiCard>
</template>
```

## From Chakra UI

### Overview
Chakra UI is a modular and accessible component library. Nuxt UI Framework offers similar accessibility features with a more integrated Nuxt experience.

### Component Mapping

| Chakra UI | Nuxt UI Framework |
|-----------|------------------|
| `<Button>` | `<NuiButton>` |
| `<Card>` | `<NuiCard>` |
| `<Alert>` | `<NuiAlert>` |
| `<Input>` | `<NuiInput>` |
| `<Select>` | `<NuiSelect>` |
| `<Modal>` | `<NuiModal>` |
| `<Tabs>` | `<NuiTabs>` |
| `<Skeleton>` | `<NuiSkeleton>` |

### Example Migration

**Before (Chakra UI):**
```jsx
import { Box, Button, Heading, Text, VStack } from '@chakra-ui/react'

function MyComponent() {
  return (
    <Box p={6} bg="white" borderRadius="lg" boxShadow="md">
      <VStack spacing={4} align="stretch">
        <Heading size="md">Card Title</Heading>
        <Text>Card content goes here.</Text>
        <Button colorScheme="blue">Action</Button>
      </VStack>
    </Box>
  )
}
```

**After (Nuxt UI Framework):**
```vue
<template>
  <NuiCard>
    <h3>Card Title</h3>
    <p>Card content goes here.</p>
    <NuiButton variant="primary">Action</NuiButton>
  </NuiCard>
</template>
```

## From Element UI

### Overview
Element UI is a popular Vue 2 component library. Nuxt UI Framework offers modern Vue 3 support with better performance and TypeScript integration.

### Component Mapping

| Element UI | Nuxt UI Framework |
|------------|------------------|
| `<el-button>` | `<NuiButton>` |
| `<el-card>` | `<NuiCard>` |
| `<el-alert>` | `<NuiAlert>` |
| `<el-input>` | `<NuiInput>` |
| `<el-select>` | `<NuiSelect>` |
| `<el-dialog>` | `<NuiModal>` |
| `<el-tabs>` | `<NuiTabs>` |
| `<el-table>` | `<NuiTable>` |

### Example Migration

**Before (Element UI):**
```vue
<template>
  <el-card class="box-card">
    <div slot="header" class="clearfix">
      <span>Card Title</span>
      <el-button style="float: right; padding: 3px 0" type="text">More</el-button>
    </div>
    <div class="text item">
      <p>Card content goes here.</p>
      <el-button type="primary">Action</el-button>
    </div>
  </el-card>
</template>
```

**After (Nuxt UI Framework):**
```vue
<template>
  <NuiCard>
    <template #header>
      <div class="flex justify-between items-center">
        <h3>Card Title</h3>
        <NuiButton variant="ghost" size="sm">More</NuiButton>
      </div>
    </template>
    <p>Card content goes here.</p>
    <NuiButton variant="primary">Action</NuiButton>
  </NuiCard>
</template>
```

## From Vuetify

### Overview
Vuetify is a Material Design component framework for Vue. Nuxt UI Framework offers a more flexible design system with better customization.

### Component Mapping

| Vuetify | Nuxt UI Framework |
|---------|------------------|
| `<v-btn>` | `<NuiButton>` |
| `<v-card>` | `<NuiCard>` |
| `<v-alert>` | `<NuiAlert>` |
| `<v-text-field>` | `<NuiInput>` |
| `<v-select>` | `<NuiSelect>` |
| `<v-dialog>` | `<NuiModal>` |
| `<v-tabs>` | `<NuiTabs>` |
| `<v-data-table>` | `<NuiTable>` |

### Example Migration

**Before (Vuetify):**
```vue
<template>
  <v-card>
    <v-card-title>
      <span class="text-h5">Card Title</span>
      <v-spacer></v-spacer>
      <v-btn icon>
        <v-icon>mdi-dots-vertical</v-icon>
      </v-btn>
    </v-card-title>
    <v-card-text>
      <p>Card content goes here.</p>
      <v-btn color="primary">Action</v-btn>
    </v-card-text>
  </v-card>
</template>
```

**After (Nuxt UI Framework):**
```vue
<template>
  <NuiCard>
    <template #header>
      <div class="flex justify-between items-center">
        <h3>Card Title</h3>
        <NuiButton variant="ghost" size="sm">
          <span class="i-lucide-more-vertical" />
        </NuiButton>
      </div>
    </template>
    <p>Card content goes here.</p>
    <NuiButton variant="primary">Action</NuiButton>
  </NuiCard>
</template>
```

## From Headless UI

### Overview
Headless UI provides unstyled, accessible components. Nuxt UI Framework builds on Headless UI primitives with pre-styled components and theming.

### Component Mapping

| Headless UI | Nuxt UI Framework |
|-------------|------------------|
| `<Menu>` | `<NuiDropdown>` |
| `<Dialog>` | `<NuiModal>` |
| `<Switch>` | `<NuiToggle>` |
| `<Tabs>` | `<NuiTabs>` |
| `<Combobox>` | `<NuiSelect searchable>` |

### Example Migration

**Before (Headless UI):**
```jsx
import { Dialog } from '@headlessui/react'
import { useState } from 'react'

function MyModal() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/25" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md rounded-xl bg-white p-6">
            <Dialog.Title>Modal Title</Dialog.Title>
            <Dialog.Description>
              Modal content goes here.
            </Dialog.Description>
            <button onClick={() => setIsOpen(false)}>Close</button>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  )
}
```

**After (Nuxt UI Framework):**
```vue
<template>
  <div>
    <NuiButton @click="isOpen = true">Open Modal</NuiButton>
    <NuiModal v-model="isOpen" title="Modal Title">
      <p>Modal content goes here.</p>
      <template #footer>
        <NuiButton @click="isOpen = false">Close</NuiButton>
      </template>
    </NuiModal>
  </div>
</template>

<script setup>
const isOpen = ref(false)
</script>
```

## Migration Tools

### Automated Migration Script

```javascript
// migration-tool.js
const fs = require('fs')
const path = require('path')

const migrationRules = {
  // Bootstrap to Nuxt UI Framework
  'btn btn-primary': 'NuiButton variant="primary"',
  'card': 'NuiCard',
  'alert alert-info': 'NuiAlert variant="info"',

  // Material UI to Nuxt UI Framework
  '<Button': '<NuiButton',
  '<Card': '<NuiCard',
  '<Alert': '<NuiAlert',

  // Add more rules as needed
}

function migrateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8')

  for (const [from, to] of Object.entries(migrationRules)) {
    const regex = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')
    content = content.replace(regex, to)
  }

  fs.writeFileSync(filePath, content)
}

// Usage: node migration-tool.js path/to/your/project
```

## Best Practices for Migration

### 1. Incremental Migration
- Migrate one component at a time
- Test thoroughly after each migration
- Use feature flags to control migration progress

### 2. Custom Theming
- Preserve existing design tokens
- Use Nuxt UI Framework's theming system
- Test across different themes

### 3. Accessibility
- Ensure all interactive elements are accessible
- Test with screen readers
- Maintain keyboard navigation

### 4. Performance
- Monitor bundle size changes
- Use tree-shaking effectively
- Optimize for production

### 5. Testing
- Update unit tests
- Add integration tests
- Perform regression testing

## Common Issues and Solutions

### 1. Styling Conflicts
**Issue**: Existing styles conflict with Nuxt UI Framework
**Solution**: Use CSS isolation or scoped styles

### 2. Missing Components
**Issue**: Some components don't have direct equivalents
**Solution**: Create custom components or use composition

### 3. Theme Mismatch
**Issue**: Design tokens don't match exactly
**Solution**: Customize Nuxt UI Framework tokens

### 4. TypeScript Errors
**Issue**: Type definitions don't match
**Solution**: Use type assertions or create custom types

### 5. Performance Regression
**Issue**: Bundle size increases after migration
**Solution**: Use tree-shaking and code splitting

## Conclusion

Migrating to Nuxt UI Framework provides better performance, accessibility, and developer experience. The process requires careful planning and testing, but the benefits are significant.

For additional support, check out our [documentation](https://ui.nuxt.com) or [join our community](https://discord.gg/nuxt).