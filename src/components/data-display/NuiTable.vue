<script setup lang="ts">
import { computed, ref, provide, inject } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

// Table injection key
const TableKey = Symbol('Table')

// Table context interface
export interface TableContext {
  sortable: boolean
  sortColumn: ref<string>
  sortDirection: ref<'asc' | 'desc'>
  handleSort: (column: string) => void
}

export interface TableColumn {
  /** Column key or accessor */
  key: string
  /** Column header label */
  label: string
  /** Whether the column is sortable */
  sortable?: boolean
  /** Column alignment */
  align?: 'left' | 'center' | 'right'
  /** Column width */
  width?: string
  /** Custom cell renderer */
  render?: (value: any, row: any, index: number) => any
  /** Whether to hide column on mobile */
  hideMobile?: boolean
}

export interface TableProps extends BaseComponentProps {
  /** Table data rows */
  data: any[]
  /** Table columns configuration */
  columns: TableColumn[]
  /** Whether table is sortable */
  sortable?: boolean
  /** Whether to show stripes */
  striped?: boolean
  /** Whether to hover rows */
  hoverable?: boolean
  /** Whether to show borders */
  bordered?: boolean
  /** Whether to compact rows */
  compact?: boolean
  /** Whether to show loading state */
  loading?: boolean
  /** Empty state message */
  emptyMessage?: string
  /** Loading skeleton rows count */
  loadingRows?: number
  /** Default sort column */
  defaultSortColumn?: string
  /** Default sort direction */
  defaultSortDirection?: 'asc' | 'desc'
  /** Maximum height for scrollable table */
  maxHeight?: string
  /** Whether to show header */
  showHeader?: boolean
  /** Whether to show footer */
  showFooter?: boolean
  /** Row selection mode */
  selectionMode?: 'none' | 'single' | 'multiple'
  /** Accessible label */
  ariaLabel?: string
}

const props = withDefaults(defineProps<TableProps>(), {
  sortable: false,
  striped: false,
  hoverable: true,
  bordered: true,
  compact: false,
  loading: false,
  emptyMessage: 'No data available',
  loadingRows: 3,
  defaultSortDirection: 'asc',
  showHeader: true,
  showFooter: false,
  selectionMode: 'none',
  ariaLabel: 'Data table'
})

const emit = defineEmits<{
  sort: [column: string, direction: 'asc' | 'desc']
  'row-click': [row: any, index: number, event: Event]
  'row-select': [row: any, selected: boolean]
  'select-all': [selected: boolean]
}>()

// Reactive state
const sortColumn = ref(props.defaultSortColumn || '')
const sortDirection = ref<'asc' | 'desc'>(props.defaultSortDirection)
const selectedRows = ref<Set<any>>(new Set())
const indeterminateRows = ref<Set<any>>(new Set())

// Provide table context to child components
provide(TableKey, {
  sortable: props.sortable,
  sortColumn,
  sortDirection,
  handleSort
})

// Sort data
const sortedData = computed(() => {
  if (!sortColumn.value || !props.sortable) return props.data

  return [...props.data].sort((a, b) => {
    const aValue = a[sortColumn.value]
    const bValue = b[sortColumn.value]

    // Handle null/undefined values
    if (aValue == null) return 1
    if (bValue == null) return -1

    // Handle different data types
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection.value === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue)
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection.value === 'asc' ? aValue - bValue : bValue - aValue
    }

    // Handle dates
    if (aValue instanceof Date && bValue instanceof Date) {
      return sortDirection.value === 'asc'
        ? aValue.getTime() - bValue.getTime()
        : bValue.getTime() - aValue.getTime()
    }

    // Default to string comparison
    const aStr = String(aValue)
    const bStr = String(bValue)
    return sortDirection.value === 'asc'
      ? aStr.localeCompare(bStr)
      : bStr.localeCompare(aStr)
  })
})

// Handle sorting
const handleSort = (column: string) => {
  if (!props.sortable) return

  if (sortColumn.value === column) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortColumn.value = column
    sortDirection.value = 'asc'
  }

  emit('sort', column, sortDirection.value)
}

// Handle row selection
const handleRowSelect = (row: any, selected: boolean) => {
  if (props.selectionMode === 'none') return

  if (selected) {
    selectedRows.value.add(row)
  } else {
    selectedRows.value.delete(row)
  }

  if (props.selectionMode === 'single') {
    // For single selection, clear other selections
    selectedRows.value.clear()
    selectedRows.value.add(row)
  }

  emit('row-select', row, selected)
}

