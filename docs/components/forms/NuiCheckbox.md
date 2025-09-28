# NuiCheckbox

The NuiCheckbox component provides checkbox input functionality with v-model support.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `boolean \| string \| number \| Array` | `false` | Checkbox value (v-model) |
| `label` | `string` | `undefined` | Checkbox label |
| `disabled` | `boolean` | `false` | Whether checkbox is disabled |
| `required` | `boolean` | `false` | Whether checkbox is required |
| `error` | `boolean \| string` | `false` | Error state or message |
| `indeterminate` | `boolean` | `false` | Indeterminate state |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Checkbox size |
| `class` | `string` | `undefined` | Additional CSS classes |
| `ui` | `object` | `undefined` | UI configuration object |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `boolean \| string \| number \| Array` | Emitted when checkbox value changes |
| `change` | `boolean \| string \| number \| Array` | Emitted when checkbox value changes |

## Examples

### Basic Usage

```vue
<template>
  <NuiCheckbox v-model="accepted" label="I accept the terms" />
</template>

<script setup>
const accepted = ref(false)
</script>
```

### Multiple Selection

```vue
<template>
  <div class="space-y-2">
    <NuiCheckbox v-model="selected" value="vue" label="Vue.js" />
    <NuiCheckbox v-model="selected" value="react" label="React" />
    <NuiCheckbox v-model="selected" value="angular" label="Angular" />
  </div>
</template>

<script setup>
const selected = ref([])
</script>
```