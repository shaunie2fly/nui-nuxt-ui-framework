<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface TimelineEvent {
  /** Event id */
  id: string | number
  /** Event title */
  title: string
  /** Event description */
  description?: string
  /** Event date/time */
  date: Date | string
  /** Event category or type */
  category?: string
  /** Event status */
  status?: 'completed' | 'in-progress' | 'pending' | 'error' | 'warning' | 'info'
  /** Event icon */
  icon?: string
  /** Event color */
  color?: string
  /** Whether event is highlighted */
  highlighted?: boolean
  /** Custom event slot content */
  eventSlot?: any
  /** Custom title slot content */
  titleSlot?: any
  /** Custom description slot content */
  descriptionSlot?: any
  /** Custom meta slot content */
  metaSlot?: any
  /** Additional metadata */
  metadata?: Record<string, any>
  /** Sub-events */
  subEvents?: TimelineEvent[]
}

export interface TimelineProps extends BaseComponentProps {
  /** Timeline events */
  events: TimelineEvent[]
  /** Timeline direction */
  direction?: 'vertical' | 'horizontal'
  /** Timeline alignment */
  align?: 'left' | 'center' | 'right'
  /** Timeline variant */
  variant?: 'default' | 'alternate' | 'compact' | 'detailed'
  /** Whether to show dates */
  showDates?: boolean
  /** Whether to show time */
  showTime?: boolean
  /** Whether to show icons */
  showIcons?: boolean
  /** Whether to show connections */
  showConnections?: boolean
  /** Whether to show categories */
  showCategories?: boolean
  /** Whether to show status */
  showStatus?: boolean
  /** Timeline size */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Event spacing */
  spacing?: 'sm' | 'md' | 'lg' | 'xl'
  /** Whether to animate events */
  animated?: boolean
  /** Whether events are clickable */
  clickable?: boolean
  /** Whether to show loading state */
  loading?: boolean
  /** Maximum events to show */
  maxEvents?: number
  /** Whether to sort events by date */
  sortByDate?: boolean
  /** Date format */
  dateFormat?: string
  /** Time format */
  timeFormat?: '12h' | '24h'
  /** Whether to group events by date */
  groupByDate?: boolean
  /** Whether to show empty state */
  showEmptyState?: boolean
  /** Empty state message */
  emptyMessage?: string
  /** Accessible label */
  ariaLabel?: string
}

const props = withDefaults(defineProps<TimelineProps>(), {
  direction: 'vertical',
  align: 'left',
  variant: 'default',
  showDates: true,
  showTime: false,
  showIcons: true,
  showConnections: true,
  showCategories: false,
  showStatus: true,
  size: 'md',
  spacing: 'md',
  animated: false,
  clickable: true,
  loading: false,
  sortByDate: true,
  dateFormat: 'MMM DD, YYYY',
  timeFormat: '12h',
  groupByDate: false,
  showEmptyState: true,
  emptyMessage: 'No events to display',
  ariaLabel: 'Timeline'
})