// Handle select all
const handleSelectAll = (selected: boolean) => {
  if (props.selectionMode !== 'multiple') return

  if (selected) {
    selectedRows.value = new Set(props.data)
  } else {
    selectedRows.value.clear()
  }

  emit('select-all', selected)
}

// Check if all rows are selected
const allSelected = computed(() => {
  return props.data.length > 0 && selectedRows.value.size === props.data.length
})

// Check if selection is indeterminate
const isIndeterminate = computed(() => {
  return selectedRows.value.size > 0 && selectedRows.value.size < props.data.length
})

// Handle row click
const handleRowClick = (row: any, index: number, event: Event) => {
  emit('row-click', row, index, event)
}

// Generate skeleton rows
const skeletonRows = computed(() => {
  return Array.from({ length: props.loadingRows }, (_, index) => ({
    id: `skeleton-${index}`,
    _skeleton: true
  }))
})

// Component variants
const variants = [
  createVariant(
    'default',
    'Default table style',
    'w-full border-collapse'
  ),
  createVariant(
    'minimal',
    'Minimal table style without borders',
    'w-full border-collapse border-0'
  ),
  createVariant(
    'card',
    'Card-style table with rounded borders',
    'w-full border-collapse rounded-lg overflow-hidden border'
  )
]

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed classes
const tableClasses = computed(() => {
  const base = classes.value

  const tableClasses = [
    'w-full',
    props.bordered ? 'border border-border' : '',
    props.maxHeight ? 'max-h-[var(--max-height)]' : ''
  ].filter(Boolean).join(' ')

  return `${base} ${tableClasses}`.trim()
})

const headerClasses = computed(() => {
  const base = 'bg-muted/50 text-muted-foreground'

  const variantClasses = {
    default: 'border-b border-border',
    minimal: 'border-b-0',
    card: 'border-b border-border'
  }

  return `${base} ${variantClasses[props.variant || 'default']}`.trim()
})

const rowClasses = computed((index?: number) => {
  const base = 'transition-colors'

  const conditionalClasses = [
    props.striped && index !== undefined && index % 2 === 0 ? 'bg-muted/30' : '',
    props.hoverable ? 'hover:bg-muted/50' : '',
    props.compact ? 'h-10' : 'h-12',
    props.bordered ? 'border-b border-border' : ''
  ].filter(Boolean)

  return `${base} ${conditionalClasses.join(' ')}`.trim()
})

const cellClasses = computed((column?: TableColumn) => {
  const base = 'px-4 py-3 align-middle'

  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  const conditionalClasses = [
    column?.align ? alignClasses[column.align] : 'text-left',
    column?.hideMobile ? 'hidden md:table-cell' : ''
  ].filter(Boolean)

  return `${base} ${conditionalClasses.join(' ')}`.trim()
})

const headerCellClasses = computed((column?: TableColumn) => {
  const base = 'font-semibold text-sm'

  const conditionalClasses = [
    column?.hideMobile ? 'hidden md:table-cell' : ''
  ].filter(Boolean)

  return `${base} ${conditionalClasses.join(' ')} ${cellClasses.value}`.trim()
})

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'table',
  ariaLabel: props.ariaLabel
})

// Generate ID if not provided
const tableId = computed(() => props.id || generateId('table'))
</script>

