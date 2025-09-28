<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface StatsItem {
  /** Main metric value */
  value: string | number
  /** Metric label */
  label: string
  /** Optional description */
  description?: string
  /** Trend information */
  trend?: {
    /** Trend value (positive or negative) */
    value: number
    /** Trend label (e.g., 'vs last month') */
    label: string
    /** Whether trend is positive (good) */
    isPositive: boolean
    /** Trend icon */
    icon?: string
  }
  /** Target/goal information */
  target?: {
    /** Target value */
    value: string | number
    /** Target label */
    label: string
    /** Progress percentage (0-100) */
    progress?: number
  }
  /** Custom value slot content */
  valueSlot?: any
  /** Custom label slot content */
  labelSlot?: any
  /** Custom trend slot content */
  trendSlot?: any
  /** Custom target slot content */
  targetSlot?: any
}

export interface StatsProps extends BaseComponentProps {
  /** Stats items to display */
  items: StatsItem[]
  /** Layout direction */
  direction?: 'row' | 'column'
  /** Grid columns for row layout */
  gridCols?: 1 | 2 | 3 | 4 | 6
  /** Item spacing */
  spacing?: 'sm' | 'md' | 'lg' | 'xl'
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Whether to show borders */
  bordered?: boolean
  /** Whether to show hover effects */
  hoverable?: boolean
  /** Whether to show loading state */
  loading?: boolean
  /** Whether to show trend indicators */
  showTrends?: boolean
  /** Whether to show targets */
  showTargets?: boolean
  /** Whether items should wrap */
  wrap?: boolean
  /** Alignment of items */
  align?: 'start' | 'center' | 'end'
  /** Whether to use cards style */
  cards?: boolean
  /** Responsive breakpoints */
  responsive?: boolean
  /** Accessible label */
  ariaLabel?: string
}

const props = withDefaults(defineProps<StatsProps>(), {
  direction: 'row',
  gridCols: 4,
  spacing: 'md',
  size: 'md',
  bordered: false,
  hoverable: true,
  loading: false,
  showTrends: true,
  showTargets: false,
  wrap: true,
  align: 'start',
  cards: false,
  responsive: true,
  ariaLabel: 'Statistics display'
})

const emit = defineEmits<{
  'item-click': [item: StatsItem, index: number, event: Event]
  'value-click': [item: StatsItem, index: number, event: Event]
  'trend-click': [item: StatsItem, index: number, event: Event]
  'target-click': [item: StatsItem, index: number, event: Event]
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Default stats layout with minimal styling',
    ''
  ),
  createVariant(
    'metric',
    'Metric-focused layout with emphasized values',
    ''
  ),
  createVariant(
    'compact',
    'Compact layout with reduced spacing',
    ''
  ),
  createVariant(
    'detailed',
    'Detailed layout with full information',
    ''
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    sm: 'text-sm space-y-1',
    md: 'text-base space-y-2',
    lg: 'text-lg space-y-3',
    xl: 'text-xl space-y-4'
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
  const sizeClass = sizeClasses[props.size]

  const layoutClasses = {
    row: props.wrap
      ? `grid grid-cols-1 ${props.responsive ? `sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-${props.gridCols}` : ''} gap-${props.spacing === 'sm' ? 2 : props.spacing === 'md' ? 4 : props.spacing === 'lg' ? 6 : 8}`
      : `flex flex-nowrap gap-${props.spacing === 'sm' ? 2 : props.spacing === 'md' ? 4 : props.spacing === 'lg' ? 6 : 8} overflow-x-auto`,
    column: 'flex flex-col space-y-4'
  }

  const alignmentClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end'
  }

  return `${base} ${layoutClasses[props.direction]} ${alignmentClasses[props.align]} ${sizeClass}`.trim()
})

const itemClasses = computed(() => {
  const base = 'group transition-all duration-200'

  const layoutClasses = {
    row: props.wrap ? 'min-w-[200px]' : 'flex-shrink-0',
    column: 'w-full'
  }

  const borderClasses = props.bordered ? 'border border-border rounded-lg' : ''
  const cardClasses = props.cards ? 'bg-card border border-border rounded-lg p-4 shadow-sm' : ''
  const hoverClasses = props.hoverable ? 'hover:bg-muted/50 hover:shadow-md cursor-pointer' : ''
  const paddingClasses = props.cards ? '' : 'p-4'

  return `${base} ${layoutClasses[props.direction]} ${borderClasses} ${cardClasses} ${hoverClasses} ${paddingClasses}`.trim()
})

const valueClasses = computed(() => {
  const sizeClasses = {
    sm: 'text-2xl font-bold',
    md: 'text-3xl font-bold',
    lg: 'text-4xl font-bold',
    xl: 'text-5xl font-bold'
  }

  const colorClasses = 'text-foreground'

  return `${sizeClasses[props.size]} ${colorClasses}`.trim()
})

