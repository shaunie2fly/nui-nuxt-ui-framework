<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue'
import { TabGroup, TabList, Tab, TabPanels, TabPanel } from '@headlessui/vue'
// import { Icon } from '@iconify/vue'
import { useComponentVariants, createVariant } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { InteractiveComponentProps } from '@/types'

export interface TabItem {
  /** Tab value/identifier */
  value: any
  /** Tab label */
  label: string
  /** Tab content (default fallback) */
  content?: string
  /** Tab icon (Iconify icon name) */
  icon?: string
  /** Tab badge text */
  badge?: string
  /** Tab count number */
  count?: number
  /** Whether tab is disabled */
  disabled?: boolean
  /** Tab group */
  group?: string
  /** Accessible label */
  ariaLabel?: string
  /** Custom panel class */
  panelClass?: string
}

export interface TabsProps extends InteractiveComponentProps {
  /** Tab items */
  tabs?: TabItem[]
  /** Currently selected tab value */
  modelValue?: any
  /** Default selected tab index */
  defaultIndex?: number
  /** Tabs orientation */
  orientation?: 'horizontal' | 'vertical'
  /** Tabs variant */
  variant?: 'line' | 'pills' | 'cards' | 'underline'
  /** Tabs size */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** Whether to use manual tab selection */
  manual?: boolean
  /** Whether to show tab panels */
  showPanels?: boolean
  /** Whether tabs are animated */
  animated?: boolean
  /** Whether tabs are justified */
  justified?: boolean
  /** Whether to stretch tabs to fill container */
  fullWidth?: boolean
  /** Whether to wrap tabs */
  wrap?: boolean
}

const props = withDefaults(defineProps<TabsProps>(), {
  tabs: [],
  defaultIndex: 0,
  orientation: 'horizontal',
  variant: 'line',
  size: 'md',
  manual: false,
  showPanels: true,
  animated: true,
  justified: false,
  fullWidth: false,
  wrap: false
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
  change: [tab: TabItem, index: number]
  'tab-click': [tab: TabItem, index: number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}>()

// Refs
const tabRefs = ref<HTMLElement[]>([])

// Internal state
const internalSelectedIndex = ref(props.defaultIndex)

// Watch for modelValue changes
watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue !== undefined) {
      const index = normalizedTabs.value.findIndex(tab => getTabValue(tab) === newValue)
      if (index !== -1) {
        internalSelectedIndex.value = index
      }
    }
  },
  { immediate: true }
)

// Normalize tabs
const normalizedTabs = computed(() => {
  return props.tabs.map(tab => ({
    ...tab,
    disabled: tab.disabled || false
  }))
})

// Component variants
const variants = [
  createVariant(
    'line',
    'Line tabs with bottom border',
    'w-full'
  ),
  createVariant(
    'pills',
    'Pill-shaped tabs',
    'w-full'
  ),
  createVariant(
    'cards',
    'Card-style tabs',
    'w-full'
  ),
  createVariant(
    'underline',
    'Underline tabs',
    'w-full'
  )
]

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'line'
})

// Computed classes
const tabGroupClasses = computed(() => {
  const base = classes.value
  const customClasses = props.class || ''
  return `${base} ${customClasses}`.trim()
})

const tabListClasses = computed(() => {
  const base = 'flex'
  const orientations = {
    horizontal: 'flex-row space-x-1',
    vertical: 'flex-col space-y-1'
  }
  const orientationClass = orientations[props.orientation]
  const wrapClass = props.wrap ? 'flex-wrap' : ''

  return `${base} ${orientationClass} ${wrapClass}`.trim()
})

const tabsWrapperClasses = computed(() => {
  const base = 'flex items-center'
  const justifyClass = props.justified ? 'justify-between' : ''
  const fullWidthClass = props.fullWidth ? 'flex-1' : ''

  return `${base} ${justifyClass} ${fullWidthClass}`.trim()
})

const tabActionsClasses = computed(() => 'ml-auto flex items-center space-x-2')

const tabPanelsClasses = computed(() => {
  if (!props.showPanels) return 'hidden'

  const base = 'mt-2'
  const animatedClass = props.animated ? 'transition-all duration-200 ease-in-out' : ''

  return `${base} ${animatedClass}`.trim()
})

const tabIconClasses = computed(() => 'flex-shrink-0')

const tabBadgeClasses = computed(() => 'ml-2 flex-shrink-0')

const defaultPanelContentClasses = computed(() => 'p-4')

// Tab utility functions
const getTabKey = (tab: TabItem) => {
  return tab.value || tab.label
}

const getTabValue = (tab: TabItem) => tab.value

const getTabLabel = (tab: TabItem) => tab.label

const getTabPanelId = (tab: TabItem, index: number) => {
  return `tab-panel-${getTabValue(tab)}-${index}`
}

