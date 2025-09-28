<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface BreadcrumbItem {
  /** Item identifier */
  id?: string | number
  /** Item label */
  label: string
  /** Item href/route */
  href?: string
  /** Whether item is current page */
  current?: boolean
  /** Item icon */
  icon?: string
  /** Custom label slot content */
  labelSlot?: any
  /** Custom icon slot content */
  iconSlot?: any
}

export interface BreadcrumbsProps extends BaseComponentProps {
  /** Breadcrumb items */
  items: BreadcrumbItem[]
  /** Separator between items */
  separator?: string
  /** Breadcrumb size */
  size?: 'sm' | 'md' | 'lg'
  /** Maximum items to show before truncating */
  maxItems?: number
  /** Whether to show home icon */
  showHome?: boolean
  /** Home icon */
  homeIcon?: string
  /** Whether items are clickable */
  clickable?: boolean
  /** Whether to use nav element */
  useNav?: boolean
  /** Accessible label */
  ariaLabel?: string
}

const props = withDefaults(defineProps<BreadcrumbsProps>(), {
  separator: '/',
  size: 'md',
  maxItems: 5,
  showHome: true,
  homeIcon: '<�',
  clickable: true,
  useNav: true,
  ariaLabel: 'Breadcrumbs navigation'
})

const emit = defineEmits<{
  'item-click': [item: BreadcrumbItem, index: number, event: Event]
  'home-click': [event: Event]
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Default breadcrumbs style',
    ''
  ),
  createVariant(
    'minimal',
    'Minimal breadcrumbs with reduced styling',
    ''
  ),
  createVariant(
    'cards',
    'Card-style breadcrumbs with enhanced appearance',
    ''
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    sm: 'text-sm space-y-1',
    md: 'text-base space-y-2',
    lg: 'text-lg space-y-3'
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed properties
const containerClasses = computed(() => {
  const base = classes.value
  const sizeClass = sizeClasses[props.size]

  return `${base} ${sizeClass}`.trim()
})

const breadcrumbsListClasses = computed(() => {
  const base = 'flex items-center flex-wrap'

  return base
})

const itemClasses = computed((item: BreadcrumbItem, index: number) => {
  const base = 'flex items-center group'

  const isCurrent = item.current || index === props.items.length - 1
  const isClickable = props.clickable && !isCurrent && item.href

  const currentClasses = isCurrent
    ? 'text-foreground font-medium cursor-default'
    : 'text-muted-foreground hover:text-foreground transition-colors cursor-pointer'

  return `${base} ${currentClasses}`.trim()
})

const separatorClasses = computed(() => {
  const base = 'mx-2 text-muted-foreground select-none'

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const homeClasses = computed(() => {
  const base = 'flex items-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer'

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const iconClasses = computed(() => {
  const base = 'flex-shrink-0'

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const labelClasses = computed(() => {
  const base = 'truncate max-w-[200px]'

  return base
})

// Truncate items if they exceed maxItems
const visibleItems = computed(() => {
  if (props.items.length <= props.maxItems) {
    return props.items
  }

  const items = [...props.items]
  const homeItem = props.showHome ? { id: 'home', label: 'Home', icon: props.homeIcon } : null

  // Always show first item, ellipsis, and last 2 items
  if (homeItem) {
    return [
      homeItem,
      ...items.slice(0, 1),
      { id: 'ellipsis', label: '...' },
      ...items.slice(-2)
    ]
  } else {
    return [
      ...items.slice(0, 1),
      { id: 'ellipsis', label: '...' },
      ...items.slice(-2)
    ]
  }
})

// Event handlers
const handleItemClick = (item: BreadcrumbItem, index: number, event: Event) => {
  if (item.id === 'ellipsis') return

  const actualIndex = getActualItemIndex(index)
  emit('item-click', item, actualIndex, event)

  if (item.href && !item.current) {
    // Handle navigation
    if (event.ctrlKey || event.metaKey) {
      window.open(item.href, '_blank')
    } else {
      window.location.href = item.href
    }
  }
}

const handleHomeClick = (event: Event) => {
  emit('home-click', event)
}

const getActualItemIndex = (visibleIndex: number) => {
  const item = visibleItems.value[visibleIndex]
  if (item.id === 'ellipsis') return -1
  if (item.id === 'home') return -1

  // Find the actual index in the original items array
  const originalIndex = props.items.findIndex(originalItem =>
    originalItem.id === item.id || originalItem.label === item.label
  )

  return originalIndex
}

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'navigation',
  ariaLabel: props.ariaLabel
})

// Generate ID if not provided
const breadcrumbsId = computed(() => props.id || generateId('breadcrumbs'))
</script>

<template>
  <component
:is="useNav ? 'nav' : 'div'"
:id="breadcrumbsId"
:class="containerClasses"
v-bind="$attrs">
    <ol :class="breadcrumbsListClasses" role="list">
      <!-- Home item -->
      <li v-if="showHome" :class="homeClasses" @click="handleHomeClick">
        <slot name="home-icon">
          <span :class="iconClasses">{{ homeIcon }}</span>
        </slot>
      </li>

      <!-- Separator after home -->
      <li v-if="showHome && visibleItems.length > 0" :class="separatorClasses" aria-hidden="true">
        {{ separator }}
      </li>

      <!-- Breadcrumb items -->
      <template v-for="(item, index) in visibleItems" :key="item.id || index">
        <li :class="itemClasses(item, index)">
          <!-- Item content -->
          <component
            :is="item.href && !item.current ? 'a' : 'span'"
            :href="item.href && !item.current ? item.href : undefined"
            :aria-current="item.current ? 'page' : undefined"
            :tabindex="item.id === 'ellipsis' ? -1 : 0"
            @click="handleItemClick(item, index, $event)"
            @keydown.enter="handleItemClick(item, index, $event)"
            @keydown.space="handleItemClick(item, index, $event)"
          >
            <!-- Item icon -->
            <span v-if="item.icon && item.id !== 'ellipsis'" :class="iconClasses" class="mr-2">
              <slot :name="`icon-${item.id}`" :item="item">
                {{ item.icon }}
              </slot>
            </span>

            <!-- Item label -->
            <span :class="labelClasses">
              <slot :name="`label-${item.id}`" :item="item" :index="index">
                {{ item.label }}
              </slot>
            </span>
          </component>
        </li>

        <!-- Separator -->
        <li
          v-if="index < visibleItems.length - 1"
          :class="separatorClasses"
          aria-hidden="true"
        >
          {{ separator }}
        </li>
      </template>
    </ol>
  </component>
</template>

<style scoped>
/* Focus styles */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Print styles */
@media print {
  .text-muted-foreground {
    color: currentColor !important;
    opacity: 0.6;
  }

  .hover\:text-foreground:hover {
    color: currentColor !important;
  }

  .transition-colors {
    transition: none !important;
  }

  .cursor-pointer {
    cursor: default !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .hover\:text-foreground:hover {
    color: hsl(var(--foreground)) !important;
    text-decoration: underline;
  }

  .text-muted-foreground {
    color: hsl(var(--foreground)) !important;
    opacity: 0.7;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-colors {
    transition: none !important;
  }
}

/* RTL support */
[dir="rtl"] .flex {
  flex-direction: row-reverse;
}

[dir="rtl"] .mr-2 {
  margin-right: 0;
  margin-left: 0.5rem;
}

[dir="rtl"] .ml-2 {
  margin-left: 0;
  margin-right: 0.5rem;
}

[dir="rtl"] .truncate {
  direction: rtl;
}

/* Mobile optimization */
@media (max-width: 640px) {
  .truncate {
    max-width: 100px !important;
  }
}
</style>
