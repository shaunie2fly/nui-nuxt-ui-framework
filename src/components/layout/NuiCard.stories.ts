import type { Meta, StoryObj } from '@storybook/vue3'
import NuiCard from './NuiCard.vue'

const meta: Meta<typeof NuiCard> = {
  title: 'Layout/NuiCard',
  component: NuiCard,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'outlined', 'elevated']
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg']
    },
    padding: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg']
    },
    rounded: {
      control: { type: 'boolean' }
    },
    shadow: {
      control: { type: 'boolean' }
    },
    hoverable: {
      control: { type: 'boolean' }
    }
  },
  args: {
    variant: 'default',
    size: 'md',
    padding: 'md',
    rounded: true,
    shadow: true,
    hoverable: false
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => ({
    components: { NuiCard },
    setup() {
      return { args }
    },
    template: `
      <NuiCard v-bind="args">
        <p>This is a basic card with default styling.</p>
        <p class="mt-2">Cards are flexible containers for content.</p>
      </NuiCard>
    `
  })
}

export const WithHeaderFooter: Story = {
  render: (args) => ({
    components: { NuiCard, NuiButton },
    setup() {
      return { args }
    },
    template: `
      <NuiCard v-bind="args">
        <template #header>
          <h3 class="text-lg font-semibold">Card Title</h3>
        </template>

        <p>This is the main content of the card. It can contain any type of content including text, images, forms, or other components.</p>

        <template #footer>
          <div class="flex justify-end gap-2">
            <NuiButton variant="ghost">Cancel</NuiButton>
            <NuiButton>Save</NuiButton>
          </div>
        </template>
      </NuiCard>
    `
  })
}

export const Variants: Story = {
  render: () => ({
    components: { NuiCard },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <NuiCard variant="default">
          <h4 class="font-semibold mb-2">Default</h4>
          <p class="text-sm">Standard card appearance with subtle background</p>
        </NuiCard>

        <NuiCard variant="outlined">
          <h4 class="font-semibold mb-2">Outlined</h4>
          <p class="text-sm">Bordered card style with transparent background</p>
        </NuiCard>

        <NuiCard variant="elevated">
          <h4 class="font-semibold mb-2">Elevated</h4>
          <p class="text-sm">Card with elevation and shadow effects</p>
        </NuiCard>
      </div>
    `
  })
}

export const Sizes: Story = {
  render: () => ({
    components: { NuiCard },
    template: `
      <div class="space-y-4">
        <NuiCard size="xs">
          <h5 class="font-medium">Extra Small</h5>
          <p class="text-xs">Compact card for tight spaces</p>
        </NuiCard>

        <NuiCard size="sm">
          <h5 class="font-medium">Small</h5>
          <p class="text-sm">Small card for moderate content</p>
        </NuiCard>

        <NuiCard size="md">
          <h5 class="font-medium">Medium</h5>
          <p class="text-sm">Standard card size</p>
        </NuiCard>

        <NuiCard size="lg">
          <h5 class="font-medium">Large</h5>
          <p class="text-sm">Large card for extensive content</p>
        </NuiCard>
      </div>
    `
  })
}

export const Hoverable: Story = {
  args: {
    hoverable: true
  },
  render: (args) => ({
    components: { NuiCard },
    setup() {
      return { args }
    },
    template: `
      <NuiCard v-bind="args">
        <h4 class="font-semibold mb-2">Hoverable Card</h4>
        <p class="text-sm">This card has hover effects applied to it.</p>
      </NuiCard>
    `
  })
}

export const UserProfile: Story = {
  render: () => ({
    components: { NuiCard, NuiAvatar, NuiBadge, NuiButton },
    template: `
      <NuiCard class="max-w-sm">
        <template #header>
          <div class="flex items-center gap-3">
            <NuiAvatar size="lg" fallback="JD" />
            <div>
              <h3 class="font-semibold">John Doe</h3>
              <p class="text-sm text-muted-foreground">Software Developer</p>
            </div>
          </div>
        </template>

        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <span class="i-lucide-mail text-sm" />
            <span class="text-sm">john@example.com</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="i-lucide-phone text-sm" />
            <span class="text-sm">+1 (555) 123-4567</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="i-lucide-map-pin text-sm" />
            <span class="text-sm">San Francisco, CA</span>
          </div>
        </div>

        <div class="flex gap-2 mt-3">
          <NuiBadge variant="primary">Active</NuiBadge>
          <NuiBadge variant="secondary">5 years</NuiBadge>
        </div>

        <template #footer>
          <NuiButton block size="sm">View Profile</NuiButton>
        </template>
      </NuiCard>
    `
  })
}

export const ProductCard: Story = {
  render: () => ({
    components: { NuiCard, NuiBadge, NuiButton },
    template: `
      <NuiCard class="max-w-sm">
        <div class="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
          <span class="i-lucide-image text-3xl text-muted-foreground" />
        </div>

        <div class="flex items-start justify-between mb-2">
          <h3 class="font-semibold">Premium Widget</h3>
          <NuiBadge variant="success">New</NuiBadge>
        </div>

        <p class="text-sm text-muted-foreground mb-3">
          A high-quality widget with advanced features and premium materials.
        </p>

        <div class="flex items-center justify-between">
          <span class="text-lg font-semibold">$99.99</span>
          <NuiButton size="sm">Add to Cart</NuiButton>
        </div>
      </NuiCard>
    `
  })
}

export const StatsCard: Story = {
  render: () => ({
    components: { NuiCard },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <NuiCard>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted-foreground">Total Revenue</p>
              <p class="text-2xl font-semibold">$45,231</p>
              <p class="text-sm text-green-600">+20.1% from last month</p>
            </div>
            <div class="p-3 bg-green-100 rounded-lg">
              <span class="i-lucide-dollar-sign text-green-600" />
            </div>
          </div>
        </NuiCard>

        <NuiCard>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted-foreground">Active Users</p>
              <p class="text-2xl font-semibold">2,350</p>
              <p class="text-sm text-blue-600">+180.1% from last month</p>
            </div>
            <div class="p-3 bg-blue-100 rounded-lg">
              <span class="i-lucide-users text-blue-600" />
            </div>
          </div>
        </NuiCard>

        <NuiCard>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted-foreground">Conversion Rate</p>
              <p class="text-2xl font-semibold">3.8%</p>
              <p class="text-sm text-orange-600">+19% from last month</p>
            </div>
            <div class="p-3 bg-orange-100 rounded-lg">
              <span class="i-lucide-trending-up text-orange-600" />
            </div>
          </div>
        </NuiCard>
      </div>
    `
  })
}
