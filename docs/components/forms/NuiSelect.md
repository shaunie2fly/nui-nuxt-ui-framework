# NuiSelect

The NuiSelect component provides a dropdown selection control using Headless UI Listbox.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| number \| Array<string \| number>` | `undefined` | Selected value(s) (v-model) |
| `options` | `Array<Option>` | `[]` | Available options |
| `placeholder` | `string` | `'Select an option'` | Placeholder text |
| `disabled` | `boolean` | `false` | Whether select is disabled |
| `required` | `boolean` | `false` | Whether select is required |
| `error` | `boolean \| string` | `false` | Error state or message |
| `multiple` | `boolean` | `false` | Allow multiple selections |
| `searchable` | `boolean` | `false` | Enable search functionality |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Select size |
| `class` | `string` | `undefined` | Additional CSS classes |
| `ui` | `object` | `undefined` | UI configuration object |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string \| number \| Array<string \| number>` | Emitted when selection changes |
| `change` | `string \| number \| Array<string \| number>` | Emitted when selection changes |
| `focus` | `Event` | Emitted when select gains focus |
| `blur` | `Event` | Emitted when select loses focus |

## Slots

| Slot | Description |
|------|-------------|
| `option` | Custom option template |
| `selected` | Custom selected option template |

## Examples

### Basic Usage

```vue
<template>
  <NuiSelect
    v-model="selectedCountry"
    :options="countries"
    placeholder="Select a country"
  />
</template>

<script setup>
const selectedCountry = ref('')
const countries = ref([
  { label: 'United States', value: 'US' },
  { label: 'Canada', value: 'CA' },
  { label: 'United Kingdom', value: 'UK' }
])
</script>
```

### Multiple Selection

```vue
<template>
  <NuiSelect
    v-model="selectedFrameworks"
    :options="frameworks"
    multiple
    placeholder="Select frameworks"
  />
</template>

<script setup>
const selectedFrameworks = ref([])
const frameworks = ref([
  { label: 'Vue.js', value: 'vue' },
  { label: 'React', value: 'react' },
  { label: 'Angular', value: 'angular' }
])
</script>
```

### Searchable

```vue
<template>
  <NuiSelect
    v-model="selectedUser"
    :options="users"
    searchable
    placeholder="Search users..."
  />
</template>

<script setup>
const selectedUser = ref('')
const users = ref([
  { label: 'John Doe', value: 1 },
  { label: 'Jane Smith', value: 2 },
  { label: 'Bob Johnson', value: 3 }
])
</script>
```

## Related Components

- [NuiInput](./NuiInput.md) - For text input
- [NuiRadioGroup](./NuiRadioGroup.md) - For radio button groups
- [NuiCheckbox](./NuiCheckbox.md) - For checkbox selections