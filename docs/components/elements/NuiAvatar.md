# NuiAvatar

The NuiAvatar component displays user profile images with fallback options for when images fail to load.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | `string` | `undefined` | Image source URL |
| `alt` | `string` | `''` | Alt text for the image |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Avatar size |
| `shape` | `'circle' \| 'square'` | `'circle'` | Avatar shape |
| `fallback` | `string` | `undefined` | Fallback text/initials |
| `status` | `'online' \| 'offline' \| 'away' \| 'busy'` | `undefined` | User status indicator |
| `class` | `string` | `undefined` | Additional CSS classes |
| `ui` | `object` | `undefined` | UI configuration object |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `error` | `Event` | Emitted when image fails to load |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Custom avatar content |

## Examples

### Basic Usage

```vue
<template>
  <NuiAvatar src="/path/to/image.jpg" alt="User avatar" />
</template>
```

### Sizes

```vue
<template>
  <div class="flex gap-2">
    <NuiAvatar size="xs" src="/path/to/image.jpg" />
    <NuiAvatar size="sm" src="/path/to/image.jpg" />
    <NuiAvatar size="md" src="/path/to/image.jpg" />
    <NuiAvatar size="lg" src="/path/to/image.jpg" />
    <NuiAvatar size="xl" src="/path/to/image.jpg" />
  </div>
</template>
```

### Shapes

```vue
<template>
  <div class="flex gap-2">
    <NuiAvatar shape="circle" src="/path/to/image.jpg" />
    <NuiAvatar shape="square" src="/path/to/image.jpg" />
  </div>
</template>
```

### Fallback Text

```vue
<template>
  <NuiAvatar fallback="JD" />
</template>
```

### Status Indicator

```vue
<template>
  <div class="flex gap-2">
    <NuiAvatar src="/path/to/image.jpg" status="online" />
    <NuiAvatar src="/path/to/image.jpg" status="offline" />
    <NuiAvatar src="/path/to/image.jpg" status="away" />
    <NuiAvatar src="/path/to/image.jpg" status="busy" />
  </div>
</template>
```

### Group Display

```vue
<template>
  <div class="flex -space-x-2">
    <NuiAvatar size="sm" src="/user1.jpg" />
    <NuiAvatar size="sm" src="/user2.jpg" />
    <NuiAvatar size="sm" src="/user3.jpg" />
    <NuiAvatar size="sm" fallback="+5" />
  </div>
</template>
```

### Custom Content

```vue
<template>
  <NuiAvatar>
    <span class="i-lucide-user text-xl" />
  </NuiAvatar>
</template>
```

## Accessibility

- **Alt text**: Always provide meaningful alt text for images
- **Fallback content**: Ensures content is available when images fail to load
- **Status indicators**: Use ARIA attributes for status information

## Styling

### Custom Classes

```vue
<template>
  <NuiAvatar
    src="/path/to/image.jpg"
    class="ring-2 ring-white ring-offset-2"
  />
</template>
```

### UI Configuration

```vue
<template>
  <NuiAvatar
    :ui="{
      base: 'ring-2 ring-white ring-offset-2',
      fallback: 'font-bold text-lg'
    }"
    fallback="JD"
  />
</template>
```

## TypeScript Support

```typescript
import type { AvatarProps } from '@nuxt/ui-framework'

const avatarProps: AvatarProps = {
  src: '/path/to/image.jpg',
  alt: 'John Doe',
  size: 'lg',
  shape: 'circle',
  status: 'online'
}
```

## Best Practices

1. **Provide alt text**: Always include descriptive alt text for accessibility
2. **Use fallbacks**: Provide fallback text for when images fail to load
3. **Choose appropriate sizes**: Use consistent sizes throughout your application
4. **Consider loading**: Handle image loading states gracefully
5. **Group wisely**: Use negative spacing for grouped avatars

## Related Components

- [NuiBadge](./NuiBadge.md) - Often combined with avatars for status indicators
- [NuiCard](../layout/NuiCard.md) - Frequently used together in user interfaces