<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
// import { Icon } from '@iconify/vue'
import { useComponentVariants, createVariant } from '@/composables/useComponentVariants'
import { useAccessibility } from '@/composables/useAccessibility'
import type { BaseComponentProps } from '@/types'

export interface SidebarLayoutProps extends BaseComponentProps {
  /** Layout variant */
  variant?: 'default' | 'compact' | 'spacious' | 'minimal'
  /** Sidebar position */
  sidebarPosition?: 'left' | 'right'
  /** Sidebar width */
  sidebarWidth?: 'sm' | 'md' | 'lg' | 'xl'
  /** Sidebar variant */
  sidebarVariant?: 'default' | 'dark' | 'light' | 'transparent'
  /** Whether sidebar is collapsible */
  collapsible?: boolean
  /** Whether sidebar is collapsed by default */
  collapsed?: boolean
  /** Whether sidebar is fixed */
  fixed?: boolean
  /** Whether to show topbar */
  showTopbar?: boolean
  /** Whether to show sidebar header */
  showSidebarHeader?: boolean
  /** Whether to show footer */
  showFooter?: boolean
  /** Whether to show mobile overlay */
  showMobileOverlay?: boolean
  /** Whether to show mobile menu button */
  showMobileMenuButton?: boolean
  /** Whether sidebar is closable on mobile */
  closable?: boolean
  /** Breakpoint for mobile behavior */
  mobileBreakpoint?: number
  /** Content spacing */
  contentSpacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  /** Whether layout is full height */
  fullHeight?: boolean
  /** Maximum content width */
  maxWidth?: string
  /** Background color variant */
  background?: 'default' | 'muted' | 'transparent'
  /** Brand name */
  brand?: string
  /** Page title */
  pageTitle?: string
  /** Page description */
  pageDescription?: string
  /** Menu icon */
  menuIcon?: string
  /** Close icon */
  closeIcon?: string
  /** Sidebar accessibility role */
  sidebarRole?: string
  /** Topbar accessibility role */
  topbarRole?: string
  /** Main accessibility role */
  mainRole?: string
  /** Footer accessibility role */
  footerRole?: string
  /** Sidebar accessibility label */
  sidebarAriaLabel?: string
  /** Sidebar navigation accessibility label */
  sidebarNavAriaLabel?: string
  /** Mobile menu accessibility label */
  mobileMenuAriaLabel?: string
  /** Mobile close accessibility label */
  mobileCloseAriaLabel?: string
}

const props = withDefaults(defineProps<SidebarLayoutProps>(), {
  variant: 'default',
  sidebarPosition: 'left',
  sidebarWidth: 'md',
  sidebarVariant: 'default',
  collapsible: false,
  collapsed: false,
  fixed: true,
  showTopbar: true,
  showSidebarHeader: true,
  showFooter: false,
  showMobileOverlay: true,
  showMobileMenuButton: true,
  closable: true,
  mobileBreakpoint: 768,
  contentSpacing: 'md',
  fullHeight: true,
  background: 'default',
  menuIcon: 'lucide:menu',
  closeIcon: 'lucide:x',
  sidebarRole: 'complementary',
  topbarRole: 'banner',
  mainRole: 'main',
  footerRole: 'contentinfo',
  sidebarAriaLabel: 'Main navigation sidebar',
  sidebarNavAriaLabel: 'Sidebar navigation',
  mobileMenuAriaLabel: 'Open mobile menu',
  mobileCloseAriaLabel: 'Close mobile menu'
})

const emit = defineEmits<{
  'update:collapsed': [collapsed: boolean]
  'sidebar-toggle': [collapsed: boolean]
  'mobile-sidebar-open': [open: boolean]
}>()

// Refs
const sidebarRef = ref()
const isCollapsed = ref(props.collapsed)
const isMobileSidebarOpen = ref(false)
const isMobile = ref(false)

// Component variants
const variants = [
  createVariant(
    'default',
    'Default sidebar layout',
    'flex min-h-screen bg-background'
  ),
  createVariant(
    'compact',
    'Compact sidebar layout',
    'flex min-h-screen bg-background'
  ),
  createVariant(
    'spacious',
    'Spacious sidebar layout',
    'flex min-h-screen bg-background'
  ),
  createVariant(
    'minimal',
    'Minimal sidebar layout',
    'flex min-h-screen bg-background'
  )
]