<template>
  <div :class="tableClasses" :style="maxHeight ? { '--max-height': maxHeight } : undefined" v-bind="$attrs">
    <!-- Loading overlay -->
    <div v-if="loading" class="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
        <p class="text-sm text-muted-foreground">Loading data...</p>
      </div>
    </div>

    <!-- Table container -->
    <div class="overflow-x-auto">
      <table
        :id="tableId"
        role="table"
        :aria-label="ariaLabel"
        class="w-full"
      >
        <!-- Table header -->
        <thead v-if="showHeader" :class="headerClasses">
          <tr>
            <!-- Selection checkbox -->
            <th v-if="selectionMode !== 'none'" :class="headerCellClasses">
              <input
                type="checkbox"
                :checked="allSelected"
                :indeterminate="isIndeterminate"
                class="rounded border-border text-primary focus:ring-primary"
                aria-label="Select all rows"
                @change="handleSelectAll($event.target.checked)"
              />
            </th>

            <!-- Column headers -->
            <th
              v-for="column in columns"
              :key="column.key"
              :class="headerCellClasses(column)"
              :style="{ width: column.width }"
              :aria-sort="sortColumn === column.key ? (sortDirection === 'asc' ? 'ascending' : 'descending') : undefined"
            >
              <button
                v-if="sortable && column.sortable"
                class="flex items-center gap-2 w-full hover:text-foreground transition-colors"
                :disabled="loading"
                @click="handleSort(column.key)"
              >
                <span>{{ column.label }}</span>
                <span v-if="sortColumn === column.key" class="text-xs">
                  {{ sortDirection === 'asc' ? '↑' : '↓' }}
                </span>
                <span v-else-if="column.sortable" class="text-muted-foreground/50 text-xs">↕</span>
              </button>
              <span v-else class="block">{{ column.label }}</span>
            </th>
          </tr>
        </thead>

        <!-- Table body -->
        <tbody>
          <!-- Loading skeleton -->
          <template v-if="loading">
            <tr v-for="row in skeletonRows" :key="row.id" :class="rowClasses()">
              <td v-if="selectionMode !== 'none'" :class="cellClasses()">
                <div class="h-4 w-4 bg-muted rounded animate-pulse"></div>
              </td>
              <td v-for="column in columns" :key="column.key" :class="cellClasses(column)">
                <div class="h-4 bg-muted rounded animate-pulse"></div>
              </td>
            </tr>
          </template>

          <!-- Empty state -->
          <tr v-else-if="sortedData.length === 0">
            <td :colspan="columns.length + (selectionMode !== 'none' ? 1 : 0)" :class="cellClasses()">
              <div class="text-center py-8">
                <p class="text-muted-foreground">{{ emptyMessage }}</p>
              </div>
            </td>
          </tr>

          <!-- Data rows -->
          <template v-else>
            <tr
              v-for="(row, index) in sortedData"
              :key="row.id || index"
              :class="rowClasses(index)"
              :tabindex="hoverable ? 0 : undefined"
              :aria-selected="selectedRows.has(row)"
              @click="handleRowClick(row, index, $event)"
            >
              <!-- Selection checkbox -->
              <td v-if="selectionMode !== 'none'" :class="cellClasses()">
                <input
                  type="checkbox"
                  :checked="selectedRows.has(row)"
                  class="rounded border-border text-primary focus:ring-primary"
                  :aria-label="`Select row ${index + 1}`"
                  @change="handleRowSelect(row, $event.target.checked)"
                  @click.stop
                />
              </td>

              <!-- Data cells -->
              <td
                v-for="column in columns"
                :key="column.key"
                :class="cellClasses(column)"
                :style="{ width: column.width }"
              >
                <slot
:name="`cell-${column.key}`"
:row="row"
:value="row[column.key]"
:column="column"
:index="index">
                  <!-- Default cell rendering -->
                  <span v-if="column.render">
                    <component :is="column.render(row[column.key], row, index)" />
                  </span>
                  <span v-else>
                    {{ row[column.key] }}
                  </span>
                </slot>
              </td>
            </tr>
          </template>
        </tbody>

        <!-- Table footer -->
        <tfoot v-if="showFooter" class="bg-muted/30 border-t border-border">
          <tr>
            <td :colspan="columns.length + (selectionMode !== 'none' ? 1 : 0)" :class="cellClasses()">
              <slot name="footer">
                <div class="text-sm text-muted-foreground">
                  Showing {{ sortedData.length }} of {{ data.length }} items
                </div>
              </slot>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</template>

<style scoped>
/* Custom scrollbar for scrollable tables */
.overflow-x-auto {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted-foreground)) hsl(var(--muted));
}

.overflow-x-auto::-webkit-scrollbar {
  height: 6px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: hsl(var(--muted) / 0.3);
  border-radius: 3px;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground) / 0.5);
  border-radius: 3px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground) / 0.7);
}

/* Print styles */
@media print {
  .overflow-x-auto {
    overflow: visible !important;
  }

  .hidden {
    display: none !important;
  }

  .border-border {
    border-color: currentColor !important;
    opacity: 0.2;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .border-border {
    border-width: 2px !important;
    border-color: currentColor !important;
  }

  .hover\:bg-muted\/50:hover {
    background-color: hsl(var(--muted) / 0.8) !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-colors {
    transition: none !important;
  }

  .animate-pulse {
    animation: none !important;
  }
}

/* RTL support */
[dir="rtl"] .text-left {
  text-align: right;
}

[dir="rtl"] .text-right {
  text-align: left;
}

[dir="rtl"] .flex {
  flex-direction: row-reverse;
}
</style>
