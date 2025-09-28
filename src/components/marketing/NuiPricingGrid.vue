<script setup lang="ts">
import { computed, ref } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface PricingTier {
  /** Tier identifier */
  id: string | number
  /** Tier name */
  name: string
  /** Tier price */
  price: string | number
  /** Tier currency */
  currency?: string
  /** Tier billing period */
  period?: string
  /** Tier description */
  description?: string
  /** List of features */
  features: string[]
  /** Whether this is the featured tier */
  featured?: boolean
  /** Whether this is the most popular tier */
  popular?: boolean
  /** Call-to-action text */
  ctaText?: string
  /** Whether tier is disabled */
  disabled?: boolean
  /** Tier badge text */
  badge?: string
  /** Custom tier slot */
  tierSlot?: any
  /** Custom price slot */
  priceSlot?: any
  /** Custom features slot */
  featuresSlot?: any
  /** Custom CTA slot */
  ctaSlot?: any
}

export interface PricingGridProps extends BaseComponentProps {
  /** Array of pricing tiers */
  tiers: PricingTier[]
  /** Grid layout variant */
  layout?: 'grid' | 'carousel' | 'comparison'
  /** Number of columns */
  columns?: 1 | 2 | 3 | 4
  /** Grid alignment */
  align?: 'start' | 'center' | 'end'
  /** Whether to show featured tier prominently */
  showFeatured?: boolean
  /** Whether to show popular badges */
  showPopular?: boolean
  /** Whether to show currency */
  showCurrency?: boolean
  /** Whether to show period */
  showPeriod?: boolean
  /** Whether to show descriptions */
  showDescriptions?: boolean
  /** Whether to show feature icons */
  showFeatureIcons?: boolean
  /** Default currency symbol */
  defaultCurrency?: string
  /** Default billing period */
  defaultPeriod?: string
  /** Custom CTA handler */
  onCtaClick?: (tier: PricingTier, event: Event) => void
}

const props = withDefaults(defineProps<PricingGridProps>(), {
  layout: 'grid',
  columns: 3,
  align: 'center',
  showFeatured: true,
  showPopular: true,
  showCurrency: true,
  showPeriod: true,
  showDescriptions: true,
  showFeatureIcons: true,
  defaultCurrency: '$',
  defaultPeriod: '/month'
})

const emit = defineEmits<{
  'tier-click': [tier: PricingTier, event: Event]
  'cta-click': [tier: PricingTier, event: Event]
}>()

// Reactive state
const selectedTier = ref<PricingTier | null>(null)

// Component variants
const variants = [
  createVariant(
    'grid',
    'Standard grid layout for pricing tiers',
    ''
  ),
  createVariant(
    'carousel',
    'Horizontal carousel layout',
    ''
  ),
  createVariant(
    'comparison',
    'Side-by-side comparison layout',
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
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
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
  const base = 'grid gap-6 lg:gap-8'
  const columnsClass = sizeClasses[props.columns]
  const alignmentClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end'
  }

  return `${base} ${columnsClass} ${alignmentClasses[props.align]}`.trim()
})

const tierCardClasses = computed((tier: PricingTier) => {
  const base = 'relative rounded-2xl border p-6 lg:p-8 transition-all duration-300 hover:shadow-lg'

  const isFeatured = props.showFeatured && tier.featured
  const isPopular = props.showPopular && tier.popular

  const variantClasses = {
    default: `
      ${isFeatured ? 'border-primary bg-primary/5 ring-2 ring-primary/20' : 'border-border bg-background'}
      ${isPopular ? 'ring-2 ring-primary/10' : ''}
      ${tier.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `,
    featured: `
      ${isFeatured ? 'border-primary bg-primary/10 ring-2 ring-primary/30' : 'border-border bg-background'}
      ${isPopular ? 'ring-2 ring-primary/20' : ''}
      ${tier.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `
  }

  return `${base} ${variantClasses.default}`.trim()
})

const tierHeaderClasses = computed(() => {
  const base = 'text-center mb-6'

  return base
})

const tierNameClasses = computed(() => {
  const base = 'text-2xl font-bold text-foreground'

  return base
})

const tierPriceClasses = computed(() => {
  const base = 'text-4xl font-bold text-primary mt-2'

  return base
})

const tierPeriodClasses = computed(() => {
  const base = 'text-lg text-muted-foreground mt-1'

  return base
})

const tierDescriptionClasses = computed(() => {
  const base = 'text-muted-foreground mt-3'

  return base
})

const featuresListClasses = computed(() => {
  const base = 'mt-6 space-y-3'

  return base
})

const featureItemClasses = computed(() => {
  const base = 'flex items-start'

  return base
})

const featureIconClasses = computed(() => {
  const base = 'flex-shrink-0 w-5 h-5 text-green-500 mt-0.5'

  return base
})

const featureTextClasses = computed(() => {
  const base = 'ml-3 text-muted-foreground'

  return base
})

