<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface PaginationItem {
  /** Page number or special identifier */
  page: number | 'first' | 'last' | 'prev' | 'next' | 'ellipsis'
  /** Display label */
  label?: string
  /** Whether item is disabled */
  disabled?: boolean
  /** Item href (for SSR/SPA navigation) */
  href?: string
  /** Custom label slot content */
  labelSlot?: any
}

export interface PaginationProps extends BaseComponentProps {
  /** Total number of items */
  total: number
  /** Current page number */
  modelValue?: number
  /** Items per page */
  pageSize?: number
  /** Maximum number of page buttons to show */
  maxButtons?: number
  /** Whether to show first/last buttons */
  showFirstLast?: boolean
  /** Whether to show previous/next buttons */
  showPrevNext?: boolean
  /** Whether to show ellipsis for large page ranges */
  showEllipsis?: boolean
  /** Whether to show page size selector */
  showPageSize?: boolean
  /** Available page sizes */
  pageSizes?: number[]
  /** Whether to show item count */
  showItemCount?: boolean
  /** Item count label */
  itemCountLabel?: string
  /** Pagination size */
  size?: 'sm' | 'md' | 'lg'
  /** Pagination variant */
  variant?: 'default' | 'minimal' | 'cards'
  /** Whether to use compact layout */
  compact?: boolean
  /** Whether to align pagination */
  align?: 'start' | 'center' | 'end'
  /** Whether to use responsive design */
  responsive?: boolean
  /** Accessible label */
  ariaLabel?: string
}

const props = withDefaults(defineProps<PaginationProps>(), {
  modelValue: 1,
  pageSize: 10,
  maxButtons: 5,
  showFirstLast: true,
  showPrevNext: true,
  showEllipsis: true,
  showPageSize: false,
  pageSizes: () => [10, 20, 50, 100],
  showItemCount: true,
  itemCountLabel: 'items',
  size: 'md',
  variant: 'default',
  compact: false,
  align: 'center',
  responsive: true,
  ariaLabel: 'Pagination navigation'
})

const emit = defineEmits<{
  'update:modelValue': [page: number]
  'page-change': [page: number, event: Event]
  'page-size-change': [pageSize: number, event: Event]
}>()

// Reactive state
const currentPage = ref(props.modelValue)
const selectedPageSize = ref(props.pageSize)