// Use component variants composable
const { classes } = useComponentVariants({
  props,
  variants,
  defaultVariant: 'default'
})

// Check mobile breakpoint
const checkMobile = () => {
  isMobile.value = window.innerWidth < props.mobileBreakpoint
  if (isMobile.value) {
    isMobileSidebarOpen.value = false
  }
}

// Handle window resize
const handleResize = () => {
  checkMobile()
}

// Lifecycle hooks
onMounted(() => {
  checkMobile()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

// Computed properties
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

const sidebarClasses = computed(() => {
  const base = 'flex flex-col border-r border-border bg-background transition-all duration-300 ease-in-out'

  // Position classes
  const positionClasses = {
    left: 'left-0',
    right: 'right-0 border-r-0 border-l'
  }

  // Width classes
  const widthClasses = {
    sm: 'w-48',
    md: 'w-64',
    lg: 'w-80',
    xl: 'w-96'
  }

  // Collapsed width
  const collapsedWidth = 'w-16'

  // Fixed classes
  const fixedClasses = props.fixed ? 'fixed top-0 h-full z-30' : 'relative h-full'

  // Mobile classes
  const mobileClasses = isMobile.value
    ? 'fixed transform translate-x-full'
    : ''

  const mobileOpenClasses = isMobile.value && isMobileSidebarOpen.value
    ? 'translate-x-0'
    : isMobile.value
      ? 'translate-x-full'
      : ''

  // Variant classes
  const variantClasses = {
    default: 'bg-background text-foreground',
    dark: 'bg-card text-card-foreground border-border',
    light: 'bg-background text-foreground',
    transparent: 'bg-transparent border-transparent'
  }

  const currentWidth = isCollapsed.value && !isMobile.value ? collapsedWidth : widthClasses[props.sidebarWidth]

  return [
    base,
    positionClasses[props.sidebarPosition],
    currentWidth,
    fixedClasses,
    mobileClasses,
    mobileOpenClasses,
    variantClasses[props.sidebarVariant]
  ].filter(Boolean).join(' ').trim()
})

const sidebarHeaderClasses = computed(() => 'flex-shrink-0 border-b border-border p-4')

const sidebarHeaderContentClasses = computed(() => 'flex items-center justify-between')

const sidebarLogoClasses = computed(() => 'flex items-center space-x-3')

const sidebarBrandClasses = computed(() => 'text-lg font-semibold')

const mobileCloseButtonClasses = computed(() => 'md:hidden p-1 rounded-md hover:bg-accent hover:text-accent-foreground')

const closeIconClasses = computed(() => 'h-5 w-5')

const sidebarNavClasses = computed(() => 'flex-1 overflow-y-auto py-4')

const sidebarContentClasses = computed(() => 'flex-1 overflow-y-auto')

const sidebarFooterClasses = computed(() => 'flex-shrink-0 border-t border-border p-4')

const mainAreaClasses = computed(() => {
  const base = 'flex-1 flex flex-col'

  // Sidebar offset
  const sidebarOffset = props.fixed && !isMobile.value
    ? isCollapsed.value
      ? props.sidebarPosition === 'left'
        ? 'ml-16'
        : 'mr-16'
      : props.sidebarPosition === 'left'
        ? `ml-${props.sidebarWidth === 'sm' ? '48' : props.sidebarWidth === 'md' ? '64' : props.sidebarWidth === 'lg' ? '80' : '96'}`
        : `mr-${props.sidebarWidth === 'sm' ? '48' : props.sidebarWidth === 'md' ? '64' : props.sidebarWidth === 'lg' ? '80' : '96'}`
    : ''

  return `${base} ${sidebarOffset}`.trim()
})

const topbarClasses = computed(() => {
  const base = 'flex-shrink-0 border-b border-border bg-background'

  const heightClass = 'h-16'

  const stickyClass = props.fixed ? 'sticky top-0 z-20' : ''

  return [base, heightClass, stickyClass].filter(Boolean).join(' ').trim()
})

const topbarContentClasses = computed(() => 'flex items-center justify-between h-full px-4 sm:px-6')

const mobileMenuButtonClasses = computed(() => 'md:hidden p-2 rounded-md hover:bg-accent hover:text-accent-foreground')

const menuIconClasses = computed(() => 'h-5 w-5')

const breadcrumbClasses = computed(() => 'hidden md:flex items-center space-x-1 text-sm')

const searchClasses = computed(() => 'flex-1 max-w-md mx-4')

const pageTitleContainerClasses = computed(() => 'flex-1')

const pageTitleClasses = computed(() => 'text-lg font-semibold text-foreground')

const actionsClasses = computed(() => 'flex items-center space-x-3')

const userMenuClasses = computed(() => 'flex items-center')

const mainClasses = computed(() => {
  const base = 'flex-1'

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

const pageHeaderClasses = computed(() => 'mb-6 sm:mb-8')

const pageHeaderContentClasses = computed(() => 'flex items-center justify-between')

const pageMainTitleClasses = computed(() => 'text-2xl font-bold text-foreground')

const pageDescriptionClasses = computed(() => 'mt-1 text-sm text-muted-foreground')

const pageActionsClasses = computed(() => 'flex items-center space-x-3')

const contentClasses = computed(() => '')

const footerClasses = computed(() => 'flex-shrink-0 border-t border-border bg-background')

const overlayClasses = computed(() => 'fixed inset-0 bg-black/50 z-20 md:hidden')

// Methods
const toggleSidebar = () => {
  if (props.collapsible) {
    isCollapsed.value = !isCollapsed.value
    emit('update:collapsed', isCollapsed.value)
    emit('sidebar-toggle', isCollapsed.value)
  }
}

const toggleMobileSidebar = () => {
  isMobileSidebarOpen.value = !isMobileSidebarOpen.value
  emit('mobile-sidebar-open', isMobileSidebarOpen.value)
}

const closeMobileSidebar = () => {
  isMobileSidebarOpen.value = false
  emit('mobile-sidebar-open', false)
}

// Public methods
defineExpose({
  toggleSidebar,
  toggleMobileSidebar,
  closeMobileSidebar,
  isCollapsed,
  isMobileSidebarOpen,
  isMobile,
  sidebar: sidebarRef
})
</script>

<template>
  <div :class="layoutClasses" v-bind="$attrs">
    <!-- Mobile sidebar overlay -->
    <Transition name="sidebar-overlay">
      <div
        v-if="isMobileSidebarOpen && showMobileOverlay"
        :class="overlayClasses"
        @click="closeMobileSidebar"
      />
    </Transition>

    <!-- Sidebar -->
    <aside
      ref="sidebarRef"
      :class="sidebarClasses"
      :role="sidebarRole"
      :aria-label="sidebarAriaLabel"
    >
      <!-- Sidebar header -->
      <div v-if="$slots.sidebarHeader || showSidebarHeader" :class="sidebarHeaderClasses">
        <slot name="sidebarHeader">
          <div :class="sidebarHeaderContentClasses">
            <!-- Logo/Brand -->
            <div v-if="$slots.logo || brand" :class="sidebarLogoClasses">
              <slot name="logo">
                <span v-if="brand" :class="sidebarBrandClasses">{{ brand }}</span>
              </slot>
            </div>

            <!-- Mobile close button -->
            <button
              v-if="isMobile && closable"
              :class="mobileCloseButtonClasses"
              :aria-label="mobileCloseAriaLabel"
              @click="closeMobileSidebar"
            >
              <span :class="closeIconClasses">✕</span>
            </button>
          </div>
        </slot>
      </div>

      <!-- Sidebar navigation -->
      <nav
        v-if="$slots.sidebarNav"
        :class="sidebarNavClasses"
        :aria-label="sidebarNavAriaLabel"
      >
        <slot name="sidebarNav" />
      </nav>

      <!-- Sidebar content -->
      <div :class="sidebarContentClasses">
        <slot name="sidebarContent" />
      </div>

      <!-- Sidebar footer -->
      <div v-if="$slots.sidebarFooter" :class="sidebarFooterClasses">
        <slot name="sidebarFooter" />
      </div>
    </aside>

    <!-- Main content area -->
    <div :class="mainAreaClasses">
      <!-- Top bar -->
      <header
        v-if="$slots.topbar || showTopbar"
        :class="topbarClasses"
        :role="topbarRole"
      >
        <slot name="topbar">
          <div :class="topbarContentClasses">
            <!-- Mobile menu button -->
            <button
              v-if="isMobile && showMobileMenuButton"
              :class="mobileMenuButtonClasses"
              :aria-label="mobileMenuAriaLabel"
              @click="toggleMobileSidebar"
            >
              <span :class="menuIconClasses">☰</span>
            </button>

            <!-- Breadcrumb -->
            <div v-if="$slots.breadcrumb" :class="breadcrumbClasses">
              <slot name="breadcrumb" />
            </div>

            <!-- Search -->
            <div v-if="$slots.search" :class="searchClasses">
              <slot name="search" />
            </div>

            <!-- Page title -->
            <div v-if="pageTitle" :class="pageTitleContainerClasses">
              <h1 :class="pageTitleClasses">{{ pageTitle }}</h1>
            </div>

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

      <!-- Main content -->
      <main :class="mainClasses" :role="mainRole">
        <!-- Page header -->
        <div v-if="$slots.pageHeader || (pageTitle && !showTopbar)" :class="pageHeaderClasses">
          <slot name="pageHeader">
            <div :class="pageHeaderContentClasses">
              <div>
                <h1 v-if="pageTitle && !showTopbar" :class="pageMainTitleClasses">{{ pageTitle }}</h1>
                <p v-if="pageDescription" :class="pageDescriptionClasses">{{ pageDescription }}</p>
              </div>
              <div v-if="$slots.pageActions" :class="pageActionsClasses">
                <slot name="pageActions" />
              </div>
            </div>
          </slot>
        </div>

        <!-- Content -->
        <div :class="contentClasses">
          <slot />
        </div>
      </main>

      <!-- Footer -->
      <footer
        v-if="$slots.footer || showFooter"
        :class="footerClasses"
        :role="footerRole"
      >
        <slot name="footer" />
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* Transition classes */
.sidebar-overlay-enter-active,
.sidebar-overlay-leave-active {
  transition: opacity 0.3s ease-in-out;
}

.sidebar-overlay-enter-from,
.sidebar-overlay-leave-to {
  opacity: 0;
}

/* Focus visible for better accessibility */
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Print styles */
@media print {
  .border-r,
  .border-l,
  .border-b,
  .border-t {
    border-color: currentColor !important;
    opacity: 0.2;
  }

  .fixed,
  .sticky {
    position: static !important;
  }

  .md\:hidden {
    display: none !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .border-border {
    border-width: 2px !important;
    border-color: currentColor !important;
  }

  .bg-black\/50 {
    background-color: rgba(0, 0, 0, 0.9) !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .transition-all {
    transition: none !important;
  }

  .duration-300 {
    transition-duration: 0s !important;
  }
}

/* RTL support */
[dir="rtl"] .border-r {
  border-right: none;
  border-left: 1px solid;
}

[dir="rtl"] .border-l {
  border-left: none;
  border-right: 1px solid;
}

[dir="rtl"] .left-0 {
  left: auto;
  right: 0;
}

[dir="rtl"] .right-0 {
  right: auto;
  left: 0;
}

[dir="rtl"] .ml-16 {
  margin-left: 0;
  margin-right: 4rem;
}

[dir="rtl"] .mr-16 {
  margin-right: 0;
  margin-left: 4rem;
}

[dir="rtl"] .translate-x-full {
  transform: translateX(-100%);
}

[dir="rtl"] .translate-x-0 {
  transform: translateX(0);
}

/* Custom scrollbar for sidebar */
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

/* Responsive improvements */
@media (max-width: 768px) {
  .sidebar-mobile-responsive {
    width: 100%;
    max-width: 280px;
  }
}

/* Hover effects for interactive elements */
button:hover {
  opacity: 0.8;
}

button:active {
  opacity: 0.6;
}

/* Smooth transitions */
* {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
</style>
