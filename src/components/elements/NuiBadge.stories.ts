import type { Meta, StoryObj } from '@storybook/vue3'
import NuiBadge from './NuiBadge.vue'

const meta: Meta<typeof NuiBadge> = {
  title: 'Elements/NuiBadge',
  component: NuiBadge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info']
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg']
    },
    rounded: {
      control: { type: 'boolean' }
    },
    dot: {
      control: { type: 'boolean' }
    }
  },
  args: {
    variant: 'primary',
    size: 'md',
    rounded: false,
    dot: false
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => ({
    components: { NuiBadge },
    setup() {
      return { args }
    },
    template: '<NuiBadge v-bind="args">Badge</NuiBadge>'
  })
}

export const Variants: Story = {
  render: () => ({
    components: { NuiBadge },
    template: `
      <div class="flex gap-2 flex-wrap">
        <NuiBadge variant="primary">Primary</NuiBadge>
        <NuiBadge variant="secondary">Secondary</NuiBadge>
        <NuiBadge variant="success">Success</NuiBadge>
        <NuiBadge variant="warning">Warning</NuiBadge>
        <NuiBadge variant="error">Error</NuiBadge>
        <NuiBadge variant="info">Info</NuiBadge>
      </div>
    `
  })
}

export const Sizes: Story = {
  render: () => ({
    components: { NuiBadge },
    template: `
      <div class="flex gap-2">
        <NuiBadge size="xs">XS</NuiBadge>
        <NuiBadge size="sm">Small</NuiBadge>
        <NuiBadge size="md">Medium</NuiBadge>
        <NuiBadge size="lg">Large</NuiBadge>
      </div>
    `
  })
}

export const Rounded: Story = {
  render: () => ({
    components: { NuiBadge },
    template: `
      <div class="flex gap-2">
        <NuiBadge rounded>Rounded</NuiBadge>
        <NuiBadge variant="success" rounded>Success</NuiBadge>
        <NuiBadge variant="error" rounded>Error</NuiBadge>
      </div>
    `
  })
}

export const Dot: Story = {
  render: () => ({
    components: { NuiBadge },
    template: `
      <div class="flex gap-2">
        <NuiBadge dot />
        <NuiBadge variant="success" dot />
        <NuiBadge variant="error" dot />
        <NuiBadge variant="warning" dot />
      </div>
    `
  })
}

export const WithIcons: Story = {
  render: () => ({
    components: { NuiBadge },
    template: `
      <div class="flex gap-2">
        <NuiBadge>
          <span class="i-lucide-bell mr-1" />
          3
        </NuiBadge>
        <NuiBadge variant="success">
          <span class="i-lucide-check mr-1" />
          Done
        </NuiBadge>
        <NuiBadge variant="warning">
          <span class="i-lucide-alert-triangle mr-1" />
          Alert
        </NuiBadge>
      </div>
    `
  })
}
