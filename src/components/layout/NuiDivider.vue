<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant } from '@/composables/useComponentVariants'
import type { BaseComponentProps } from '@/types'

export interface DividerProps extends BaseComponentProps {
  /** HTML tag to render */
  tag?: string
  /** Divider orientation */
  orientation?: 'horizontal' | 'vertical'
  /** Divider variant */
  variant?: 'solid' | 'dashed' | 'dotted' | 'double'
  /** Divider thickness */
  thickness?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /** Divider color variant */
  color?: 'default' | 'muted' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'
  /** Label text for center content */
  label?: string
  /** Leading text */
  leadingText?: string
  /** Trailing text */
  trailingText?: string
  /** Whether divider is inset (reduced width) */
  inset?: boolean
  /** Inset spacing */
  insetSpacing?: 'sm' | 'md' | 'lg' | 'xl'
  /** Whether divider is full width */
  fullWidth?: boolean
  /** Accessibility role */
  role?: 'separator' | 'presentation'
}

const props = withDefaults(defineProps<DividerProps>(), {
  tag: 'div',
  orientation: 'horizontal',
  variant: 'solid',
  thickness: 'sm',
  color: 'default',
  inset: false,
  insetSpacing: 'md',
  fullWidth: false,
  role: 'separator'
})

// Component variants
const variants = [
  createVariant(
    'solid',
    'Solid line divider',
    'border-0 bg-border'
  ),
  createVariant(
    'dashed',
    'Dashed line divider',
    'border-0 border-dashed border-border'
  ),
  createVariant(
    'dotted',
    'Dotted line divider',
    'border-0 border-dotted border-border'
  ),
  createVariant(
    'double',
    'Double line divider',
    'border-0 border-double border-border'
  )
]

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'solid'
})

// Computed classes
const dividerClasses = computed(() => {
  const base = classes.value
  const customClasses = props.class || ''

  // Orientation classes
  const orientationClasses = {
    horizontal: 'flex items-center w-full',
    vertical: 'flex flex-col items-center h-full'
  }

  // Inset classes
  const insetClasses = {
    horizontal: props.inset ? {
      sm: 'px-4',
      md: 'px-6',
      lg: 'px-8',
      xl: 'px-12'
    }[props.insetSpacing] : '',
    vertical: props.inset ? {
      sm: 'py-4',
      md: 'py-6',
      lg: 'py-8',
      xl: 'py-12'
    }[props.insetSpacing] : ''
  }

  // Full width classes
  const fullWidthClasses = props.fullWidth ? {
    horizontal: 'w-full',
    vertical: 'h-full'
  }[props.orientation] : ''

  // Spacing when content is present
  const spacingClasses = {
    horizontal: props.$slots.default || props.label ? 'gap-4' : '',
    vertical: props.$slots.default || props.label ? 'gap-4' : ''
  }

  return [
    base,
    orientationClasses[props.orientation],
    insetClasses,
    fullWidthClasses,
    spacingClasses,
    customClasses
  ].filter(Boolean).join(' ').trim()
})

const lineClasses = computed(() => {
  const base = 'flex-shrink-0'

  // Orientation classes
  const orientationClasses = {
    horizontal: 'h-px w-full',
    vertical: 'w-px h-full'
  }

  // Thickness classes
  const thicknessClasses = {
    none: '',
    xs: props.orientation === 'horizontal' ? 'h-px' : 'w-px',
    sm: props.orientation === 'horizontal' ? 'h-px' : 'w-px',
    md: props.orientation === 'horizontal' ? 'h-0.5' : 'w-0.5',
    lg: props.orientation === 'horizontal' ? 'h-1' : 'w-1',
    xl: props.orientation === 'horizontal' ? 'h-2' : 'w-2'
  }

  // Color classes
  const colorClasses = {
    default: 'bg-border',
    muted: 'bg-muted',
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-destructive'
  }

  // Variant-specific classes
  const variantClasses = {
    solid: colorClasses[props.color],
    dashed: `border-${props.orientation === 'horizontal' ? 't' : 'l'}-${colorClasses[props.color].split('-')[1]}`,
    dotted: `border-${props.orientation === 'horizontal' ? 't' : 'l'}-${colorClasses[props.color].split('-')[1]}`,
    double: `border-${props.orientation === 'horizontal' ? 't' : 'l'}-${colorClasses[props.color].split('-')[1]} border-double`
  }

  return [
    base,
    orientationClasses[props.orientation],
    thicknessClasses[props.thickness],
    variantClasses[props.variant]
  ].filter(Boolean).join(' ').trim()
})

