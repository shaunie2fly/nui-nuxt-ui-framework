# NuiCard

The NuiCard component provides a flexible container with header, body, and footer sections.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'outlined' \| 'elevated'` | `'default'` | Card style variant |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Card size |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Card padding |
| `rounded` | `boolean` | `true` | Rounded corners |
| `shadow` | `boolean` | `true` | Box shadow |
| `hoverable` | `boolean` | `false` | Hover effect |
| `class` | `string` | `undefined` | Additional CSS classes |
| `ui` | `object` | `undefined` | UI configuration object |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Card body content |
| `header` | Card header content |
| `footer` | Card footer content |

## Examples

### Basic Usage

```vue
<template>
  <NuiCard>
    <p>Card content goes here</p>
  </NuiCard>
</template>
```

### With Header and Footer

```vue
<template>
  <NuiCard>
    <template #header>
      <h3 class="text-lg font-semibold">Card Title</h3>
    </template>

    <p>This is the main content of the card.</p>

    <template #footer>
      <div class="flex justify-end gap-2">
        <NuiButton variant="ghost">Cancel</NuiButton>
        <NuiButton>Save</NuiButton>
      </div>
    </template>
  </NuiCard>
</template>
```

### Variants

```vue
<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <NuiCard variant="default">
      <h4>Default</h4>
      <p>Standard card appearance</p>
    </NuiCard>

    <NuiCard variant="outlined">
      <h4>Outlined</h4>
      <p>Bordered card style</p>
    </NuiCard>

    <NuiCard variant="elevated">
      <h4>Elevated</h4>
      <p>Card with elevation</p>
    </NuiCard>
  </div>
</template>
```

## Related Components

- [NuiContainer](./NuiContainer.md) - For layout containers
- [NuiDivider](./NuiDivider.md) - For visual separation