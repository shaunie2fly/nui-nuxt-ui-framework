import type { Meta, StoryObj } from '@storybook/vue3'
import NuiButton from './NuiButton.vue'

const meta: Meta<typeof NuiButton> = {
  title: 'Elements/NuiButton',
  component: NuiButton,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'ghost', 'link', 'destructive']
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl']
    },
    disabled: {
      control: { type: 'boolean' }
    },
    loading: {
      control: { type: 'boolean' }
    },
    block: {
      control: { type: 'boolean' }
    },
    rounded: {
      control: { type: 'boolean' }
    }
  },
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    block: false,
    rounded: false
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Click me'
  },
  render: (args) => ({
    components: { NuiButton },
    setup() {
      return { args }
    },
    template: '<NuiButton v-bind="args">{{ args.children }}</NuiButton>'
  })
}

export const Variants: Story = {
  render: () => ({
    components: { NuiButton },
    template: `
      <div class="flex gap-2 flex-wrap">
        <NuiButton variant="primary">Primary</NuiButton>
        <NuiButton variant="secondary">Secondary</NuiButton>
        <NuiButton variant="ghost">Ghost</NuiButton>
        <NuiButton variant="link">Link</NuiButton>
        <NuiButton variant="destructive">Destructive</NuiButton>
      </div>
    `
  })
}

export const Sizes: Story = {
  render: () => ({
    components: { NuiButton },
    template: `
      <div class="flex flex-col gap-2">
        <NuiButton size="xs">Extra Small</NuiButton>
        <NuiButton size="sm">Small</NuiButton>
        <NuiButton size="md">Medium</NuiButton>
        <NuiButton size="lg">Large</NuiButton>
        <NuiButton size="xl">Extra Large</NuiButton>
      </div>
    `
  })
}

export const Loading: Story = {
  args: {
    loading: true,
    children: 'Loading...'
  },
  render: (args) => ({
    components: { NuiButton },
    setup() {
      return { args }
    },
    template: '<NuiButton v-bind="args">{{ args.children }}</NuiButton>'
  })
}

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled'
  },
  render: (args) => ({
    components: { NuiButton },
    setup() {
      return { args }
    },
    template: '<NuiButton v-bind="args">{{ args.children }}</NuiButton>'
  })
}

export const Block: Story = {
  args: {
    block: true,
    children: 'Full Width Button'
  },
  render: (args) => ({
    components: { NuiButton },
    setup() {
      return { args }
    },
    template: '<NuiButton v-bind="args">{{ args.children }}</NuiButton>'
  })
}

export const Rounded: Story = {
  args: {
    rounded: true,
    children: 'Rounded Button'
  },
  render: (args) => ({
    components: { NuiButton },
    setup() {
      return { args }
    },
    template: '<NuiButton v-bind="args">{{ args.children }}</NuiButton>'
  })
}

export const WithIcons: Story = {
  render: () => ({
    components: { NuiButton },
    template: `
      <div class="flex gap-2 flex-wrap">
        <NuiButton>
          <span class="i-lucide-search mr-2" />
          Search
        </NuiButton>
        <NuiButton variant="secondary">
          <span class="i-lucide-download mr-2" />
          Download
        </NuiButton>
        <NuiButton variant="ghost">
          <span class="i-lucide-heart mr-2" />
          Like
        </NuiButton>
      </div>
    `
  })
}

export const ButtonGroup: Story = {
  render: () => ({
    components: { NuiButton },
    template: `
      <div class="flex gap-2">
        <NuiButton variant="primary">Save</NuiButton>
        <NuiButton variant="secondary">Cancel</NuiButton>
        <NuiButton variant="ghost">Preview</NuiButton>
      </div>
    `
  })
}
