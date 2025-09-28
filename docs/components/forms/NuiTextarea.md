# NuiTextarea

The NuiTextarea component provides multi-line text input with auto-resize functionality.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | `''` | Textarea value (v-model) |
| `placeholder` | `string` | `undefined` | Placeholder text |
| `disabled` | `boolean` | `false` | Whether textarea is disabled |
| `readonly` | `boolean` | `false` | Whether textarea is readonly |
| `required` | `boolean` | `false` | Whether textarea is required |
| `error` | `boolean \| string` | `false` | Error state or message |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | `'vertical'` | Resize behavior |
| `autoResize` | `boolean` | `true` | Auto-resize based on content |
| `maxRows` | `number` | `undefined` | Maximum number of rows |
| `minRows` | `number` | `undefined` | Minimum number of rows |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Textarea size |
| `class` | `string` | `undefined` | Additional CSS classes |
| `ui` | `object` | `undefined` | UI configuration object |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Emitted when textarea value changes |
| `input` | `Event` | Native input event |
| `change` | `Event` | Native change event |
| `focus` | `Event` | Emitted when textarea gains focus |
| `blur` | `Event` | Emitted when textarea loses focus |

## Examples

### Basic Usage

```vue
<template>
  <NuiTextarea v-model="message" placeholder="Enter your message" />
</template>

<script setup>
const message = ref('')
</script>
```

### Auto-Resize

```vue
<template>
  <NuiTextarea
    v-model="content"
    placeholder="This textarea will automatically resize..."
    autoResize
    :minRows="3"
    :maxRows="10"
  />
</template>

<script setup>
const content = ref('')
</script>
```

### Sizes

```vue
<template>
  <div class="flex flex-col gap-2">
    <NuiTextarea size="xs" placeholder="Extra small" />
    <NuiTextarea size="sm" placeholder="Small" />
    <NuiTextarea size="md" placeholder="Medium" />
    <NuiTextarea size="lg" placeholder="Large" />
  </div>
</template>
```

### Resize Options

```vue
<template>
  <div class="flex flex-col gap-2">
    <NuiTextarea resize="none" placeholder="No resize" />
    <NuiTextarea resize="vertical" placeholder="Vertical only" />
    <NuiTextarea resize="horizontal" placeholder="Horizontal only" />
    <NuiTextarea resize="both" placeholder="Both directions" />
  </div>
</template>
```

## Related Components

- [NuiInput](./NuiInput.md) - For single-line text input
- [NuiSelect](./NuiSelect.md) - For dropdown selection