# NuiBadge

The NuiBadge component is a small status indicator used to display supplementary information.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'primary'` | Badge color variant |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Badge size |
| `rounded` | `boolean` | `false` | Fully rounded corners |
| `dot` | `boolean` | `false` | Show as a dot indicator |
| `class` | `string` | `undefined` | Additional CSS classes |
| `ui` | `object` | `undefined` | UI configuration object |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Badge content |

## Examples

### Basic Usage

```vue
<template>
  <NuiBadge>New</NuiBadge>
</template>
```

### Variants

```vue
<template>
  <div class="flex gap-2">
    <NuiBadge variant="primary">Primary</NuiBadge>
    <NuiBadge variant="secondary">Secondary</NuiBadge>
    <NuiBadge variant="success">Success</NuiBadge>
    <NuiBadge variant="warning">Warning</NuiBadge>
    <NuiBadge variant="error">Error</NuiBadge>
    <NuiBadge variant="info">Info</NuiBadge>
  </div>
</template>
```

### Sizes

```vue
<template>
  <div class="flex gap-2">
    <NuiBadge size="xs">Extra Small</NuiBadge>
    <NuiBadge size="sm">Small</NuiBadge>
    <NuiBadge size="md">Medium</NuiBadge>
    <NuiBadge size="lg">Large</NuiBadge>
  </div>
</template>
```

### Rounded Style

```vue
<template>
  <NuiBadge rounded>Rounded Badge</NuiBadge>
</template>
```

### Dot Indicator

```vue
<template>
  <NuiBadge dot />
</template>
```

### With Icons

```vue
<template>
  <NuiBadge>
    <span class="i-lucide-bell" />
  </NuiBadge>
</template>
```

### Notification Badge

```vue
<template>
  <div class="relative">
    <button class="p-2">
      <span class="i-lucide-bell" />
    </button>
    <NuiBadge variant="error" size="xs" class="absolute -top-1 -right-1">
      3
    </NuiBadge>
  </div>
</template>
```

## Accessibility

- **ARIA attributes**: Uses `aria-label` for screen readers when content is not descriptive
- **Visual contrast**: Ensures sufficient contrast for all variants

## Styling

### Custom Classes

```vue
<template>
  <NuiBadge class="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
    Custom Badge
  </NuiBadge>
</template>
```

### UI Configuration

```vue
<template>
  <NuiBadge :ui="{
    base: 'font-bold tracking-wide',
    variants: {
      primary: {
        base: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
      }
    }
  }">
    Custom Styled Badge
  </NuiBadge>
</template>
```

## TypeScript Support

```typescript
import type { BadgeProps } from '@nuxt/ui-framework'

const badgeProps: BadgeProps = {
  variant: 'success',
  size: 'sm',
  rounded: true
}
```

## Best Practices

1. **Use sparingly**: Badges should be used for important status information
2. **Keep text short**: Badge content should be concise and scannable
3. **Choose appropriate variants**: Use colors that match the semantic meaning
4. **Consider placement**: Position badges where they're easily visible
5. **Use dots for notifications**: Dot badges are great for unread indicators

## Related Components

- [NuiAvatar](./NuiAvatar.md) - Can be combined with badges for user status
- [NuiButton](./NuiButton.md) - Often used with badges for notification indicators