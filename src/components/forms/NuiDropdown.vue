<script setup lang="ts">
import { computed, ref } from 'vue'
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'
// import { Icon } from '@iconify/vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { InteractiveComponentProps } from '@/types'

export interface DropdownItem {
  /** Item value */
  value: any
  /** Item label */
  label: string
  /** Item description */
  description?: string
  /** Item icon (Iconify icon name) */
  icon?: string
  /** Item trailing icon */
  trailingIcon?: string
  /** Keyboard shortcut */
  shortcut?: string
  /** Whether item is disabled */
  disabled?: boolean
  /** Item group */
  group?: string
  /** Accessible label */
  ariaLabel?: string
}

export interface DropdownProps extends InteractiveComponentProps {
  /** Dropdown items */
  items?: () => DropdownItem[]
  /** Button label */
  label?: string
  /** Menu title */
  title?: string
  /** Trigger button icon */
  triggerIcon?: string
  /** Menu position */
  position?: 'bottom' | 'top' | 'left' | 'right'
  /** Menu alignment */
  align?: 'start' | 'center' | 'end'
  /** Whether menu is disabled */
  disabled?: boolean
  /** Dropdown size */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** Text for empty state */
  noItemsText?: string
  /** Accessible label for button */
  ariaLabel?: string
  /** Accessible label for menu items */
  itemsAriaLabel?: string
  /** Whether to close on item click */
  closeOnClick?: boolean
  /** Whether to close on outside click */
  closeOnOutsideClick?: boolean
}

const props = withDefaults(defineProps<DropdownProps>(), {
  items: [],
  triggerIcon: 'lucide:chevron-down',
  position: 'bottom',
  align: 'start',
  disabled: false,
  size: 'md',
  noItemsText: 'No items available',
  closeOnClick: true,
  closeOnOutsideClick: true
})

const emit = defineEmits<{
  'update:open': [open: boolean]
  open: []
  close: []
  'item-click': [item: DropdownItem]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

// Refs
const menuButtonRef = ref()
const menuItemsRef = ref()

// Component variants
const variants = [
  createVariant(
    'default',
    'Default dropdown style',
    'relative inline-block text-left'
  ),
  createVariant(
    'outline',
    'Outlined dropdown style',
    'relative inline-block text-left'
  ),
  createVariant(
    'ghost',
    'Ghost dropdown style',
    'relative inline-block text-left'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default',
  defaultSize: 'md',
  sizeClasses
})

// Normalize items
const normalizedItems = computed(() => {
  const items = props.items ? props.items() : []
  return items.map(item => ({
    ...item,
    disabled: item.disabled || false
  }))
})

// Computed classes
const menuClasses = computed(() => {
  const base = classes.value
  const customClasses = props.class || ''
  return `${base} ${customClasses}`.trim()
})

const buttonClasses = computed(() => {
  const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

  const variants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90',
    outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
    ghost: 'hover:bg-accent hover:text-accent-foreground'
  }

  const sizes = {
    xs: 'h-7 px-2 text-xs',
    sm: 'h-8 px-3 text-sm',
    md: 'h-9 px-4 py-2',
    lg: 'h-10 px-6 text-base'
  }

  const variantClass = variants[props.variant || 'default'] || variants.default
  const sizeClass = sizes[props.size] || sizes.md

  return `${base} ${variantClass} ${sizeClass}`.trim()
})

const triggerIconClasses = computed(() => {
  const base = 'ml-2 h-4 w-4'
  const sizes = {
    xs: 'h-3 w-3',
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  }
  const sizeClass = sizes[props.size] || sizes.md
  return `${base} ${sizeClass}`.trim()
})

