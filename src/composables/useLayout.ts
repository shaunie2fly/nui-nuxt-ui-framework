import { ref, computed, onMounted, onUnmounted, type Ref } from 'vue'

export interface UseLayoutOptions {
  /** Default sidebar collapsed state */
  defaultCollapsed?: boolean
  /** Mobile breakpoint in pixels */
  mobileBreakpoint?: number
  /** Whether to enable localStorage persistence */
  persistState?: boolean
  /** Storage key for persistence */
  storageKey?: string
}

export interface UseLayoutReturn {
  /** Whether sidebar is collapsed */
  isCollapsed: Ref<boolean>
  /** Whether layout is in mobile view */
  isMobile: Ref<boolean>
  /** Current viewport width */
  viewportWidth: Ref<number>
  /** Current viewport height */
  viewportHeight: Ref<number>
  /** Current scroll position */
  scrollPosition: Ref<{ x: number; y: number }>
  /** Whether sidebar is pinned open */
  isSidebarPinned: Ref<boolean>
  /** Current active breakpoint */
  currentBreakpoint: Ref<string>
  /** Toggle sidebar collapsed state */
  toggleSidebar: () => void
  /** Set sidebar collapsed state */
  setSidebarCollapsed: (collapsed: boolean) => void
  /** Toggle sidebar pinned state */
  toggleSidebarPin: () => void
  /** Set sidebar pinned state */
  setSidebarPinned: (pinned: boolean) => void
  /** Scroll to top of page */
  scrollToTop: () => void
  /** Scroll to element */
  scrollToElement: (element: string | HTMLElement, options?: ScrollIntoViewOptions) => void
  /** Get current breakpoint info */
  getBreakpointInfo: () => { name: string; minWidth: number; maxWidth: number }
  /** Check if current viewport matches breakpoint */
  isBreakpoint: (breakpoint: string) => boolean
  /** Check if viewport is above breakpoint */
  isAboveBreakpoint: (breakpoint: string) => boolean
  /** Check if viewport is below breakpoint */
  isBelowBreakpoint: (breakpoint: string) => boolean
}

// Breakpoint configuration
const breakpoints = {
  xs: { minWidth: 0, maxWidth: 639 },
  sm: { minWidth: 640, maxWidth: 767 },
  md: { minWidth: 768, maxWidth: 1023 },
  lg: { minWidth: 1024, maxWidth: 1279 },
  xl: { minWidth: 1280, maxWidth: 1535 },
  '2xl': { minWidth: 1536, maxWidth: Infinity }
}

/**
 * Composable for managing layout state and responsive behavior
 */
export function useLayout(options: UseLayoutOptions = {}): UseLayoutReturn {
  const {
    defaultCollapsed = false,
    mobileBreakpoint = 768,
    persistState = true,
    storageKey = 'nui-layout-state'
  } = options

  // Reactive state
  const isCollapsed = ref(defaultCollapsed)
  const isMobile = ref(false)
  const viewportWidth = ref(0)
  const viewportHeight = ref(0)
  const scrollPosition = ref({ x: 0, y: 0 })
  const isSidebarPinned = ref(false)
  const currentBreakpoint = ref('md')

  // Load persisted state
  const loadPersistedState = () => {
    if (!persistState || typeof window === 'undefined') return

    try {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const state = JSON.parse(stored)
        isCollapsed.value = state.isCollapsed ?? defaultCollapsed
        isSidebarPinned.value = state.isSidebarPinned ?? false
      }
    } catch (error) {
      console.warn('Failed to load layout state from localStorage:', error)
    }
  }

  // Save state to localStorage
  const saveState = () => {
    if (!persistState || typeof window === 'undefined') return

    try {
      const state = {
        isCollapsed: isCollapsed.value,
        isSidebarPinned: isSidebarPinned.value
      }
      localStorage.setItem(storageKey, JSON.stringify(state))
    } catch (error) {
      console.warn('Failed to save layout state to localStorage:', error)
    }
  }

  // Update viewport size and breakpoint
  const updateViewport = () => {
    if (typeof window === 'undefined') return

    viewportWidth.value = window.innerWidth
    viewportHeight.value = window.innerHeight
    isMobile.value = window.innerWidth < mobileBreakpoint

    // Update current breakpoint
    for (const [name, config] of Object.entries(breakpoints)) {
      if (window.innerWidth >= config.minWidth && window.innerWidth <= config.maxWidth) {
        currentBreakpoint.value = name
        break
      }
    }
  }

  // Update scroll position
  const updateScrollPosition = () => {
    if (typeof window === 'undefined') return

    scrollPosition.value = {
      x: window.pageXOffset || document.documentElement.scrollLeft,
      y: window.pageYOffset || document.documentElement.scrollTop
    }
  }

  // Event handlers
  const handleResize = () => {
    updateViewport()
  }

  const handleScroll = () => {
    updateScrollPosition()
  }

  // Public methods
  const toggleSidebar = () => {
    isCollapsed.value = !isCollapsed.value
    saveState()
  }

  const setSidebarCollapsed = (collapsed: boolean) => {
    isCollapsed.value = collapsed
    saveState()
  }

  const toggleSidebarPin = () => {
    isSidebarPinned.value = !isSidebarPinned.value
    saveState()
  }

  const setSidebarPinned = (pinned: boolean) => {
    isSidebarPinned.value = pinned
    saveState()
  }

  const scrollToTop = () => {
    if (typeof window === 'undefined') return

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    })
  }

  const scrollToElement = (element: string | HTMLElement, options?: ScrollIntoViewOptions) => {
    const targetElement = typeof element === 'string'
      ? document.querySelector(element)
      : element

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
        ...options
      })
    }
  }

  const getBreakpointInfo = () => {
    return breakpoints[currentBreakpoint.value as keyof typeof breakpoints]
  }

  const isBreakpoint = (breakpoint: string): boolean => {
    return currentBreakpoint.value === breakpoint
  }

  const isAboveBreakpoint = (breakpoint: string): boolean => {
    const config = breakpoints[breakpoint as keyof typeof breakpoints]
    if (!config) return false
    return viewportWidth.value > config.maxWidth
  }

  const isBelowBreakpoint = (breakpoint: string): boolean => {
    const config = breakpoints[breakpoint as keyof typeof breakpoints]
    if (!config) return false
    return viewportWidth.value < config.minWidth
  }

  // Lifecycle hooks
  onMounted(() => {
    loadPersistedState()
    updateViewport()
    updateScrollPosition()

    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    window.removeEventListener('scroll', handleScroll)
  })

  return {
    isCollapsed,
    isMobile,
    viewportWidth,
    viewportHeight,
    scrollPosition,
    isSidebarPinned,
    currentBreakpoint,
    toggleSidebar,
    setSidebarCollapsed,
    toggleSidebarPin,
    setSidebarPinned,
    scrollToTop,
    scrollToElement,
    getBreakpointInfo,
    isBreakpoint,
    isAboveBreakpoint,
    isBelowBreakpoint
  }
}