const leadingContentClasses = computed(() => {
  const base = 'flex-shrink-0'
  const spacingClass = props.orientation === 'horizontal' ? 'mr-4' : 'mb-4'
  return `${base} ${spacingClass}`.trim()
})

const centerContentClasses = computed(() => {
  const base = 'flex-shrink-0 text-sm font-medium text-foreground whitespace-nowrap px-3 bg-background'
  return base
})

const trailingContentClasses = computed(() => {
  const base = 'flex-shrink-0'
  const spacingClass = props.orientation === 'horizontal' ? 'ml-4' : 'mt-4'
  return `${base} ${spacingClass}`.trim()
})

const leadingTextClasses = computed(() => 'text-sm text-muted-foreground')

const labelClasses = computed(() => 'text-sm font-medium text-foreground')

const trailingTextClasses = computed(() => 'text-sm text-muted-foreground')

const ariaOrientation = computed(() => {
  return props.orientation === 'vertical' ? 'vertical' : undefined
})
</script>

<template>
  <component
    :is="tag"
    :class="dividerClasses"
    :role="role"
    :aria-orientation="ariaOrientation"
    v-bind="$attrs"
  >
    <!-- Leading content (icon, text, etc.) -->
    <div v-if="$slots.leading || leadingText" :class="leadingContentClasses">
      <slot name="leading">
        <span v-if="leadingText" :class="leadingTextClasses">{{ leadingText }}</span>
      </slot>
    </div>

    <!-- Divider line -->
    <div :class="lineClasses" />

    <!-- Center content (text, label, etc.) -->
    <div v-if="$slots.default || label" :class="centerContentClasses">
      <slot>
        <span v-if="label" :class="labelClasses">{{ label }}</span>
      </slot>
    </div>

    <!-- Divider line (for center content) -->
    <div v-if="$slots.default || label" :class="lineClasses" />

    <!-- Trailing content (icon, text, etc.) -->
    <div v-if="$slots.trailing || trailingText" :class="trailingContentClasses">
      <slot name="trailing">
        <span v-if="trailingText" :class="trailingTextClasses">{{ trailingText }}</span>
      </slot>
    </div>
  </component>
</template>

<style scoped>
/* Focus visible for better accessibility */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Print styles */
@media print {
  .bg-border {
    background-color: currentColor !important;
    opacity: 0.2;
  }

  .border-border {
    border-color: currentColor !important;
    opacity: 0.2;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .bg-border,
  .border-border {
    opacity: 1 !important;
    border-width: 2px !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}

/* RTL support */
[dir="rtl"] .mr-4 {
  margin-right: 0;
  margin-left: 1rem;
}

[dir="rtl"] .ml-4 {
  margin-left: 0;
  margin-right: 1rem;
}

[dir="rtl"] .mb-4 {
  margin-bottom: 0;
  margin-top: 1rem;
}

[dir="rtl"] .mt-4 {
  margin-top: 0;
  margin-bottom: 1rem;
}

/* Custom thickness adjustments */
.h-0\.5 {
  height: 0.125rem;
}

.w-0\.5 {
  width: 0.125rem;
}

/* Double line adjustment for better visibility */
.border-double {
  border-width: 3px;
}

/* Hover effects for interactive dividers */
.divider:hover {
  opacity: 0.8;
}

.divider:active {
  opacity: 0.6;
}
</style>
