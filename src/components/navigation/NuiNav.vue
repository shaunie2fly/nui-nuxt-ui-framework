<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface NavItem {
  /** Item identifier */
  id: string | number
  /** Item label */
  label: string
  /** Item href/route */
  href?: string
  /** Item icon */
  icon?: string
  /** Item badge count */
  badge?: string | number
  /** Whether item is active */
  active?: boolean
  /** Whether item is disabled */
  disabled?: boolean
  /** Child items */
  children?: NavItem[]
  /** Item description */
  description?: string
  /** Custom label slot content */
  labelSlot?: any
  /** Custom icon slot content */
  iconSlot?: any
  /** Custom badge slot content */
  badgeSlot?: any
  /** Custom content slot content */
  contentSlot?: any
}

export interface NavProps extends BaseComponentProps {
  /** Navigation items */
  items: NavItem[]
  /** Navigation orientation */
  orientation?: 'horizontal' | 'vertical'
  /** Navigation variant */
  variant?: 'default' | 'sidebar' | 'pills' | 'minimal'
  /** Navigation size */
  size?: 'sm' | 'md' | 'lg'
  /** Whether items are collapsible */
  collapsible?: boolean
  /** Whether to show icons */
  showIcons?: boolean
  /** Whether to show badges */
  showBadges?: boolean
  /** Whether to show descriptions */
  showDescriptions?: boolean
  /** Whether to show active indicator */
  showActiveIndicator?: boolean
  /** Whether to use accordion behavior for nested items */
  accordion?: boolean
  /** Whether multiple items can be expanded */
  multiple?: boolean
  /** Default expanded items */
  expanded?: (string | number)[]
  /** Navigation alignment */
  align?: 'start' | 'center' | 'end'
  /** Whether items are justified */
  justified?: boolean
  /** Whether navigation is compact */
  compact?: boolean
  /** Accessible label */
  ariaLabel?: string
}

const props = withDefaults(defineProps<NavProps>(), {
  orientation: 'vertical',
  variant: 'default',
  size: 'md',
  collapsible: true,
  showIcons: true,
  showBadges: true,
  showDescriptions: false,
  showActiveIndicator: true,
  accordion: true,
  multiple: false,
  expanded: () => [],
  align: 'start',
  justified: false,
  compact: false,
  ariaLabel: 'Navigation menu'
})

const emit = defineEmits<{
  'item-click': [item: NavItem, index: number, event: Event]
  'item-expand': [item: NavItem, index: number, isExpanded: boolean]
  'item-collapse': [item: NavItem, index: number]
  'update:expanded': [expanded:(string | number)[]]
}>()

// Reactive state
const expandedItems = ref<Set<string | number>>(new Set(props.expanded))
const activeItemId = ref<string | number | null>(null)

// Component variants
const variants = [
  createVariant(
    'default',
    'Default navigation style',
    ''
  ),
  createVariant(
    'sidebar',
    'Sidebar navigation with enhanced styling',
    ''
  ),
  createVariant(
    'pills',
    'Pill-style navigation',
    ''
  ),
  createVariant(
    'minimal',
    'Minimal navigation with basic styling',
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

  const orientationClasses = {
    horizontal: 'flex flex-row',
    vertical: 'flex flex-col'
  }

  const alignmentClasses = {
    start: props.orientation === 'horizontal' ? 'justify-start' : 'items-start',
    center: props.orientation === 'horizontal' ? 'justify-center' : 'items-center',
    end: props.orientation === 'horizontal' ? 'justify-end' : 'items-end'
  }

  const justifiedClasses = props.justified ? 'justify-between' : ''

  return `${base} ${orientationClasses[props.orientation]} ${alignmentClasses[props.align]} ${justifiedClasses} ${sizeClass}`.trim()
})

const navListClasses = computed(() => {
  const base = 'w-full'

  const orientationClasses = {
    horizontal: 'flex flex-row space-x-1',
    vertical: 'flex flex-col space-y-1'
  }

  return `${base} ${orientationClasses[props.orientation]}`.trim()
})

