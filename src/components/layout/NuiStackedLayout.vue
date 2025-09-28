<script setup lang="ts">
import { computed } from 'vue'
import { useComponentVariants, createVariant } from '@/composables/useComponentVariants'
import type { BaseComponentProps } from '@/types'

export interface StackedLayoutProps extends BaseComponentProps {
  /** Layout variant */
  variant?: 'default' | 'compact' | 'spacious' | 'minimal'
  /** Whether to show header section */
  showHeader?: boolean
  /** Whether to show footer section */
  showFooter?: boolean
  /** Header height */
  headerHeight?: 'auto' | 'sm' | 'md' | 'lg' | 'xl'
  /** Footer height */
  footerHeight?: 'auto' | 'sm' | 'md' | 'lg' | 'xl'
  /** Content spacing */
  contentSpacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  /** Sidebar position */
  sidebarPosition?: 'left' | 'right' | 'none'
  /** Sidebar width */
  sidebarWidth?: 'sm' | 'md' | 'lg' | 'xl'
  /** Whether layout is sticky */
  stickyHeader?: boolean
  /** Whether footer is sticky */
  stickyFooter?: boolean
  /** Whether layout is full height */
  fullHeight?: boolean
  /** Maximum content width */
  maxWidth?: string
  /** Background color variant */
  background?: 'default' | 'muted' | 'transparent'
  /** Brand name for header */
  brand?: string
  /** Page title */
  pageTitle?: string
  /** Page description */
  pageDescription?: string
  /** Footer brand name */
  footerBrand?: string
  /** Copyright text */
  copyright?: string
  /** Header accessibility role */
  headerRole?: string
  /** Main accessibility role */
  mainRole?: string
  /** Sidebar accessibility role */
  sidebarRole?: string
  /** Right sidebar accessibility role */
  rightSidebarRole?: string
  /** Footer accessibility role */
  footerRole?: string
  /** Navigation accessibility label */
  navigationAriaLabel?: string
  /** Sidebar accessibility label */
  sidebarAriaLabel?: string
  /** Right sidebar accessibility label */
  rightSidebarAriaLabel?: string
  /** Footer navigation accessibility label */
  footerNavAriaLabel?: string
}

const props = withDefaults(defineProps<StackedLayoutProps>(), {
  variant: 'default',
  showHeader: true,
  showFooter: true,
  headerHeight: 'md',
  footerHeight: 'md',
  contentSpacing: 'md',
  sidebarPosition: 'left',
  sidebarWidth: 'md',
  stickyHeader: false,
  stickyFooter: false,
  fullHeight: false,
  background: 'default',
  headerRole: 'banner',
  mainRole: 'main',
  sidebarRole: 'complementary',
  rightSidebarRole: 'complementary',
  footerRole: 'contentinfo',
  navigationAriaLabel: 'Main navigation',
  sidebarAriaLabel: 'Sidebar',
  rightSidebarAriaLabel: 'Secondary sidebar',
  footerNavAriaLabel: 'Footer navigation'
})

// Component variants
const variants = [
  createVariant(
    'default',
    'Default stacked layout with standard spacing',
    'flex flex-col min-h-screen bg-background'
  ),
  createVariant(
    'compact',
    'Compact layout with reduced spacing',
    'flex flex-col min-h-screen bg-background'
  ),
  createVariant(
    'spacious',
    'Spacious layout with increased spacing',
    'flex flex-col min-h-screen bg-background'
  ),
  createVariant(
    'minimal',
    'Minimal layout with minimal spacing',
    'flex flex-col min-h-screen bg-background'
  )
]

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Computed classes
const layoutClasses = computed(() => {
  const base = classes.value
  const customClasses = props.class || ''

  // Background classes
  const backgroundClasses = {
    default: 'bg-background',
    muted: 'bg-muted',
    transparent: 'bg-transparent'
  }

  // Height classes
  const heightClasses = props.fullHeight ? 'min-h-screen' : ''

  return [
    base,
    backgroundClasses[props.background],
    heightClasses,
    customClasses
  ].filter(Boolean).join(' ').trim()
})

const headerClasses = computed(() => {
  const base = 'flex-shrink-0 border-b border-border bg-background'

  // Height classes
  const heightClasses = {
    auto: 'h-auto',
    sm: 'h-12',
    md: 'h-16',
    lg: 'h-20',
    xl: 'h-24'
  }

  // Sticky classes
  const stickyClass = props.stickyHeader ? 'sticky top-0 z-40' : ''

  return [
    base,
    heightClasses[props.headerHeight],
    stickyClass
  ].filter(Boolean).join(' ').trim()
})

