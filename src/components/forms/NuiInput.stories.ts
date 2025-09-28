import type { Meta, StoryObj } from '@storybook/vue3'
import NuiInput from './NuiInput.vue'

const meta: Meta<typeof NuiInput> = {
  title: 'Forms/NuiInput',
  component: NuiInput,
  tags: ['autodocs'],
  argTypes: {
    modelValue: {
      control: { type: 'text' }
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'tel', 'url']
    },
    placeholder: {
      control: { type: 'text' }
    },
    disabled: {
      control: { type: 'boolean' }
    },
    readonly: {
      control: { type: 'boolean' }
    },
    required: {
      control: { type: 'boolean' }
    },
    error: {
      control: { type: 'text' }
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg']
    },
    variant: {
      control: { type: 'select' },
      options: ['outline', 'filled', 'underlined']
    },
    clearable: {
      control: { type: 'boolean' }
    }
  },
  args: {
    modelValue: '',
    type: 'text',
    placeholder: 'Enter text...',
    disabled: false,
    readonly: false,
    required: false,
    error: false,
    size: 'md',
    variant: 'outline',
    clearable: false
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => ({
    components: { NuiInput },
    setup() {
      const value = ref(args.modelValue)
      return { args, value }
    },
    template: '<NuiInput v-model="value" v-bind="args" />'
  })
}

export const Variants: Story = {
  render: () => ({
    components: { NuiInput },
    template: `
      <div class="flex flex-col gap-4">
        <NuiInput variant="outline" placeholder="Outline style" />
        <NuiInput variant="filled" placeholder="Filled style" />
        <NuiInput variant="underlined" placeholder="Underlined style" />
      </div>
    `
  })
}

export const Sizes: Story = {
  render: () => ({
    components: { NuiInput },
    template: `
      <div class="flex flex-col gap-4">
        <NuiInput size="xs" placeholder="Extra small" />
        <NuiInput size="sm" placeholder="Small" />
        <NuiInput size="md" placeholder="Medium" />
        <NuiInput size="lg" placeholder="Large" />
      </div>
    `
  })
}

export const Types: Story = {
  render: () => ({
    components: { NuiInput },
    template: `
      <div class="flex flex-col gap-4">
        <NuiInput type="email" placeholder="Email address" />
        <NuiInput type="password" placeholder="Password" />
        <NuiInput type="number" placeholder="Number" />
        <NuiInput type="tel" placeholder="Phone number" />
        <NuiInput type="url" placeholder="Website URL" />
      </div>
    `
  })
}

export const ValidationStates: Story = {
  render: () => ({
    components: { NuiInput },
    template: `
      <div class="flex flex-col gap-4">
        <NuiInput placeholder="Valid input" />
        <NuiInput error placeholder="Error state" />
        <NuiInput error="This field is required" placeholder="Error with message" />
        <NuiInput disabled placeholder="Disabled input" />
        <NuiInput readonly placeholder="Readonly input" />
      </div>
    `
  })
}

export const Clearable: Story = {
  render: () => ({
    components: { NuiInput },
    setup() {
      const search = ref('')
      return { search }
    },
    template: '<NuiInput v-model="search" placeholder="Search..." clearable />'
  })
}

export const WithPrefixSuffix: Story = {
  render: () => ({
    components: { NuiInput },
    template: `
      <div class="flex flex-col gap-4">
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
    `
  })
}

export const FormIntegration: Story = {
  render: () => ({
    components: { NuiInput, NuiButton },
    setup() {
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
        console.log('Form submitted:', form.value)
      }
      return { form, errors, isFormValid, handleSubmit }
    },
    template: `
      <form @submit.prevent="handleSubmit" class="space-y-4">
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
      </form>
    `
  })
}
