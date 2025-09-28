# NuiButton

The NuiButton component is a versatile button element that supports multiple variants, sizes, and states.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'link' \| 'destructive'` | `'primary'` | Button style variant |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Button size |
| `disabled` | `boolean` | `false` | Whether the button is disabled |
| `loading` | `boolean` | `false` | Show loading state |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `block` | `boolean` | `false` | Full-width button |
| `rounded` | `boolean` | `false` | Fully rounded corners |
| `class` | `string` | `undefined` | Additional CSS classes |
| `ui` | `object` | `undefined` | UI configuration object |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `click` | `MouseEvent` | Emitted when button is clicked |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Button content |

## Examples

### Basic Usage

```vue
<template>
  <NuiButton>Click me</NuiButton>
</template>
```

### Variants

```vue
<template>
  <div class="flex gap-2">
    <NuiButton variant="primary">Primary</NuiButton>
    <NuiButton variant="secondary">Secondary</NuiButton>
    <NuiButton variant="ghost">Ghost</NuiButton>
    <NuiButton variant="link">Link</NuiButton>
    <NuiButton variant="destructive">Destructive</NuiButton>
  </div>
</template>
```

### Sizes

```vue
<template>
  <div class="flex flex-col gap-2">
    <NuiButton size="xs">Extra Small</NuiButton>
    <NuiButton size="sm">Small</NuiButton>
    <NuiButton size="md">Medium</NuiButton>
    <NuiButton size="lg">Large</NuiButton>
    <NuiButton size="xl">Extra Large</NuiButton>
  </div>
</template>
```

### Loading State

```vue
<template>
  <NuiButton :loading="isLoading" @click="handleClick">
    {{ isLoading ? 'Loading...' : 'Click me' }}
  </NuiButton>
</template>

<script setup>
const isLoading = ref(false)

const handleClick = () => {
  isLoading.value = true
  // Simulate async operation
  setTimeout(() => {
    isLoading.value = false
  }, 2000)
}
</script>
```

### Disabled State

```vue
<template>
  <NuiButton disabled>Disabled Button</NuiButton>
</template>
```

### Full Width

```vue
<template>
  <NuiButton block>Full Width Button</NuiButton>
</template>
```

### Rounded Style

```vue
<template>
  <NuiButton rounded>Rounded Button</NuiButton>
</template>
```

### With Icons

```vue
<template>
  <NuiButton>
    <span class="i-lucide-search mr-2" />
    Search
  </NuiButton>
</template>
```

## Accessibility

- **ARIA attributes**: Automatically sets `aria-disabled` when disabled
- **Keyboard navigation**: Supports Tab and Enter key activation
- **Focus management**: Proper focus states and visual indicators

## Styling

### Custom Classes

```vue
<template>
  <NuiButton class="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
    Custom Button
  </NuiButton>
</template>
```

### UI Configuration

```vue
<template>
  <NuiButton :ui="{
    base: 'font-bold tracking-wide',
    variants: {
      primary: {
        base: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
      }
    }
  }">
    Custom Styled Button
  </NuiButton>
</template>
```

## TypeScript Support

```typescript
import type { ButtonProps } from '@nuxt/ui-framework'

const buttonProps: ButtonProps = {
  variant: 'primary',
  size: 'lg',
  disabled: false
}
```

## Best Practices

1. **Use descriptive text**: Button text should clearly indicate the action
2. **Provide feedback**: Use loading states for async operations
3. **Consider accessibility**: Ensure sufficient color contrast and keyboard navigation
4. **Group related actions**: Use NuiButtonGroup for related button actions
5. **Be consistent**: Use consistent button styles throughout your application

## Related Components

- [NuiButtonGroup](../NuiButtonGroup.md) - For grouping related buttons
- [NuiToggle](../forms/NuiToggle.md) - For toggle/switch functionality
- [NuiDropdown](../forms/NuiDropdown.md) - For dropdown menus