const headerContentClasses = computed(() => {
  const base = 'flex items-center justify-between h-full px-4 sm:px-6 lg:px-8'

  // Variant spacing
  const variantSpacing = {
    default: 'gap-8',
    compact: 'gap-4',
    spacious: 'gap-12',
    minimal: 'gap-6'
  }

  return `${base} ${variantSpacing[props.variant]}`.trim()
})

const logoClasses = computed(() => 'flex-shrink-0')

const brandClasses = computed(() => 'text-xl font-bold text-foreground')

const navigationClasses = computed(() => 'hidden md:flex items-center space-x-6')

const actionsClasses = computed(() => 'flex items-center space-x-4')

const userMenuClasses = computed(() => 'flex items-center')

const mainClasses = computed(() => {
  const base = 'flex-1 flex'

  // Content spacing
  const spacingClasses = {
    none: '',
    sm: 'p-2',
    md: 'p-4',
    lg: 'p-6',
    xl: 'p-8'
  }

  return `${base} ${spacingClasses[props.contentSpacing]}`.trim()
})

const sidebarClasses = computed(() => {
  const base = 'flex-shrink-0'

  // Width classes
  const widthClasses = {
    sm: 'w-48',
    md: 'w-64',
    lg: 'w-80',
    xl: 'w-96'
  }

  // Position classes
  const positionClasses = {
    left: 'order-first',
    right: 'order-last',
    none: 'hidden'
  }

  return `${base} ${widthClasses[props.sidebarWidth]} ${positionClasses[props.sidebarPosition]}`.trim()
})

const contentClasses = computed(() => {
  const base = 'flex-1 min-w-0'

  // Max width classes
  const maxWidthClass = props.maxWidth ? `max-w-[${props.maxWidth}] mx-auto` : ''

  return `${base} ${maxWidthClass}`.trim()
})

const pageHeaderClasses = computed(() => 'mb-6 sm:mb-8')

const pageHeaderContentClasses = computed(() => 'flex items-center justify-between')

const pageTitleClasses = computed(() => 'text-2xl sm:text-3xl font-bold text-foreground')

const pageDescriptionClasses = computed(() => 'mt-1 text-sm text-muted-foreground')

const pageActionsClasses = computed(() => 'flex items-center space-x-3')

const mainContentClasses = computed(() => '')

const rightSidebarClasses = computed(() => {
  const base = 'flex-shrink-0 w-64 ml-6 lg:ml-8'
  return base
})

const footerClasses = computed(() => {
  const base = 'flex-shrink-0 border-t border-border bg-background'

  // Height classes
  const heightClasses = {
    auto: 'h-auto',
    sm: 'h-12',
    md: 'h-16',
    lg: 'h-20',
    xl: 'h-24'
  }

  // Sticky classes
  const stickyClass = props.stickyFooter ? 'sticky bottom-0 z-40' : ''

  return [
    base,
    heightClasses[props.footerHeight],
    stickyClass
  ].filter(Boolean).join(' ').trim()
})

const footerContentClasses = computed(() => {
  const base = 'flex items-center justify-between h-full px-4 sm:px-6 lg:px-8'

  // Variant spacing
  const variantSpacing = {
    default: 'gap-8',
    compact: 'gap-4',
    spacious: 'gap-12',
    minimal: 'gap-6'
  }

  return `${base} ${variantSpacing[props.variant]}`.trim()
})

const footerBrandClasses = computed(() => 'flex-shrink-0')

const footerBrandTextClasses = computed(() => 'text-sm font-medium text-foreground')

const footerNavClasses = computed(() => 'hidden md:flex items-center space-x-6')

const footerLinksClasses = computed(() => 'flex items-center space-x-4')

const copyrightClasses = computed(() => 'flex-shrink-0')

const copyrightTextClasses = computed(() => 'text-xs text-muted-foreground')
</script>