const menuItemsClasses = computed(() => {
  const base = 'absolute z-50 mt-1 w-56 rounded-md border bg-popover text-popover-foreground shadow-lg outline-none'

  const positions = {
    bottom: 'top-full left-0',
    top: 'bottom-full left-0 mb-1',
    left: 'right-full top-0 mr-1',
    right: 'left-full top-0 ml-1'
  }

  const alignments = {
    start: 'left-0',
    center: 'left-1/2 transform -translate-x-1/2',
    end: 'right-0'
  }

  const positionClass = positions[props.position] || positions.bottom
  const alignmentClass = props.position === 'bottom' || props.position === 'top'
    ? alignments[props.align] || alignments.start
    : ''

  return `${base} ${positionClass} ${alignmentClass}`.trim()
})

const itemsWrapperClasses = computed(() => 'overflow-hidden rounded-md')

const headerClasses = computed(() => 'border-b bg-muted/50 px-3 py-2 text-sm font-medium text-muted-foreground')

const titleClasses = computed(() => 'text-sm font-medium')

const itemsContainerClasses = computed(() => 'max-h-60 overflow-y-auto p-1')

const itemIconClasses = computed(() => 'flex-shrink-0')

const itemContentClasses = computed(() => 'flex-1 min-w-0')

const itemTrailingClasses = computed(() => 'flex-shrink-0 ml-2')

const footerClasses = computed(() => 'border-t bg-muted/50 px-3 py-2')

const noItemsClasses = computed(() => 'px-3 py-2 text-sm text-muted-foreground')

const noItemsTextClasses = computed(() => 'text-muted-foreground')

// Accessibility
const { generateId } = useAccessibility()
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _generateId = generateId

// Item utility functions
const getItemKey = (item: DropdownItem) => {
  return item.value || item.label
}

const getItemLabel = (item: DropdownItem) => item.label

const getItemClasses = (active: boolean, disabled: boolean) => {
  const base = 'flex w-full items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors'
  const activeClass = active ? 'bg-accent text-accent-foreground' : 'text-foreground'
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'

  return `${base} ${activeClass} ${disabledClass}`.trim()
}

const getItemIconClasses = (active: boolean, disabled: boolean) => {
  const base = 'mr-2 h-4 w-4'
  const activeClass = active ? 'text-accent-foreground' : 'text-muted-foreground'
  const disabledClass = disabled ? 'opacity-50' : ''

  return `${base} ${activeClass} ${disabledClass}`.trim()
}

const getItemLabelClasses = (active: boolean, disabled: boolean) => {
  const base = 'block truncate'
  const disabledClass = disabled ? 'opacity-50' : ''

  return `${base} ${disabledClass}`.trim()
}

const getItemDescriptionClasses = (active: boolean, disabled: boolean) => {
  const base = 'block text-xs truncate'
  const activeClass = active ? 'text-accent-foreground/70' : 'text-muted-foreground'
  const disabledClass = disabled ? 'opacity-50' : ''

  return `${base} ${activeClass} ${disabledClass}`.trim()
}

const getShortcutClasses = (active: boolean, disabled: boolean) => {
  const base = 'ml-auto text-xs'
  const activeClass = active ? 'text-accent-foreground' : 'text-muted-foreground'
  const disabledClass = disabled ? 'opacity-50' : ''

  return `${base} ${activeClass} ${disabledClass}`.trim()
}

const getTrailingIconClasses = (active: boolean, disabled: boolean) => {
  const base = 'ml-2 h-4 w-4'
  const activeClass = active ? 'text-accent-foreground' : 'text-muted-foreground'
  const disabledClass = disabled ? 'opacity-50' : ''

  return `${base} ${activeClass} ${disabledClass}`.trim()
}

// Event handlers
const handleButtonClick = () => {
  emit('update:open', true)
  emit('open')
}

const handleButtonKeydown = (event: KeyboardEvent) => {
  emit('keydown', event)
}

const handleItemsKeydown = (event: KeyboardEvent) => {
  emit('keydown', event)
}

const handleItemClick = (item: DropdownItem) => {
  if (item.disabled) return

  emit('item-click', item)

  if (props.closeOnClick) {
    emit('update:open', false)
    emit('close')
  }
}

// Public methods
defineExpose({
  focus: () => menuButtonRef.value?.$el?.focus(),
  blur: () => menuButtonRef.value?.$el?.blur(),
  button: menuButtonRef,
  items: menuItemsRef
})
</script>