const ctaButtonClasses = computed((tier: PricingTier) => {
  const base = 'w-full mt-8 px-6 py-3 text-base font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'

  const isFeatured = props.showFeatured && tier.featured
  const isPopular = props.showPopular && tier.popular

  if (tier.disabled) {
    return `${base} bg-muted text-muted-foreground cursor-not-allowed`
  }

  if (isFeatured || isPopular) {
    return `${base} bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary`
  }

  return `${base} border border-border bg-background text-foreground hover:bg-muted focus:ring-primary`
})

const badgeClasses = computed(() => {
  const base = 'absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 px-3 py-1 text-xs font-medium rounded-full bg-primary text-primary-foreground shadow-lg'

  return base
})

// Event handlers
const handleTierClick = (tier: PricingTier, event: Event) => {
  if (tier.disabled) return

  selectedTier.value = tier
  emit('tier-click', tier, event)
}

const handleCtaClick = (tier: PricingTier, event: Event) => {
  if (tier.disabled) return

  selectedTier.value = tier
  emit('cta-click', tier, event)

  if (props.onCtaClick) {
    props.onCtaClick(tier, event)
  }
}

// Helper methods
const formatPrice = (price: string | number) => {
  if (typeof price === 'string') return price
  return price.toLocaleString()
}

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'region'
})

// Generate ID if not provided
const pricingGridId = computed(() => props.id || generateId('pricing-grid'))
</script>

<template>
  <section :id="pricingGridId" :class="containerClasses" v-bind="{ ...$attrs, ...ariaAttributes }">
    <div :class="gridClasses">
      <div
        v-for="tier in tiers"
        :key="tier.id"
        :class="tierCardClasses(tier)"
        :aria-disabled="tier.disabled"
        :tabindex="tier.disabled ? -1 : 0"
        @click="handleTierClick(tier, $event)"
        @keydown.enter="handleTierClick(tier, $event)"
        @keydown.space="handleTierClick(tier, $event)"
      >
        <!-- Popular badge -->
        <div v-if="showPopular && tier.popular && tier.badge" :class="badgeClasses">
          {{ tier.badge }}
        </div>

        <!-- Tier content -->
        <slot name="tier" :tier="tier">
          <!-- Tier header -->
          <div :class="tierHeaderClasses">
            <!-- Tier name -->
            <h3 :class="tierNameClasses">
              <slot name="name" :tier="tier">{{ tier.name }}</slot>
            </h3>

            <!-- Tier price -->
            <div :class="tierPriceClasses">
              <slot name="price" :tier="tier">
                <span v-if="showCurrency">{{ defaultCurrency }}</span>
                {{ formatPrice(tier.price) }}
                <span v-if="showPeriod && tier.period" :class="tierPeriodClasses">
                  {{ tier.period || defaultPeriod }}
                </span>
              </slot>
            </div>

            <!-- Tier description -->
            <p v-if="showDescriptions && tier.description" :class="tierDescriptionClasses">
              <slot name="description" :tier="tier">{{ tier.description }}</slot>
            </p>
          </div>

          <!-- Features list -->
          <div :class="featuresListClasses">
            <slot name="features" :tier="tier">
              <div
                v-for="(feature, index) in tier.features"
                :key="index"
                :class="featureItemClasses"
              >
                <!-- Feature icon -->
                <span v-if="showFeatureIcons" :class="featureIconClasses">
                  <slot name="feature-icon" :feature="feature" :index="index">
                    ✓
                  </slot>
                </span>

                <!-- Feature text -->
                <span :class="featureTextClasses">
                  <slot name="feature-text" :feature="feature" :index="index">
                    {{ feature }}
                  </slot>
                </span>
              </div>
            </slot>
          </div>

          <!-- CTA button -->
          <button
            :class="ctaButtonClasses(tier)"
            :disabled="tier.disabled"
            @click="handleCtaClick(tier, $event)"
          >
            <slot name="cta" :tier="tier">
              {{ tier.ctaText || (tier.disabled ? 'Unavailable' : 'Get Started') }}
            </slot>
          </button>
        </slot>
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

/* Hover effects */
.relative:hover {
  transform: translateY(-2px);
}

/* Print styles */
@media print {
  .border-primary {
    border-color: currentColor !important;
  }

  .bg-primary\/5,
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

  .transition-all {
    transition: none !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .border-border {
    border-color: currentColor !important;
    opacity: 0.8;
  }

  .bg-primary\/5,
  .bg-primary\/10 {
    background-color: currentColor !important;
    opacity: 0.1;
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

  .relative:hover {
    transform: none;
  }
}

/* RTL support */
[dir="rtl"] .ml-3 {
  margin-left: 0;
  margin-right: 0.75rem;
}

[dir="rtl"] .translate-x-1\/2 {
  transform: translateX(-50%);
}

[dir="rtl"] .-translate-y-1\/2 {
  transform: translateY(-50%);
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
</style>