// Tab classes
const getTabClasses = (selected: boolean, disabled: boolean) => {
  const base = 'group inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

  const variants = {
    line: selected
      ? 'bg-background text-foreground border-b-2 border-primary'
      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50',
    pills: selected
      ? 'bg-primary text-primary-foreground shadow-sm'
      : 'text-muted-foreground hover:text-foreground hover:bg-accent',
    cards: selected
      ? 'bg-background text-foreground border border-border shadow-sm'
      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50 border border-transparent',
    underline: selected
      ? 'text-foreground border-b-2 border-primary'
      : 'text-muted-foreground hover:text-foreground hover:border-b-2 hover:border-muted-foreground/30'
  }

  const sizes = {
    xs: 'h-7 px-2 text-xs',
    sm: 'h-8 px-3 text-sm',
    md: 'h-9 px-4 py-2',
    lg: 'h-10 px-6 text-base'
  }

  const variantClass = variants[props.variant]
  const sizeClass = sizes[props.size]
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'

  return `${base} ${variantClass} ${sizeClass} ${disabledClass}`.trim()
}

const getTabIconClasses = (selected: boolean, disabled: boolean) => {
  const base = 'mr-2 h-4 w-4'
  const variants = {
    line: selected ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground',
    pills: selected ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-foreground',
    cards: selected ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground',
    underline: selected ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
  }

  const variantClass = variants[props.variant]
  const disabledClass = disabled ? 'opacity-50' : ''

  return `${base} ${variantClass} ${disabledClass}`.trim()
}

const getTabLabelClasses = (selected: boolean, disabled: boolean) => {
  const base = 'truncate'
  const disabledClass = disabled ? 'opacity-50' : ''

  return `${base} ${disabledClass}`.trim()
}

const getTabBadgeClasses = (selected: boolean, disabled: boolean) => {
  const base = 'inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-medium'
  const variants = {
    line: selected
      ? 'bg-primary text-primary-foreground'
      : 'bg-muted text-muted-foreground',
    pills: selected
      ? 'bg-primary-foreground text-primary'
      : 'bg-muted text-muted-foreground',
    cards: selected
      ? 'bg-muted text-foreground'
      : 'bg-muted text-muted-foreground',
    underline: selected
      ? 'bg-primary text-primary-foreground'
      : 'bg-muted text-muted-foreground'
  }

  const variantClass = variants[props.variant]
  const disabledClass = disabled ? 'opacity-50' : ''

  return `${base} ${variantClass} ${disabledClass}`.trim()
}

const getTabCountClasses = (selected: boolean, disabled: boolean) => {
  const base = 'inline-flex items-center justify-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground'
  const variants = {
    line: selected ? 'bg-primary text-primary-foreground' : '',
    pills: selected ? 'bg-primary-foreground text-primary' : '',
    cards: selected ? 'bg-primary text-primary-foreground' : '',
    underline: selected ? 'bg-primary text-primary-foreground' : ''
  }

  const variantClass = variants[props.variant]
  const disabledClass = disabled ? 'opacity-50' : ''

  return `${base} ${variantClass} ${disabledClass}`.trim()
}

const getTabPanelClasses = (selected: boolean) => {
  const base = 'rounded-lg border bg-background text-foreground'
  const animatedClass = props.animated
    ? selected
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-4 absolute'
    : selected
      ? ''
      : 'hidden'

  return `${base} ${animatedClass}`.trim()
}

// Event handlers
const handleChange = (index: number) => {
  const tab = normalizedTabs.value[index]
  internalSelectedIndex.value = index

  if (props.modelValue === undefined) {
    emit('update:modelValue', getTabValue(tab))
  }

  emit('change', tab, index)
}

const handleTabClick = (tab: TabItem, index: number) => {
  if (tab.disabled) return
  emit('tab-click', tab, index)
}

const handleListKeydown = (event: KeyboardEvent) => {
  emit('keydown', event)
}

const handleTabKeydown = (event: KeyboardEvent, tab: TabItem, index: number) => {
  emit('keydown', event)

  if (tab.disabled) return

  const tabs = normalizedTabs.value
  const isHorizontal = props.orientation === 'horizontal'

  switch (event.key) {
  case 'ArrowRight':
    if (isHorizontal) {
      event.preventDefault()
      const nextIndex = (index + 1) % tabs.length
      tabRefs.value[nextIndex]?.focus()
    }
    break
  case 'ArrowLeft':
    if (isHorizontal) {
      event.preventDefault()
      const prevIndex = (index - 1 + tabs.length) % tabs.length
      tabRefs.value[prevIndex]?.focus()
    }
    break
  case 'ArrowDown':
    if (!isHorizontal) {
      event.preventDefault()
      const nextIndex = (index + 1) % tabs.length
      tabRefs.value[nextIndex]?.focus()
    }
    break
  case 'ArrowUp':
    if (!isHorizontal) {
      event.preventDefault()
      const prevIndex = (index - 1 + tabs.length) % tabs.length
      tabRefs.value[prevIndex]?.focus()
    }
    break
  case 'Home':
    event.preventDefault()
    tabRefs.value[0]?.focus()
    break
  case 'End':
    event.preventDefault()
    tabRefs.value[tabs.length - 1]?.focus()
    break
  case 'Enter':
  case ' ':
    event.preventDefault()
    handleTabClick(tab, index)
    break
  }
}

