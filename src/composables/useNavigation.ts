import { ref, computed, reactive } from 'vue'

/**
 * Navigation utilities composable for common navigation patterns
 */

// Types
export interface RouteItem {
  path: string
  name: string
  meta?: Record<string, any>
  params?: Record<string, string>
  query?: Record<string, string>
}

export interface BreadcrumbItem {
  label: string
  path?: string
  icon?: string
  active?: boolean
}

export interface NavigationHistoryItem {
  path: string
  title: string
  timestamp: number
  state?: any
}

export interface TabItem {
  id: string | number
  label: string
  content?: string
  path?: string
  icon?: string
  badge?: string | number
  disabled?: boolean
  closable?: boolean
}

export interface MenuItem {
  id: string | number
  label: string
  path?: string
  icon?: string
  badge?: string | number
  disabled?: boolean
  children?: MenuItem[]
  expanded?: boolean
  active?: boolean
}

// Composable
export function useNavigation() {
  // Reactive state
  const currentPath = ref(window.location.pathname)
  const navigationHistory = ref<NavigationHistoryItem[]>([])
  const activeTabs = ref<TabItem[]>([])
  const activeTabId = ref<string | number | null>(null)
  const expandedMenuItems = ref<Set<string | number>>(new Set())
  const activeMenuItem = ref<string | number | null>(null)

  // Computed properties
  const breadcrumbs = computed<BreadcrumbItem[]>(() => {
    const pathSegments = currentPath.value.split('/').filter(Boolean)
    const breadcrumbs: BreadcrumbItem[] = []

    let currentPath = ''

    // Add home breadcrumb
    breadcrumbs.push({
      label: 'Home',
      path: '/',
      icon: '<�',
      active: pathSegments.length === 0
    })

    // Build path breadcrumbs
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`
      const isActive = index === pathSegments.length - 1

      breadcrumbs.push({
        label: formatLabel(segment),
        path: currentPath,
        active: isActive
      })
    })

    return breadcrumbs
  })

  const canGoBack = computed(() => navigationHistory.value.length > 1)
  const canGoForward = computed(() => false) // Would need more complex history tracking

  // Methods
  const navigateTo = (path: string, state?: any) => {
    // Add to history
    navigationHistory.value.push({
      path,
      title: document.title,
      timestamp: Date.now(),
      state
    })

    // Keep only last 50 history items
    if (navigationHistory.value.length > 50) {
      navigationHistory.value = navigationHistory.value.slice(-50)
    }

    // Update current path
    currentPath.value = path

    // Update URL
    if (path !== window.location.pathname) {
      window.history.pushState(state, '', path)
    }
  }

  const goBack = () => {
    if (canGoBack.value) {
      const previousItem = navigationHistory.value[navigationHistory.value.length - 2]
      if (previousItem) {
        navigateTo(previousItem.path, previousItem.state)
      }
    }
  }

  const goForward = () => {
    // Implementation would require more complex forward navigation tracking
  }

  const refresh = () => {
    window.location.reload()
  }

  // Tab management
  const openTab = (tab: TabItem) => {
    const existingTab = activeTabs.value.find(t => t.id === tab.id)

    if (!existingTab) {
      activeTabs.value.push(tab)
    }

    activeTabId.value = tab.id

    if (tab.path) {
      navigateTo(tab.path)
    }
  }

  const closeTab = (tabId: string | number) => {
    const tabIndex = activeTabs.value.findIndex(t => t.id === tabId)
    if (tabIndex === -1) return

    const closedTab = activeTabs.value[tabIndex]
    activeTabs.value.splice(tabIndex, 1)

    // Switch to another tab if closing the active one
    if (activeTabId.value === tabId) {
      if (activeTabs.value.length > 0) {
        const nextTab = activeTabs.value[Math.min(tabIndex, activeTabs.value.length - 1)]
        activeTabId.value = nextTab.id
        if (nextTab.path) {
          navigateTo(nextTab.path)
        }
      } else {
        activeTabId.value = null
      }
    }
  }

  const closeOtherTabs = (keepTabId: string | number) => {
    activeTabs.value = activeTabs.value.filter(t => t.id === keepTabId)
    activeTabId.value = keepTabId
  }

  const closeAllTabs = () => {
    activeTabs.value = []
    activeTabId.value = null
  }

  // Menu management
  const toggleMenuItem = (itemId: string | number) => {
    if (expandedMenuItems.value.has(itemId)) {
      expandedMenuItems.value.delete(itemId)
    } else {
      expandedMenuItems.value.add(itemId)
    }
  }

  const expandMenuItem = (itemId: string | number) => {
    expandedMenuItems.value.add(itemId)
  }

  const collapseMenuItem = (itemId: string | number) => {
    expandedMenuItems.value.delete(itemId)
  }

  const expandAllMenuItems = (items: MenuItem[]) => {
    items.forEach(item => {
      expandedMenuItems.value.add(item.id)
      if (item.children) {
        expandAllMenuItems(item.children)
      }
    })
  }

  const collapseAllMenuItems = () => {
    expandedMenuItems.value.clear()
  }

  const setActiveMenuItem = (itemId: string | number) => {
    activeMenuItem.value = itemId
  }

  const findMenuItem = (items: MenuItem[], itemId: string | number): MenuItem | null => {
    for (const item of items) {
      if (item.id === itemId) {
        return item
      }
      if (item.children) {
        const found = findMenuItem(item.children, itemId)
        if (found) return found
      }
    }
    return null
  }

  const findMenuItemByPath = (items: MenuItem[], path: string): MenuItem | null => {
    for (const item of items) {
      if (item.path === path) {
        return item
      }
      if (item.children) {
        const found = findMenuItemByPath(item.children, path)
        if (found) return found
      }
    }
    return null
  }

  // URL utilities
  const buildUrl = (path: string, params?: Record<string, string>, query?: Record<string, string>) => {
    let url = path

    // Add params
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url = url.replace(`:${key}`, encodeURIComponent(value))
      })
    }

    // Add query string
    if (query) {
      const queryString = new URLSearchParams(query).toString()
      if (queryString) {
        url += `?${queryString}`
      }
    }

    return url
  }

  const parseUrl = (url: string) => {
    try {
      const urlObj = new URL(url, window.location.origin)
      return {
        path: urlObj.pathname,
        query: Object.fromEntries(urlObj.searchParams),
        hash: urlObj.hash
      }
    } catch {
      return {
        path: url,
        query: {},
        hash: ''
      }
    }
  }

  const isActiveRoute = (path: string, exact = false) => {
    if (exact) {
      return currentPath.value === path
    }
    return currentPath.value.startsWith(path)
  }

  const isActiveMenuItem = (item: MenuItem) => {
    if (item.active) return true
    if (item.path && isActiveRoute(item.path)) return true
    return item.id === activeMenuItem.value
  }

  // Helper functions
  const formatLabel = (segment: string) => {
    return segment
      .split(/[-_]/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  const generateTabId = () => `tab-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  const generateMenuItemId = () => `menu-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  // Event listeners
  const setupHistoryListeners = () => {
    window.addEventListener('popstate', (event) => {
      currentPath.value = window.location.pathname
    })
  }

  // Initialize
  setupHistoryListeners()

  return {
    // State
    currentPath,
    navigationHistory,
    activeTabs,
    activeTabId,
    expandedMenuItems,
    activeMenuItem,

    // Computed
    breadcrumbs,
    canGoBack,
    canGoForward,

    // Navigation methods
    navigateTo,
    goBack,
    goForward,
    refresh,

    // Tab methods
    openTab,
    closeTab,
    closeOtherTabs,
    closeAllTabs,

    // Menu methods
    toggleMenuItem,
    expandMenuItem,
    collapseMenuItem,
    expandAllMenuItems,
    collapseAllMenuItems,
    setActiveMenuItem,
    findMenuItem,
    findMenuItemByPath,

    // URL utilities
    buildUrl,
    parseUrl,
    isActiveRoute,
    isActiveMenuItem,

    // Helpers
    formatLabel,
    generateTabId,
    generateMenuItemId
  }
}

// Export types for external use
export type {
  RouteItem,
  BreadcrumbItem,
  NavigationHistoryItem,
  TabItem,
  MenuItem
}

// Default export
export default useNavigation