const emit = defineEmits<{
  'event-click': [event: TimelineEvent, index: number, clickEvent: Event]
  'event-hover': [event: TimelineEvent, index: number, hoverEvent: Event]
  'event-select': [event: TimelineEvent, index: number, selected: boolean]
  'load-more': []
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Default timeline with standard layout',
    ''
  ),
  createVariant(
    'alternate',
    'Alternate timeline with zigzag layout',
    ''
  ),
  createVariant(
    'compact',
    'Compact timeline with reduced spacing',
    ''
  ),
  createVariant(
    'detailed',
    'Detailed timeline with full information',
    ''
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    sm: 'text-sm space-y-2',
    md: 'text-base space-y-4',
    lg: 'text-lg space-y-6',
    xl: 'text-xl space-y-8'
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed properties
const timelineClasses = computed(() => {
  const base = classes.value
  const sizeClass = sizeClasses[props.size]

  const layoutClasses = {
    vertical: 'flex flex-col',
    horizontal: 'flex flex-row overflow-x-auto'
  }

  const alignmentClasses = {
    left: 'items-start',
    center: 'items-center',
    right: 'items-end'
  }

  return `${base} ${layoutClasses[props.direction]} ${alignmentClasses[props.align]} ${sizeClass}`.trim()
})

const timelineLineClasses = computed(() => {
  const base = props.showConnections ? 'absolute' : 'hidden'

  const directionClasses = {
    vertical: 'left-6 top-0 bottom-0 w-0.5',
    horizontal: 'top-6 left-0 right-0 h-0.5'
  }

  const colorClass = 'bg-border'

  return `${base} ${directionClasses[props.direction]} ${colorClass}`.trim()
})

const eventClasses = computed((event: TimelineEvent, index: number) => {
  const base = 'relative flex group'

  const layoutClasses = {
    vertical: 'flex-row items-start',
    horizontal: 'flex-col items-center min-w-[200px]'
  }

  const spacingClasses = {
    sm: props.direction === 'vertical' ? 'pb-2' : 'pr-2',
    md: props.direction === 'vertical' ? 'pb-4' : 'pr-4',
    lg: props.direction === 'vertical' ? 'pb-6' : 'pr-6',
    xl: props.direction === 'vertical' ? 'pb-8' : 'pr-8'
  }

  const variantClasses = {
    default: '',
    alternate: index % 2 === 0 ? 'flex-row' : 'flex-row-reverse',
    compact: 'items-center',
    detailed: 'items-start'
  }

  const clickableClass = props.clickable ? 'cursor-pointer hover:bg-muted/50 rounded-lg p-2 -m-2' : ''
  const animatedClass = props.animated ? 'transition-all duration-300 hover:scale-105' : ''
  const highlightedClass = event.highlighted ? 'bg-primary/10 border border-primary/20 rounded-lg p-3' : ''

  return `${base} ${layoutClasses[props.direction]} ${spacingClasses[props.spacing]} ${variantClasses[props.variant]} ${clickableClass} ${animatedClass} ${highlightedClass}`.trim()
})

const eventDotClasses = computed((event: TimelineEvent) => {
  const base = 'flex-shrink-0 rounded-full border-2 border-background z-10'

  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6'
  }

  const statusClasses = {
    completed: 'bg-green-500',
    'in-progress': 'bg-blue-500',
    pending: 'bg-yellow-500',
    error: 'bg-red-500',
    warning: 'bg-orange-500',
    info: 'bg-gray-500'
  }

  const colorClass = event.color ? `bg-[${event.color}]` : statusClasses[event.status || 'info']

  return `${base} ${sizeClasses[props.size]} ${colorClass}`.trim()
})

const eventContentClasses = computed(() => {
  const base = 'flex-1 min-w-0'

  const layoutClasses = {
    vertical: 'ml-4',
    horizontal: 'mt-4 text-center'
  }

  return `${base} ${layoutClasses[props.direction]}`.trim()
})

