# NuiInput

The NuiInput component is a versatile text input field with validation states and various input types.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| number` | `''` | Input value (v-model) |
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| 'tel' \| 'url'` | `'text'` | Input type |
| `placeholder` | `string` | `undefined` | Placeholder text |
| `disabled` | `boolean` | `false` | Whether input is disabled |
| `readonly` | `boolean` | `false` | Whether input is readonly |
| `required` | `boolean` | `false` | Whether input is required |
| `error` | `boolean \| string` | `false` | Error state or message |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Input size |
| `variant` | `'outline' \| 'filled' \| 'underlined'` | `'outline'` | Input style variant |
| `clearable` | `boolean` | `false` | Show clear button |
| `prefix` | `string` | `undefined` | Prefix text/icon |
| `suffix` | `string` | `undefined` | Suffix text/icon |
| `class` | `string` | `undefined` | Additional CSS classes |
| `ui` | `object` | `undefined` | UI configuration object |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string \| number` | Emitted when input value changes |
| `input` | `Event` | Native input event |
| `change` | `Event` | Native change event |
| `focus` | `Event` | Emitted when input gains focus |
| `blur` | `Event` | Emitted when input loses focus |
| `clear` | `void` | Emitted when clear button is clicked |

## Slots

| Slot | Description |
|------|-------------|
| `prefix` | Prefix content |
| `suffix` | Suffix content |

## Examples

### Basic Usage

```vue
<template>
  <NuiInput v-model="email" placeholder="Enter your email" />
</template>

<script setup>
const email = ref('')
</script>
```

### Variants

```vue
<template>
  <div class="flex flex-col gap-2">
    <NuiInput variant="outline" placeholder="Outline style" />
    <NuiInput variant="filled" placeholder="Filled style" />
    <NuiInput variant="underlined" placeholder="Underlined style" />
  </div>
</template>
```

### Sizes

```vue
<template>
  <div class="flex flex-col gap-2">
    <NuiInput size="xs" placeholder="Extra small" />
    <NuiInput size="sm" placeholder="Small" />
    <NuiInput size="md" placeholder="Medium" />
    <NuiInput size="lg" placeholder="Large" />
  </div>
</template>
```

### Input Types

```vue
<template>
  <div class="flex flex-col gap-2">
    <NuiInput type="email" placeholder="Email address" />
    <NuiInput type="password" placeholder="Password" />
    <NuiInput type="number" placeholder="Number" />
    <NuiInput type="tel" placeholder="Phone number" />
    <NuiInput type="url" placeholder="Website URL" />
  </div>
</template>
```

### Validation States

```vue
<template>
  <div class="flex flex-col gap-2">
    <NuiInput placeholder="Valid input" />
    <NuiInput error placeholder="Error state" />
    <NuiInput error="This field is required" placeholder="Error with message" />
    <NuiInput disabled placeholder="Disabled input" />
    <NuiInput readonly placeholder="Readonly input" />
  </div>
</template>
```

### Clearable Input

```vue
<template>
  <NuiInput v-model="search" placeholder="Search..." clearable />
</template>

<script setup>
const search = ref('')
</script>
```

### With Prefix/Suffix

```vue
<template>
  <div class="flex flex-col gap-2">
    <NuiInput placeholder="Search..." prefix="$" />
    <NuiInput placeholder="Website" suffix=".com" />
    <NuiInput placeholder="Email">
      <template #prefix>
        <span class="i-lucide-mail" />
      </template>
    </NuiInput>
    <NuiInput placeholder="Password">
      <template #suffix>
        <span class="i-lucide-eye-off" />
      </template>
    </NuiInput>
  </div>
</template>
```

### Form Integration

```vue
<template>
  <form @submit.prevent="handleSubmit">
    <div class="space-y-4">
      <NuiInput
        v-model="form.name"
        label="Name"
        placeholder="Enter your name"
        required
      />
      <NuiInput
        v-model="form.email"
        type="email"
        label="Email"
        placeholder="Enter your email"
        :error="errors.email"
        required
      />
      <NuiButton type="submit" :disabled="!isFormValid">
        Submit
      </NuiButton>
    </div>
  </form>
</template>

<script setup>
const form = ref({
  name: '',
  email: ''
})

const errors = ref({
  email: ''
})

const isFormValid = computed(() => {
  return form.value.name && form.value.email && !errors.value.email
})

const handleSubmit = () => {
  // Handle form submission
  console.log('Form submitted:', form.value)
}
</script>
```

## Accessibility

- **Labels**: Always provide labels for inputs
- **Error messages**: Use `aria-describedby` for error descriptions
- **Required fields**: Mark required fields appropriately
- **Keyboard navigation**: Full keyboard support

## Styling

### Custom Classes

```vue
<template>
  <NuiInput
    class="border-2 border-purple-500 rounded-lg"
    placeholder="Custom styled input"
  />
</template>
```

### UI Configuration

```vue
<template>
  <NuiInput
    :ui="{
      base: 'border-2 border-purple-500 rounded-lg',
      focus: 'ring-purple-500 border-purple-600'
    }"
    placeholder="Custom styled input"
  />
</template>
```

## TypeScript Support

```typescript
import type { InputProps } from '@nuxt/ui-framework'

const inputProps: InputProps = {
  modelValue: '',
  type: 'email',
  placeholder: 'Enter your email',
  required: true,
  size: 'lg'
}
```

## Best Practices

1. **Use appropriate types**: Choose the right input type for the data
2. **Provide labels**: Always include labels for accessibility
3. **Show validation states**: Use error states to guide users
4. **Group related inputs**: Use forms and fieldsets for organization
5. **Consider mobile**: Use appropriate input types for mobile keyboards

## Related Components

- [NuiTextarea](./NuiTextarea.md) - For multi-line text input
- [NuiSelect](./NuiSelect.md) - For dropdown selection
- [NuiCheckbox](./NuiCheckbox.md) - For checkbox inputs
- [NuiToggle](./NuiToggle.md) - For toggle/switch inputs