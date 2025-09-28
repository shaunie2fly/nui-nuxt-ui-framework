<script setup lang="ts">
import { computed, ref } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface FeatureCard {
  /** Card identifier */
  id: string | number
  /** Feature title */
  title: string
  /** Feature description */
  description: string
  /** Feature icon */
  icon?: string
  /** Feature image */
  image?: string
  /** Feature category */
  category?: string
  /** Whether feature is highlighted */
  highlighted?: boolean
  /** Whether feature is new */
  isNew?: boolean
  /** Custom call-to-action text */
  ctaText?: string
  /** Feature tags */
  tags?: string[]
  /** Feature link */
  link?: string
  /** Whether card is disabled */
  disabled?: boolean
  /** Custom card slot */
  cardSlot?: any
  /** Custom icon slot */
  iconSlot?: any
  /** Custom content slot */
  contentSlot?: any
  /** Custom image slot */
  imageSlot?: any
  /** Custom CTA slot */
  ctaSlot?: any
}

export interface FeatureCardsProps extends BaseComponentProps {
  /** Array of feature cards */
  features: FeatureCard[]
  /** Grid layout variant */
  layout?: 'grid' | 'masonry' | 'carousel' | 'list'
  /** Number of columns */
  columns?: 1 | 2 | 3 | 4
  /** Card size variant */
  size?: 'sm' | 'md' | 'lg'
  /** Whether to show icons */
  showIcons?: boolean
  /** Whether to show images */
  showImages?: boolean
  /** Whether to show categories */
  showCategories?: boolean
  /** Whether to show tags */
  showTags?: boolean
  /** Whether to show CTAs */
  showCtas?: boolean
  /** Whether to show new badges */
  showNewBadges?: boolean
  /** Whether cards are interactive */
  interactive?: boolean
  /** Whether to enable hover effects */
  hoverEffects?: boolean
  /** Card alignment */
  align?: 'start' | 'center' | 'end'
  /** Image aspect ratio */
  imageAspectRatio?: 'square' | 'landscape' | 'portrait'
  /** Custom click handler */
  onCardClick?: (feature: FeatureCard, event: Event) => void
  /** Custom CTA handler */
  onCtaClick?: (feature: FeatureCard, event: Event) => void
}

const props = withDefaults(defineProps<FeatureCardsProps>(), {
  layout: 'grid',
  columns: 3,
  size: 'md',
  showIcons: true,
  showImages: true,
  showCategories: true,
  showTags: false,
  showCtas: true,
  showNewBadges: true,
  interactive: true,
  hoverEffects: true,
  align: 'start',
  imageAspectRatio: 'landscape'
})

const emit = defineEmits<{
  'card-click': [feature: FeatureCard, event: Event]
  'cta-click': [feature: FeatureCard, event: Event]
}>()

// Reactive state
const selectedFeature = ref<FeatureCard | null>(null)
const hoveredFeature = ref<FeatureCard | null>(null)

// Component variants
const variants = [
  createVariant(
    'grid',
    'Standard grid layout for features',
    ''
  ),
  createVariant(
    'masonry',
    'Masonry layout with varying card heights',
    ''
  ),
  createVariant(
    'carousel',
    'Horizontal carousel layout',
    ''
  ),
  createVariant(
    'list',
    'List layout for detailed features',
    ''
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  }
)

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'grid'
})

// Computed properties
const containerClasses = computed(() => {
  const base = 'w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
  const variantClass = classes.value

  return `${base} ${variantClass}`.trim()
})

const gridClasses = computed(() => {
  const base = 'grid gap-6'
  const columnsClass = sizeClasses[props.columns]
  const layoutClasses = {
    grid: 'grid',
    masonry: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[minmax(100px,auto)]',
    carousel: 'flex overflow-x-auto space-x-6 pb-4',
    list: 'space-y-6'
  }

  return `${base} ${layoutClasses[props.layout]} ${columnsClass}`.trim()
})

