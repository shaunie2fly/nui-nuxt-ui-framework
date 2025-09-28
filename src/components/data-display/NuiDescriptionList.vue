<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface DescriptionListItem {
  /** Term/key label */
  term: string
  /** Description/value */
  description: string | number
  /** Optional detailed description */
  detailed?: string
  /** Whether the item is highlighted */
  highlighted?: boolean
  /** Custom term slot content */
  termSlot?: any
  /** Custom description slot content */
  descriptionSlot?: any
}

export interface DescriptionListProps extends BaseComponentProps {
  /** Description list items */
  items: DescriptionListItem[]
  /** Layout direction */
  direction?: 'row' | 'column'
  /** Item spacing */
  spacing?: 'sm' | 'md' | 'lg' | 'xl'
  /** Alignment of terms and descriptions */
  align?: 'start' | 'center' | 'end'
  /** Whether to show borders between items */
  divided?: boolean
  /** Whether items should wrap */
  wrap?: boolean
  /** Maximum number of columns for row layout */
  maxColumns?: number
  /** Minimum term width */
  minTermWidth?: string
  /** Whether to truncate long descriptions */
  truncate?: boolean
  /** Responsive breakpoints */
  responsive?: boolean
  /** Accessible label */
  ariaLabel?: string
}

const props = withDefaults(defineProps<DescriptionListProps>(), {
  direction: 'column',
  spacing: 'md',
  align: 'start',
  divided: false,
  wrap: true,
  maxColumns: 4,
  minTermWidth: '120px',
  truncate: false,
  responsive: true,
  ariaLabel: 'Description list'
})