// Type utilities
export type Breakpoint = keyof typeof breakpoints

export interface BreakpointInfo {
  name: Breakpoint
  minWidth: number
  maxWidth: number
}

// Responsive utilities
export function useResponsive() {
  const { viewportWidth, currentBreakpoint, isBreakpoint, isAboveBreakpoint, isBelowBreakpoint } = useLayout()

  const isMobile = computed(() => isBelowBreakpoint('md'))
  const isTablet = computed(() => isBreakpoint('md') || isBreakpoint('lg'))
  const isDesktop = computed(() => isAboveBreakpoint('lg'))

  return {
    viewportWidth,
    currentBreakpoint,
    isMobile,
    isTablet,
    isDesktop,
    isBreakpoint,
    isAboveBreakpoint,
    isBelowBreakpoint
  }
}

// Scroll utilities
export function useScroll() {
  const { scrollPosition, scrollToTop, scrollToElement } = useLayout()

  const scrollToBottom = () => {
    if (typeof window === 'undefined') return

    window.scrollTo({
      top: document.documentElement.scrollHeight,
      left: 0,
      behavior: 'smooth'
    })
  }

  const isScrolledToTop = computed(() => scrollPosition.value.y === 0)
  const isScrolledToBottom = computed(() => {
    if (typeof window === 'undefined') return false
    return (
      window.innerHeight + window.pageYOffset >=
      document.documentElement.scrollHeight - 100
    )
  })

  const scrollProgress = computed(() => {
    if (typeof window === 'undefined') return 0

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
    return scrollHeight > 0 ? scrollTop / scrollHeight : 0
  })

  return {
    scrollPosition,
    scrollToTop,
    scrollToBottom,
    scrollToElement,
    isScrolledToTop,
    isScrolledToBottom,
    scrollProgress
  }
}

// Grid layout utilities
export interface GridLayoutOptions {
  /** Number of columns */
  columns?: number
  /** Gap between items */
  gap?: string
  /** Minimum item width */
  minItemWidth?: string
  /** Maximum item width */
  maxItemWidth?: string
}

export function useGridLayout(options: GridLayoutOptions = {}) {
  const {
    columns = 12,
    gap = '1rem',
    minItemWidth = '0',
    maxItemWidth = '1fr'
  } = options

  const gridClasses = computed(() => {
    return {
      display: 'grid',
      gridTemplateColumns: `repeat(${columns}, minmax(${minItemWidth}, ${maxItemWidth}))`,
      gap
    }
  })

  const getColSpanClass = (span: number) => {
    return {
      gridColumn: `span ${Math.min(span, columns)}`
    }
  }

  const getColStartClass = (start: number) => {
    return {
      gridColumnStart: Math.min(start, columns + 1)
    }
  }

  const getColEndClass = (end: number) => {
    return {
      gridColumnEnd: Math.min(end, columns + 1)
    }
  }

  return {
    gridClasses,
    getColSpanClass,
    getColStartClass,
    getColEndClass,
    columns,
    gap,
    minItemWidth,
    maxItemWidth
  }
}

// Flexbox utilities
export interface FlexLayoutOptions {
  /** Flex direction */
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse'
  /** Justify content */
  justify?: 'start' | 'end' | 'center' | 'between' | 'around' | 'evenly'
  /** Align items */
  align?: 'start' | 'end' | 'center' | 'baseline' | 'stretch'
  /** Gap between items */
  gap?: string
  /** Wrap behavior */
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse'
}

export function useFlexLayout(options: FlexLayoutOptions = {}) {
  const {
    direction = 'row',
    justify = 'start',
    align = 'stretch',
    gap = '0',
    wrap = 'nowrap'
  } = options

  const flexClasses = computed(() => {
    const classMap = {
      display: 'flex',
      flexDirection: direction,
      justifyContent: {
        start: 'flex-start',
        end: 'flex-end',
        center: 'center',
        between: 'space-between',
        around: 'space-around',
        evenly: 'space-evenly'
      }[justify],
      alignItems: {
        start: 'flex-start',
        end: 'flex-end',
        center: 'center',
        baseline: 'baseline',
        stretch: 'stretch'
      }[align],
      gap,
      flexWrap: wrap
    }

    return classMap
  })

  return {
    flexClasses,
    direction,
    justify,
    align,
    gap,
    wrap
  }
}