// Component variants
const variants = [
  createVariant(
    'default',
    'Default pagination style with buttons',
    ''
  ),
  createVariant(
    'minimal',
    'Minimal pagination with links',
    ''
  ),
  createVariant(
    'cards',
    'Card-style pagination with enhanced appearance',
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
const totalPages = computed(() => Math.ceil(props.total / props.pageSize))

const startItem = computed(() => (currentPage.value - 1) * props.pageSize + 1)

const endItem = computed(() => Math.min(currentPage.value * props.pageSize, props.total))

const containerClasses = computed(() => {
  const base = classes.value
  const sizeClass = sizeClasses[props.size]

  const alignmentClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end'
  }

  return `${base} flex items-center gap-2 ${alignmentClasses[props.align]} ${sizeClass}`.trim()
})

const paginationListClasses = computed(() => {
  const base = 'flex items-center gap-1'

  return base
})

const itemClasses = computed((item: PaginationItem) => {
  const base = 'flex items-center justify-center transition-all duration-200'

  const isActive = item.page === currentPage.value
  const isDisabled = item.disabled ||
    (item.page === 'first' && currentPage.value === 1) ||
    (item.page === 'prev' && currentPage.value === 1) ||
    (item.page === 'next' && currentPage.value === totalPages.value) ||
    (item.page === 'last' && currentPage.value === totalPages.value)

  const variantClasses = {
    default: `
      px-3 py-2 rounded-lg border
      ${isActive
    ? 'bg-primary text-primary-foreground border-primary'
    : 'bg-background text-foreground border-border hover:bg-muted hover:border-muted-foreground/50'
}
      ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `,
    minimal: `
      px-3 py-2
      ${isActive
    ? 'text-primary font-medium border-b-2 border-primary'
    : 'text-muted-foreground hover:text-foreground'
}
      ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `,
    cards: `
      px-3 py-2 rounded-lg border shadow-sm
      ${isActive
    ? 'bg-primary text-primary-foreground border-primary shadow-md'
    : 'bg-card text-foreground border-border hover:bg-muted hover:shadow-md'
}
      ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `
  }

  const sizeClasses = {
    sm: 'text-sm min-h-[2rem]',
    md: 'text-base min-h-[2.5rem]',
    lg: 'text-lg min-h-[3rem]'
  }

  return `${base} ${variantClasses[props.variant]} ${sizeClasses[props.size]}`.trim()
})

const infoClasses = computed(() => {
  const base = 'text-muted-foreground'

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const pageSizeClasses = computed(() => {
  const base = 'flex items-center gap-2'

  return base
})

const pageSizeSelectClasses = computed(() => {
  const base = 'border border-border rounded-lg bg-background text-foreground px-2 py-1'

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

// Generate pagination items
const paginationItems = computed(() => {
  const items: PaginationItem[] = []
  const current = currentPage.value
  const total = totalPages.value
  const maxButtons = props.maxButtons

  // First button
  if (props.showFirstLast) {
    items.push({
      page: 'first',
      label: '�',
      disabled: current === 1
    })
  }

  // Previous button
  if (props.showPrevNext) {
    items.push({
      page: 'prev',
      label: '9',
      disabled: current === 1
    })
  }

  // Page buttons
  if (total <= maxButtons) {
    // Show all pages
    for (let i = 1; i <= total; i++) {
      items.push({ page: i, label: i.toString() })
    }
  } else {
    // Show current page and surrounding pages
    const startPage = Math.max(1, current - Math.floor(maxButtons / 2))
    const endPage = Math.min(total, startPage + maxButtons - 1)

    // Adjust start if we're near the end
    const adjustedStart = Math.max(1, endPage - maxButtons + 1)

    // First page
    if (adjustedStart > 1) {
      items.push({ page: 1, label: '1' })

      if (adjustedStart > 2 && props.showEllipsis) {
        items.push({ page: 'ellipsis', label: '...', disabled: true })
      }
    }

    // Middle pages
    for (let i = adjustedStart; i <= endPage; i++) {
      items.push({ page: i, label: i.toString() })
    }

    // Last page
    if (endPage < total) {
      if (endPage < total - 1 && props.showEllipsis) {
        items.push({ page: 'ellipsis', label: '...', disabled: true })
      }

      items.push({ page: total, label: total.toString() })
    }
  }

  // Next button
  if (props.showPrevNext) {
    items.push({
      page: 'next',
      label: ':',
      disabled: current === total
    })
  }

  // Last button
  if (props.showFirstLast) {
    items.push({
      page: 'last',
      label: '�',
      disabled: current === total
    })
  }

  return items
})

// Methods
const goToPage = (page: number | 'first' | 'last' | 'prev' | 'next', event: Event) => {
  let newPage: number

  switch (page) {
  case 'first':
    newPage = 1
    break
  case 'last':
    newPage = totalPages.value
    break
  case 'prev':
    newPage = Math.max(1, currentPage.value - 1)
    break
  case 'next':
    newPage = Math.min(totalPages.value, currentPage.value + 1)
    break
  default:
    newPage = page
  }

  if (newPage !== currentPage.value) {
    currentPage.value = newPage
    emit('update:modelValue', newPage)
    emit('page-change', newPage, event)
  }
}

const handlePageSizeChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  const newPageSize = parseInt(target.value, 10)

  selectedPageSize.value = newPageSize

  // Recalculate current page to maintain position
  const newTotalPages = Math.ceil(props.total / newPageSize)
  const newCurrentPage = Math.min(currentPage.value, newTotalPages)

  currentPage.value = newCurrentPage
  emit('update:modelValue', newCurrentPage)
  emit('page-size-change', newPageSize, event)
}

// Watch for modelValue changes
watch(() => props.modelValue, (newPage) => {
  if (newPage !== currentPage.value) {
    currentPage.value = newPage
  }
})

// Watch for pageSize changes
watch(() => props.pageSize, (newPageSize) => {
  if (newPageSize !== selectedPageSize.value) {
    selectedPageSize.value = newPageSize
  }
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
const paginationId = computed(() => props.id || generateId('pagination'))

// Helper function for aria labels
const getAriaLabel = (item: PaginationItem) => {
  switch (item.page) {
  case 'first':
    return 'Go to first page'
  case 'last':
    return 'Go to last page'
  case 'prev':
    return 'Go to previous page'
  case 'next':
    return 'Go to next page'
  case 'ellipsis':
    return 'More pages'
  default:
    return `Go to page ${item.page}`
  }
}
</script>

<template>
  <div :id="paginationId" :class="containerClasses" v-bind="$attrs">
    <!-- Page size selector -->
    <div v-if="showPageSize" :class="pageSizeClasses">
      <label :for="`${paginationId}-page-size`" class="text-muted-foreground">
        Show
      </label>
      <select
        :id="`${paginationId}-page-size`"
        :class="pageSizeSelectClasses"
        :value="selectedPageSize"
        @change="handlePageSizeChange"
      >
        <option v-for="size in pageSizes" :key="size" :value="size">
          {{ size }}
        </option>
      </select>
      <span class="text-muted-foreground">{{ itemCountLabel }}</span>
    </div>

    <!-- Pagination buttons -->
    <nav :class="paginationListClasses" role="navigation" :aria-label="ariaLabel">
      <template v-for="item in paginationItems" :key="item.page">
        <component
          :is="item.disabled ? 'span' : 'button'"
          :class="itemClasses(item)"
          :disabled="item.disabled"
          :aria-current="item.page === currentPage ? 'page' : undefined"
          :aria-label="getAriaLabel(item)"
          :tabindex="item.disabled ? -1 : 0"
          @click="!item.disabled && goToPage(item.page, $event)"
          @keydown.enter="!item.disabled && goToPage(item.page, $event)"
          @keydown.space="!item.disabled && goToPage(item.page, $event)"
        >
          <slot :name="`item-${item.page}`" :item="item" :is-active="item.page === currentPage">
            {{ item.label }}
          </slot>
        </component>
      </template>
    </nav>

    <!-- Item count -->
    <div v-if="showItemCount" :class="infoClasses">
      Showing {{ startItem }}-{{ endItem }} of {{ total }} {{ itemCountLabel }}
    </div>
  </div>
</template>

<style scoped>
/* Focus styles */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Print styles */
@media print {
  .border-border {
    border-color: currentColor !important;
    opacity: 0.2;
  }

  .bg-primary {
    background-color: currentColor !important;
    opacity: 0.1;
  }

  .text-primary {
    color: currentColor !important;
  }

  .hover\:bg-muted:hover {
    background-color: transparent !important;
  }

  .transition-all {
    transition: none !important;
  }

  .cursor-pointer {
    cursor: default !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .border-border {
    border-width: 2px !important;
    border-color: currentColor !important;
  }

  .hover\:bg-muted:hover {
    background-color: hsl(var(--muted) / 0.8) !important;
  }

  .bg-primary {
    background-color: hsl(var(--primary) / 0.3) !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }
}

/* RTL support */
[dir="rtl"] .flex {
  flex-direction: row-reverse;
}

[dir="rtl"] .gap-1 {
  gap: 0.25rem;
}

[dir="rtl"] .gap-2 {
  gap: 0.5rem;
}

[dir="rtl"] .justify-start {
  justify-content: flex-end;
}

[dir="rtl"] .justify-end {
  justify-content: flex-start;
}

[dir="rtl"] .mr-2 {
  margin-right: 0;
  margin-left: 0.5rem;
}

[dir="rtl"] .ml-2 {
  margin-left: 0;
  margin-right: 0.5rem;
}

/* Mobile optimization */
@media (max-width: 640px) {
  .flex {
    flex-wrap: wrap;
  }

  .text-sm {
    font-size: 0.75rem;
  }
}
</style>