const cardClasses = computed((feature: FeatureCard) => {
  const base = 'group relative rounded-xl border bg-background p-6 transition-all duration-300'

  const isHighlighted = feature.highlighted
  const isDisabled = feature.disabled
  const isInteractive = props.interactive && !isDisabled
  const hasHover = props.hoverEffects && isInteractive

  const variantClasses = {
    default: `
      ${isHighlighted ? 'border-primary ring-2 ring-primary/10' : 'border-border'}
      ${isDisabled ? 'opacity-50 cursor-not-allowed' : isInteractive ? 'cursor-pointer' : ''}
      ${hasHover ? 'hover:shadow-lg hover:scale-[1.02]' : ''}
    `
  }

  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }

  return `${base} ${variantClasses.default} ${sizeClasses[props.size]}`.trim()
})

const cardContentClasses = computed(() => {
  const base = 'flex flex-col h-full'

  return base
})

const cardHeaderClasses = computed(() => {
  const base = 'flex items-start space-x-4 mb-4'

  return base
})

const iconContainerClasses = computed(() => {
  const base = 'flex-shrink-0'

  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  return `${base} ${sizeClasses[props.size]}`.trim()
})

const iconClasses = computed(() => {
  const base = 'w-full h-full text-primary'

  return base
})

const textContainerClasses = computed(() => {
  const base = 'flex-1 min-w-0'

  return base
})

const titleClasses = computed(() => {
  const base = 'text-lg font-semibold text-foreground mb-1'

  return base
})

const categoryClasses = computed(() => {
  const base = 'text-sm text-primary font-medium mb-2'

  return base
})

const descriptionClasses = computed(() => {
  const base = 'text-muted-foreground mb-4 line-clamp-3'

  return base
})

const imageContainerClasses = computed(() => {
  const base = 'w-full mb-4 overflow-hidden rounded-lg'

  const aspectRatioClasses = {
    square: 'aspect-square',
    landscape: 'aspect-video',
    portrait: 'aspect-[3/4]'
  }

  return `${base} ${aspectRatioClasses[props.imageAspectRatio]}`.trim()
})

const imageClasses = computed(() => {
  const base = 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'

  return base
})

const tagsContainerClasses = computed(() => {
  const base = 'flex flex-wrap gap-2 mb-4'

  return base
})

const tagClasses = computed(() => {
  const base = 'inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground'

  return base
})

const newBadgeClasses = computed(() => {
  const base = 'inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'

  return base
})

const ctaButtonClasses = computed(() => {
  const base = 'inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200'

  return base
})

// Event handlers
const handleCardClick = (feature: FeatureCard, event: Event) => {
  if (!props.interactive || feature.disabled) return

  selectedFeature.value = feature
  emit('card-click', feature, event)

  if (props.onCardClick) {
    props.onCardClick(feature, event)
  }

  if (feature.link) {
    window.open(feature.link, '_blank')
  }
}

const handleCtaClick = (feature: FeatureCard, event: Event) => {
  event.stopPropagation()

  selectedFeature.value = feature
  emit('cta-click', feature, event)

  if (props.onCtaClick) {
    props.onCtaClick(feature, event)
  }
}

const handleMouseEnter = (feature: FeatureCard) => {
  if (props.hoverEffects) {
    hoveredFeature.value = feature
  }
}

const handleMouseLeave = () => {
  hoveredFeature.value = null
}

// Helper methods
const hasImage = (feature: FeatureCard) => {
  return feature.image && props.showImages
}

const hasIcon = (feature: FeatureCard) => {
  return feature.icon && props.showIcons
}

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'region'
})

// Generate ID if not provided
const featureCardsId = computed(() => props.id || generateId('feature-cards'))
</script>