<template>
  <Menu as="div" :class="menuClasses" v-bind="$attrs">
    <!-- Menu button -->
    <MenuButton
      ref="menuButtonRef"
      :class="buttonClasses"
      :disabled="disabled"
      :aria-label="ariaLabel"
      @click="handleButtonClick"
      @keydown="handleButtonKeydown"
    >
      <slot name="button">
        <span v-if="label" class="mr-2">{{ label }}</span>
        <span :class="triggerIconClasses">▼</span>
      </slot>
    </MenuButton>

    <!-- Menu items transition -->
    <Transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <MenuItems
        ref="menuItemsRef"
        :class="menuItemsClasses"
        :aria-label="itemsAriaLabel"
        @keydown="handleItemsKeydown"
      >
        <div :class="itemsWrapperClasses">
          <!-- Menu header -->
          <div v-if="$slots.header || title" :class="headerClasses">
            <slot name="header">
              <h3 v-if="title" :class="titleClasses">{{ title }}</h3>
            </slot>
          </div>

          <!-- Menu items -->
          <div :class="itemsContainerClasses">
            <MenuItem
              v-for="item in normalizedItems"
              :key="getItemKey(item)"
              v-slot="{ active, disabled: itemDisabled }"
              :disabled="item.disabled"
            >
              <button
                :class="getItemClasses(active, itemDisabled)"
                :disabled="item.disabled"
                :aria-label="item.ariaLabel"
                @click="handleItemClick(item)"
              >
                <!-- Item icon -->
                <div v-if="item.icon || $slots.itemIcon" :class="itemIconClasses">
                  <slot
name="itemIcon"
:item="item"
:active="active"
:disabled="itemDisabled">
                    <span
                      v-if="item.icon"
                      :class="getItemIconClasses(active, itemDisabled)"
                      aria-hidden="true"
                    >⚡</span>
                  </slot>
                </div>

                <!-- Item content -->
                <div :class="itemContentClasses">
                  <span :class="getItemLabelClasses(active, itemDisabled)">
                    {{ getItemLabel(item) }}
                  </span>
                  <span
                    v-if="item.description"
                    :class="getItemDescriptionClasses(active, itemDisabled)"
                  >
                    {{ item.description }}
                  </span>
                </div>

                <!-- Item trailing icon -->
                <div v-if="item.trailingIcon || item.shortcut" :class="itemTrailingClasses">
                  <span
                    v-if="item.shortcut"
                    :class="getShortcutClasses(active, itemDisabled)"
                  >
                    {{ item.shortcut }}
                  </span>
                    <span
                      v-else-if="item.trailingIcon"
                      :class="getTrailingIconClasses(active, itemDisabled)"
                      aria-hidden="true"
                    >→</span>
                </div>
              </button>
            </MenuItem>

            <!-- No items state -->
            <div v-if="normalizedItems.length === 0" :class="noItemsClasses">
              <slot name="noItems">
                <span :class="noItemsTextClasses">{{ noItemsText }}</span>
              </slot>
            </div>
          </div>

          <!-- Menu footer -->
          <div v-if="$slots.footer" :class="footerClasses">
            <slot name="footer" />
          </div>
        </div>
      </MenuItems>
    </Transition>
  </Menu>
</template>

<style scoped>
/* Focus management */
[role="menuitem"]:focus {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Scrollbar styling for items container */
.overflow-y-auto {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted-foreground)) hsl(var(--muted));
}

.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: hsl(var(--muted) / 0.3);
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground) / 0.5);
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground) / 0.7);
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  [role="menuitem"] {
    border: 1px solid transparent;
  }

  [role="menuitem"]:focus {
    border-color: hsl(var(--foreground));
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition {
    transition: none !important;
  }
}

/* Print styles */
@media print {
  .relative {
    position: static !important;
  }

  .absolute {
    position: static !important;
    display: none !important;
  }
}
</style>
