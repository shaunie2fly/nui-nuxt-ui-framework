import type { Meta, StoryObj } from '@storybook/vue3'
import NuiModal from './NuiModal.vue'

const meta: Meta<typeof NuiModal> = {
  title: 'Overlay/NuiModal',
  component: NuiModal,
  tags: ['autodocs'],
  argTypes: {
    open: {
      control: { type: 'boolean' }
    },
    title: {
      control: { type: 'text' }
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl', 'full']
    },
    closable: {
      control: { type: 'boolean' }
    },
    dismissible: {
      control: { type: 'boolean' }
    }
  },
  args: {
    open: false,
    title: 'Modal Title',
    size: 'md',
    closable: true,
    dismissible: true
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => ({
    components: { NuiModal, NuiButton },
    setup() {
      const isOpen = ref(args.open)
      const openModal = () => {
        isOpen.value = true
      }
      const closeModal = () => {
        isOpen.value = false
      }
      return { args, isOpen, openModal, closeModal }
    },
    template: `
      <div>
        <NuiButton @click="openModal">Open Modal</NuiButton>
        <NuiModal
          v-model:open="isOpen"
          :title="args.title"
          :size="args.size"
          :closable="args.closable"
          :dismissible="args.dismissible"
        >
          <p>This is the modal content. You can put any content here.</p>
          <template #footer>
            <div class="flex justify-end gap-2">
              <NuiButton variant="ghost" @click="closeModal">Cancel</NuiButton>
              <NuiButton @click="closeModal">Confirm</NuiButton>
            </div>
          </template>
        </NuiModal>
      </div>
    `
  })
}

export const Sizes: Story = {
  render: () => ({
    components: { NuiModal, NuiButton },
    setup() {
      const modalSize = ref('md')
      const isOpen = ref(false)
      const openModal = (size: string) => {
        modalSize.value = size
        isOpen.value = true
      }
      const closeModal = () => {
        isOpen.value = false
      }
      return { modalSize, isOpen, openModal, closeModal }
    },
    template: `
      <div>
        <div class="flex gap-2 mb-4">
          <NuiButton size="sm" @click="openModal('xs')">Extra Small</NuiButton>
          <NuiButton size="sm" @click="openModal('sm')">Small</NuiButton>
          <NuiButton size="sm" @click="openModal('md')">Medium</NuiButton>
          <NuiButton size="sm" @click="openModal('lg')">Large</NuiButton>
          <NuiButton size="sm" @click="openModal('xl')">Extra Large</NuiButton>
          <NuiButton size="sm" @click="openModal('full')">Full Screen</NuiButton>
        </div>
        <NuiModal
          v-model:open="isOpen"
          title="Modal Size Demo"
          :size="modalSize"
        >
          <p>This is a {{ modalSize }} modal.</p>
        </NuiModal>
      </div>
    `
  })
}