const itemClasses = computed((item: NavItem, level: number = 0) => {
  const base = 'group relative flex items-center w-full transition-all duration-200 rounded-lg'

  const isActive = item.active || item.id === activeItemId.value
  const isDisabled = item.disabled

  const variantClasses = {
    default: `
      ${isActive
    ? 'bg-primary text-primary-foreground'
    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
}
      ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `,
    sidebar: `
      ${isActive
    ? 'bg-primary text-primary-foreground shadow-sm'
    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
}
      ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `,
    pills: `
      ${isActive
    ? 'bg-primary text-primary-foreground shadow-sm'
    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
}
      ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `,
    minimal: `
      ${isActive
    ? 'text-primary font-medium'
    : 'text-muted-foreground hover:text-foreground'
}
      ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `
  }

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-base',
    lg: 'px-5 py-4 text-lg'
  }

  const levelPadding = props.orientation === 'vertical' ? `ml-${level * 4}` : ''

  return `${base} ${variantClasses[props.variant]} ${sizeClasses[props.size]} ${levelPadding}`.trim()
})

const activeIndicatorClasses = computed(() => {
  const base = 'absolute inset-y-0 left-0 w-1 bg-primary rounded-r-lg transition-all duration-200'

  return props.showActiveIndicator ? base : 'hidden'
})

