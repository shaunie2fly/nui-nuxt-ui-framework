<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface HeroProps extends BaseComponentProps {
  /** Hero title */
  title: string
  /** Hero subtitle */
  subtitle?: string
  /** Hero description */
  description?: string
  /** Primary call-to-action text */
  primaryAction?: string
  /** Secondary call-to-action text */
  secondaryAction?: string
  /** Hero background image */
  backgroundImage?: string
  /** Hero alignment */
  align?: 'left' | 'center' | 'right'
  /** Hero layout */
  layout?: 'default' | 'overlap' | 'split' | 'minimal'
  /** Content width constraint */
  contentWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  /** Whether to show gradient overlay */
  showGradient?: boolean
  /** Whether to show decorative elements */
  showDecorations?: boolean
  /** Custom primary action slot */
  primaryActionSlot?: any
  /** Custom secondary action slot */
  secondaryActionSlot?: any
  /** Custom content slot */
  contentSlot?: any
  /** Custom decoration slot */
  decorationSlot?: any
}

const props = withDefaults(defineProps<HeroProps>(), {
  layout: 'default',
  align: 'center',
  contentWidth: 'lg',
  showGradient: true,
  showDecorations: true
})

const emit = defineEmits<{
  'primary-action-click': [event: Event]
  'secondary-action-click': [event: Event]
}>()

// Component variants
const variants = [
  createVariant(
    'default',
    'Default hero with full-width background',
    ''
  ),
  createVariant(
    'overlap',
    'Hero with overlapping content design',
    ''
  ),
  createVariant(
    'split',
    'Hero with split content layout',
    ''
  ),
  createVariant(
    'minimal',
    'Minimal hero with clean typography',
    ''
  )
]

// Size classes
const sizeClasses = createSizeClasses(
  '',
  {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full'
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
  const base = 'relative w-full min-h-screen flex items-center justify-center overflow-hidden'
  const variantClass = classes.value

  return `${base} ${variantClass}`.trim()
})

const contentContainerClasses = computed(() => {
  const base = 'relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center'
  const widthClass = sizeClasses[props.contentWidth]
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  return `${base} ${widthClass} ${alignmentClasses[props.align]}`.trim()
})

const titleClasses = computed(() => {
  const base = 'text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight'

  return base
})

const subtitleClasses = computed(() => {
  const base = 'mt-4 text-xl sm:text-2xl font-semibold'

  return base
})

const descriptionClasses = computed(() => {
  const base = 'mt-6 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto'

  return base
})

const actionsClasses = computed(() => {
  const base = 'mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center'
  const alignmentClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end'
  }

  return `${base} ${alignmentClasses[props.align]}`.trim()
})

const backgroundImageClasses = computed(() => {
  const base = 'absolute inset-0 w-full h-full object-cover'

  return base
})

const gradientOverlayClasses = computed(() => {
  const base = 'absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/60'

  return props.showGradient ? base : 'hidden'
})

const decorationClasses = computed(() => {
  const base = 'absolute inset-0 pointer-events-none'

  return base
})

// Event handlers
const handlePrimaryAction = (event: Event) => {
  emit('primary-action-click', event)
}

const handleSecondaryAction = (event: Event) => {
  emit('secondary-action-click', event)
}

// Accessibility
const {
  ariaAttributes,
  generateId
} = useAccessibility({
  role: 'banner'
})

// Generate ID if not provided
const heroId = computed(() => props.id || generateId('hero'))
</script>

<template>
  <section :id="heroId" :class="containerClasses" v-bind="{ ...$attrs, ...ariaAttributes }">
    <!-- Background image -->
    <div v-if="backgroundImage" :class="backgroundImageClasses">
      <img :src="backgroundImage" alt="" class="w-full h-full object-cover" />
    </div>

    <!-- Gradient overlay -->
    <div :class="gradientOverlayClasses" />

    <!-- Decorative elements -->
    <div v-if="showDecorations" :class="decorationClasses">
      <slot name="decoration">
        <!-- Default decorative elements -->
        <div class="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div class="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/15 rounded-full blur-2xl transform -translate-x-1/2 -translate-y-1/2" />
      </slot>
    </div>

    <!-- Content -->
    <div :class="contentContainerClasses">
      <slot name="content">
        <!-- Title -->
        <h1 :class="titleClasses">
          <slot name="title">{{ title }}</slot>
        </h1>

        <!-- Subtitle -->
        <h2 v-if="subtitle" :class="subtitleClasses">
          <slot name="subtitle">{{ subtitle }}</slot>
        </h2>

        <!-- Description -->
        <p v-if="description" :class="descriptionClasses">
          <slot name="description">{{ description }}</slot>
        </p>

        <!-- Actions -->
        <div v-if="primaryAction || secondaryAction" :class="actionsClasses">
          <!-- Primary action -->
          <button
            v-if="primaryAction"
            class="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            @click="handlePrimaryAction"
          >
            <slot name="primary-action">{{ primaryAction }}</slot>
          </button>

          <!-- Secondary action -->
          <button
            v-if="secondaryAction"
            class="inline-flex items-center justify-center rounded-md border border-border bg-background px-6 py-3 text-base font-medium text-foreground shadow-sm hover:bg-muted transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            @click="handleSecondaryAction"
          >
            <slot name="secondary-action">{{ secondaryAction }}</slot>
          </button>
        </div>
      </slot>
    </div>
  </section>
</template>

<style scoped>
/* Animation classes */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes pulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
}

/* Apply animations to decorative elements */
.absolute > div:first-child {
  animation: float 6s ease-in-out infinite;
}

.absolute > div:nth-child(2) {
  animation: float 8s ease-in-out infinite reverse;
}

.absolute > div:nth-child(3) {
  animation: pulse 4s ease-in-out infinite;
}

/* Responsive typography */
@media (max-width: 640px) {
  .text-4xl { font-size: 2.5rem; }
  .text-5xl { font-size: 3rem; }
  .text-6xl { font-size: 3.5rem; }
}

/* Print styles */
@media print {
  .bg-gradient-to-br {
    background: none !important;
  }

  .absolute {
    position: relative !important;
  }

  .blur-3xl,
  .blur-2xl {
    filter: none !important;
  }

  .shadow-lg,
  .shadow-sm {
    box-shadow: none !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .bg-gradient-to-br {
    background: currentColor !important;
    opacity: 0.1;
  }

  [class*="bg-primary\/"] {
    background: currentColor !important;
    opacity: 0.05;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .absolute > div {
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

[dir="rtl"] .justify-start {
  justify-content: flex-end;
}

[dir="rtl"] .justify-end {
  justify-content: flex-start;
}
</style>
