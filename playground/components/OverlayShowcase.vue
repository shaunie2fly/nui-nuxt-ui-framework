<script setup lang="ts">
import { ref } from 'vue'

const showModal = ref(false)
const modalSize = ref(false)
const modalSizeType = ref<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md')
const modalTitle = ref('')

const showSlideover = ref(false)
const showRightSlideover = ref(false)

const openModal = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl') => {
  modalSizeType.value = size
  modalTitle.value = `${size.charAt(0).toUpperCase() + size.slice(1)} Modal`
  modalSize.value = true
}
</script>

<template>
  <div class="space-y-8">
    <!-- Modal -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Modal</h3>
      <div class="space-y-4">
        <NuiButton @click="showModal = true">Open Modal</NuiButton>

        <NuiModal v-model:open="showModal" title="Example Modal">
          <p>This is a basic modal with default size.</p>
          <p class="mt-2">You can put any content here, including forms, images, or other components.</p>

          <template #footer>
            <div class="flex justify-end gap-2">
              <NuiButton variant="ghost" @click="showModal = false">Cancel</NuiButton>
              <NuiButton @click="showModal = false">Confirm</NuiButton>
            </div>
          </template>
        </NuiModal>

        <!-- Modal Sizes -->
        <div class="flex flex-wrap gap-2">
          <NuiButton size="sm" @click="openModal('xs')">Extra Small</NuiButton>
          <NuiButton size="sm" @click="openModal('sm')">Small</NuiButton>
          <NuiButton size="sm" @click="openModal('md')">Medium</NuiButton>
          <NuiButton size="sm" @click="openModal('lg')">Large</NuiButton>
          <NuiButton size="sm" @click="openModal('xl')">Extra Large</NuiButton>
        </div>

        <NuiModal v-model:open="modalSize" :title="modalTitle" :size="modalSizeType">
          <p>This is a {{ modalSizeType }} modal.</p>
        </NuiModal>
      </div>
    </div>

    <!-- Slideover -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Slideover</h3>
      <div class="space-y-4">
        <div class="flex flex-wrap gap-2">
          <NuiButton @click="showSlideover = true">Open Slideover</NuiButton>
          <NuiButton @click="showRightSlideover = true">Right Slideover</NuiButton>
        </div>

        <NuiSlideover v-model:open="showSlideover" title="Left Slideover" position="left">
          <p>This slideover slides in from the left side.</p>
          <p class="mt-2">Perfect for navigation menus, settings panels, or additional content.</p>
        </NuiSlideover>

        <NuiSlideover v-model:open="showRightSlideover" title="Right Slideover" position="right">
          <p>This slideover slides in from the right side.</p>
          <p class="mt-2">Great for chat panels, user profiles, or contextual information.</p>
        </NuiSlideover>
      </div>
    </div>

    <!-- Popover -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Popover</h3>
      <div class="space-y-4">
        <div class="flex flex-wrap gap-4">
          <NuiPopover>
            <template #trigger>
              <NuiButton>Click Popover</NuiButton>
            </template>
            <template #content>
              <div class="p-4">
                <h4 class="font-semibold mb-2">Popover Title</h4>
                <p class="text-sm text-muted-foreground">This popover was triggered by a click.</p>
              </div>
            </template>
          </NuiPopover>

          <NuiPopover trigger="hover">
            <template #trigger>
              <NuiButton variant="ghost">Hover Popover</NuiButton>
            </template>
            <template #content>
              <div class="p-4">
                <h4 class="font-semibold mb-2">Hover Content</h4>
                <p class="text-sm text-muted-foreground">This popover appears on hover.</p>
              </div>
            </template>
          </NuiPopover>
        </div>
      </div>
    </div>

    <!-- Dropdown -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Dropdown</h3>
      <div class="space-y-4">
        <NuiDropdown>
          <template #trigger>
            <NuiButton>Open Dropdown</NuiButton>
          </template>
          <template #content>
            <div class="p-2">
              <button class="w-full text-left px-3 py-2 hover:bg-muted rounded">Profile</button>
              <button class="w-full text-left px-3 py-2 hover:bg-muted rounded">Settings</button>
              <NuiDivider />
              <button class="w-full text-left px-3 py-2 hover:bg-muted rounded text-red-600">Logout</button>
            </div>
          </template>
        </NuiDropdown>
      </div>
    </div>
  </div>
</template>