const iconClasses = computed(() => {
  const base = 'flex-shrink-0'

  const sizeClasses = {
    sm: 'w-4 h-4 mr-2',
    md: 'w-5 h-5 mr-3',
    lg: 'w-6 h-6 mr-4'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const contentClasses = computed(() => {
  const base = 'flex-1 min-w-0'

  return base
})

const labelClasses = computed(() => {
  const base = 'font-medium truncate'

  return base
})

const descriptionClasses = computed(() => {
  const base = 'text-xs text-muted-foreground truncate'

  return base
})

const badgeClasses = computed(() => {
  const base = 'inline-flex items-center justify-center rounded-full px-2 py-1 text-xs font-medium'

  const sizeClasses = {
    sm: 'text-xs min-w-[1.25rem] h-[1.25rem]',
    md: 'text-xs min-w-[1.5rem] h-[1.5rem]',
    lg: 'text-sm min-w-[1.75rem] h-[1.75rem]'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const expandIconClasses = computed(() => {
  const base = 'flex-shrink-0 transition-transform duration-200'

  const sizeClasses = {
    sm: 'w-3 h-3 ml-1',
    md: 'w-4 h-4 ml-2',
    lg: 'w-5 h-5 ml-3'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const subItemContainerClasses = computed(() => {
  const base = 'overflow-hidden transition-all duration-300'

  return base
})

const subItemListClasses = computed(() => {
  const base = 'mt-1 space-y-1'

  const paddingClass = props.orientation === 'vertical' ? 'ml-4' : ''

  return `${base} ${paddingClass}`.trim()
})

// Helper methods
const isExpanded = (item: NavItem) => {
  return expandedItems.value.has(item.id)
}

const hasChildren = (item: NavItem) => {
  return item.children && item.children.length > 0
}

const toggleExpand = (item: NavItem, index: number, event: Event) => {
  if (!props.collapsible || !hasChildren(item)) return

  event.stopPropagation()

  const isCurrentlyExpanded = isExpanded(item)
  const newExpanded = new Set(expandedItems.value)

  if (props.accordion && !props.multiple) {
    // Collapse all other items
    newExpanded.clear()
  }

  if (isCurrentlyExpanded) {
    newExpanded.delete(item.id)
    emit('item-collapse', item, index)
  } else {
    newExpanded.add(item.id)
    emit('item-expand', item, index, true)
  }

  expandedItems.value = newExpanded
  emit('update:expanded', Array.from(newExpanded))
}

// Event handlers
const handleItemClick = (item: NavItem, index: number, event: Event) => {
  if (item.disabled) return

  activeItemId.value = item.id
  emit('item-click', item, index, event)

  if (item.href) {
    // Handle navigation
    if (event.ctrlKey || event.metaKey) {
      window.open(item.href, '_blank')
    } else {
      window.location.href = item.href
    }
  }

  // Auto-expand if has children
  if (hasChildren(item) && props.collapsible && !isExpanded(item)) {
    toggleExpand(item, index, event)
  }
}

const handleSubItemClick = (item: NavItem, parentItem: NavItem, index: number, event: Event) => {
  if (item.disabled) return

  activeItemId.value = item.id
  emit('item-click', item, index, event)

  if (item.href) {
    // Handle navigation
    if (event.ctrlKey || event.metaKey) {
      window.open(item.href, '_blank')
    } else {
      window.location.href = item.href
    }
  }
}

// Watch for expanded prop changes
watch(() => props.expanded, (newExpanded) => {
  expandedItems.value = new Set(newExpanded)
})

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'navigation',
  ariaLabel: props.ariaLabel
})

// Generate ID if not provided
const navId = computed(() => props.id || generateId('nav'))
</script>

<template>
  <nav
:id="navId"
:class="containerClasses"
v-bind="$attrs"
:aria-label="ariaLabel">
    <ul :class="navListClasses" role="list">
      <li v-for="(item, index) in items" :key="item.id">
        <!-- Main nav item -->
        <div
          :class="itemClasses(item)"
          :aria-expanded="hasChildren(item) ? isExpanded(item) : undefined"
          :aria-disabled="item.disabled"
          :tabindex="item.disabled ? -1 : 0"
          @click="handleItemClick(item, index, $event)"
          @keydown.enter="handleItemClick(item, index, $event)"
          @keydown.space="handleItemClick(item, index, $event)"
        >
          <!-- Active indicator -->
          <div v-if="showActiveIndicator && (item.active || item.id === activeItemId)" :class="activeIndicatorClasses" />

          <!-- Item icon -->
          <span v-if="item.icon && showIcons" :class="iconClasses">
            <slot :name="`icon-${item.id}`" :item="item" :index="index">
              {{ item.icon }}
            </slot>
          </span>

          <!-- Item content -->
          <div :class="contentClasses">
            <!-- Item label -->
            <div :class="labelClasses">
              <slot :name="`label-${item.id}`" :item="item" :index="index">
                {{ item.label }}
              </slot>
            </div>

            <!-- Item description -->
            <div v-if="showDescriptions && item.description" :class="descriptionClasses">
              {{ item.description }}
            </div>
          </div>

          <!-- Item badge -->
          <span v-if="item.badge && showBadges" :class="badgeClasses">
            <slot :name="`badge-${item.id}`" :item="item" :index="index">
              {{ item.badge }}
            </slot>
          </span>

          <!-- Expand icon -->
          <span
            v-if="hasChildren(item) && collapsible"
            :class="expandIconClasses"
            :style="{ transform: isExpanded(item) ? 'rotate(90deg)' : 'rotate(0deg)' }"
            @click="toggleExpand(item, index, $event)"
          >
            :
          </span>
        </div>

        <!-- Sub-items -->
        <div
          v-if="hasChildren(item) && collapsible"
          :class="subItemContainerClasses"
          :style="{ maxHeight: isExpanded(item) ? '1000px' : '0px' }"
        >
          <ul :class="subItemListClasses" role="list">
            <li
              v-for="(subItem, subIndex) in item.children"
              :key="subItem.id"
              :class="itemClasses(subItem, 1)"
              :aria-disabled="subItem.disabled"
              :tabindex="subItem.disabled ? -1 : 0"
              @click="handleSubItemClick(subItem, item, subIndex, $event)"
              @keydown.enter="handleSubItemClick(subItem, item, subIndex, $event)"
              @keydown.space="handleSubItemClick(subItem, item, subIndex, $event)"
            >
              <!-- Sub-item icon -->
              <span v-if="subItem.icon && showIcons" :class="iconClasses">
                <slot :name="`icon-${subItem.id}`" :item="subItem" :index="subIndex">
                  {{ subItem.icon }}
                </slot>
              </span>

              <!-- Sub-item content -->
              <div :class="contentClasses">
                <!-- Sub-item label -->
                <div :class="labelClasses">
                  <slot :name="`label-${subItem.id}`" :item="subItem" :index="subIndex">
                    {{ subItem.label }}
                  </slot>
                </div>

                <!-- Sub-item description -->
                <div v-if="showDescriptions && subItem.description" :class="descriptionClasses">
                  {{ subItem.description }}
                </div>
              </div>

              <!-- Sub-item badge -->
              <span v-if="subItem.badge && showBadges" :class="badgeClasses">
                <slot :name="`badge-${subItem.id}`" :item="subItem" :index="subIndex">
                  {{ subItem.badge }}
                </slot>
              </span>
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
/* Focus styles */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Print styles */
@media print {
  .bg-primary {
    background-color: currentColor !important;
    opacity: 0.1;
  }

  .text-primary {
    color: currentColor !important;
  }

  .text-muted-foreground {
    color: currentColor !important;
    opacity: 0.6;
  }

  .transition-all {
    transition: none !important;
  }

  .cursor-pointer {
    cursor: default !important;
  }

  .overflow-hidden {
    overflow: visible !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .bg-muted {
    background-color: hsl(var(--muted) / 0.5) !important;
    border: 1px solid currentColor;
  }

  .bg-primary {
    background-color: hsl(var(--primary) / 0.3) !important;
    border: 1px solid currentColor;
  }

  .text-muted-foreground {
    color: hsl(var(--foreground)) !important;
    opacity: 0.7;
  }

  .hover\:bg-muted:hover {
    background-color: hsl(var(--muted) / 0.8) !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }

  .overflow-hidden {
    transition: none !important;
  }
}

/* RTL support */
[dir="rtl"] .flex-row {
  flex-direction: row-reverse;
}

[dir="rtl"] .flex-col {
  flex-direction: column-reverse;
}

[dir="rtl"] .space-x-1 > * + * {
  margin-left: 0;
  margin-right: 0.25rem;
}

[dir="rtl"] .space-y-1 > * + * {
  margin-top: 0;
  margin-bottom: 0.25rem;
}

[dir="rtl"] .mr-2 {
  margin-right: 0;
  margin-left: 0.5rem;
}

[dir="rtl"] .mr-3 {
  margin-right: 0;
  margin-left: 0.75rem;
}

[dir="rtl"] .mr-4 {
  margin-right: 0;
  margin-left: 1rem;
}

[dir="rtl"] .ml-1 {
  margin-left: 0;
  margin-right: 0.25rem;
}

[dir="rtl"] .ml-2 {
  margin-left: 0;
  margin-right: 0.5rem;
}

[dir="rtl"] .ml-3 {
  margin-left: 0;
  margin-right: 0.75rem;
}

[dir="rtl"] .ml-4 {
  margin-left: 0;
  margin-right: 1rem;
}

[dir="rtl"] .justify-start {
  justify-content: flex-end;
}

[dir="rtl"] .justify-end {
  justify-content: flex-start;
}

[dir="rtl"] .items-start {
  align-items: flex-end;
}

[dir="rtl"] .items-end {
  align-items: flex-start;
}

[dir="rtl"] .left-0 {
  left: auto;
  right: 0;
}

[dir="rtl"] .rounded-r-lg {
  border-radius: 0;
  border-top-left-radius: 0.5rem;
  border-bottom-left-radius: 0.5rem;
}

[dir="rtl"] .rotate-90 {
  transform: rotate(-90deg);
}

/* Mobile optimization */
@media (max-width: 640px) {
  .flex-row {
    flex-direction: column;
    align-items: stretch;
  }

  .space-x-1 > * + * {
    margin-left: 0;
    margin-top: 0.25rem;
  }

  .justify-between {
    justify-content: stretch;
  }
}
</style>