const emit = defineEmits<{
  'item-click': [item: DescriptionListItem, index: number, event: Event]
  'term-click': [item: DescriptionListItem, index: number, event: Event]
  'description-click': [item: DescriptionListItem, index: number, event: Event]
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Default description list style',
    'space-y-1'
  ),
  createVariant(
    'horizontal',
    'Horizontal layout with inline items',
    'flex flex-wrap gap-4'
  ),
  createVariant(
    'compact',
    'Compact layout with reduced spacing',
    'space-y-0.5'
  ),
  createVariant(
    'cards',
    'Card-style layout for each item',
    'grid gap-4'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    sm: 'gap-2 text-sm',
    md: 'gap-3 text-base',
    lg: 'gap-4 text-lg',
    xl: 'gap-5 text-xl'
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed classes
const containerClasses = computed(() => {
  const base = classes.value
  const sizeClass = sizeClasses[props.spacing]

  const layoutClasses = {
    row: props.wrap
      ? `flex flex-wrap gap-${props.spacing === 'sm' ? 2 : props.spacing === 'md' ? 3 : props.spacing === 'lg' ? 4 : 5}`
      : 'flex flex-nowrap gap-4 overflow-x-auto',
    column: 'block space-y-1',
    cards: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${Math.min(props.maxColumns, 3)} gap-4`
  }

  const responsiveClasses = props.responsive && props.direction === 'row'
    ? 'flex-col sm:flex-row'
    : ''

  return `${base} ${layoutClasses[props.direction]} ${sizeClass} ${responsiveClasses}`.trim()
})

const itemClasses = computed(() => {
  const base = 'group'

  const layoutClasses = {
    row: props.wrap ? 'flex-1 min-w-[200px]' : 'flex-shrink-0',
    column: '',
    cards: 'p-4 bg-card border border-border rounded-lg hover:bg-muted/50 transition-colors'
  }

  const dividedClass = props.divided && props.direction === 'column'
    ? 'pb-3 mb-3 border-b border-border last:border-0 last:pb-0 last:mb-0'
    : ''

  const hoverClass = props.direction === 'cards' || props.divided
    ? 'cursor-pointer'
    : ''

  return `${base} ${layoutClasses[props.direction]} ${dividedClass} ${hoverClass}`.trim()
})

const termClasses = computed(() => {
  const base = 'font-medium text-foreground mb-1'

  const alignClasses = {
    start: 'text-left',
    center: 'text-center',
    end: 'text-right'
  }

  const widthClass = props.direction === 'row' ? `min-w-[${props.minTermWidth}]` : ''

  const highlightedClass = 'text-primary font-semibold'

  const conditionalClasses = [
    alignClasses[props.align],
    widthClass,
    props.direction === 'row' ? 'mb-0 mr-3 flex-shrink-0' : '',
    props.direction === 'cards' ? 'text-lg' : ''
  ].filter(Boolean)

  return `${base} ${conditionalClasses.join(' ')} ${highlightedClass}`.trim()
})

const descriptionClasses = computed(() => {
  const base = 'text-muted-foreground'

  const truncateClass = props.truncate ? 'truncate' : ''

  const layoutClasses = {
    row: 'flex-1 min-w-0',
    column: '',
    cards: 'mt-1'
  }

  const conditionalClasses = [
    truncateClass,
    layoutClasses[props.direction]
  ].filter(Boolean)

  return `${base} ${conditionalClasses.join(' ')}`.trim()
})

const detailedClasses = computed(() => {
  const base = 'text-sm text-muted-foreground/80 mt-1'

  const truncateClass = props.truncate ? 'truncate' : ''

  return `${base} ${truncateClass}`.trim()
})

// Event handlers
const handleItemClick = (item: DescriptionListItem, index: number, event: Event) => {
  emit('item-click', item, index, event)
}

const handleTermClick = (item: DescriptionListItem, index: number, event: Event) => {
  emit('term-click', item, index, event)
}

const handleDescriptionClick = (item: DescriptionListItem, index: number, event: Event) => {
  emit('description-click', item, index, event)
}

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'list',
  ariaLabel: props.ariaLabel
})

// Generate ID if not provided
const listId = computed(() => props.id || generateId('description-list'))
</script>

<template>
  <div :id="listId" :class="containerClasses" v-bind="$attrs">
    <!-- Column layout -->
    <template v-if="direction === 'column'">
      <div
        v-for="(item, index) in items"
        :key="index"
        :class="itemClasses"
        role="listitem"
        @click="handleItemClick(item, index, $event)"
      >
        <!-- Term -->
        <dt :class="termClasses" @click="handleTermClick(item, index, $event)">
          <slot :name="`term-${index}`" :item="item" :index="index">
            <span v-if="item.termSlot">
              <component :is="item.termSlot" />
            </span>
            <span v-else>{{ item.term }}</span>
          </slot>
        </dt>

        <!-- Description -->
        <dd :class="descriptionClasses" @click="handleDescriptionClick(item, index, $event)">
          <slot :name="`description-${index}`" :item="item" :index="index">
            <span v-if="item.descriptionSlot">
              <component :is="item.descriptionSlot" />
            </span>
            <span v-else>{{ item.description }}</span>
          </slot>

          <!-- Detailed description -->
          <div v-if="item.detailed" :class="detailedClasses">
            {{ item.detailed }}
          </div>
        </dd>
      </div>
    </template>

    <!-- Row layout -->
    <template v-else-if="direction === 'row'">
      <div
        v-for="(item, index) in items"
        :key="index"
        :class="itemClasses"
        role="listitem"
        @click="handleItemClick(item, index, $event)"
      >
        <div class="flex items-start">
          <!-- Term -->
          <dt :class="termClasses" @click="handleTermClick(item, index, $event)">
            <slot :name="`term-${index}`" :item="item" :index="index">
              <span v-if="item.termSlot">
                <component :is="item.termSlot" />
              </span>
              <span v-else>{{ item.term }}</span>
            </slot>
          </dt>

          <!-- Description -->
          <dd :class="descriptionClasses" @click="handleDescriptionClick(item, index, $event)">
            <slot :name="`description-${index}`" :item="item" :index="index">
              <span v-if="item.descriptionSlot">
                <component :is="item.descriptionSlot" />
              </span>
              <span v-else>{{ item.description }}</span>
            </slot>

            <!-- Detailed description -->
            <div v-if="item.detailed" :class="detailedClasses">
              {{ item.detailed }}
            </div>
          </dd>
        </div>
      </div>
    </template>

    <!-- Cards layout -->
    <template v-else-if="direction === 'cards'">
      <div
        v-for="(item, index) in items"
        :key="index"
        :class="itemClasses"
        role="listitem"
        @click="handleItemClick(item, index, $event)"
      >
        <!-- Term -->
        <dt :class="termClasses" @click="handleTermClick(item, index, $event)">
          <slot :name="`term-${index}`" :item="item" :index="index">
            <span v-if="item.termSlot">
              <component :is="item.termSlot" />
            </span>
            <span v-else>{{ item.term }}</span>
          </slot>
        </dt>

        <!-- Description -->
        <dd :class="descriptionClasses" @click="handleDescriptionClick(item, index, $event)">
          <slot :name="`description-${index}`" :item="item" :index="index">
            <span v-if="item.descriptionSlot">
              <component :is="item.descriptionSlot" />
            </span>
            <span v-else>{{ item.description }}</span>
          </slot>

          <!-- Detailed description -->
          <div v-if="item.detailed" :class="detailedClasses">
            {{ item.detailed }}
          </div>
        </dd>
      </div>
    </template>
  </div>
</template>

<style scoped>
/* Custom scrollbar for horizontal layout */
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

  .border-border {
    border-color: currentColor !important;
    opacity: 0.2;
  }

  .bg-card {
    background-color: transparent !important;
    border: 1px solid currentColor !important;
    opacity: 0.3;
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

  .group:hover .text-muted-foreground {
    color: hsl(var(--foreground)) !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-colors {
    transition: none !important;
  }
}

/* RTL support */
[dir="rtl"] .text-left {
  text-align: right;
}

[dir="rtl"] .text-right {
  text-align: left;
}

[dir="rtl"] .mr-3 {
  margin-right: 0;
  margin-left: 0.75rem;
}

[dir="rtl"] .flex-row {
  flex-direction: row;
}

[dir="rtl"] .flex-row-reverse {
  flex-direction: row-reverse;
}
</style>