// Accessibility
const { generateId } = useAccessibility()

// Public methods
defineExpose({
  focus: (index?: number) => {
    const targetIndex = index !== undefined ? index : internalSelectedIndex.value
    tabRefs.value[targetIndex]?.focus()
  },
  blur: (index?: number) => {
    const targetIndex = index !== undefined ? index : internalSelectedIndex.value
    tabRefs.value[targetIndex]?.blur()
  },
  tabs: tabRefs,
  selectedIndex: internalSelectedIndex
})
</script>

<template>
  <TabGroup
    :selected-index="internalSelectedIndex"
    :default-index="defaultIndex"
    :manual="manual"
    :class="tabGroupClasses"
    v-bind="$attrs"
    @change="handleChange"
  >
    <!-- Tab list -->
    <TabList :class="tabListClasses" @keydown="handleListKeydown">
      <div :class="tabsWrapperClasses">
        <Tab
          v-for="(tab, index) in normalizedTabs"
          :key="getTabKey(tab)"
          v-slot="{ selected }: { selected: boolean }"
          as="template"
          :disabled="tab.disabled"
        >
          <button
            ref="tabRefs"
            :class="getTabClasses(selected, tab.disabled)"
            :disabled="tab.disabled"
            :aria-label="tab.ariaLabel"
            :aria-selected="selected"
            :tabindex="selected ? 0 : -1"
            @click="handleTabClick(tab, index)"
            @keydown="handleTabKeydown($event, tab, index)"
          >
            <!-- Tab icon -->
            <div v-if="tab.icon || $slots.tabIcon" :class="tabIconClasses">
              <slot
name="tabIcon"
:tab="tab"
:selected="selected"
:disabled="tab.disabled">
                <span
                  v-if="tab.icon"
                  :class="getTabIconClasses(selected, tab.disabled)"
                  aria-hidden="true"
                >⚡</span>
              </slot>
            </div>

            <!-- Tab label -->
            <span :class="getTabLabelClasses(selected, tab.disabled)">
              {{ getTabLabel(tab) }}
            </span>

            <!-- Tab badge/count -->
            <div v-if="tab.badge || tab.count" :class="tabBadgeClasses">
              <span
                v-if="tab.badge"
                :class="getTabBadgeClasses(selected, tab.disabled)"
              >
                {{ tab.badge }}
              </span>
              <span
                v-else-if="tab.count !== undefined"
                :class="getTabCountClasses(selected, tab.disabled)"
              >
                {{ tab.count }}
              </span>
            </div>
          </button>
        </Tab>

        <!-- Tab actions -->
        <div v-if="$slots.actions" :class="tabActionsClasses">
          <slot name="actions" />
        </div>
      </div>
    </TabList>

    <!-- Tab panels -->
    <TabPanels :class="tabPanelsClasses">
      <TabPanel
        v-for="(tab, index) in normalizedTabs"
        :key="getTabKey(tab)"
        v-slot="{ selected }: { selected: boolean }"
        :class="getTabPanelClasses(selected)"
        :aria-labelledby="getTabPanelId(tab, index)"
        :hidden="!selected"
      >
        <slot :name="`panel-${getTabValue(tab)}`" :tab="tab" :selected="selected">
          <div :class="defaultPanelContentClasses">
            {{ tab.content || getTabLabel(tab) }}
          </div>
        </slot>
      </TabPanel>
    </TabPanels>
  </TabGroup>
</template>

<style scoped>
/* Focus management */
button:focus {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Panel transitions */
.transition-all {
  transition-property: opacity, transform;
}

/* Scrollbar styling for tab list */
.flex-wrap {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted-foreground)) hsl(var(--muted));
}

.flex-wrap::-webkit-scrollbar {
  height: 6px;
}

.flex-wrap::-webkit-scrollbar-track {
  background: hsl(var(--muted) / 0.3);
  border-radius: 3px;
}

.flex-wrap::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground) / 0.5);
  border-radius: 3px;
}

.flex-wrap::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground) / 0.7);
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  button {
    border: 1px solid transparent;
  }

  button:focus {
    border-color: hsl(var(--foreground));
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }
}

/* Print styles */
@media print {
  .group {
    border-bottom: 1px solid currentColor !important;
  }

  .transition-all {
    transition: none !important;
  }
}

/* Mobile touch optimization */
@media (hover: none) {
  button:active {
    transform: scale(0.98);
  }
}

/* RTL support */
[dir="rtl"] .tab-list {
  flex-direction: row-reverse;
}

[dir="rtl"] .tab-wrapper {
  flex-direction: row-reverse;
}

[dir="rtl"] .tab-actions {
  margin-right: auto;
  margin-left: 0;
}
</style>