<template>
  <section :id="featureCardsId" :class="containerClasses" v-bind="{ ...$attrs, ...ariaAttributes }">
    <div :class="gridClasses">
      <div
        v-for="feature in features"
        :key="feature.id"
        :class="cardClasses(feature)"
        :aria-disabled="feature.disabled"
        :tabindex="interactive && !feature.disabled ? 0 : -1"
        @click="handleCardClick(feature, $event)"
        @keydown.enter="handleCardClick(feature, $event)"
        @keydown.space="handleCardClick(feature, $event)"
        @mouseenter="handleMouseEnter(feature)"
        @mouseleave="handleMouseLeave"
      >
        <!-- Card content -->
        <div :class="cardContentClasses">
          <slot name="card" :feature="feature">
            <!-- Card header with icon -->
            <div v-if="hasIcon(feature) || showCategories" :class="cardHeaderClasses">
              <!-- Icon container -->
              <div v-if="hasIcon(feature)" :class="iconContainerClasses">
                <slot name="icon" :feature="feature">
                  <span :class="iconClasses">{{ feature.icon }}</span>
                </slot>
              </div>

              <!-- Text container -->
              <div :class="textContainerClasses">
                <!-- Category -->
                <div v-if="showCategories && feature.category" :class="categoryClasses">
                  <slot name="category" :feature="feature">
                    {{ feature.category }}
                  </slot>
                </div>

                <!-- Title -->
                <h3 :class="titleClasses">
                  <slot name="title" :feature="feature">
                    {{ feature.title }}
                  </slot>
                </h3>
              </div>
            </div>

            <!-- Feature image -->
            <div v-if="hasImage(feature)" :class="imageContainerClasses">
              <slot name="image" :feature="feature">
                <img :src="feature.image" :alt="feature.title" :class="imageClasses" />
              </slot>
            </div>

            <!-- Description -->
            <p :class="descriptionClasses">
              <slot name="description" :feature="feature">
                {{ feature.description }}
              </slot>
            </p>

            <!-- Tags -->
            <div v-if="showTags && feature.tags && feature.tags.length > 0" :class="tagsContainerClasses">
              <span v-for="tag in feature.tags" :key="tag" :class="tagClasses">
                {{ tag }}
              </span>
            </div>

            <!-- New badge -->
            <div v-if="showNewBadges && feature.isNew" :class="newBadgeClasses">
              New
            </div>

            <!-- CTA -->
            <div v-if="showCtas && feature.ctaText" class="mt-auto pt-4">
              <button
                :class="ctaButtonClasses"
                @click="handleCtaClick(feature, $event)"
              >
                <slot name="cta" :feature="feature">
                  {{ feature.ctaText }}
                </slot>
              </button>
            </div>
          </slot>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Focus styles */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Line clamp for description */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Print styles */
@media print {
  .border-primary {
    border-color: currentColor !important;
  }

  .bg-primary\/10 {
    background-color: currentColor !important;
    opacity: 0.05;
  }

  .ring-2 {
    box-shadow: none !important;
  }

  .hover\:shadow-lg {
    box-shadow: none !important;
  }

  .hover\:scale-\[1\.02\] {
    transform: none !important;
  }

  .transition-all {
    transition: none !important;
  }

  .group-hover\:scale-105 {
    transform: none !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .border-border {
    border-color: currentColor !important;
    opacity: 0.8;
  }

  .bg-muted {
    background-color: hsl(var(--muted) / 0.5) !important;
    border: 1px solid currentColor;
  }

  .text-muted-foreground {
    color: hsl(var(--foreground)) !important;
    opacity: 0.8;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }

  .group-hover\:scale-105 {
    transform: none !important;
  }

  .hover\:scale-\[1\.02\] {
    transform: none !important;
  }
}

/* RTL support */
[dir="rtl"] .space-x-4 > * + * {
  margin-left: 0;
  margin-right: 1rem;
}

[dir="rtl"] .ml-0 {
  margin-left: 0;
  margin-right: 0;
}

[dir="rtl"] .mr-4 {
  margin-right: 0;
  margin-left: 1rem;
}

[dir="rtl"] .text-left {
  text-align: right;
}

[dir="rtl"] .text-right {
  text-align: left;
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
</style>