const eventTitleClasses = computed(() => {
  const base = 'font-semibold text-foreground mb-1'

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const eventDescriptionClasses = computed(() => {
  const base = 'text-muted-foreground'

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const eventMetaClasses = computed(() => {
  const base = 'flex items-center gap-2 text-xs text-muted-foreground mt-2'

  return base
})

const eventDateClasses = computed(() => {
  const base = 'text-muted-foreground'

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-xs',
    lg: 'text-sm',
    xl: 'text-sm'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const eventCategoryClasses = computed((category?: string) => {
  const base = 'px-2 py-1 rounded-full text-xs font-medium'

  // Generate color from category string
  const colors = [
    'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
  ]

  const colorIndex = category ? category.charCodeAt(0) % colors.length : 0
  const colorClass = colors[colorIndex]

  return `${base} ${colorClass}`.trim()
})

const eventStatusClasses = computed((status?: string) => {
  const base = 'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium'

  const statusClasses = {
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    warning: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    info: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
  }

  return `${base} ${statusClasses[status || 'info']}`.trim()
})

// Sort events by date
const sortedEvents = computed(() => {
  if (!props.sortByDate) return props.events

  return [...props.events].sort((a, b) => {
    const dateA = new Date(a.date)
    const dateB = new Date(b.date)
    return dateA.getTime() - dateB.getTime()
  })
})

// Group events by date
const groupedEvents = computed(() => {
  if (!props.groupByDate) {
    return [{ date: '', events: sortedEvents.value }]
  }

  const groups: Record<string, TimelineEvent[]> = {}

  sortedEvents.value.forEach(event => {
    const dateKey = new Date(event.date).toDateString()
    if (!groups[dateKey]) {
      groups[dateKey] = []
    }
    groups[dateKey].push(event)
  })

  return Object.entries(groups).map(([date, events]) => ({
    date,
    events
  }))
})

// Limit events
const displayEvents = computed(() => {
  const events = sortedEvents.value
  if (props.maxEvents && props.maxEvents > 0) {
    return events.slice(0, props.maxEvents)
  }
  return events
})

// Format date
const formatDate = (date: Date | string) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Format time
const formatTime = (date: Date | string) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleTimeString('en-US', {
    hour: props.timeFormat === '12h' ? 'numeric' : '2-digit',
    minute: '2-digit',
    hour12: props.timeFormat === '12h'
  })
}

// Event handlers
const handleEventClick = (event: TimelineEvent, index: number, clickEvent: Event) => {
  if (!props.clickable) return
  emit('event-click', event, index, clickEvent)
}

const handleEventHover = (event: TimelineEvent, index: number, hoverEvent: Event) => {
  emit('event-hover', event, index, hoverEvent)
}

const handleEventSelect = (event: TimelineEvent, index: number, selected: boolean) => {
  emit('event-select', event, index, selected)
}

const handleLoadMore = () => {
  emit('load-more')
}

// Check if more events available
const hasMoreEvents = computed(() => {
  return props.maxEvents && props.maxEvents > 0 && props.events.length > props.maxEvents
})

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'list',
  ariaLabel: props.ariaLabel
})

// Generate ID if not provided
const timelineId = computed(() => props.id || generateId('timeline'))
</script>

<template>
  <div :id="timelineId" :class="timelineClasses" v-bind="$attrs">
    <!-- Timeline line -->
    <div :class="timelineLineClasses"></div>

    <!-- Empty state -->
    <div v-if="displayEvents.length === 0 && showEmptyState" class="text-center py-8">
      <div class="text-muted-foreground">{{ emptyMessage }}</div>
    </div>

    <!-- Events -->
    <template v-else>
      <template v-if="groupByDate">
        <!-- Grouped events by date -->
        <div v-for="(group, groupIndex) in groupedEvents" :key="group.date" class="mb-6">
          <!-- Date header -->
          <div v-if="group.date" class="text-sm font-medium text-muted-foreground mb-3">
            {{ formatDate(group.date) }}
          </div>

          <!-- Events in group -->
          <div
            v-for="(event, eventIndex) in group.events"
            :key="event.id"
            :class="eventClasses(event, eventIndex)"
            role="listitem"
            @click="handleEventClick(event, eventIndex, $event)"
            @mouseenter="handleEventHover(event, eventIndex, $event)"
          >
            <!-- Event dot -->
            <div v-if="showIcons" :class="eventDotClasses(event)">
              <div v-if="event.icon" class="text-white text-xs flex items-center justify-center w-full h-full">
                {{ event.icon }}
              </div>
            </div>

            <!-- Event content -->
            <div :class="eventContentClasses">
              <!-- Event title -->
              <div :class="eventTitleClasses">
                <slot :name="`title-${eventIndex}`" :event="event" :index="eventIndex">
                  <span v-if="event.titleSlot">
                    <component :is="event.titleSlot" />
                  </span>
                  <span v-else>{{ event.title }}</span>
                </slot>
              </div>

              <!-- Event description -->
              <div v-if="event.description" :class="eventDescriptionClasses">
                <slot :name="`description-${eventIndex}`" :event="event" :index="eventIndex">
                  <span v-if="event.descriptionSlot">
                    <component :is="event.descriptionSlot" />
                  </span>
                  <span v-else>{{ event.description }}</span>
                </slot>
              </div>

              <!-- Event metadata -->
              <div :class="eventMetaClasses">
                <!-- Date -->
                <div v-if="showDates" :class="eventDateClasses">
                  {{ formatDate(event.date) }}
                  <span v-if="showTime">at {{ formatTime(event.date) }}</span>
                </div>

                <!-- Category -->
                <div v-if="showCategories && event.category" :class="eventCategoryClasses(event.category)">
                  {{ event.category }}
                </div>

                <!-- Status -->
                <div v-if="showStatus && event.status" :class="eventStatusClasses(event.status)">
                  {{ event.status.replace('-', ' ') }}
                </div>

                <!-- Custom meta slot -->
                <slot :name="`meta-${eventIndex}`" :event="event" :index="eventIndex">
                  <span v-if="event.metaSlot">
                    <component :is="event.metaSlot" />
                  </span>
                </slot>
              </div>

              <!-- Custom event slot -->
              <slot :name="`event-${eventIndex}`" :event="event" :index="eventIndex">
                <span v-if="event.eventSlot">
                  <component :is="event.eventSlot" />
                </span>
              </slot>

              <!-- Sub-events -->
              <div v-if="event.subEvents && event.subEvents.length > 0" class="mt-3 ml-4 border-l-2 border-border">
                <div
                  v-for="(subEvent, subIndex) in event.subEvents"
                  :key="subEvent.id"
                  class="mb-2 pl-4"
                >
                  <div class="font-medium text-sm">{{ subEvent.title }}</div>
                  <div v-if="subEvent.description" class="text-xs text-muted-foreground">
                    {{ subEvent.description }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <template v-else>
        <!-- Regular events -->
        <div
          v-for="(event, index) in displayEvents"
          :key="event.id"
          :class="eventClasses(event, index)"
          role="listitem"
          @click="handleEventClick(event, index, $event)"
          @mouseenter="handleEventHover(event, index, $event)"
        >
          <!-- Event dot -->
          <div v-if="showIcons" :class="eventDotClasses(event)">
            <div v-if="event.icon" class="text-white text-xs flex items-center justify-center w-full h-full">
              {{ event.icon }}
            </div>
          </div>

          <!-- Event content -->
          <div :class="eventContentClasses">
            <!-- Event title -->
            <div :class="eventTitleClasses">
              <slot :name="`title-${index}`" :event="event" :index="index">
                <span v-if="event.titleSlot">
                  <component :is="event.titleSlot" />
                </span>
                <span v-else>{{ event.title }}</span>
              </slot>
            </div>

            <!-- Event description -->
            <div v-if="event.description" :class="eventDescriptionClasses">
              <slot :name="`description-${index}`" :event="event" :index="index">
                <span v-if="event.descriptionSlot">
                  <component :is="event.descriptionSlot" />
                </span>
                <span v-else>{{ event.description }}</span>
              </slot>
            </div>

            <!-- Event metadata -->
            <div :class="eventMetaClasses">
              <!-- Date -->
              <div v-if="showDates" :class="eventDateClasses">
                {{ formatDate(event.date) }}
                <span v-if="showTime">at {{ formatTime(event.date) }}</span>
              </div>

              <!-- Category -->
              <div v-if="showCategories && event.category" :class="eventCategoryClasses(event.category)">
                {{ event.category }}
              </div>

              <!-- Status -->
              <div v-if="showStatus && event.status" :class="eventStatusClasses(event.status)">
                {{ event.status.replace('-', ' ') }}
              </div>

              <!-- Custom meta slot -->
              <slot :name="`meta-${index}`" :event="event" :index="index">
                <span v-if="event.metaSlot">
                  <component :is="event.metaSlot" />
                </span>
              </slot>
            </div>

            <!-- Custom event slot -->
            <slot :name="`event-${index}`" :event="event" :index="index">
              <span v-if="event.eventSlot">
                <component :is="event.eventSlot" />
              </span>
            </slot>

            <!-- Sub-events -->
            <div v-if="event.subEvents && event.subEvents.length > 0" class="mt-3 ml-4 border-l-2 border-border">
              <div
                v-for="(subEvent, subIndex) in event.subEvents"
                :key="subEvent.id"
                class="mb-2 pl-4"
              >
                <div class="font-medium text-sm">{{ subEvent.title }}</div>
                <div v-if="subEvent.description" class="text-xs text-muted-foreground">
                  {{ subEvent.description }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- Load more button -->
      <div v-if="hasMoreEvents" class="text-center mt-4">
        <button
          class="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          @click="handleLoadMore"
        >
          Load More Events
        </button>
      </div>
    </template>
  </div>
</template>

<style scoped>
/* Animation classes */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  from {
    transform: translateX(-20px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}

.animate-slide-in {
  animation: slideIn 0.5s ease-out;
}

/* Hover effects */
.group:hover .event-dot {
  transform: scale(1.2);
  transition: transform 0.2s ease;
}

/* Print styles */
@media print {
  .border-border {
    border-color: currentColor !important;
    opacity: 0.2;
  }

  .hover\:bg-muted\/50:hover {
    background-color: transparent !important;
  }

  .bg-primary\/10 {
    background-color: hsl(var(--primary) / 0.1) !important;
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

  .hover\:bg-muted\/50:hover {
    background-color: hsl(var(--muted) / 0.8) !important;
  }

  .group:hover .event-dot {
    transform: scale(1.5);
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }

  .animate-fade-in,
  .animate-slide-in {
    animation: none !important;
  }

  .hover\:scale-105:hover {
    transform: none !important;
  }
}

/* RTL support */
[dir="rtl"] .flex-row {
  flex-direction: row-reverse;
}

[dir="rtl"] .flex-row-reverse {
  flex-direction: row;
}

[dir="rtl"] .ml-4 {
  margin-left: 0;
  margin-right: 1rem;
}

[dir="rtl"] .mr-4 {
  margin-right: 0;
  margin-left: 1rem;
}

[dir="rtl"] .left-6 {
  left: auto;
  right: 1.5rem;
}

[dir="rtl"] .items-start {
  align-items: flex-end;
}

[dir="rtl"] .items-end {
  align-items: flex-start;
}

/* Loading state */
.loading {
  opacity: 0.6;
  pointer-events: none;
}

/* Focus styles for better keyboard navigation */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .min-w-\[200px\] {
    min-width: 150px;
  }

  .text-xs {
    font-size: 0.75rem;
  }
}

/* Status indicator animations */
.status-indicator {
  position: relative;
  overflow: hidden;
}

.status-indicator::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  transform: translate(-50%, -50%);
  transition: width 0.3s, height 0.3s;
}

.status-indicator:hover::after {
  width: 20px;
  height: 20px;
}
</style>