<template>
  <div :class="layoutClasses" v-bind="$attrs">
    <!-- Header section -->
    <header
      v-if="$slots.header || showHeader"
      :class="headerClasses"
      :role="headerRole"
    >
      <slot name="header">
        <!-- Default header content -->
        <div :class="headerContentClasses">
          <!-- Logo/Brand -->
          <div v-if="$slots.logo || brand" :class="logoClasses">
            <slot name="logo">
              <span v-if="brand" :class="brandClasses">{{ brand }}</span>
            </slot>
          </div>

          <!-- Navigation -->
          <nav v-if="$slots.navigation" :class="navigationClasses" :aria-label="navigationAriaLabel">
            <slot name="navigation" />
          </nav>

          <!-- Actions -->
          <div v-if="$slots.actions" :class="actionsClasses">
            <slot name="actions" />
          </div>

          <!-- User menu -->
          <div v-if="$slots.userMenu" :class="userMenuClasses">
            <slot name="userMenu" />
          </div>
        </div>
      </slot>
    </header>

    <!-- Main content area -->
    <main :class="mainClasses" :role="mainRole">
      <!-- Sidebar (optional, usually on the left) -->
      <aside
        v-if="$slots.sidebar"
        :class="sidebarClasses"
        :role="sidebarRole"
        :aria-label="sidebarAriaLabel"
      >
        <slot name="sidebar" />
      </aside>

      <!-- Content area -->
      <div :class="contentClasses">
        <!-- Page header -->
        <div v-if="$slots.pageHeader || pageTitle" :class="pageHeaderClasses">
          <slot name="pageHeader">
            <div :class="pageHeaderContentClasses">
              <div>
                <h1 v-if="pageTitle" :class="pageTitleClasses">{{ pageTitle }}</h1>
                <p v-if="pageDescription" :class="pageDescriptionClasses">{{ pageDescription }}</p>
              </div>
              <div v-if="$slots.pageActions" :class="pageActionsClasses">
                <slot name="pageActions" />
              </div>
            </div>
          </slot>
        </div>

        <!-- Main content -->
        <div :class="mainContentClasses">
          <slot />
        </div>
      </div>

      <!-- Right sidebar (optional) -->
      <aside
        v-if="$slots.rightSidebar"
        :class="rightSidebarClasses"
        :role="rightSidebarRole"
        :aria-label="rightSidebarAriaLabel"
      >
        <slot name="rightSidebar" />
      </aside>
    </main>

    <!-- Footer section -->
    <footer
      v-if="$slots.footer || showFooter"
      :class="footerClasses"
      :role="footerRole"
    >
      <slot name="footer">
        <!-- Default footer content -->
        <div :class="footerContentClasses">
          <!-- Brand/copyright -->
          <div v-if="$slots.footerBrand || footerBrand" :class="footerBrandClasses">
            <slot name="footerBrand">
              <span v-if="footerBrand" :class="footerBrandTextClasses">{{ footerBrand }}</span>
            </slot>
          </div>

          <!-- Footer navigation -->
          <nav v-if="$slots.footerNav" :class="footerNavClasses" :aria-label="footerNavAriaLabel">
            <slot name="footerNav" />
          </nav>

          <!-- Footer links -->
          <div v-if="$slots.footerLinks" :class="footerLinksClasses">
            <slot name="footerLinks" />
          </div>

          <!-- Copyright -->
          <div v-if="$slots.copyright || copyright" :class="copyrightClasses">
            <slot name="copyright">
              <span v-if="copyright" :class="copyrightTextClasses">{{ copyright }}</span>
            </slot>
          </div>
        </div>
      </slot>
    </footer>
  </div>
</template>

<style scoped>
/* Focus visible for better accessibility */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Print styles */
@media print {
  .border-b,
  .border-t {
    border-color: currentColor !important;
    opacity: 0.2;
  }

  .sticky,
  .top-0,
  .bottom-0 {
    position: static !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .border-border {
    border-width: 2px !important;
    border-color: currentColor !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}

/* RTL support */
[dir="rtl"] .order-first {
  order: 0;
}

[dir="rtl"] .order-last {
  order: 1;
}

[dir="rtl"] .ml-6 {
  margin-left: 0;
  margin-right: 1.5rem;
}

[dir="rtl"] .lg\:ml-8 {
  margin-left: 0;
  margin-right: 2rem;
}

[dir="rtl"] .mr-6 {
  margin-right: 0;
  margin-left: 1.5rem;
}

[dir="rtl"] .lg\:mr-8 {
  margin-right: 0;
  margin-left: 2rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .sidebar-mobile-hidden {
    display: none;
  }
}

/* Smooth scrolling for better UX */
html {
  scroll-behavior: smooth;
}

/* Custom scrollbar for content areas */
.overflow-y-auto {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted-foreground)) hsl(var(--muted));
}

.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: hsl(var(--muted) / 0.3);
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: hsl(var(--muted-foreground) / 0.5);
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--muted-foreground) / 0.7);
}
</style>
