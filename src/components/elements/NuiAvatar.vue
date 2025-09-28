<script setup lang="ts">
import { computed, ref } from 'vue'
import { useComponentVariants, createSizeClasses } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface AvatarProps extends BaseComponentProps {
  /** Avatar image source */
  src?: string
  /** Alt text for accessibility */
  alt?: string
  /** User name for generating initials */
  name?: string
  /** Custom fallback content */
  fallback?: string
  /** Avatar size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /** Avatar shape */
  shape?: 'circle' | 'square'
  /** Status indicator */
  status?: 'online' | 'offline' | 'busy' | 'away'
}

const props = withDefaults(defineProps<AvatarProps>(), {
  size: 'md',
  shape: 'circle'
})

const emit = defineEmits<{
  load: [event: Event]
  error: [event: Event]
}>()

const imageError = ref(false)
const imageLoaded = ref(false)

// Generate fallback text from name
const fallbackText = computed(() => {
  if (props.fallback) return props.fallback
  if (!props.name) return '?'

  const words = props.name.trim().split(/\s+/)
  if (words.length === 1) return words[0].charAt(0).toUpperCase()

  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase()
})

// Size classes
const sizeClasses = createSizeClasses(
  'relative inline-block overflow-hidden rounded-full bg-muted text-muted-foreground',
  {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }
)

// Shape classes
const shapeClasses = {
  circle: 'rounded-full',
  square: 'rounded-lg'
}

// Status classes
const statusClasses = computed(() => {
  const base = 'absolute bottom-0 right-0 rounded-full border-2 border-background'

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    busy: 'bg-red-500',
    away: 'bg-yellow-500'
  }

  const sizeMap = {
    xs: 'w-2 h-2',
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3',
    lg: 'w-3.5 h-3.5',
    xl: 'w-4 h-4'
  }

  return `${base} ${statusColors[props.status]} ${sizeMap[props.size]}`
})

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants: [],
  defaultVariant: 'default',
  defaultSize: 'md',
  sizeClasses
})

// Computed classes
const computedClasses = computed(() => {
  const base = classes.value
  const shape = shapeClasses[props.shape]

  return `${base} ${shape}`.trim()
})

const imageClasses = computed(() => {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }

  return `aspect-square h-full w-full object-cover ${sizeMap[props.size]}`
})

const fallbackClasses = computed(() => {
  const sizeMap = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  }

  return `flex h-full w-full items-center justify-center font-medium text-muted-foreground ${sizeMap[props.size]}`
})

// Event handlers
const handleImageError = (event: Event) => {
  imageError.value = true
  emit('error', event)
}

const handleImageLoad = (event: Event) => {
  imageLoaded.value = true
  emit('load', event)
}
</script>

<template>
  <div :id="id" :class="classes">
    <!-- Avatar image -->
    <img
      v-if="src && !imageError"
      :src="src"
      :alt="alt"
      :class="imageClasses"
      @error="handleImageError"
      @load="handleImageLoad"
    />

    <!-- Fallback content -->
    <div
      v-else
      :class="fallbackClasses"
      :aria-label="alt"
    >
      <slot>{{ fallbackText }}</slot>
    </div>

    <!-- Status indicator -->
    <div
      v-if="status"
      :class="statusClasses"
      :aria-label="`${status} status`"
    />
  </div>
</template>

<style scoped>
/* Smooth transitions for status indicator */
.nui-avatar-status {
  transition: all 0.2s ease-in-out;
}

/* Image loading animation */
img {
  transition: opacity 0.2s ease-in-out;
}

img:not([src]),
img[src=""] {
  opacity: 0;
}

/* Fallback animation */
.nui-avatar-fallback {
  animation: fadeIn 0.2s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