const labelClasses = computed(() => {
  const base = 'text-muted-foreground'

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const descriptionClasses = computed(() => {
  const base = 'text-muted-foreground/80'

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const trendClasses = computed((isPositive: boolean) => {
  const base = 'flex items-center gap-1 text-sm'

  const colorClasses = isPositive ? 'text-green-600' : 'text-red-600'
  const darkColorClasses = isPositive ? 'dark:text-green-400' : 'dark:text-red-400'

  return `${base} ${colorClasses} ${darkColorClasses}`.trim()
})

const targetClasses = computed(() => {
  const base = 'mt-3 space-y-1'

  return base
})

const progressClasses = computed(() => {
  const base = 'w-full bg-muted rounded-full h-2 overflow-hidden'

  return base
})

const progressFillClasses = computed((progress?: number) => {
  const base = 'h-full bg-primary rounded-full transition-all duration-300'

  const widthClass = progress ? `w-[${progress}%]` : 'w-0'

  return `${base} ${widthClass}`.trim()
})

// Event handlers
const handleItemClick = (item: StatsItem, index: number, event: Event) => {
  emit('item-click', item, index, event)
}

const handleValueClick = (item: StatsItem, index: number, event: Event) => {
  emit('value-click', item, index, event)
  event.stopPropagation()
}

const handleTrendClick = (item: StatsItem, index: number, event: Event) => {
  emit('trend-click', item, index, event)
  event.stopPropagation()
}

const handleTargetClick = (item: StatsItem, index: number, event: Event) => {
  emit('target-click', item, index, event)
  event.stopPropagation()
}

// Format trend value
const formatTrendValue = (value: number) => {
  return value > 0 ? `+${value}%` : `${value}%`
}

// Format progress value
const formatProgressValue = (progress?: number) => {
  return progress ? `${Math.round(progress)}%` : '0%'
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
const statsId = computed(() => props.id || generateId('stats'))
</script>

<template>
  <div :id="statsId" :class="containerClasses" v-bind="$attrs">
    <div
      v-for="(item, index) in items"
      :key="index"
      :class="itemClasses"
      role="listitem"
      @click="handleItemClick(item, index, $event)"
    >
      <!-- Value -->
      <div :class="valueClasses" @click="handleValueClick(item, index, $event)">
        <slot :name="`value-${index}`" :item="item" :index="index">
          <span v-if="item.valueSlot">
            <component :is="item.valueSlot" />
          </span>
          <span v-else>{{ item.value }}</span>
        </slot>
      </div>

      <!-- Label -->
      <div :class="labelClasses">
        <slot :name="`label-${index}`" :item="item" :index="index">
          <span v-if="item.labelSlot">
            <component :is="item.labelSlot" />
          </span>
          <span v-else>{{ item.label }}</span>
        </slot>
      </div>

      <!-- Description -->
      <div v-if="item.description" :class="descriptionClasses">
        {{ item.description }}
      </div>

      <!-- Trend -->
      <div v-if="item.trend && showTrends" :class="trendClasses(item.trend.isPositive)" @click="handleTrendClick(item, index, $event)">
        <slot :name="`trend-${index}`" :item="item" :index="index">
          <span v-if="item.trendSlot">
            <component :is="item.trendSlot" />
          </span>
          <span v-else class="flex items-center gap-1">
            <span v-if="item.trend.icon">{{ item.trend.icon }}</span>
            <span>{{ formatTrendValue(item.trend.value) }}</span>
            <span class="text-muted-foreground">{{ item.trend.label }}</span>
          </span>
        </slot>
      </div>

      <!-- Target -->
      <div v-if="item.target && showTargets" :class="targetClasses" @click="handleTargetClick(item, index, $event)">
        <slot :name="`target-${index}`" :item="item" :index="index">
          <span v-if="item.targetSlot">
            <component :is="item.targetSlot" />
          </span>
          <span v-else class="space-y-2">
            <div class="flex justify-between text-sm">
              <span class="text-muted-foreground">{{ item.target.label }}</span>
              <span class="font-medium">{{ item.target.value }}</span>
            </div>
            <div v-if="item.target.progress !== undefined" :class="progressClasses">
              <div :class="progressFillClasses(item.target.progress)" />
            </div>
            <div class="text-xs text-muted-foreground">
              {{ formatProgressValue(item.target.progress) }}
            </div>
          </span>
        </slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Loading animation */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.loading {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Progress animation */
@keyframes progress {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

.progress-fill {
  animation: progress 1s ease-out;
}

/* Print styles */
@media print {
  .border-border {
    border-color: currentColor !important;
    opacity: 0.2;
  }

  .bg-card {
    background-color: transparent !important;
    border: 1px solid currentColor !important;
  }

  .hover\:bg-muted\/50:hover {
    background-color: transparent !important;
  }

  .shadow-sm {
    box-shadow: none !important;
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
  .transition-all {
    transition: none !important;
  }

  .progress-fill {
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

[dir="rtl"] .items-start {
  align-items: flex-end;
}

[dir="rtl"] .items-end {
  align-items: flex-start;
}

[dir="rtl"] .flex-row {
  flex-direction: row-reverse;
}

[dir="rtl"] .gap-1 {
  gap: 0.25rem;
}

[dir="rtl"] .gap-2 {
  gap: 0.5rem;
}

[dir="rtl"] .gap-3 {
  gap: 0.75rem;
}

[dir="rtl"] .gap-4 {
  gap: 1rem;
}

[dir="rtl"] .gap-6 {
  gap: 1.5rem;
}

[dir="rtl"] .gap-8 {
  gap: 2rem;
}
</style>
