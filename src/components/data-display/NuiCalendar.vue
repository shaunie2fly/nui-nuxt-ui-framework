<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface CalendarEvent {
  /** Event id */
  id: string | number
  /** Event title */
  title: string
  /** Event start date */
  start: Date
  /** Event end date */
  end?: Date
  /** Event description */
  description?: string
  /** Event color */
  color?: string
  /** Whether event is all day */
  allDay?: boolean
  /** Custom event slot content */
  eventSlot?: any
}

export interface CalendarProps extends BaseComponentProps {
  /** Current date to display */
  modelValue?: Date
  /** Events to display */
  events?: CalendarEvent[]
  /** Calendar view type */
  view?: 'month' | 'week' | 'day'
  /** Whether to show week numbers */
  showWeekNumbers?: boolean
  /** Whether to show today */
  showToday?: boolean
  /** Whether to show navigation */
  showNavigation?: boolean
  /** Whether to show events */
  showEvents?: boolean
  /** First day of week (0 = Sunday, 1 = Monday, etc.) */
  firstDayOfWeek?: number
  /** Whether to allow date selection */
  selectable?: boolean
  /** Whether to allow date range selection */
  rangeSelect?: boolean
  /** Whether to highlight today */
  highlightToday?: boolean
  /** Whether to highlight weekends */
  highlightWeekends?: boolean
  /** Whether to highlight selected dates */
  highlightSelected?: boolean
  /** Minimum selectable date */
  minDate?: Date
  /** Maximum selectable date */
  maxDate?: Date
  /** Disabled dates */
  disabledDates?: Date[]
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
  /** Calendar variant */
  variant?: 'default' | 'minimal' | 'card'
  /** Whether to show month/year dropdowns */
  showDropdowns?: boolean
  /** Whether to show time grid */
  showTimeGrid?: boolean
  /** Time slot duration (in minutes) */
  timeSlotDuration?: number
  /** Accessible label */
  ariaLabel?: string
}

const props = withDefaults(defineProps<CalendarProps>(), {
  modelValue: () => new Date(),
  events: () => [],
  view: 'month',
  showWeekNumbers: false,
  showToday: true,
  showNavigation: true,
  showEvents: true,
  firstDayOfWeek: 0,
  selectable: false,
  rangeSelect: false,
  highlightToday: true,
  highlightWeekends: true,
  highlightSelected: true,
  disabledDates: () => [],
  size: 'md',
  variant: 'default',
  showDropdowns: false,
  showTimeGrid: false,
  timeSlotDuration: 30,
  ariaLabel: 'Calendar'
})

const emit = defineEmits<{
  'update:modelValue': [date: Date]
  'date-select': [date: Date, event: Event]
  'date-range-select': [start: Date, end: Date, event: Event]
  'event-click': [event: CalendarEvent, date: Date, event: Event]
  'month-change': [date: Date]
  'view-change': [view: 'month' | 'week' | 'day']
}>()

// Reactive state
const currentDate = ref(new Date(props.modelValue))
const selectedDate = ref<Date | null>(props.selectable ? new Date(props.modelValue) : null)
const selectedRange = ref<{ start: Date | null; end: Date | null }>({
  start: null,
  end: null
})
const isSelectingRange = ref(false)

// Component variants
const variants = [
  createVariant(
    'default',
    'Default calendar style with full features',
    'bg-card border border-border rounded-lg shadow-sm'
  ),
  createVariant(
    'minimal',
    'Minimal calendar style without borders',
    'bg-transparent'
  ),
  createVariant(
    'card',
    'Card-style calendar with enhanced styling',
    'bg-card border border-border rounded-xl shadow-lg'
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    sm: 'text-sm p-2',
    md: 'text-base p-4',
    lg: 'text-lg p-6'
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed properties
const calendarClasses = computed(() => {
  const base = classes.value
  const sizeClass = sizeClasses[props.size]

  return `${base} ${sizeClass}`.trim()
})

const headerClasses = computed(() => {
  const base = 'flex items-center justify-between mb-4'

  return base
})

const navigationClasses = computed(() => {
  const base = 'flex items-center gap-2'

  return base
})

const navButtonClasses = computed(() => {
  const base = 'p-2 rounded-lg hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-primary'

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const monthYearClasses = computed(() => {
  const base = 'font-semibold text-foreground'

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const weekHeaderClasses = computed(() => {
  const base = 'grid grid-cols-7 gap-1 mb-2'

  return base
})

const weekDayClasses = computed(() => {
  const base = 'text-center font-medium text-muted-foreground'

  const sizeClasses = {
    sm: 'text-xs py-1',
    md: 'text-sm py-2',
    lg: 'text-base py-3'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const weekNumberClasses = computed(() => {
  const base = 'text-center text-muted-foreground text-xs'

  return base
})

const gridClasses = computed(() => {
  const base = 'grid grid-cols-7 gap-1'

  return base
})

const dayClasses = computed((date: Date) => {
  const base = 'relative p-1 text-center rounded-lg transition-colors cursor-pointer'

  const sizeClasses = {
    sm: 'text-xs min-h-[2rem]',
    md: 'text-sm min-h-[2.5rem]',
    lg: 'text-base min-h-[3rem]'
  }

  const isToday = isDateToday(date)
  const isWeekend = isDateWeekend(date)
  const isSelected = isSelectedDate(date)
  const isInRange = isDateInRange(date)
  const isDisabled = isDateDisabled(date)
  const isOtherMonth = isDateOtherMonth(date)

  const conditionalClasses = [
    isToday && props.highlightToday ? 'bg-primary/10 text-primary font-semibold' : '',
    isWeekend && props.highlightWeekends ? 'text-muted-foreground/60' : '',
    isSelected && props.highlightSelected ? 'bg-primary text-primary-foreground' : '',
    isInRange ? 'bg-primary/20' : '',
    isDisabled ? 'opacity-40 cursor-not-allowed' : '',
    isOtherMonth ? 'text-muted-foreground/40' : '',
    !isDisabled && !isSelected ? 'hover:bg-muted' : ''
  ].filter(Boolean)

  return `${base} ${sizeClasses[props.size]} ${conditionalClasses.join(' ')}`.trim()
})

const eventClasses = computed(() => {
  const base = 'absolute left-0 right-0 bottom-0 text-xs truncate px-1'

  return base
})

const eventDotClasses = computed((color?: string) => {
  const base = 'inline-block w-1.5 h-1.5 rounded-full mr-1'

  const colorClass = color ? `bg-[${color}]` : 'bg-primary'

  return `${base} ${colorClass}`.trim()
})

// Date utilities
const getDaysInMonth = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}

const getFirstDayOfMonth = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
}

const getDaysInMonthArray = (date: Date) => {
  const days = []
  const firstDay = getFirstDayOfMonth(date)
  const daysInMonth = getDaysInMonth(date)
  const startDay = props.firstDayOfWeek || 0

  // Adjust for first day of week
  const adjustedFirstDay = (firstDay - startDay + 7) % 7

  // Add leading empty days
  for (let i = 0; i < adjustedFirstDay; i++) {
    const prevDate = new Date(date.getFullYear(), date.getMonth(), -adjustedFirstDay + i + 1)
    days.push(prevDate)
  }

  // Add days of month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(date.getFullYear(), date.getMonth(), i))
  }

  // Add trailing empty days
  const totalCells = 42 // 6 rows × 7 days
  const remainingCells = totalCells - days.length
  for (let i = 1; i <= remainingCells; i++) {
    const nextDate = new Date(date.getFullYear(), date.getMonth() + 1, i)
    days.push(nextDate)
  }

  return days
}

const getWeekDays = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const startDay = props.firstDayOfWeek || 0
  return [...days.slice(startDay), ...days.slice(0, startDay)]
}

const getWeekNumber = (date: Date) => {
  const startOfYear = new Date(date.getFullYear(), 0, 1)
  const pastDaysOfYear = (date.getTime() - startOfYear.getTime()) / 86400000
  return Math.ceil((pastDaysOfYear + startOfYear.getDay() + 1) / 7)
}

const getEventsForDate = (date: Date) => {
  return props.events.filter(event => {
    const eventDate = new Date(event.start)
    return eventDate.toDateString() === date.toDateString()
  })
}

// Date check functions
const isDateToday = (date: Date) => {
  const today = new Date()
  return date.toDateString() === today.toDateString()
}

const isDateWeekend = (date: Date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}

const isSelectedDate = (date: Date) => {
  if (!selectedDate.value) return false
  return date.toDateString() === selectedDate.value.toDateString()
}

const isDateInRange = (date: Date) => {
  if (!selectedRange.value.start || !selectedRange.value.end) return false

  const dateStr = date.toDateString()
  const startStr = selectedRange.value.start.toDateString()
  const endStr = selectedRange.value.end.toDateString()

  return dateStr >= startStr && dateStr <= endStr
}

const isDateDisabled = (date: Date) => {
  if (props.minDate && date < props.minDate) return true
  if (props.maxDate && date > props.maxDate) return true
  return props.disabledDates.some(disabledDate =>
    disabledDate.toDateString() === date.toDateString()
  )
}

const isDateOtherMonth = (date: Date) => {
  return date.getMonth() !== currentDate.value.getMonth()
}

// Navigation methods
const previousMonth = () => {
  const newDate = new Date(currentDate.value)
  newDate.setMonth(newDate.getMonth() - 1)
  currentDate.value = newDate
  emit('month-change', newDate)
}

const nextMonth = () => {
  const newDate = new Date(currentDate.value)
  newDate.setMonth(newDate.getMonth() + 1)
  currentDate.value = newDate
  emit('month-change', newDate)
}

const goToToday = () => {
  const today = new Date()
  currentDate.value = today
  emit('month-change', today)
}

// Selection methods
const handleDateClick = (date: Date, event: Event) => {
  if (isDateDisabled(date)) return

  if (props.rangeSelect) {
    if (!isSelectingRange.value || !selectedRange.value.start) {
      selectedRange.value = { start: date, end: date }
      isSelectingRange.value = true
    } else {
      selectedRange.value.end = date
      isSelectingRange.value = false
      emit('date-range-select', selectedRange.value.start, selectedRange.value.end, event)
    }
  } else if (props.selectable) {
    selectedDate.value = date
    emit('update:modelValue', date)
    emit('date-select', date, event)
  }
}

const handleEventClick = (event: CalendarEvent, date: Date, clickEvent: Event) => {
  emit('event-click', event, date, clickEvent)
  clickEvent.stopPropagation()
}

const changeView = (view: 'month' | 'week' | 'day') => {
  emit('view-change', view)
}

// Watch for modelValue changes
watch(() => props.modelValue, (newDate) => {
  currentDate.value = new Date(newDate)
  if (props.selectable) {
    selectedDate.value = new Date(newDate)
  }
})

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'grid',
  ariaLabel: props.ariaLabel
})

// Generate ID if not provided
const calendarId = computed(() => props.id || generateId('calendar'))
</script>

<template>
  <div :id="calendarId" :class="calendarClasses" v-bind="$attrs">
    <!-- Header -->
    <div v-if="showNavigation" :class="headerClasses">
      <!-- Navigation buttons -->
      <div :class="navigationClasses">
        <button
          :class="navButtonClasses"
          :aria-label="`Previous month, ${new Date(currentDate.getFullYear(), currentDate.getMonth() - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`"
          @click="previousMonth"
        >
          ‹
        </button>

        <div :class="monthYearClasses">
          {{ currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) }}
        </div>

        <button
          :class="navButtonClasses"
          :aria-label="`Next month, ${new Date(currentDate.getFullYear(), currentDate.getMonth() + 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`"
          @click="nextMonth"
        >
          ›
        </button>
      </div>

      <!-- View selector -->
      <div v-if="showDropdowns" :class="navigationClasses">
        <select
          :value="view"
          class="px-3 py-1 border border-border rounded-lg bg-background text-foreground"
          @change="changeView($event.target.value as 'month' | 'week' | 'day')"
        >
          <option value="month">Month</option>
          <option value="week">Week</option>
          <option value="day">Day</option>
        </select>
      </div>

      <!-- Today button -->
      <button
        v-if="showToday"
        :class="navButtonClasses"
        aria-label="Go to today"
        @click="goToToday"
      >
        Today
      </button>
    </div>

    <!-- Week headers -->
    <div :class="weekHeaderClasses">
      <div v-if="showWeekNumbers" :class="weekNumberClasses">Wk</div>
      <div
        v-for="day in getWeekDays()"
        :key="day"
        :class="weekDayClasses"
      >
        {{ day }}
      </div>
    </div>

    <!-- Calendar grid -->
    <div :class="gridClasses" role="grid">
      <template v-for="(date, index) in getDaysInMonthArray(currentDate)" :key="index">
        <!-- Week number -->
        <div
          v-if="showWeekNumbers && index % 7 === 0"
          :class="weekNumberClasses"
        >
          {{ getWeekNumber(date) }}
        </div>

        <!-- Day cell -->
        <div
          :class="dayClasses(date)"
          :aria-selected="isSelectedDate(date)"
          :aria-disabled="isDateDisabled(date)"
          :tabindex="selectable && !isDateDisabled(date) ? 0 : -1"
          role="gridcell"
          @click="handleDateClick(date, $event)"
        >
          <!-- Day number -->
          <div class="font-medium">
            {{ date.getDate() }}
          </div>

          <!-- Events -->
          <div v-if="showEvents && getEventsForDate(date).length > 0" :class="eventClasses">
            <template v-for="event in getEventsForDate(date).slice(0, 3)" :key="event.id">
              <div
                v-if="event.eventSlot"
                @click="handleEventClick(event, date, $event)"
              >
                <component :is="event.eventSlot" />
              </div>
              <div
                v-else
                class="flex items-center truncate"
                @click="handleEventClick(event, date, $event)"
              >
                <span :class="eventDotClasses(event.color)"></span>
                <span class="truncate">{{ event.title }}</span>
              </div>
            </template>
            <div v-if="getEventsForDate(date).length > 3" class="text-xs text-muted-foreground">
              +{{ getEventsForDate(date).length - 3 }} more
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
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

  .hover\:bg-muted:hover {
    background-color: transparent !important;
  }

  .shadow-sm,
  .shadow-lg {
    box-shadow: none !important;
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

  .bg-primary\/10 {
    background-color: hsl(var(--primary) / 0.3) !important;
  }

  .bg-primary\/20 {
    background-color: hsl(var(--primary) / 0.5) !important;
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

[dir="rtl"] .gap-1,
[dir="rtl"] .gap-2,
[dir="rtl"] .gap-3,
[dir="rtl"] .gap-4 {
  gap: inherit;
}

[dir="rtl"] .text-left {
  text-align: right;
}

[dir="rtl"] .text-right {
  text-align: left;
}

[dir="rtl"] .mr-1 {
  margin-right: 0;
  margin-left: 0.25rem;
}

[dir="rtl"] .grid-cols-7 {
  direction: rtl;
}

/* Focus styles for better keyboard navigation */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Loading state */
.loading {
  opacity: 0.6;
  pointer-events: none;
}
</style>
